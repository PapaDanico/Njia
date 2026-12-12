/* Njia — /after-kcse/ must stay a sourced, dated, catalogue-true page.
 *
 * It is read in the weeks after KCSE results, by people about to act on it.
 * Its failure modes: a fact with no source, a date read as this year's when it
 * is last year's, a grade count that has drifted from the catalogue, a link
 * into /help/ that no longer lands, and a phrase that promises what nobody can
 * promise (or invites a reader to compute cluster points KUCCPS says are wrong).
 */
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const { AFTER_KCSE } = require(path.join(root, 'data', 'after-kcse.js'));
const { COURSES } = require(path.join(root, 'data', 'courses.js'));
const PAGE = path.join(root, 'after-kcse', 'index.html');
const html = () => fs.readFileSync(PAGE, 'utf8');
const factIds = new Set(AFTER_KCSE.facts.map((x) => x.id));
const BUILD_DATE = process.env.NJIA_BUILD_DATE || new Date().toISOString().slice(0, 10);

const MONTH = /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
const sentences = (t) => t.split(/(?<=[.!?:])\s+(?=[A-Z“])/);
const allItems = () => AFTER_KCSE.sections.flatMap((s) => [...s.items, ...(s.after || [])]);

test('every fact carries its source, publisher, checked date and how it was read', () => {
  assert.ok(AFTER_KCSE.facts.length >= 15);
  assert.strictEqual(factIds.size, AFTER_KCSE.facts.length, 'fact ids are unique');
  for (const x of AFTER_KCSE.facts) {
    for (const k of ['text', 'source_name', 'publisher']) {
      assert.ok(typeof x[k] === 'string' && x[k].trim(), `${x.id}: ${k} is required`);
    }
    assert.match(x.source_url || '', /^https:\/\//, `${x.id}: source_url must be https`);
    assert.match(x.checked || '', /^\d{4}-\d{2}-\d{2}$/, `${x.id}: checked must be an ISO date`);
    assert.ok(['full', 'own_domain_summary', 'summary'].includes(x.read), `${x.id}: read is full, own_domain_summary or summary`);
    if (x.read === 'summary') assert.ok(x.corroborated_by, `${x.id}: a news-read fact must name a second outlet that agrees`);
    const age = (Date.parse(`${BUILD_DATE}T00:00:00Z`) - Date.parse(`${x.checked}T00:00:00Z`)) / 86400000;
    assert.ok(age <= 180, `${x.id} was checked ${x.checked}; re-read it from ${x.publisher}`);
  }
});

test('every fact is used once, every item resolves, and Njia text carries no figure or date', () => {
  const used = allItems().filter((it) => it.fact).map((it) => it.fact);
  for (const id of used) assert.ok(factIds.has(id), `item points at unknown fact ${id}`);
  assert.deepStrictEqual([...new Set(used)].sort(), [...factIds].sort(), 'every fact appears on the page, none twice');
  assert.strictEqual(used.length, new Set(used).size, 'no fact is used twice');
  for (const it of allItems()) {
    assert.ok(it.fact || it.njia, 'an item is a fact or Njia text');
    if (!it.njia) continue;
    const bare = it.njia.replace(/\]\([^)]+\)/g, ']');
    // A shilling amount, a large count, a percentage or a day-and-month is an
    // external fact, and belongs in `facts` with a source.
    assert.doesNotMatch(bare, /Ksh|\d{1,3},\d{3}|\d+\s?%|\b\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December)\b/,
      `Njia text states a figure or date without a source: ${bare.slice(0, 100)}`);
    for (const [, href] of it.njia.matchAll(/\]\(([^)]+)\)/g)) assert.ok(href.startsWith('/'), `Njia text links outside Njia: ${href}`);
  }
});

test('no date is presented without its year, and last year\'s dates are labelled as such', () => {
  const texts = [...AFTER_KCSE.facts.map((x) => [x.id, x.text]),
    ...allItems().filter((it) => it.njia).map((it) => ['njia', it.njia]),
    ...AFTER_KCSE.sections.filter((s) => s.intro).map((s) => [s.id, s.intro])];
  // Every month name must carry its year directly: "8 July 2026", "May and
  // June 2026", "16 to 22 May 2026". A year elsewhere in the sentence (such as
  // "2026/27") does not date the month.
  const M = MONTH.source.replace(/^\\b|\\b$/g, '');
  const dated = new RegExp(`${M}(?:(?:–| and | to )${M})? 20\\d\\d`, 'g');
  for (const [id, t] of texts) {
    for (const s of sentences(t)) {
      const left = s.replace(dated, '');
      assert.doesNotMatch(left, MONTH, `${id}: a month without its year: "${s}"`);
    }
  }
  for (const x of AFTER_KCSE.facts) {
    if (x.year) assert.ok(x.text.includes(String(x.year)), `${x.id}: claims cycle ${x.year} but the text does not name it`);
  }
  // Every last-year fact sits in the deadlines block under the orientation heading.
  const deadlines = AFTER_KCSE.sections.find((s) => s.id === 'deadlines');
  assert.match(deadlines.subhead, /last year/i);
  assert.match(deadlines.intro, /No date for this year/);
  const inBlock = new Set(deadlines.items.map((it) => it.fact));
  for (const x of AFTER_KCSE.facts.filter((y) => y.last_year)) {
    assert.ok(inBlock.has(x.id), `${x.id} is last year's date but is not under "Last year's dates"`);
  }
  for (const id of inBlock) assert.ok(AFTER_KCSE.facts.find((y) => y.id === id).last_year, `${id} is under last year's dates but not marked last_year`);
  const page = html();
  const block = page.slice(page.indexOf('id="deadlines"'), page.indexOf('id="paying"'));
  assert.match(block, /Last year(&rsquo;|’|')s dates, for orientation only/);
});

test('the grade table matches the catalogue, cell by cell, and links to real pages', () => {
  const order = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'E'];
  const rank = (g) => (g == null ? order.length : order.indexOf(g));
  const page = html();
  const rows = [...page.matchAll(/<tr data-grade="([^"]+)">([\s\S]*?)<\/tr>/g)];
  assert.strictEqual(rows.length, 7, 'seven grade rows, C+ down to E');
  const n = (s) => Number(s.replace(/,/g, ''));
  for (const [, g, body] of rows) {
    const open = COURSES.filter((c) => rank(g) <= rank(c.min_grade));
    const cells = [...body.matchAll(/<td data-l="([^"]+)" class="n">([\d,]+)<\/td>/g)].map((m) => [m[1], n(m[2])]);
    const want = [['All courses open', open.length],
      ...['degree', 'diploma', 'certificate', 'artisan'].map((l) => [l[0].toUpperCase() + l.slice(1), open.filter((c) => c.level === l).length])];
    assert.deepStrictEqual(cells, want, `${g}: table counts differ from data/courses.js`);
    const href = body.match(/<a href="([^"]+)">/)[1];
    assert.ok(fs.existsSync(path.join(root, href, 'index.html')), `${g}: ${href} does not exist`);
  }
  assert.ok(page.includes(`from ${COURSES.length.toLocaleString('en-GB')} listed courses`), 'caption names the catalogue size');
});

test('every /help/ anchor the page links to exists', () => {
  const help = fs.readFileSync(path.join(root, 'help', 'index.html'), 'utf8');
  const anchors = [...html().matchAll(/href="\/help\/#([^"]+)"/g)].map((m) => m[1]);
  assert.ok(anchors.length >= 8);
  for (const a of anchors) assert.ok(help.includes(`id="${a}"`), `/help/#${a} does not exist`);
});

test('no promises, no "research-backed", and no invitation to compute cluster points', () => {
  const texts = [html(), fs.readFileSync(path.join(root, 'data', 'after-kcse.js'), 'utf8'),
    fs.readFileSync(path.join(root, 'tools', 'build-after-kcse.mjs'), 'utf8')];
  for (const t of texts) {
    assert.doesNotMatch(t, /research[- ]backed|guarantee|calculate your cluster/i);
  }
  assert.match(html(), /does not offer a cluster calculator/);
});

test('every fact renders with its source inline', () => {
  const page = html();
  for (const x of AFTER_KCSE.facts) {
    const li = page.match(new RegExp(`<li class="fact" id="f-${x.id}">([\\s\\S]*?)</li>`));
    assert.ok(li, `${x.id} is not on the page`);
    assert.match(li[1], /<span class="cite">Source: <a href="https:\/\//, `${x.id}: no inline source`);
  }
  assert.doesNotMatch(page, /\]\(\//, 'an unconverted link reached the page');
});

test('the page carries the shell, canonical, og tags, favicons, a dated print header and focusable table regions', () => {
  const page = html();
  assert.match(page, /<link rel="canonical" href="https:\/\/njiacareerpathways\.work\/after-kcse\/">/);
  assert.match(page, /<meta property="og:image" content="[^"]+">/);
  assert.match(page, /<link rel="icon" href="\/favicon\.ico"/);
  assert.match(page, /<link rel="icon" href="\/icons\/icon-192x192\.png">/);
  assert.match(page, /class="site-header"/);
  assert.match(page, /class="site-footer"/);
  assert.match(page, /class="brief-head"[\s\S]*?\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December) \d{4}/);
  const tables = page.match(/<table/g) || [];
  const regions = page.match(/<div class="table-wrap" tabindex="0" role="region" aria-label="[^"]+">\s*<table/g) || [];
  assert.strictEqual(regions.length, tables.length);
});
