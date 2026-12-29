/* The shared header and footer for every generated page.
 *
 * One module, imported by all three generators that write pages, so the
 * navigation cannot differ between a county page, a grade page, the help page
 * and the open-data page. The links below are the single list; the app's own
 * footer (js/app.js) must carry every one of them, and tests/site-shell.test.js
 * fails if it does not.
 *
 * Pure HTML and CSS: no script, so it renders the same with JavaScript off, in
 * an in-app browser, and from a saved page. The mobile menu is a <details>
 * element and the Evidence menu opens on hover and on keyboard focus.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const MARK = fs.readFileSync(path.join(root, 'icons', 'logo-mark.svg'), 'utf8')
  .replace(/<\?xml[^>]*\?>/, '')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/<svg ([^>]*)>/, (m, attrs) => '<svg class="site-mark" aria-hidden="true" focusable="false" '
    + attrs.replace(/\s?(role|aria-label|width|height)="[^"]*"/g, '') + '>')
  .replace(/njia-leaf/g, 'njia-leaf-site')
  .trim();

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* Header: four direct links and one menu. */
export const HEADER_LINKS = [
  { href: '/#discover', label: 'Discover' },
  { href: '/grades/', label: 'Grades' },
  { href: '/counties/', label: 'Counties' },
  { href: '/careers/', label: 'Careers' }
];
export const EVIDENCE_LINKS = [
  { href: '/research/', label: 'Catalogue evidence' },
  { href: '/methodology/', label: 'Methodology' },
  { href: '/research/sources/', label: 'Official sources' },
  { href: '/open-data/', label: 'Open data' },
  { href: '/analysis/', label: 'County analysis' },
  { href: '/insights/', label: 'Insights' }
];
export const COUNSELLOR_LINK = { href: '/counsellors/', label: 'Counsellors' };

/* Footer: four columns. */
export const FOOTER_COLUMNS = [
  { title: 'Explore', links: [
    { href: '/after-kcse/', label: 'After KCSE results' },
    { href: '/grades/', label: 'Courses by grade' },
    { href: '/counties/', label: 'Courses by county' },
    { href: '/careers/', label: 'Careers by direction' },
    { href: '/pathways/', label: 'Education pathways' }
  ] },
  { title: 'Evidence', links: EVIDENCE_LINKS },
  { title: 'Counsellors', links: [
    { href: '/counsellors/', label: 'Counsellor kit' },
    { href: '/help/', label: 'Questions and answers' },
    { href: '/diagnostic/', label: 'About the questionnaire' },
    { href: '/docs/', label: 'Partnership proposal' }
  ] },
  { title: 'About', links: [
    { href: '/privacy/', label: 'Privacy' },
    { href: '/terms/', label: 'Terms of use' },
    { href: '/accessibility/', label: 'Accessibility' }
  ] }
];

const link = (l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`;

export function siteHeader() {
  const direct = HEADER_LINKS.map(link).join('\n      ');
  const panel = EVIDENCE_LINKS.map(link).join('\n          ');
  const all = [...HEADER_LINKS, ...EVIDENCE_LINKS, COUNSELLOR_LINK].map(link).join('\n      ');
  return `<a class="skip-link" href="#main">Skip to content</a>
<aside class="site-identity" aria-label="About Njia">
  <div class="site-identity-inner">
    <span class="site-identity-tag">Free, independent career pathways for Kenya</span>
  </div>
</aside>
<header class="site-header">
  <div class="site-header-inner">
    <a class="site-brand" href="/" aria-label="Njia home">${MARK}<span class="site-word">Njia</span></a>
    <nav class="site-nav" aria-label="Site">
      ${direct}
      <div class="site-more">
        <a href="/research/" aria-haspopup="true">Evidence</a>
        <div class="site-more-panel">
          ${panel}
        </div>
      </div>
      ${link(COUNSELLOR_LINK)}
    </nav>
    <a class="site-cta" href="/#discover">Start Discovery</a>
    <details class="site-menu">
      <summary>Menu</summary>
      <nav aria-label="Site menu">
      ${all}
      </nav>
    </details>
  </div>
</header>`;
}

export function siteFooter(dateLabel) {
  const cols = FOOTER_COLUMNS.map((c) => `    <div class="site-foot-col">
      <p class="site-foot-title">${esc(c.title)}</p>
      ${c.links.map(link).join('\n      ')}
    </div>`).join('\n');
  return `<footer class="site-footer">
  <div class="site-foot-grid">
${cols}
  </div>
  <p class="site-credit"><a href="/terms/#operator"><img src="/icons/danico-ventures-mark.png" alt="" width="20" height="20" loading="lazy" decoding="async"><span>Published by Danico Ventures Ltd</span></a> <span class="built-ke">&middot; Built in Kenya <svg viewBox="0 0 30 20" width="18" height="12" role="img" aria-label="Flag of Kenya" focusable="false"><rect width="30" height="20" fill="#006600"/><rect width="30" height="6.67" fill="#000"/><rect y="6" width="30" height="8" fill="#fff"/><rect y="7.33" width="30" height="5.34" fill="#BB0000"/><path d="M9.5 3.5 20.5 16.5M20.5 3.5 9.5 16.5" stroke="#fff" stroke-width="1"/><ellipse cx="15" cy="10" rx="3.2" ry="6" fill="#000"/><ellipse cx="15" cy="10" rx="2.1" ry="5" fill="#BB0000"/><ellipse cx="15" cy="10" rx=".7" ry="1.8" fill="#fff"/></svg></span></p>
  <p class="site-foot-note">Njia is independent: it is not affiliated with KUCCPS, HELB or any institution, and your answers stay on your device. Figures are counted from the catalogue on ${esc(dateLabel)} and describe what Njia has listed, not everything that exists in Kenya.</p>
</footer>`;
}

export const SITE_SHELL_CSS = `
  /* ---------- Site header and footer (tools/site-shell.mjs) ---------- */
  .skip-link { position: absolute; left: -999px; top: 0; background: var(--primary, #8B2500); color: var(--bg, #FAF9F5); padding: .6rem 1rem; z-index: 10; }
  .skip-link:focus { left: .5rem; top: .5rem; }
  .site-identity { margin: -1.5rem 0 0; position: relative; z-index: 5; color: #F5E9D4; font-size: var(--fs-sm, .8125rem); }
  .site-identity::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, #5E1900 0%, #8B2500 38%, #8B2500 100%); box-shadow: 0 0 0 100vmax #8B2500; clip-path: inset(0 -100vmax); }
  .site-identity-inner { display: flex; align-items: center; gap: 1rem; min-height: 2.25rem; padding: .3rem 0; }
  .site-header { margin: 0 0 1.75rem; position: relative; z-index: 4; }
  .site-header::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--bg-elevated, #fff); box-shadow: 0 0 0 100vmax var(--bg-elevated, #fff); clip-path: inset(0 -100vmax); }
  .site-header::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--border, #E4DCCB); box-shadow: 0 0 0 100vmax var(--border, #E4DCCB); clip-path: inset(0 -100vmax); }
  .site-header .site-cta { border-radius: var(--radius-sm, 3px); }
  .site-header-inner { display: flex; align-items: center; gap: 1.25rem; padding: .7rem 0; position: relative; }
  .site-brand { display: flex; align-items: center; gap: .6rem; text-decoration: none; color: inherit; }
  .site-mark { width: 19px; height: 28px; display: block; flex: none; }
  .site-word { font-family: var(--serif, Georgia, serif); font-weight: 700; font-size: 1.6rem; line-height: 1; letter-spacing: -.01em; }
  .site-nav { display: none; }
  .site-cta { display: none; }
  .site-menu { margin-left: auto; }
  .site-menu summary { list-style: none; cursor: pointer; min-height: 44px; display: inline-flex; align-items: center; padding: 0 .9rem; border: 1px solid var(--border, #E4DCCB); border-radius: var(--radius-sm, 3px); font-size: var(--fs-sm, .8125rem); font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
  .site-menu summary::-webkit-details-marker { display: none; }
  .site-menu[open] summary { background: var(--primary, #8B2500); color: var(--bg, #FAF9F5); border-color: var(--primary, #8B2500); }
  .site-menu nav { position: absolute; left: 0; right: 0; top: 100%; z-index: 5; background: var(--bg-elevated, #fff); border: 1px solid var(--border, #E4DCCB); border-top: 0; box-shadow: 0 12px 24px rgba(61, 28, 2, .12); padding: .35rem 1rem .75rem; display: grid; }
  .site-menu nav a { display: flex; align-items: center; min-height: 44px; text-decoration: none; color: var(--text-primary, #3D1C02); border-bottom: 1px solid var(--border, #E4DCCB); font-weight: 600; }
  .site-menu nav a:last-child { border-bottom: 0; }
  @media (min-width: 64rem) {
    .site-nav { display: flex; align-items: center; gap: 1.4rem; margin-left: auto; white-space: nowrap; }
    .site-nav a { font-size: var(--fs-lg, .9375rem); font-weight: 500; letter-spacing: 0; text-transform: none; text-decoration: none; color: var(--text-primary, #3D1C02); padding: .55rem 0; border-bottom: 2px solid transparent; }
    .site-nav a:hover, .site-nav a:focus-visible { border-bottom-color: var(--primary, #8B2500); }
    .site-more { position: relative; display: flex; align-items: center; }
    .site-more-panel { display: none; position: absolute; top: 100%; left: -1rem; z-index: 5; min-width: 15rem; background: var(--bg-elevated, #fff); border: 1px solid var(--border, #E4DCCB); border-top: 2px solid var(--primary, #8B2500); box-shadow: 0 12px 24px rgba(61, 28, 2, .12); padding: .4rem 0; }
    .site-more:hover .site-more-panel, .site-more:focus-within .site-more-panel { display: block; }
    .site-more-panel a { display: block; padding: .6rem 1rem; border-bottom: 0; text-transform: none; letter-spacing: 0; font-size: var(--fs-md, .9375rem); }
    .site-more-panel a:hover, .site-more-panel a:focus-visible { background: var(--bg, #FAF9F5); }
    .site-cta { display: inline-block; padding: .6rem 1.05rem; border-radius: var(--radius-sm, 3px); background: var(--primary, #8B2500); color: var(--bg, #FAF9F5); text-decoration: none; font-weight: 700; font-size: var(--fs-sm, .8125rem); letter-spacing: .04em; white-space: nowrap; }
    .site-menu { display: none; }
  }
  /* Full-bleed ink band from a contained element: the shadow paints outward
     and the clip keeps it to the element's own height, so no horizontal scroll. */
  .site-footer { margin: 3rem 0 -4rem; padding: 2.25rem 0 2.5rem; opacity: 1; font-size: var(--fs-md, .9375rem);
                 background: #2A1507; color: #F5E9D4; box-shadow: 0 0 0 100vmax #2A1507; clip-path: inset(0 -100vmax); position: relative; }
  .site-footer::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: .6rem; background: #8B2500; box-shadow: 0 0 0 100vmax #8B2500; clip-path: inset(0 -100vmax); }
  .site-foot-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.75rem 1.5rem; }
  .site-foot-title { margin: 0 0 .6rem; font-size: var(--fs-xs, .75rem); font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #E7C887; }
  .site-foot-col a { display: block; color: #F5E9D4; text-decoration: none; padding: .3rem 0; }
  .site-foot-col a:hover, .site-foot-col a:focus-visible { text-decoration: underline; text-underline-offset: .2em; }
  .site-credit { margin: 1.5rem 0 0; font-size: var(--fs-xs, .75rem); display: flex; flex-wrap: wrap; align-items: center; gap: .4rem .6rem; }
  .built-ke { display: inline-flex; align-items: center; gap: .3rem; color: #D9C8A5; }
  .built-ke svg { display: block; border-radius: var(--radius-xs, 2px); box-shadow: 0 0 0 1px rgba(245,233,212,.35); }
  .site-credit a, .site-credit .built-ke { white-space: nowrap; }
  .site-credit a { display: inline-flex; align-items: center; gap: .4rem; color: #F5E9D4; text-decoration: none; }
  .site-credit a:hover span, .site-credit a:focus-visible span { text-decoration: underline; text-underline-offset: .2em; }
  .site-credit img { width: 20px; height: 20px; border-radius: 6px; display: block; }
  @media (max-width: 23.4rem) { .site-credit img { display: none; } }
  .site-foot-note { margin: 1.75rem 0 0; padding-top: 1.1rem; border-top: 1px solid #5A3A1E; font-size: var(--fs-sm, .8125rem); color: #D9C8A5; max-width: 72ch; }
  @media (min-width: 48rem) { .site-foot-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  .bar-th, .bar-td { width: 30%; padding-left: 1rem; }
  .bar-td { vertical-align: middle; }
  @media (max-width: 47.99rem) { .bar-th, .bar-td { display: none; } }
  .bar { display: block; height: .7rem; background: var(--primary, #8B2500); border-radius: 1px; }
  .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .split > .site-identity, .split > .site-header, .split > .site-footer { grid-column: 1 / -1; }
  /* Masthead with presence (27 November 2026): the app header's treatment,
     drawn the full-bleed way these script-free pages draw every band. */
  html { overflow-x: clip; }
  .site-identity { font-weight: 500; letter-spacing: .02em; }
  .site-identity-inner { min-height: 2.5rem; padding-bottom: calc(.3rem + 7px); }
  .site-identity::after { content: ''; position: absolute; bottom: 0; left: 50%; width: 100vw; transform: translateX(-50%); height: 7px;
    background-repeat: repeat-x; background-size: auto 7px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='11' viewBox='0 0 36 11'%3E%3Cpath d='M0 1h36' stroke='%23F5E9D4' stroke-width='1.2'/%3E%3Cpath d='M0 10h36' stroke='%23F5E9D4' stroke-width='1.2'/%3E%3Cpath d='M0 2.4h9L4.5 8.6Z' fill='%238B2500'/%3E%3Cpath d='M9 8.6h9L13.5 2.4Z' fill='%23C8860A'/%3E%3Cpath d='M18 2.4h9l-4.5 6.2Z' fill='%23F5E9D4'/%3E%3Cpath d='M27 8.6h9l-4.5-6.2Z' fill='%232D5A1B'/%3E%3Ccircle cx='9' cy='5.5' r='1' fill='%23F5E9D4'/%3E%3Ccircle cx='27' cy='5.5' r='1' fill='%23F5E9D4'/%3E%3C/svg%3E"); }
  @media (prefers-color-scheme: light) { .site-header::before { background: #FCF8F1; box-shadow: 0 0 0 100vmax #FCF8F1; } }
  .site-header-inner { padding: .95rem 0; }
  .site-word { font-size: 2.05rem; color: var(--primary, #8B2500); }
  .site-mark { width: 25px; height: 37px; }
  @media (min-width: 64rem) {
    .site-nav a { position: relative; border-bottom: 0; transition: color .15s ease; }
    .site-nav a::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: linear-gradient(90deg, var(--primary, #8B2500), var(--accent, #C8860A)); transform: scaleX(0); transform-origin: left; transition: transform .2s ease; }
    .site-nav a:hover, .site-nav a:focus-visible { color: var(--primary, #8B2500); }
    .site-nav a:hover::after, .site-nav a:focus-visible::after { transform: scaleX(1); }
    .site-more-panel a::after { display: none; }
    .site-cta { border-bottom: 3px solid var(--accent, #C8860A); }
    .site-cta::after { content: ' \\2192'; margin-left: .35rem; }
  }
  @media (prefers-reduced-motion: reduce) { .site-nav a, .site-nav a::after { transition: none; } }
  @media print { .skip-link, .site-identity, .site-header, .site-footer { display: none !important; } }
`;
