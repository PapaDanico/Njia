# Njia — Data-Driven Career Pathway for Kenyan Youth

Njia (Swahili for "Pathway") is a Progressive Web App that helps Kenyan youth
make evidence-based career decisions. It fuses three research-backed
methodologies — career psychology (the Four Elements model), life design
(Odyssey Planning), and strategic life-portfolio planning — with real Kenyan
institutional data (TVET/university courses, fees, funding, and employment
outcomes). See "The Njia Method" in-app (footer → Methodology) for the full
breakdown.

Built as vanilla HTML/CSS/JS — no framework, no build step, no npm install
required to run it. Works offline after first load, installs to the home
screen, and runs on low-end Android devices with intermittent connectivity.

> **Verification status is tracked record-by-record in
> [docs/DATA-VERIFICATION.md](docs/DATA-VERIFICATION.md)** — what
> "verified" means, the source hierarchy, and the registrar-call
> protocol for the records that still need a human.

## Data provenance — read before relying on a figure

Every fee in `data/courses.js` carries a fee basis, computed by `feeBasis()`
in `js/decide.js` and shown on each card: **published** (read off the
institution's own schedule for that course), **derived** (a published rate,
such as KMTC's national schedule or the Ministry's consolidated public-TVET
fee, applied to the course's published length), **illustrative**,
**unpublished** or **unsourced**. A missing fee is never zero; the card says
which kind of absence it is. Public-university degrees carry no per-course
fee because the Student-Centred Funding Model sets what a household pays by
assessed band; the card shows the published 2025 fee-group range instead.

`employment_rate` and `median_salary_kes` are null on every record, on
purpose: Kenya publishes no per-course graduate outcomes, and none is
invented here. Funding amounts appear only where a source states them, and
no funding record carries a closing date it cannot source.

Institution ownership, county and accreditation are recorded per
institution; TVETA licence numbers are recorded where they were read on the
register, with the date read. Entry grades, intakes and deadlines change
every cycle: confirm with the institution and on the KUCCPS portal before
applying. The working rules behind all of this are in `CLAUDE.md`.

## Module status (MVP scope)

This build implements everything that can run **client-only, with no
backend**, per the original brief's own architecture constraint
(`localStorage`, no server). Modules that inherently require a backend are
explicitly scoped down rather than faked:

| Module | Status | Notes |
|---|---|---|
| 1. Discover | ✅ Full | Adaptive questionnaire, Four Elements clarity scoring, six-cluster matching, voice-to-text input (Web Speech API, transcribes to text — no audio storage) |
| 2. Design | ✅ Full | Odyssey Plan Builder (3 plans × 5 years), Life Portfolio gauges, Prototype Planner, Gravity Problem Reframer |
| 3. Decide | ✅ Full | Course Matcher (grade/budget/cluster filters, match %), Funding Finder, inline feasibility estimate. Covers all four qualification levels — Artisan (KNQF 4, entry grade E), Certificate, Diploma and Degree — so a learner at the bottom of the KCSE range still has a route shown rather than an empty list |
| 4. Connect | ⚠️ Scoped down | Real mentor matching and peer cohorts need a live backend and a vetted volunteer directory (Phase 2). This build ships an informational-interview message generator and cluster-based "who to look for" guidance instead of fabricated mentor profiles. |
| 5. Track | ✅ Full | Personal OKRs, application tracker with timeline, progress stats. Alumni outcome feedback loop needs shared/backend data (Phase 2). |

All state persists to `localStorage` on-device only. Nothing is sent to a
server. A "Clear My Data" control is available from the header lock icon —
important since many users share devices.

## File structure

```
├── index.html          # App shell, page containers, script loading order
├── manifest.json        # PWA manifest
├── sw.js                 # Service Worker — network-first for app code, cache-first for icons
├── css/styles.css        # Full design system (warm paper/ink/terracotta theme)
├── js/
│   ├── app.js            # AppState, routing, toast/modal, home page
│   ├── discover.js        # Module 1
│   ├── design.js           # Module 2
│   ├── decide.js            # Module 3
│   ├── connect.js            # Module 4
│   ├── track.js               # Module 5
│   └── help.js                 # Help page content
├── data/
│   ├── questions.js       # Questionnaire sections + six career clusters
│   ├── institutions.js     # 94 Kenyan institutions, all 47 counties
│   ├── courses.js           # 217 places to apply · 115 distinct programmes
│   ├── funding.js             # 12 funding sources
│   └── labour-market.js        # Evidence layer (earnings, demand, trades, CBE)
└── icons/                # PWA install icons (generated from brand logo)
```

## Running locally

No build step. Any static file server works:

```bash
python3 -m http.server 8080
# then open http://localhost:8080/index.html
```

Opening `index.html` directly via `file://` also works for quick checks,
though the Service Worker only activates when served over `http(s)://`.

## Tests

The scoring cores (questionnaire cluster scoring, course match scoring)
are pure functions with unit tests — no npm install needed:

```bash
node --test tests/*.test.js
```

That suite also guards data provenance and colour contrast. The contrast
checks parse the palette straight out of `css/styles.css` and compute WCAG
ratios in plain Node, so a token that drops below AA fails the build with
no browser involved. Anything that dims text with `opacity` has to be
declared in the `DIMMED` list in `tests/contrast.test.js` with its measured
effective ratio — a rule added after a count was dimmed to `0.75` and
shipped at 3.84:1, under the 4.5:1 floor.

### Accessibility sweep (optional, needs a browser)

`tests/a11y-sweep.mjs` runs axe-core over 32 states — seven pages plus the
questionnaire's results screen, at two viewports and both colour schemes.
It is **not** part of `node --test`, because it needs tooling this project
deliberately does not depend on. Supply that out-of-tree:

```bash
python3 -m http.server 8106 &
npm i --no-save --prefix /tmp/njia-a11y playwright axe-core
NODE_PATH=/tmp/njia-a11y/node_modules node tests/a11y-sweep.mjs
```

It exits `2` when the tooling is missing, `1` on violations *or* on any
state it could not reach, and `0` only when every state was genuinely
scanned. That distinction is the point: the sweep this replaced reported
"28 states, 0 violations" for weeks while never completing the
questionnaire, so it had never once looked at the results screen.

## Deploying to Netlify

1. Push this repository to GitHub (or drag-and-drop the folder in the
   Netlify dashboard).
2. In Netlify: **Add new site → Import an existing project**, select this
   repo.
3. Build settings: leave **Build command** empty and set **Publish
   directory** to the repository root (`.`) — there is nothing to build.
4. Deploy. Netlify serves static files with HTTPS by default, which is
   required for the Service Worker and installability to work.
5. Optional: add a custom domain under **Domain settings**. No code changes
   are needed — every asset path in this app is relative (`./css/...`,
   `./js/...`), so it works at the domain root or any subdirectory.

## Accessibility & performance notes

- Visible focus states on all interactive elements; touch targets are
  48×48px minimum (the modal close button is the one 44×44px exception).
- Respects `prefers-reduced-motion`. The theme is a single warm light
  palette (paper background, ink text, terracotta accent) with serif
  display headings — system fonts only, no webfonts shipped.
- No external fonts/scripts — everything loads from this repo, keeping the
  app installable and functional with zero third-party network calls.

## Roadmap (Phase 2+)

- Fees read off each private institution's own schedule for every listed course.
- Real mentor-matching backend and moderated peer cohorts.
- HELB/funder API integrations where available.
- Machine learning on outcome data once a real user base exists.
