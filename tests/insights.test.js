/* Njia — /insights/ must stay a page about Kenya's published figures, sourced.
 *
 * The page sets national figures (KNEC, KUCCPS, KNBS, the Ministry) beside
 * practical advice. Its failure modes are the ones this project guards
 * everywhere else: a figure with no source, a figure gone stale, a brief
 * quoting a number that is not in the data, and a reader taking a national
 * figure for a claim about Njia's catalogue. Each has a guard below.
 */
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const { INSIGHTS, formatInsightStat } = require(path.join(root, 'data', 'insights.js'));
const PAGE = path.join(root, 'insights', 'index.html');
const html = () => fs.readFileSync(PAGE, 'utf8');

const statIds = new Set(INSIGHTS.stats.map((s) => s.id));
const BUILD_DATE = process.env.NJIA_BUILD_DATE || new Date().toISOString().slice(0, 10);
const MAX_AGE_DAYS = 180;

test('every stat carries its source, publisher, period and checked date', () => {
  assert.ok(INSIGHTS.stats.length > 0);
  assert.strictEqual(statIds.size, INSIGHTS.stats.length, 'stat ids are unique');
  for (const s of INSIGHTS.stats) {
    assert.ok(typeof s.value === 'number' && Number.isFinite(s.value), `${s.id}: numeric value`);
    for (const f of ['unit', 'label', 'period', 'source_name', 'publisher']) {
      assert.ok(typeof s[f] === 'string' && s[f].trim(), `${s.id}: ${f} is required`);
    }
    assert.match(s.source_url || '', /^https:\/\//, `${s.id}: source_url must be an https URL`);
    assert.match(s.checked || '', /^\d{4}-\d{2}-\d{2}$/, `${s.id}: checked must be an ISO date`);
    assert.ok(['full', 'summary'].includes(s.read), `${s.id}: read must be 'full' or 'summary'`);
    assert.ok(s.corroborated_by === null || (typeof s.corroborated_by === 'string' && s.corroborated_by.trim()),
      `${s.id}: corroborated_by is a string or null`);
    // A figure read only through news reports stands on a second outlet.
    if (s.read === 'summary') {
      assert.ok(s.corroborated_by, `${s.id}: a summary-read figure must name a corroborating outlet`);
    }
  }
});

test('no stat is older than 180 days by its checked date', () => {
  const now = Date.parse(`${BUILD_DATE}T00:00:00Z`);
  for (const s of INSIGHTS.stats) {
    const age = (now - Date.parse(`${s.checked}T00:00:00Z`)) / 86400000;
    assert.ok(age <= MAX_AGE_DAYS,
      `${s.id} was checked ${s.checked}, ${Math.round(age)} days before ${BUILD_DATE}; re-read it from ${s.publisher}`);
  }
});

test('every brief stands on stats that exist, and quotes only those', () => {
  assert.strictEqual(INSIGHTS.briefs.length, 5);
  for (const b of INSIGHTS.briefs) {
    for (const f of ['id', 'title', 'dek', 'choosing_now']) assert.ok(b[f], `${b.id}: ${f} is required`);
    assert.ok(Array.isArray(b.paragraphs) && b.paragraphs.length, `${b.id}: paragraphs`);
    assert.ok(Array.isArray(b.caveats) && b.caveats.length, `${b.id}: caveats`);
    assert.ok(b.stat_ids.length, `${b.id}: stat_ids`);
    for (const id of b.stat_ids) assert.ok(statIds.has(id), `${b.id}: stat_ids names unknown stat ${id}`);
    const used = new Set();
    for (const p of b.paragraphs) {
      for (const [, id] of p.matchAll(/\{\{([a-z0-9_]+)\}\}/g)) {
        assert.ok(b.stat_ids.includes(id), `${b.id}: paragraph uses {{${id}}} not listed in stat_ids`);
        used.add(id);
      }
      // A figure typed into prose bypasses the stat record. Years and small
      // counts ("three", "2029") are fine; thousands and percentages are not.
      const bare = p.replace(/\{\{[a-z0-9_]+\}\}/g, '');
      assert.doesNotMatch(bare, /\d{1,3},\d{3}|\d+(\.\d+)?\s?%|\d+(\.\d+)? (million|billion)/,
        `${b.id}: a figure is typed into the paragraph instead of a {{stat}}: ${bare.slice(0, 120)}`);
    }
    for (const id of b.stat_ids) assert.ok(used.has(id), `${b.id}: ${id} is in stat_ids but never quoted`);
    assert.match(b.choosing_now, /\]\(\/(grades|help|analysis|pathways)\//, `${b.id}: choosing_now links into a Njia page`);
    const words = [...b.paragraphs, b.choosing_now].join(' ').split(/\s+/).length;
    assert.ok(words >= 150 && words <= 300, `${b.id}: ${words} words, expected 150-300`);
  }
});

test('the generated page shows every stat value as rendered', () => {
  const page = html();
  for (const s of INSIGHTS.stats) {
    assert.ok(page.includes(formatInsightStat(s)), `${s.id}: "${formatInsightStat(s)}" not found on /insights/`);
  }
  assert.doesNotMatch(page, /\{\{|\}\}/, 'an unfilled placeholder reached the page');
  for (const b of INSIGHTS.briefs) {
    assert.ok(page.includes(`id="${b.id}"`), `brief ${b.id} missing from the page`);
  }
  assert.match(page, /What this means if you are choosing now/);
  assert.match(page, /What we cannot tell you yet/);
});

test('the page says the figures describe Kenya, and points to /analysis/ for the catalogue', () => {
  const page = html();
  assert.match(page,
    /The figures on this page describe Kenya as reported by the named authorities, not Njia(&rsquo;|’|')s catalogue\. Njia(&rsquo;|’|')s own catalogue figures are on <a href="\/analysis\/">/);
});

test('no research-backed or validated claims', () => {
  const texts = [html(), fs.readFileSync(path.join(root, 'data', 'insights.js'), 'utf8')];
  for (const t of texts) {
    assert.doesNotMatch(t, /research[- ]backed|evidence[- ]based|\bvalidated\b|scientifically/i);
  }
});

test('the figures table is a focusable, labelled scroll region', () => {
  const page = html();
  const tables = page.match(/<table/g) || [];
  const regions = page.match(/<div class="table-wrap" tabindex="0" role="region" aria-label="[^"]+">\s*<table/g) || [];
  assert.ok(tables.length >= 1);
  assert.strictEqual(regions.length, tables.length, 'every table sits in a tabindex="0" role="region" wrapper with an aria-label');
});

test('the page carries the shell, canonical, og tags, favicon set and a dated print header', () => {
  const page = html();
  assert.match(page, /<link rel="canonical" href="https:\/\/njiacareerpathways\.work\/insights\/">/);
  assert.match(page, /<meta property="og:image" content="[^"]+">/);
  assert.match(page, /<link rel="icon" href="\/favicon\.ico"/);
  assert.match(page, /<link rel="icon" href="\/icons\/icon-192x192\.png">/);
  assert.match(page, /class="site-header"/);
  assert.match(page, /class="site-footer"/);
  assert.match(page, /class="brief-head"[\s\S]*?\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December) \d{4}/);
});
