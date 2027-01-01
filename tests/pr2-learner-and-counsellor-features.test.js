'use strict';

/* Regression & feature tests for PR 2:
 *  1. KCSE Subject-Requirement & Official KUCCPS Readiness Checker (no unofficial cluster calculator)
 *  2. Interactive HEF 5-Band Funding-Gap & Total-Cost Estimator
 *  3. Decide Instant Search, Eligible-Only toggle, URL deep-linking, comparison picker, Track/Connect upgrades
 *  4. Guided "Results Day / Next 30 Days" & CBE Grade 9/10 Pathway/Maths Explorer (outside js/decide.js)
 *  5. Parent/SMS Summary, .ics Calendar Export, Paste-Text Backup Import, and /#counsellor Lab Workspace
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function loadScripts(relPaths, extraGlobals = {}) {
  const ctx = vm.createContext({
    console, Date, Math, JSON, Object, Array, String, Number, Boolean,
    RegExp, Set, Map, Error, URLSearchParams, encodeURIComponent,
    parseInt, parseFloat, isNaN, setTimeout, clearTimeout,
    ...extraGlobals
  });
  for (const rel of relPaths) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    vm.runInContext(src, ctx, { filename: rel });
  }
  return ctx;
}

const mockBrowser = () => ({
  window: { addEventListener() {}, matchMedia: () => ({ matches: false }), location: { hash: '', pathname: '/', search: '' }, scrollTo() {} },
  document: {
    addEventListener() {},
    dispatchEvent() {},
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    documentElement: { dataset: {} },
    body: { dataset: {}, classList: { add() {}, remove() {}, toggle() {} } }
  },
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  navigator: {},
  history: { pushState() {}, replaceState() {} },
  CustomEvent: function CustomEvent(t) { this.type = t; }
});

test('KCSE Subject Readiness Checker evaluates subject gates accurately and never calculates cluster points', () => {
  const ctx = loadScripts(['data/subject-rules.js']);
  const results = vm.runInContext(`evaluateSubjectReadiness('B+', {
    eng: 'B+', kis: 'B', mat: 'B+', bio: 'B', che: 'B', phy: 'B', hum: 'A-', tech: 'A-'
  })`, ctx);
  assert.equal(results.length, 12);
  assert.equal(results.find((r) => r.rule.id === 'medicine').status, 'met');
  assert.equal(results.find((r) => r.rule.id === 'engineering_deg').status, 'met');
  assert.equal(results.find((r) => r.rule.id === 'law').status, 'met');

  const missedEng = vm.runInContext(`evaluateSubjectReadiness('C+', {
    eng: 'C', kis: 'C', mat: 'C+', bio: 'C+', che: 'D+', phy: 'C-'
  })`, ctx);
  assert.equal(missedEng.find((r) => r.rule.id === 'engineering_deg').status, 'missed');
  assert.equal(missedEng.find((r) => r.rule.id === 'law').status, 'missed');
  assert.equal(missedEng.find((r) => r.rule.id === 'tvet_diploma_craft').status, 'met');

  const readinessSrc = fs.readFileSync(path.join(ROOT, 'js/readiness.js'), 'utf8');
  assert.match(readinessSrc, /does not offer a cluster calculator/i);
  assert.match(readinessSrc, /students\.kuccps\.net/);
});

test('HEF 5-Band Funding-Gap Estimator accurately models Public Uni, Public TVET, and KMTC regimes', () => {
  const ctx = loadScripts(['data/funding.js', 'js/readiness.js'], {
    ...mockBrowser(),
    AppState: { decideFilters: {} },
    formatKes: (n) => `Ksh ${Number(n).toLocaleString('en-KE')}`
  });

  const band1 = vm.runInContext(`computeHefGapEstimate({
    programmeType: 'public_uni', annualTuitionKes: 200000, band: 1, accommodation: 'home', extraBursaryKes: 0
  })`, ctx);
  assert.equal(band1.scholarshipKes, 140000);
  assert.equal(band1.tuitionLoanKes, 50000);
  assert.equal(band1.tuitionAfterAid, 10000);
  assert.equal(band1.netHouseholdAnnual, 10000);

  const tvet = vm.runInContext(`computeHefGapEstimate({
    programmeType: 'public_tvet', accommodation: 'home', extraBursaryKes: 0
  })`, ctx);
  assert.equal(tvet.annualTuition, 67189);
  assert.equal(tvet.capitationKes, 30000);
  assert.equal(tvet.tuitionLoanKes, 26420);
  assert.equal(tvet.netHouseholdAnnual, 10769);

  const kmtc = vm.runInContext(`computeHefGapEstimate({
    programmeType: 'kmtc', accommodation: 'home', extraBursaryKes: 10000
  })`, ctx);
  assert.equal(kmtc.scholarshipKes, 0, 'KMTC has no government scholarship');
  assert.equal(kmtc.tuitionLoanKes, 40000);
  assert.equal(kmtc.netHouseholdAnnual, 32200);
});

test('URL deep-link hash parser and parameter applier pre-populate Decide filters cleanly', () => {
  const ctx = loadScripts(['data/questions.js', 'js/app.js'], mockBrowser());
  const parsed = JSON.parse(JSON.stringify(vm.runInContext(
    "parseHashRoute('#decide?county=Nairobi&grade=C-&cluster=tech&level=diploma&q=nursing&eligible=1&tab=funding')",
    ctx
  )));
  assert.equal(parsed.page, 'decide');
  assert.equal(parsed.params.county, 'Nairobi');
  assert.equal(parsed.params.grade, 'C-');

  vm.runInContext("applyDeepLinkParams(parseHashRoute('#decide?county=Turkana&grade=D&cluster=carer&q=nurse&eligible=1').params)", ctx);
  const f = JSON.parse(JSON.stringify(vm.runInContext('AppState.decideFilters', ctx)));
  assert.equal(f.county, 'Turkana');
  assert.equal(f.grade, 'D');
  assert.equal(f.cluster, 'carer');
  assert.equal(f.query, 'nurse');
  assert.equal(f.eligibleOnly, true);
});

test('static county, grade, careers, and counsellors pages link cleanly to Decide deep-links and /#counsellor', () => {
  const nairobi = fs.readFileSync(path.join(ROOT, 'counties/nairobi/index.html'), 'utf8');
  assert.match(nairobi, /href="\/#decide\?county=Nairobi"/);
  const gradeD = fs.readFileSync(path.join(ROOT, 'grades/d-plain/index.html'), 'utf8');
  assert.match(gradeD, /href="\/#decide\?grade=D"/);
  const careers = fs.readFileSync(path.join(ROOT, 'careers/index.html'), 'utf8');
  assert.match(careers, /href="\/#decide\?cluster=carer"/);
  const counsellors = fs.readFileSync(path.join(ROOT, 'counsellors/index.html'), 'utf8');
  assert.match(counsellors, /href="\/#counsellor"/);
  assert.doesNotMatch(counsellors, /<script/);
});

test('buildDeadlinesIcs produces valid RFC 5545 VCALENDAR with open placement windows and personal target dates', () => {
  const ctx = loadScripts(['data/placement.js', 'js/app.js'], mockBrowser());
  vm.runInContext(`AppState.applications = [{
    id: 'app_1', courseName: 'Diploma in Nursing', institutionName: 'KMTC Nairobi', county: 'Nairobi', targetDate: '2027-03-15', steps: []
  }];`, ctx);
  const ics = vm.runInContext("buildDeadlinesIcs(new Date('2026-12-29T09:00:00Z'))", ctx);
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
  assert.match(ics, /BEGIN:VEVENT/);
  assert.match(ics, /DTSTART;VALUE=DATE:20271231/);
  assert.match(ics, /DTSTART;VALUE=DATE:20270315/);
  assert.match(ics, /SUMMARY:Application target: Diploma in Nursing/);
  assert.match(ics, /END:VCALENDAR\r\n$/);
});

test('js/tools-guides.js lives outside js/decide.js and sw.js precaches all PR 2 lazy files', () => {
  const decideSrc = fs.readFileSync(path.join(ROOT, 'js/decide.js'), 'utf8');
  assert.doesNotMatch(decideSrc, /CBE_PATHWAYS|\bpathway\b/i, 'js/decide.js must stay free of CBE_PATHWAYS/pathway');

  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.match(sw, /njia-v(37[3-9]|3[89]\d|[4-9]\d\d)/);
  for (const asset of ['./data/subject-rules.js', './js/readiness.js', './js/tools-guides.js', './js/counsellor.js']) {
    assert.ok(sw.includes(asset), `sw.js CACHE_ASSETS missing ${asset}`);
  }
});
