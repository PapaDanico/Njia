/* Njia — /after-kcse/: "Got your KCSE results? What to do next".
 *
 * For a school-leaver or a parent in the weeks after results day, on a cheap
 * phone. Seven short sections: the first 48 hours, what your grade opens,
 * the next deadlines, paying for it, if you were not placed, scams, and where
 * to check everything.
 *
 * EVERY EXTERNAL FACT COMES FROM data/after-kcse.js, rendered with its source
 * inline. Njia's own advice in that file carries no figure and no date.
 *
 * THE GRADE TABLE IS COUNTED FROM data/courses.js, with the same rule the
 * grade pages use (a learner qualifies when their grade is at or above the
 * course minimum; a course with no minimum is open entry). Nothing numeric
 * about the catalogue is typed here, and tests/after-kcse.test.js recomputes
 * every cell.
 *
 * Owns after-kcse/ and nothing else. The sitemap, llms.txt and the site shell
 * belong to their own generators and must list /after-kcse/ themselves.
 *
 * RUN:  node tools/build-after-kcse.mjs   (before build-static-pages.mjs)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { siteHeader, siteFooter, SITE_SHELL_CSS } from './site-shell.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(root, '/'));
const { AFTER_KCSE } = require('./data/after-kcse.js');
const { COURSES } = require('./data/courses.js');

const SITE = 'https://njiacareerpathways.work';
const OUT = path.join(root, 'after-kcse');

const BUILD_DATE = process.env.NJIA_BUILD_DATE || new Date().toISOString().slice(0, 10);
const dateLabel = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
});
const BUILD_DATE_LABEL = dateLabel(BUILD_DATE);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (n) => Number(n).toLocaleString('en-GB');

/* Same order and rule as tools/build-static-pages.mjs. */
const GRADE_ORDER = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'E'];
const rank = (g) => (g == null ? GRADE_ORDER.length : GRADE_ORDER.indexOf(g));
const openAt = (grade) => COURSES.filter((c) => rank(grade) <= rank(c.min_grade));

/* The grade pages exist only where a grade narrows the catalogue (85% cut in
   build-static-pages.mjs). C+ has no page of its own, so it links to the
   grade index; the test checks every link resolves. */
const GRADE_ROWS = [
  { grade: 'C+', phrase: 'C+ and above', href: '/grades/' },
  { grade: 'C', phrase: 'C plain', href: '/grades/c-plain/' },
  { grade: 'C-', phrase: 'C-', href: '/grades/c-minus/' },
  { grade: 'D+', phrase: 'D+', href: '/grades/d-plus/' },
  { grade: 'D', phrase: 'D plain', href: '/grades/d-plain/' },
  { grade: 'D-', phrase: 'D-', href: '/grades/d-minus/' },
  { grade: 'E', phrase: 'E', href: '/grades/e/' }
];
const LEVELS = ['degree', 'diploma', 'certificate', 'artisan'];

const factById = new Map(AFTER_KCSE.facts.map((x) => [x.id, x]));

function fillLinks(text, where) {
  return esc(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, label, href) => {
    if (!href.startsWith('/')) throw new Error(`${where}: Njia text may only link inside Njia, got ${href}`);
    return `<a href="${href}">${label}</a>`;
  });
}

function cite(x) {
  const how = x.read === 'summary'
    ? ` (news report; also reported by ${esc(x.corroborated_by)})`
    : x.read === 'own_domain_summary'
      ? ` (publisher’s own page${x.corroborated_by ? `; also reported by ${esc(x.corroborated_by)}` : ''})`
      : '';
  return `<span class="cite">Source: <a href="${esc(x.source_url)}">${esc(x.publisher)}</a>, ${esc(x.source_name)}${how}. Checked ${esc(dateLabel(x.checked))}.</span>`;
}

function item(it, where) {
  if (it.fact) {
    const x = factById.get(it.fact);
    if (!x) throw new Error(`${where}: unknown fact ${it.fact}`);
    return `<li class="fact" id="f-${esc(x.id)}">${esc(x.text)} ${cite(x)}</li>`;
  }
  if (it.njia) return `<li class="njia">${fillLinks(it.njia, where)}</li>`;
  throw new Error(`${where}: an item needs fact or njia`);
}
const list = (items, where) => `<ul class="steps">
    ${items.map((it) => item(it, where)).join('\n    ')}
  </ul>`;

function gradeTable() {
  const rows = GRADE_ROWS.map((r) => {
    const open = openAt(r.grade);
    const cells = LEVELS.map((l) => `<td data-l="${l[0].toUpperCase() + l.slice(1)}" class="n">${num(open.filter((c) => c.level === l).length)}</td>`).join('');
    return `<tr data-grade="${esc(r.grade)}">
      <th scope="row">${esc(r.phrase)}</th>
      <td data-l="All courses open" class="n">${num(open.length)}</td>
      ${cells}
      <td data-l="List"><a href="${r.href}">${r.grade === 'C+' ? 'All grade pages' : `Courses open to ${esc(r.phrase)}`}</a></td>
    </tr>`;
  }).join('\n    ');
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Courses open at each KCSE grade, scrollable">
  <table class="stack">
    <caption>Courses in Njia’s catalogue open to each KCSE mean grade, counted on ${esc(BUILD_DATE_LABEL)} from ${num(COURSES.length)} listed courses. Subject requirements apply on top.</caption>
    <thead><tr><th scope="col">Your mean grade</th><th scope="col">All courses open</th><th scope="col">Degree</th><th scope="col">Diploma</th><th scope="col">Certificate</th><th scope="col">Artisan</th><th scope="col">See the list</th></tr></thead>
    <tbody>
    ${rows}
    </tbody>
  </table>
  </div>
  <p class="small">These counts describe what Njia has listed, not everything that exists in Kenya. A course open to your grade can still ask for particular subject grades, and a cut-off can sit well above the minimum.</p>`;
}

function section(s, i) {
  const where = `section ${s.id}`;
  let body = '';
  if (s.intro) body += `<p class="lede-s">${fillLinks(s.intro, where)}</p>\n  `;
  if (s.subhead) body += `<h3>${esc(s.subhead)}</h3>\n  `;
  if (s.id === 'grade') {
    body += gradeTable() + '\n  ' + list(s.items, where);
  } else {
    body += list(s.items, where);
  }
  if (s.after) body += `\n  <h3>How the application works</h3>\n  ${list(s.after, where)}`;
  return `<section class="part" id="${esc(s.id)}" aria-labelledby="${esc(s.id)}-h">
  <h2 id="${esc(s.id)}-h"><span class="num">${i + 1}.</span> ${esc(s.title)}</h2>
  ${body}
</section>`;
}

const OG_IMAGE = (() => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const m = html.match(/<meta property="og:image" content="([^"]+)"/);
  if (!m) throw new Error('index.html has no og:image — run tools/build-og-image.mjs first');
  return m[1];
})();

const BRAND_MARK = fs.readFileSync(path.join(root, 'icons', 'logo-mark.svg'), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').trim();

const TITLE = 'Got your KCSE results? What to do next';
const description = 'What to do in the weeks after KCSE results: checking your result, what your grade opens, the KUCCPS steps, HEF funding, routes if you are not placed, and scams to avoid. Every fact sourced.';

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(TITLE)} | Njia</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}/after-kcse/">
<meta property="og:title" content="${esc(TITLE)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:url" content="${SITE}/after-kcse/">
<meta property="og:type" content="article">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/svg+xml" href="/icons/logo-mark.svg">
<link rel="icon" href="/icons/icon-192x192.png">
<link rel="stylesheet" href="/css/styles.css">
<style>${SITE_SHELL_CSS}
  body { max-width: min(110rem, 100%); margin: 0 auto; padding: 1.5rem clamp(1rem, 2.5vw, 2.25rem) 4rem; }
  p { margin: 0 0 .9rem; }
  main p, main li, .steps { max-width: var(--prose-max, 68ch); }
  h1 { margin: .3rem 0 .6rem; }
  h2 { margin: 0 0 .6rem; }
  h2 .num { color: var(--primary, #8B2500); }
  h3 { margin: 1.2rem 0 .5rem; font-size: var(--fs-lg, .9375rem); text-transform: uppercase; letter-spacing: .04em; }
  .lede { font-size: 1.08rem; }
  .brief-head { display: flex; align-items: center; gap: .75rem; padding-bottom: .8rem;
                margin-bottom: 1.2rem; border-bottom: 2px solid var(--border); }
  .brief-mark svg { width: 2.4rem; height: 2.4rem; display: block; }
  .brief-word { font-weight: 800; font-size: 1.15rem; }
  .brief-tag { font-size: var(--fs-sm, .8125rem); color: var(--text-muted); }
  .brief-meta { margin-left: auto; text-align: right; font-size: var(--fs-sm, .8125rem); color: var(--text-muted); }
  @media screen { .brief-head { display: none; } }
  .limit { border-left: 4px solid var(--primary, #8B2500); background: rgba(139,37,0,.06);
           padding: .9rem 1.1rem; margin: 1.2rem 0 1.6rem; border-radius: 0 .5rem .5rem 0; max-width: var(--prose-max, 68ch); }
  .limit p:last-child { margin-bottom: 0; }
  .toc li { list-style: decimal; margin-bottom: .35rem; }
  .toc { padding-left: 1.3rem; }
  .part { border-top: 1px solid var(--border); padding-top: 1.6rem; margin-top: 2rem; }
  .steps { margin: 0 0 1rem; padding-left: 1.3rem; }
  .steps li { list-style: disc; margin-bottom: .8rem; line-height: 1.55; }
  .steps li.njia { font-weight: 500; }
  .cite { display: block; font-size: var(--fs-sm, .8125rem); color: var(--text-muted); margin-top: .2rem; }
  .small { font-size: var(--fs-md, .875rem); }
  .lede-s { font-weight: 600; }
  .table-wrap { overflow-x: auto; margin: 1rem 0; }
  table { width: 100%; border-collapse: collapse; font-size: var(--fs-md, .875rem); }
  caption { text-align: left; font-size: var(--fs-sm, .8125rem); padding-bottom: .5rem; caption-side: top; }
  th, td { text-align: left; padding: .45rem .7rem .45rem 0; border-bottom: 1px solid var(--border); vertical-align: top; }
  thead th { font-size: var(--fs-xs, .75rem); text-transform: uppercase; letter-spacing: .03em; }
  .n { font-variant-numeric: tabular-nums; white-space: nowrap; }
  td a, .steps a { text-decoration: underline; }
  @media (max-width: 47.99rem) {
    table.stack thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
    table.stack, table.stack tbody, table.stack tr, table.stack td, table.stack th[scope="row"] { display: block; width: 100%; }
    table.stack tr { border-bottom: 1px solid var(--border); padding: .5rem 0; }
    table.stack td, table.stack th[scope="row"] { border: 0; padding: .1rem 0; }
    table.stack th[scope="row"] { font-size: 1rem; }
    table.stack td[data-l]::before { content: attr(data-l) ': '; font-weight: 700; }
    table.stack td a { display: inline-block; min-height: 24px; padding: .2rem 0; }
  }
  @media print {
    .table-wrap { overflow-x: visible; }
    table { font-size: 8pt; }
    a { color: inherit; }
    .part { break-inside: avoid-page; }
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
    <strong>After KCSE results</strong><br>
    ${AFTER_KCSE.facts.length} sourced facts &middot; ${num(COURSES.length)} courses counted<br>
    ${BUILD_DATE_LABEL} &middot; njiacareerpathways.work
  </div>
</div>

<h1>${esc(TITLE)}</h1>

<p class="lede">A short guide for school-leavers and parents in the weeks after
KCSE results. What to do first, what your grade opens, what to watch for, and
how to avoid being cheated.</p>

<div class="limit">
  <p><strong>Every fact here names its source, and every date names its year.</strong>
  Dates from last year are marked as last year&rsquo;s. When this page was
  checked, no date had been announced for this year&rsquo;s KUCCPS
  application. Always confirm on the official site before you act.</p>
  <p>Njia is independent. It is not KNEC, KUCCPS or HEF, and it cannot see your
  results.</p>
</div>

<nav aria-label="On this page">
<ol class="toc">
${AFTER_KCSE.sections.map((s) => `  <li><a href="#${esc(s.id)}">${esc(s.title)}</a></li>`).join('\n')}
</ol>
</nav>

${AFTER_KCSE.sections.map(section).join('\n\n')}

<section class="part" id="next" aria-labelledby="next-h">
  <h2 id="next-h">Next step</h2>
  <p>Not sure which direction suits you? The <a href="/#discover">Njia questionnaire</a>
  takes about 20 minutes, works offline and keeps your answers on your phone.
  Teachers can use the <a href="/counsellors/">counsellor kit</a> with a class.</p>
</section>

</main>
${siteFooter(BUILD_DATE_LABEL)}
</body>
</html>
`;

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), page);
console.log(`wrote after-kcse/index.html  ${AFTER_KCSE.facts.length} facts, ${AFTER_KCSE.sections.length} sections, ${COURSES.length} courses counted`);
