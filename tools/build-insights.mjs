/* Njia — /insights/: five short briefs on what the national authorities report.
 *
 * WHY THIS PAGE IS SEPARATE FROM /analysis/.
 *
 * /analysis/ measures Njia's own catalogue: what a learner using Njia can
 * find, county by county. This page measures Kenya, as KNEC, KUCCPS, KNBS and
 * the Ministry of Education report it. The two must never be confused, so the
 * page says so in its first screen and tests/insights.test.js requires the
 * sentence.
 *
 * EVERY FIGURE COMES FROM data/insights.js.
 *
 * Brief paragraphs carry {{stat_id}} placeholders, substituted here with the
 * formatted value from the stat record. Nothing numeric is typed into this
 * template, so a stale figure can only live in one place.
 *
 * Owns insights/ and nothing else. The sitemap, llms.txt and the site shell
 * belong to their own generators and must list /insights/ themselves.
 *
 * RUN:  node tools/build-insights.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { siteHeader, siteFooter, SITE_SHELL_CSS } from './site-shell.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(root, '/'));
const { INSIGHTS, formatInsightStat } = require('./data/insights.js');

const SITE = 'https://njiacareerpathways.work';
const OUT = path.join(root, 'insights');

/* Pinned to NJIA_BUILD_DATE so a regenerate-and-diff stays byte-identical. */
const BUILD_DATE = process.env.NJIA_BUILD_DATE || new Date().toISOString().slice(0, 10);
const dateLabel = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
});
const BUILD_DATE_LABEL = dateLabel(BUILD_DATE);

/* The sentence that keeps this page from being read as a catalogue finding.
   tests/insights.test.js requires it verbatim. */
export const SCOPE_SENTENCE = 'The figures on this page describe Kenya as reported by the named authorities, not Njia’s catalogue. Njia’s own catalogue figures are on';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const statById = new Map(INSIGHTS.stats.map((s) => [s.id, s]));

function fillStats(text, briefId) {
  return esc(text).replace(/\{\{([a-z0-9_]+)\}\}/g, (m, id) => {
    const s = statById.get(id);
    if (!s) throw new Error(`brief ${briefId}: unknown stat {{${id}}}`);
    return `<strong class="fig-inline">${esc(formatInsightStat(s))}</strong>`;
  });
}

/* One internal link per "choosing now" paragraph, written [text](/path). Only
   site-relative paths are allowed: these point into Njia, never out of it. */
function fillLink(text, briefId) {
  return esc(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, label, href) => {
    if (!href.startsWith('/')) throw new Error(`brief ${briefId}: link must be site-relative, got ${href}`);
    return `<a href="${href}">${label}</a>`;
  });
}

const OG_IMAGE = (() => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const m = html.match(/<meta property="og:image" content="([^"]+)"/);
  if (!m) throw new Error('index.html has no og:image — run tools/build-og-image.mjs first');
  return m[1];
})();

/* Inlined, as on /analysis/, because browsers drop external images from print. */
const BRAND_MARK = fs.readFileSync(path.join(root, 'icons', 'logo-mark.svg'), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').trim();

const publishers = [...new Set(INSIGHTS.stats.map((s) => s.publisher))];

function sourcesFor(brief) {
  const seen = new Map();
  for (const id of brief.stat_ids) {
    const s = statById.get(id);
    if (!s) throw new Error(`brief ${brief.id}: stat_ids names unknown stat ${id}`);
    const key = `${s.source_name}|${s.source_url}`;
    if (!seen.has(key)) seen.set(key, s);
  }
  return [...seen.values()].map((s) => `<li><a href="${esc(s.source_url)}">${esc(s.source_name)}</a>, ${esc(s.publisher)}${s.read === 'summary' ? ' (read through news reports)' : ''}.</li>`).join('\n      ');
}

const briefHtml = (b) => `<article class="brief" id="${esc(b.id)}" aria-labelledby="${esc(b.id)}-h">
  <h2 id="${esc(b.id)}-h">${esc(b.title)}</h2>
  <p class="dek">${esc(b.dek)}</p>
  ${b.paragraphs.map((p) => `<p>${fillStats(p, b.id)}</p>`).join('\n  ')}
  <h3>What this means if you are choosing now</h3>
  <p class="now">${fillLink(b.choosing_now, b.id)}</p>
  <details class="notes">
    <summary>Caveats and sources</summary>
    <ul>
      ${b.caveats.map((c) => `<li>${esc(c)}</li>`).join('\n      ')}
    </ul>
    <p class="src-head">Sources</p>
    <ul>
      ${sourcesFor(b)}
    </ul>
  </details>
</article>`;

const statRow = (s) => `<tr>
  <td class="n">${esc(formatInsightStat(s))}</td>
  <td>${esc(s.label)}</td>
  <td data-l="Period">${esc(s.period)}</td>
  <td data-l="Publisher"><a href="${esc(s.source_url)}">${esc(s.publisher)}</a></td>
  <td data-l="Read">${s.read === 'full' ? 'Read in full' : `News reports, agreeing: ${esc(s.corroborated_by)}`}</td>
  <td data-l="Checked">${esc(dateLabel(s.checked))}</td>
</tr>`;

const description = `Five short briefs on Kenyan education, funding and jobs, built only on figures published by ${publishers.length} national authorities. What the numbers mean if you are choosing a course now.`;

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Insights — what the national figures say | Njia</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}/insights/">
<meta property="og:title" content="Insights — what the national figures say">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:url" content="${SITE}/insights/">
<meta property="og:type" content="article">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/svg+xml" href="/icons/logo-mark.svg">
<link rel="icon" href="/icons/icon-192x192.png">
<link rel="stylesheet" href="/css/styles.css">
<style>${SITE_SHELL_CSS}
  body { max-width: min(110rem, 100%); margin: 0 auto; padding: 1.5rem clamp(1rem, 2.5vw, 2.25rem) 4rem; }
  p { margin: 0 0 .9rem; }
  main p, main li, .dek { max-width: var(--prose-max, 68ch); }
  h1 { margin: .3rem 0 .6rem; }
  h2 { margin: 0 0 .4rem; }
  h3 { margin: 1.2rem 0 .4rem; font-size: var(--fs-lg, .9375rem); text-transform: uppercase; letter-spacing: .04em; }
  ul { margin: 0 0 .9rem; padding-left: 1.3rem; }
  li { list-style: disc; margin-bottom: .45rem; }
  .lede { font-size: 1.08rem; }
  .brief-head { display: flex; align-items: center; gap: .75rem; padding-bottom: .8rem;
                margin-bottom: 1.2rem; border-bottom: 2px solid var(--border); }
  .brief-mark svg { width: 2.4rem; height: 2.4rem; display: block; }
  .brief-word { font-weight: 800; font-size: 1.15rem; }
  .brief-tag { font-size: var(--fs-sm, .8125rem); color: var(--text-muted); }
  .brief-meta { margin-left: auto; text-align: right; font-size: var(--fs-sm, .8125rem); color: var(--text-muted); }
  @media screen { .brief-head { display: none; } }
  .limit { border-left: 4px solid var(--primary, #8B2500); background: rgba(139,37,0,.06);
           padding: .9rem 1.1rem; margin: 1.2rem 0 1.6rem; border-radius: 0 .5rem .5rem 0; }
  .limit p:last-child { margin-bottom: 0; }
  .toc li { list-style: decimal; }
  .brief { border-top: 1px solid var(--border); padding-top: 1.6rem; margin-top: 2rem; }
  .dek { font-size: 1.05rem; color: var(--text-secondary); margin-bottom: 1.1rem; }
  .fig-inline { font-variant-numeric: tabular-nums; white-space: nowrap; }
  .now { font-weight: 500; }
  .notes { margin: 1rem 0 0; max-width: var(--prose-max, 68ch); }
  .notes summary { cursor: pointer; min-height: 44px; display: flex; align-items: center; font-weight: 700; }
  .notes ul, .notes p { font-size: var(--fs-md, .875rem); }
  .src-head { font-weight: 700; margin-top: .6rem; }
  .table-wrap { overflow-x: auto; margin: 1rem 0; }
  table { width: 100%; border-collapse: collapse; font-size: var(--fs-md, .875rem); }
  th, td { text-align: left; padding: .45rem .7rem .45rem 0; border-bottom: 1px solid var(--border); vertical-align: top; }
  thead th { font-size: var(--fs-xs, .75rem); text-transform: uppercase; letter-spacing: .03em; }
  .n { font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 700; }
  /* Below 48rem the table becomes labelled rows rather than six columns a
     phone would scroll sideways through. */
  @media (max-width: 47.99rem) {
    table.stack thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
    table.stack, table.stack tbody, table.stack tr, table.stack td { display: block; width: 100%; }
    table.stack tr { border-bottom: 1px solid var(--border); padding: .5rem 0; }
    table.stack td { border: 0; padding: .1rem 0; }
    table.stack td[data-l]::before { content: attr(data-l) ': '; font-weight: 700; }
  }
  @media print {
    .notes { display: block; }
    .notes summary { display: none; }
    .table-wrap { overflow-x: visible; }
    table { font-size: 8pt; }
    a { color: inherit; }
    .brief { break-inside: avoid-page; }
  }
</style>
</head>
<body>
${siteHeader()}
<main id="main">

<div class="brief-head">
  <div class="brief-mark">${BRAND_MARK}</div>
  <div>
    <div class="brief-word">Njia</div>
    <div class="brief-tag">Free, independent career pathways for Kenya</div>
  </div>
  <div class="brief-meta">
    <strong>Insights</strong><br>
    ${INSIGHTS.briefs.length} briefs &middot; ${INSIGHTS.stats.length} figures<br>
    ${BUILD_DATE_LABEL} &middot; njiacareerpathways.work
  </div>
</div>

<h1>Insights</h1>

<p class="lede">Five short briefs on what the national figures say about leaving
school in Kenya, and what each means if you are choosing a course now.</p>

<div class="limit">
  <p><strong>${esc(SCOPE_SENTENCE)} <a href="/analysis/">/analysis/</a>.</strong></p>
  <p>Every figure here was read in the publisher&rsquo;s own document, or
  reported by two independent outlets that agree to the digit. Where sources
  disagree, the page says so. The named authorities are ${publishers.map(esc).join('; ')}.</p>
</div>

<nav aria-label="Briefs on this page">
<ol class="toc">
${INSIGHTS.briefs.map((b) => `  <li><a href="#${esc(b.id)}">${esc(b.title)}</a></li>`).join('\n')}
  <li><a href="#cannot-tell">What we cannot tell you yet</a></li>
  <li><a href="#figures">Every figure on this page</a></li>
</ol>
</nav>

${INSIGHTS.briefs.map(briefHtml).join('\n\n')}

<section class="brief" id="cannot-tell" aria-labelledby="cannot-tell-h">
  <h2 id="cannot-tell-h">What we cannot tell you yet</h2>
  <p>These are questions readers ask that no published source can answer
  yet. Njia leaves them blank rather than fill them with an estimate.</p>
  <ul>
    ${INSIGHTS.cannot_tell_yet.map((t) => `<li>${esc(t)}</li>`).join('\n    ')}
  </ul>
</section>

<section class="brief" id="figures" aria-labelledby="figures-h">
  <h2 id="figures-h">Every figure on this page</h2>
  <p>Each figure with its period, publisher, how it was read and when it was
  last checked. A figure is re-read before it is 180 days old.</p>
  <div class="table-wrap" tabindex="0" role="region" aria-label="Every figure on this page, scrollable">
  <table class="stack">
    <caption class="visually-hidden">${INSIGHTS.stats.length} national figures with period, publisher, how each was read and the date it was checked.</caption>
    <thead><tr><th scope="col">Figure</th><th scope="col">What it counts</th><th scope="col">Period</th><th scope="col">Publisher</th><th scope="col">How it was read</th><th scope="col">Checked</th></tr></thead>
    <tbody>
${INSIGHTS.stats.map(statRow).join('\n')}
    </tbody>
  </table>
  </div>
</section>

</main>
${siteFooter(BUILD_DATE_LABEL)}
</body>
</html>
`;

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), page);
console.log(`wrote insights/index.html  ${INSIGHTS.briefs.length} briefs, ${INSIGHTS.stats.length} figures`);
