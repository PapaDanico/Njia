'use strict';

/* Regression suite for PR 1: 2026/27 Kenyan primary-source research reconciliation,
 * county/college/fee gap closure, statutory regulators, and SPA/a11y/PWA fixes.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function loadScripts(relPaths, extraGlobals = {}) {
  const ctx = vm.createContext({
    console,
    Date,
    Math,
    JSON,
    Object,
    Array,
    String,
    Number,
    Boolean,
    RegExp,
    Set,
    Map,
    Error,
    parseInt,
    parseFloat,
    isNaN,
    setTimeout,
    clearTimeout,
    ...extraGlobals
  });
  for (const rel of relPaths) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    vm.runInContext(src, ctx, { filename: rel });
  }
  return ctx;
}

test('HEF_BANDS exposes all 5 official bands summing to 100% each and aligns with SCFM_HOUSEHOLD_SHARE and private_uni estimator', () => {
  const ctx = loadScripts(['data/funding.js', 'js/readiness.js'], {
    AppState: { decideFilters: {} },
    formatKes: (n) => 'Ksh ' + Number(n).toLocaleString('en-KE')
  });
  const { HEF_BANDS: bands, SCFM_HOUSEHOLD_SHARE: scfm, computeHefGapEstimate } = vm.runInContext('({ HEF_BANDS, SCFM_HOUSEHOLD_SHARE, computeHefGapEstimate })', ctx);
  assert.ok(Array.isArray(bands), 'HEF_BANDS should be an array');
  assert.equal(bands.length, 5, 'HEF_BANDS should list Bands 1 through 5');
  bands.forEach((b, idx) => {
    assert.equal(b.band, idx + 1);
    assert.equal(b.scholarshipPct + b.loanPct + b.householdPct, 100, `Band ${b.band} shares must sum to 100%`);
    assert.ok(b.upkeepKes > 0, `Band ${b.band} should carry a positive upkeep loan figure`);
  });
  assert.equal(scfm.householdSharePctMin, bands[0].householdPct, 'SCFM household floor must match Band 1 (5%)');
  const pub = computeHefGapEstimate({ programmeType: 'public_uni', band: 2, annualTuitionKes: 200000, accommodation: 'home', extraBursaryKes: 0 });
  const priv = computeHefGapEstimate({ programmeType: 'private_uni', band: 2, annualTuitionKes: 200000, accommodation: 'home', extraBursaryKes: 0 });
  assert.equal(pub.scholarshipKes, 120000, 'Public Band 2 gets 60% scholarship');
  assert.equal(priv.scholarshipKes, 0, 'Private university gets 0% government scholarship');
  assert.equal(priv.tuitionLoanKes, pub.tuitionLoanKes, 'Private university keeps Band 2 HELB tuition loan share');
  assert.ok(priv.netHouseholdAnnual > pub.netHouseholdAnnual, 'Private university leaves larger household gap than public at same tuition and band');
});

test('data/regulators.js covers key Kenyan statutory licensing bodies and matches accurately', () => {
  const ctx = loadScripts(['data/regulators.js']);
  const { REGULATORS, matchRegulator } = vm.runInContext('({ REGULATORS, matchRegulator })', ctx);
  assert.ok(REGULATORS.length >= 18, `expected >= 18 statutory regulators, got ${REGULATORS.length}`);
  assert.equal(matchRegulator({ name: 'Bachelor of Science in Nursing', level: 'degree' })?.id, 'nck');
  assert.equal(matchRegulator({ name: 'Bachelor of Medicine and Bachelor of Surgery', level: 'degree' })?.id, 'kmpdc');
  assert.equal(matchRegulator({ name: 'Diploma in Clinical Medicine and Surgery', level: 'diploma' })?.id, 'coc');
  assert.equal(matchRegulator({ name: 'Bachelor of Science in Clinical Medicine and Surgery', level: 'degree' })?.id, 'coc');
  assert.equal(matchRegulator({ name: 'Bachelor of Science in Civil Engineering', level: 'degree' })?.id, 'ebk');
  assert.equal(matchRegulator({ name: 'Diploma in Electrical Engineering', level: 'diploma' })?.id, 'ketrb');
  assert.equal(matchRegulator({ name: 'Bachelor of Laws (LLB)', level: 'degree' })?.id, 'cle');
  assert.equal(matchRegulator({ name: 'Bachelor of Education (Arts)', level: 'degree' })?.id, 'tsc');
  assert.equal(matchRegulator({ name: 'Certificate in General Agriculture', level: 'certificate' }), null);
});

test('all 47 counties have E-grade and physical artisan coverage, and all 9 CUE constituent colleges are listed', () => {
  const ctx = loadScripts(['data/institutions.js', 'data/courses.js']);
  const { INSTITUTIONS, COURSES } = vm.runInContext('({ INSTITUTIONS, COURSES })', ctx);
  const instById = new Map(INSTITUTIONS.map((i) => [i.id, i]));
  const counties = new Set(INSTITUTIONS.map((i) => i.county).filter(Boolean));
  assert.equal(counties.size, 47, 'expected all 47 Kenyan counties');

  for (const county of counties) {
    const countyCourses = COURSES.filter((c) => instById.get(c.institution_id)?.county === county);
    const artisan = countyCourses.filter((c) => c.level === 'artisan');
    assert.ok(artisan.length > 0, `${county} should have at least one artisan course`);
    const openAtE = countyCourses.filter((c) => !c.min_grade || c.min_grade === 'E');
    assert.ok(openAtE.length > 0, `${county} should have at least one E-grade reachable course`);
  }

  const expectedConstituentIds = [
    'ksuc', 'tuc', 'mnuc', 'kabarnet_uc', 'makueni_uc',
    'nyandarua_uc', 'kerio_valley_uc', 'miuc', 'hekima'
  ];
  for (const id of expectedConstituentIds) {
    assert.ok(instById.has(id), `missing CUE constituent college ${id}`);
    assert.ok(COURSES.some((c) => c.institution_id === id), `constituent college ${id} has no courses`);
  }
});

test('funding verified counter uses data_confidence === "verified" and matches 38+ verified records', () => {
  const decideSrc = fs.readFileSync(path.join(ROOT, 'js/decide.js'), 'utf8');
  assert.match(decideSrc, /FUNDING_SOURCES\.filter\(\(f\)\s*=>\s*f\.data_confidence\s*===\s*'verified'\)\.length/);
  const ctx = loadScripts(['data/funding.js']);
  const verifiedCount = vm.runInContext("FUNDING_SOURCES.filter((f) => f.data_confidence === 'verified').length", ctx);
  assert.ok(verifiedCount >= 38, `expected >= 38 verified funding records, got ${verifiedCount}`);
});

test('regulatoryLine, statutory regulator block, and KUCCPS degree note render outside feePublished branch', () => {
  const decideSrc = fs.readFileSync(path.join(ROOT, 'js/decide.js'), 'utf8');
  const marker = '${collapseFeeGuidance(feeGuidance(course, inst))}';
  const idx = decideSrc.indexOf(marker);
  assert.ok(idx !== -1, 'expected collapseFeeGuidance call in renderCourseCard');
  const afterBranch = decideSrc.slice(idx, idx + 1200);
  assert.match(afterBranch, /`\}\s*\$\{regulatoryLine\(inst\)\}/, 'regulatoryLine(inst) must render after feePublished ternary closes');
  assert.match(afterBranch, /matchRegulator\(course\)/, 'statutory regulator block must call matchRegulator(course)');
  assert.match(afterBranch, /students\.kuccps\.net/, 'KUCCPS degree cutoff note must render for all university degree cards');
});

test('openPlacementWindows evaluates boundaries in Kenya EAT (+03:00)', () => {
  const appSrc = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  assert.match(appSrc, /w\.closes \+ 'T23:59:59\+03:00'/);
  assert.match(appSrc, /w\.opens \+ 'T00:00:00\+03:00'/);

  const ctx = loadScripts(['data/placement.js', 'js/app.js'], {
    window: { addEventListener() {}, matchMedia: () => ({ matches: false }), location: { hash: '', pathname: '/', search: '' } },
    document: { addEventListener() {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], documentElement: { dataset: {} } },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    navigator: {},
    history: { pushState() {}, replaceState() {} }
  });
  const openAtLastEatSecond = vm.runInContext("openPlacementWindows(new Date('2027-12-31T20:59:00Z'))", ctx);
  assert.ok(openAtLastEatSecond.some((w) => String(w.name || '').includes('TVET')), 'TVET window should still be open at 23:59 EAT on closing date');
  const closedAfterEatMidnight = vm.runInContext("openPlacementWindows(new Date('2027-12-31T21:01:00Z'))", ctx);
  assert.equal(closedAfterEatMidnight.some((w) => String(w.name || '').includes('TVET')), false, 'TVET window should be closed after 23:59:59 EAT');
});

test('restoreStateFromObject hardens against array/primitive containers and invalid cluster results', () => {
  const ctx = loadScripts(['data/questions.js', 'js/app.js'], {
    window: { addEventListener() {}, matchMedia: () => ({ matches: false }), location: { hash: '', pathname: '/', search: '' } },
    document: { addEventListener() {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], documentElement: { dataset: {} } },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    navigator: {},
    history: { pushState() {}, replaceState() {} }
  });
  const restored = JSON.parse(JSON.stringify(vm.runInContext(`restoreStateFromObject({
    questionnaire: { completed: true, answers: ['bad'], results: { primary: 'nonexistent_cluster' } },
    decideFilters: ['not', 'an', 'object'],
    savedCourses: ['c001', 123, null]
  })`, ctx)));
  assert.equal(restored.questionnaire.completed, false);
  assert.equal(restored.questionnaire.results, null);
  assert.deepEqual(restored.questionnaire.answers, {});
  assert.equal(Array.isArray(restored.decideFilters), false);
  assert.equal(restored.decideFilters.cluster, 'all');
  assert.deepEqual(restored.savedCourses, ['c001']);

  const fromArray = vm.runInContext('restoreStateFromObject([1, 2, 3])', ctx);
  assert.equal(fromArray.currentPage, 'home');
});

test('connectRolePhrase fixes English articles and generic fallback phrasing', () => {
  const ctx = loadScripts(['js/app.js', 'js/connect.js'], {
    window: { addEventListener() {}, matchMedia: () => ({ matches: false }), location: { hash: '', pathname: '/', search: '' } },
    document: { addEventListener() {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], documentElement: { dataset: {} } },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    navigator: {},
    history: { pushState() {}, replaceState() {} }
  });
  assert.equal(vm.runInContext("connectRolePhrase('HR officer')", ctx), 'as an HR officer');
  assert.equal(vm.runInContext("connectRolePhrase('nurse')", ctx), 'as a nurse');
  assert.equal(vm.runInContext("connectRolePhrase('someone in this field')", ctx), 'working in this field');
  assert.equal(vm.runInContext("connectRolePhrase('')", ctx), 'working in this field');
});

test('PWA manifest, Netlify permissions policy, and service worker offline fallback are configured', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
  assert.equal(manifest.orientation, 'any');
  assert.ok(manifest.shortcuts.some((s) => s.url === './index.html#decide'), 'manifest should include Decide shortcut');

  const netlifyToml = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
  assert.match(netlifyToml, /microphone=\(self\)/, 'Permissions-Policy should allow microphone=(self) for Discover voice input');

  assert.ok(fs.existsSync(path.join(ROOT, 'offline.html')), 'offline.html should exist');
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.match(sw, /\.\/offline\.html/, 'sw.js should precache and serve offline.html');
  assert.match(sw, /\.\/data\/regulators\.js/, 'sw.js should precache data/regulators.js');
});
