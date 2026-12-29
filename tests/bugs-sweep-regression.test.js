/* Regression tests for the Njia bugs sweep & UI/UX upgrade.
 * Run with `node --test tests/*.test.js`.
 */
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

function makeBrowserStub() {
  const noop = () => {};
  const stubEl = new Proxy({}, {
    get: (_, prop) => (prop === 'classList' ? { add: noop, remove: noop, toggle: noop, contains: () => false }
      : prop === 'style' ? {}
      : prop === 'dataset' ? {}
      : prop === 'isConnected' ? true
      : typeof prop === 'string' && prop.startsWith('set') ? noop
      : noop),
    set: () => true
  });
  const store = new Map();
  const ctx = vm.createContext({
    console: { ...console, warn: noop, error: noop },
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k)
    },
    document: {
      getElementById: () => stubEl,
      querySelector: () => stubEl,
      querySelectorAll: () => [],
      addEventListener: noop,
      dispatchEvent: noop,
      documentElement: stubEl,
      head: stubEl,
      body: stubEl,
      createElement: () => stubEl
    },
    window: {
      location: { hash: '', pathname: '/', search: '' },
      matchMedia: () => ({ matches: false, addEventListener: noop, addListener: noop }),
      addEventListener: noop,
      scrollTo: noop
    },
    history: { pushState: noop, replaceState: noop },
    navigator: { serviceWorker: { register: () => Promise.resolve(), addEventListener: noop } },
    CustomEvent: class { constructor(type, init) { this.type = type; Object.assign(this, init); } },
    setTimeout: noop,
    clearTimeout: noop,
    requestAnimationFrame: noop,
    matchMedia: () => ({ matches: false, addEventListener: noop, addListener: noop })
  });
  ctx.globalThis = ctx;
  return ctx;
}

test('every cluster in data/questions.js has Connect archetypes/roles and Design prototype suggestions', () => {
  const ctx = makeBrowserStub();
  vm.runInContext(read('data/questions.js'), ctx, { filename: 'data/questions.js' });
  vm.runInContext(read('js/app.js'), ctx, { filename: 'js/app.js' });
  vm.runInContext(read('js/connect.js'), ctx, { filename: 'js/connect.js' });
  vm.runInContext(read('js/design.js'), ctx, { filename: 'js/design.js' });

  const clusterIds = vm.runInContext('Object.keys(CLUSTERS)', ctx);
  assert.ok(clusterIds.includes('maker'), 'maker cluster should exist in CLUSTERS');
  for (const id of clusterIds) {
    assert.ok(vm.runInContext(`Array.isArray(MENTOR_ARCHETYPES[${JSON.stringify(id)}]) && MENTOR_ARCHETYPES[${JSON.stringify(id)}].length > 0`, ctx),
      `connect.js MENTOR_ARCHETYPES missing ${id}`);
    assert.ok(vm.runInContext(`Array.isArray(MENTOR_ROLES[${JSON.stringify(id)}]) && MENTOR_ROLES[${JSON.stringify(id)}].length > 0`, ctx),
      `connect.js MENTOR_ROLES missing ${id}`);
    assert.ok(vm.runInContext(`Boolean(PROTOTYPE_SUGGESTIONS[${JSON.stringify(id)}])`, ctx),
      `design.js PROTOTYPE_SUGGESTIONS missing ${id}`);
  }
});

test('Discover countDoneOkrs() works cleanly before js/track.js loads', () => {
  const ctx = makeBrowserStub();
  vm.runInContext(read('data/questions.js'), ctx, { filename: 'data/questions.js' });
  vm.runInContext(read('js/app.js'), ctx, { filename: 'js/app.js' });
  vm.runInContext(read('js/discover.js'), ctx, { filename: 'js/discover.js' });

  assert.equal(vm.runInContext('typeof okrStatus', ctx), 'undefined');
  vm.runInContext(`
    AppState.okrs = [
      { id: '1', title: 'Done goal', keyResults: [{ text: 'a', done: true }, { text: 'b', done: true }] },
      { id: '2', title: 'Open goal', keyResults: [{ text: 'a', done: true }, { text: 'b', done: false }] },
      { id: '3', title: 'Empty goal', keyResults: [] }
    ];
  `, ctx);
  assert.equal(vm.runInContext('countDoneOkrs()', ctx), 1);
});

test('backup import uses restoreStateFromObject() to merge nested containers and normalize state', () => {
  const indexHtml = read('index.html');
  assert.match(indexHtml, /AppState\s*=\s*restoreStateFromObject\(parsed\)/);

  const ctx = makeBrowserStub();
  vm.runInContext(read('js/app.js'), ctx, { filename: 'js/app.js' });
  const restored = JSON.parse(JSON.stringify(vm.runInContext(`
    restoreStateFromObject({
      questionnaire: { completed: true },
      decideFilters: { county: 'Nairobi' },
      applications: [{ id: 'a1', courseId: 'c1' }],
      odysseyPlans: [{ id: 'life1', years: ['Year 1'] }]
    })
  `, ctx)));

  assert.equal(restored.decideFilters.county, 'Nairobi');
  assert.equal(restored.decideFilters.cluster, 'all');
  assert.equal(restored.decideFilters.sortBy, 'match');
  assert.deepEqual(restored.applications[0].steps, []);
  assert.equal(restored.odysseyPlans[0].years.length, 5);
});

test('Decide clearDecideFilters() clears explicit and Discover-inherited grade and startApplicationForCourse() targets applications tab', () => {
  const ctx = makeBrowserStub();
  vm.runInContext(read('data/questions.js'), ctx, { filename: 'data/questions.js' });
  vm.runInContext(read('data/institutions.js'), ctx, { filename: 'data/institutions.js' });
  vm.runInContext(read('data/courses.js'), ctx, { filename: 'data/courses.js' });
  vm.runInContext(read('data/funding.js'), ctx, { filename: 'data/funding.js' });
  vm.runInContext(read('js/app.js'), ctx, { filename: 'js/app.js' });
  vm.runInContext(read('js/decide.js'), ctx, { filename: 'js/decide.js' });

  vm.runInContext(`
    AppState.questionnaire.results = { constraints: { grade: 'C' } };
    AppState.decideFilters.county = 'Nairobi';
    AppState.decideFilters.ownership = 'public';
    AppState.decideFilters.budgetMax = 200000;
  `, ctx);
  assert.equal(vm.runInContext('getEffectiveGrade()', ctx), 'C', 'should inherit grade before clear');
  vm.runInContext('clearDecideFilters()', ctx);
  assert.equal(vm.runInContext('getEffectiveGrade()', ctx), null);
  assert.equal(vm.runInContext('countActiveDecideFilters()', ctx), 0);

  vm.runInContext(`
    window.renderTrackPage = () => {};
    AppState.viewFilters.trackActiveTab = 'okrs';
    startApplicationForCourse(COURSES[0].id);
  `, ctx);
  assert.equal(vm.runInContext('AppState.viewFilters.trackActiveTab', ctx), 'applications');
});

test('/help/#scfm link in Decide has a matching id="scfm" target in help/index.html and js/help.js', () => {
  assert.match(read('help/index.html'), /id="scfm"/);
  assert.match(read('js/help.js'), /id="scfm"/);
});

test('THEME_COLORS.dark matches dark --bg, CSS has no undefined var(--text), and print hides SPA chrome', () => {
  const appJs = read('js/app.js');
  const css = read('css/styles.css');
  const darkBlockStart = css.indexOf(':root[data-theme="dark"]');
  const darkBg = css.slice(darkBlockStart, darkBlockStart + 800).match(/--bg:\s*(#[0-9a-fA-F]+)/)?.[1];
  assert.ok(darkBg, 'could not locate dark --bg');
  assert.ok(appJs.toLowerCase().includes(`dark: '${darkBg.toLowerCase()}'`),
    `THEME_COLORS.dark in js/app.js must match ${darkBg}`);

  assert.doesNotMatch(css, /var\(--text\)/, 'undefined var(--text) found in css/styles.css');
  assert.doesNotMatch(css, /\.report-date\s*\{[^}]*#a5a29a/i, 'low-contrast #a5a29a returned on .report-date');

  const printBlock = css.slice(css.indexOf('@media print'));
  assert.match(printBlock, /\.identity-bar/);
  assert.match(printBlock, /\.landing-footer/);
  assert.match(printBlock, /\.skip-link/);
});

test('modal overlay starts aria-hidden and Service Worker offline fallback uses Response.error() and root-only shell fallback', () => {
  const indexHtml = read('index.html');
  assert.match(indexHtml, /id="modal-overlay"[^>]*aria-hidden="true"/);

  const sw = read('sw.js');
  assert.doesNotMatch(sw, /return undefined;/);
  assert.match(sw, /Response\.error\(\)/);
  assert.match(sw, /pathname === '\/'/);
});

test('js/help.js copy matches seven-cluster and null-outcomes provenance rules', () => {
  const helpJs = read('js/help.js');
  assert.doesNotMatch(helpJs, /six-cluster spread/i);
  assert.doesNotMatch(helpJs, /one of six career families/i);
  assert.doesNotMatch(helpJs, /Employment rates and salaries[^]*?They are illustrative at present/);
});
