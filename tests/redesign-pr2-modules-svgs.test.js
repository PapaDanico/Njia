'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('PR2: Home page includes Quick-Entry Course Finder and Returning-Learner Personal Hub', () => {
  const appJs = read('js/app.js');
  assert.match(appJs, /function submitHeroFinder\(event\)/, 'submitHeroFinder handler missing');
  assert.match(appJs, /function renderPersonalHubCard\(\)/, 'renderPersonalHubCard helper missing');
  assert.match(appJs, /class="hero-finder"/, 'hero-finder form missing in home hero');
  assert.match(appJs, /id="hero-finder-grade"/, 'grade select missing in hero-finder');
  assert.match(appJs, /id="hero-finder-query"/, 'query input missing in hero-finder');
  assert.match(appJs, /personal-hub-card/, 'personal-hub-card markup missing');
});

test('PR2: Decide exposes native <dialog> mobile filter sheet and tier-accented course cards', () => {
  const decideJs = read('js/decide.js');
  assert.match(decideJs, /sheet\.id = 'decide-filter-sheet'/, 'decide-filter-sheet dialog missing');
  assert.match(decideJs, /sheet\.className = 'njia-sheet'/, 'njia-sheet class missing on dialog');
  assert.match(decideJs, /function openDecideFilterSheet\(\)/, 'openDecideFilterSheet missing');
  assert.match(decideJs, /function applyDecideFilterSheet\(event\)/, 'applyDecideFilterSheet missing');
  assert.match(decideJs, /data-level="\$\{escapeHtml\(course\.level\)\}"/, 'course-card data-level attribute missing');
  assert.ok(!/\bpathway\b/i.test(decideJs), 'js/decide.js must not introduce pathway vocabulary');
});

test('PR2: Static /counties/ and /analysis/ embed clickable 47-county Kenya SVG provision map', () => {
  for (const rel of ['counties/index.html', 'analysis/index.html']) {
    const html = read(rel);
    assert.match(html, /class="svg-plate"/, `${rel} missing .svg-plate wrapper`);
    const countyLinks = html.match(/<a href="\/counties\/[a-z-]+\/"/g) || [];
    assert.ok(countyLinks.length >= 47, `${rel} should link all 47 counties in the SVG map (got ${countyLinks.length})`);
    assert.match(html, /svg-plate-legend/, `${rel} missing map legend`);
  }
});

test('PR2: Static /pathways/ embeds Kenyan Post-Secondary Education Ladder SVG exhibit', () => {
  const html = read('pathways/index.html');
  assert.match(html, /class="svg-plate"/, 'pathways/index.html missing .svg-plate');
  assert.match(html, /Kenya National Qualifications Framework/, 'pathways SVG aria-label/content missing');
  assert.match(html, /KNQF 7/, 'KNQF 7 step missing in ladder SVG');
  assert.match(html, /KNQF 3/, 'KNQF 3 step missing in ladder SVG');
});
