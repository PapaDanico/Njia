# Working notes for Njia

Notes for anyone — human or agent — working on this repository. **They are
working notes, not a rulebook.** Most of what follows is a record of mistakes
already made here and what was learned from them, kept because the same traps
recur. Read it as experience to draw on, not as a compliance checklist.

## How to use this file

**Four things are genuinely non-negotiable**, because breaking them harms a
reader who has no way to check:

1. **Never invent a figure.** A fee, a grade, a duration, a deadline or an
   employment rate is either sourced or absent. That is the whole of Njia's
   claim, and nothing below softens it.
2. **Never quote an entry grade higher than published** — it deletes the card
   for the reader with the fewest options — and never lower, which sends them
   at a door that will not open.
3. **Never route around a network block.** No archive mirrors, no proxies, no
   cache services. Since 27 Nov 2026 many hosts answer directly: read the
   primary document where it is reachable, and use WebSearch for hosts that
   are still closed (see "Research" below).
4. **Report honestly.** If something failed, was skipped, or could not be
   verified, say so plainly.

**Everything else here is guidance, and judgement outranks it.** In particular:

- **Listing a course is a claim about EXISTENCE; a figure is a claim about
  QUANTITY.** The strict rules are for the second. A programme that plainly
  runs should be listed, with the basis stated and the unknown fields left
  empty.
- **Useful information beats none.** Withholding a record, an institution, or a
  figure that was found but could not be reconciled is itself a claim, and
  usually the wrong one. Report what the research turned up and why it is not
  recorded.
- **A guard that fights good work is a guard to fix.** These exist to catch
  regressions, not to referee ordinary work. If one fires on rounding, on a
  code comment, or on data that simply got better, widen it or rewrite it and
  record why — that has been the right answer every time it has come up. Do not
  contort the data or delete useful prose to satisfy a number.
- **Ceilings and ratchets measure a delta, not a target.** Raise one
  deliberately when the growth is something you would defend to a reader; lower
  it when you win back room. "Never raise it" was too strong, and the ceilings
  it applied to have since been given real headroom.
- **Do not grind a metric because it is the one being measured.** Before a pass,
  ask what a reader actually typed into a search box this week.

If a rule below and the reader's interests point in different directions, the
reader wins — and then come back and fix the rule.

## What counts as a source (widened 24 November 2026)

The maintainer's instruction: *all the information needed to elevate the
platform is publicly available.* The sections below were written one refusal at
a time, and read together they had grown stricter than the four rules at the
top require. This is the standing standard. Where an older paragraph below is
stricter, this one wins.

**A figure is sourced by any ONE of these:**

- **The institution's own domain**, read through a search summary, when it
  names the programme, the figure and the period. Two summaries of the same
  page that disagree still attribute nothing.
- **A national authority's own publication**: the Ministry of Education,
  KUCCPS, HELB, the Higher Education Fund (HEF), CUE, TVETA, KNEC, KNBS, NITA, a
  county government, or the Kenya Gazette.
- **The institution's or authority's verified social media account**, cross-checked against
  one other channel. The impersonator rules on `/help/` apply.
- **Two independent outlets that agree to the shilling or the grade.** Several
  pages on one site count as one outlet, and so do two results quoting the same
  sentence.

**A listing (existence) needs less.** A programme map (KUCCPS, CUE, the
institution's school or faculty pages, an intake advert or poster) plus
confirmation that the institution runs that school is enough to create a
record. Unknown fields stay empty.

**Report everything that was found.** A figure that misses the bar above goes
into the note as a WHAT NJIA FOUND paragraph, with its source, period and year,
and never into the fee field. Withholding research a reader could use is the
error the maintainer has corrected four times.

**What has not moved:** no invented figure; never quote a grade high or low;
never derive a total by multiplying a rate across a count you picked yourself;
never put the figure you are checking into the query that checks it. Searches
go through WebSearch only. Scope each search to the institution's own domain
first and to news outlets second.

## The file itself got too rigid, and it cost quality

The maintainer's correction, and it is the second time: *this file shouldn't be
too rigid.* It was made once before about listing standards — a catalogue that
told a Kenyan school-leaver Egerton does not teach degrees — and it is broader
than that.

**What triggered it is a clean example.** Adding an agribusiness sector fix
meant writing a code comment explaining why the pattern exists. That comment
put ~1.3KB on the critical path, and the ceiling was set at 109KB with **no
headroom at all** — so the guard failed with `109.0KB over the 109.0KB budget`,
a rounding difference. The response was to **delete the comment**: worse code,
to satisfy a number that was measuring noise. The guard was dictating the work
instead of protecting it.

That mistake is recorded twice already in this file — the mean-note ratchet set
at its own measured value, and the 124.88-against-125 ceiling — and it was made
a third time by the person who wrote both up. Recognising a trap in prose is not
the same as noticing it while working.

So the ceiling has real headroom (109 → 115KB), the mean-note ratchet has a band
rather than five characters (845 → 900), and **"never raise it" is withdrawn.**
Raise one deliberately, for growth you would defend to a reader; never to hide a
regression you have not diagnosed.

**The wider problem is the document, not the constants.** This file is around
58,000 words and is the first thing anyone here reads. Written as accumulated
commandments, it invites literal compliance over judgement — and an agent
optimising for compliance will produce exactly the outcomes the maintainer has
now objected to three times: records withheld on a technicality, research
discarded because a figure could not be written, and effort spent on whichever
metric happens to be instrumented.

The preamble at the top is the fix: four rules that genuinely protect a reader,
and everything else explicitly demoted to experience. **Nothing was deleted** —
the incidents below are still the cheapest way to avoid repeating them. What
changed is their standing. When a note here and the reader's interests disagree,
the reader wins, and the note gets amended.

## Design reference: university flagship sites (19 November 2026)

The maintainer asked for Njia to take the **design** of the Harvard and Stanford
flagship sites, **not their content**. That is now the standing design
reference, and it is compatible with the rule that nothing here imitates an
institution's identity, because what is taken is structure, never marks:

- **Taken (design grammar, from Stanford's published identity rules, its
  Decanter system and the HarvardSites design system, read via WebSearch):** an
  identity bar at the very top with nothing above it but the skip link; one
  signature colour above and in the navigation; a white masthead with
  sentence-case links; serif display type on a modular scale; square controls
  and hairline cards; page headers marked by a short rule; prose links
  underlined; a local footer above a global footer bar with nothing below it;
  the full width used, with prose capped and the rest flowed into columns.
- **Not taken, ever:** either university's name, crest, wordmark, crimson or
  cardinal red, photography, copy, or anything a reader could mistake for an
  endorsement. Njia's signature colour stays terracotta `#8B2500` on white,
  with earth brown as its near-black.
- **Typeface.** Source Serif 4 (SIL OFL 1.1, `fonts/OFL.txt`), one weight,
  Latin subset, 21KB, declared across 600-700 so no bold is synthesised, with
  `font-display: swap`. It is cached by the service worker and is not on the
  critical path the payload guard measures. Body text stays the system sans.
- **Full width means columns, not a stretched measure.** Prose pages flow into
  CSS columns at 64rem and up (three at 100rem). Columns rather than a grid,
  because a grid row is as tall as its tallest cell and leaves blank space, the
  Connect two-up lesson recorded below. Tables, figures, the title and the lede
  span all columns.

**Benchmarked**, local Lighthouse 12 against `python3 -m http.server` (no gzip,
so mobile Performance reads lower than production), before and after:
home mobile 74 to 84, terms 99 to 98, Nairobi 95 to 94; desktop 100 throughout;
Accessibility, Best Practices and SEO 100 throughout; CLS 0.000 to 0.001. The
differences sit inside run-to-run noise; read them as "no regression", not as a
gain.

**The redesign found a stylesheet defect older than it.** An unclosed
`:where(a` in the dark-scheme mirror swallowed every rule written after it, so
new CSS silently did not apply. `tests/theme.test.js` now fails on unbalanced
braces or parens. If a CSS change appears to do nothing, check the parse before
the cascade.

## Research: primary documents where reachable, WebSearch where not

**Network re-tested 27 November 2026; the old "do not use WebFetch" rule is
lifted at the maintainer's instruction.** The egress policy has opened up. From
a session, plain `curl` through the proxy now reaches (HTTP 200 unless shown):
`www.kra.go.ke` (Acts as PDFs), `www.centralbank.go.ke`, `www.treasury.go.ke`,
`www.hef.co.ke`, `www.nita.go.ke`, `www.kmtc.ac.ke` (301 redirect, answers),
`kenyalaw.org`, `jipangefinance.org` and this site. **Still unreachable (000):**
`www.cue.or.ke`, `www.tveta.go.ke`, `www.kuccps.ac.ke`, `students.kuccps.net`,
`www.helb.co.ke`, `www.education.go.ke` and `www.uonbi.ac.ke` (one university
site tested; others untested).

So: **read the primary document wherever it is reachable** (fetch the PDF and
extract it), and fall back to WebSearch only for hosts that are still closed.
Re-test a host before writing it off; the policy has changed once and can
change again. CBK file names with spaces must be percent-encoded, or the fetch
returns 404 and looks like a missing file.

**WebSearch is still the channel for closed hosts.** It returns titles, URLs
and a summary of the result content, and that summary has been good enough to
source real figures — the consolidated public-TVET rate of Ksh 67,189, KMTC's
national schedule, the EACFFPC's Ksh 35,000 per semester, the College of
Insurance fee bands, and the whole KNBS Economic Survey 2026 sector table.

**Search per institution, not per course.** Per-course queries return nothing.
Naming the institution, the qualification family and the year works.

Never route around a block — no archive mirrors, no proxies, no cache
services. If a host is still blocked, say so and move on.

## The core pillar: a figure is either sourced or absent

Njia's whole claim is that its numbers can be checked. That makes an invented
figure worse than a missing one, because a missing figure prompts a phone call
and an invented one prompts a plan.

Rules that the test suite enforces, and why:

- **Five fee bases partition the catalogue exactly** — `published`,
  `derived`, `illustrative`, `unpublished`, `unsourced`. They must sum to
  `COURSES.length`. A sixth, unnamed outcome once hid 48 records that were
  displaying a precise tuition figure with no badge and no mention in the
  provenance paragraph.
- **`published` is a declared claim, never a default.** A record earns the
  strongest badge — "✓ Fee published by the college" — only by setting
  `fee_observed: true`, meaning someone read that total off the institution's
  own schedule for that course. Everything else falls to `derived`. This used
  to be inferred by matching four phrases in `verification_note`, which meant
  the strongest claim in the app was the fall-through case: eleven records
  said "annual rate across the course duration" instead of "scaled to course
  duration" and were promoted a tier for it. If you add a record, do not
  reach for `fee_observed` to make a number look better — a synonym must
  under-claim, never over-claim.
- **A caveat in the note does not reach the reader.** Ksh 560,000 rendered on
  a UoN degree under a verification tick while the note beneath it called the
  figure a four-year mid-range estimate. If the number is not the thing you
  can defend, remove the number; prose underneath it does not qualify what a
  card displays to the shilling.
- **A fee of 0 must claim to be free in words, with a source.** Otherwise a
  missing value masquerades as the most precise figure in the catalogue.
- **A record with no fee must say *which kind* of absence it is** — the
  institution publishes none, or Njia could not verify one that exists. The
  guard requires the literal phrases (`does not publish`, `publishes no fee`,
  `could not be verified`, `not reachable`), so write one of them.
- **Never price a public university from the Differentiated Unit Cost.** It
  was retired in May 2023 for the Student-Centred Funding Model, under which
  what a student pays depends on an assessed means band. There is no single
  per-programme price to quote.
- **Never repeat one figure across unrelated institutions.** See below.

- **There is no longer an "uncited fee" tier, and there must never be one
  again.** Forty records once carried a precise figure — some as high as Ksh
  720,000 — with no verification note at all. That is the weakest thing this app
  can display, because a confident number with nothing behind it is
  indistinguishable from a researched one. The count went 40, then 19, then
  zero, and `LEGACY_CEILING` in `tests/sector-coverage.test.js` is now a floor
  rather than a ceiling.

  The last nineteen were **not** closed by finding the fees. Eight were public
  universities, where there is no per-programme price to find — the DUC was
  retired in May 2023 for the means-tested SCFM, so the honest answer is that
  the university does not publish one. The other eleven are private
  institutions whose schedules are PDFs on their own sites, which this build
  cannot reach; searching returned only per-institution ranges (KCA's
  Ksh 28,400–55,867 per trimester, KIM's generic Ksh 110,000 diploma total)
  that cannot be attributed to a named course.

  Attaching one of those ranges to a specific course would have promoted the
  record from `unsourced` to `illustrative` on provenance that does not exist —
  a worse outcome than the figure being missing. So the figures were removed and
  each record now says which kind of absence it is. **When research fails, the
  answer is to delete the number, not to write a note that dresses it up.**

## Findability is not the SEO score

Lighthouse reported SEO 100 for months while the app was effectively invisible
to the people it exists for. The score measures markup hygiene. It cannot see
that a single-page app renders everything client-side, so a crawler got **987
characters** of chrome and a sitemap with one URL.

Netlify Analytics made the cost legible: over thirty days the top locations
were the United States and Canada. For a Kenyan product that is developer
traffic, Lighthouse runs and crawlers — not readers.

A learner does not search "career pathway platform". They search "TVET courses
in Turkana", "courses I can do with a D plain", "KMTC September intake". There
was nothing to rank.

`tools/build-static-pages.mjs` generates a page per county and per grade, committed
like the icons and the share card, guarded by `tests/seo.test.js`. Rules:

- **They must never become doorway pages.** Each carries its county's real
  course table, and where the lowest entry requirement is above E it tells the
  reader outright that nothing on the page is open to them and points at the
  TVETA register. A test enforces that sentence.
- **Root-relative assets, absolute canonical.** Absolute stylesheet URLs render
  every deploy preview unstyled.
- **The app must link to them in the SERVED HTML** — a client-rendered link
  leaves 48 pages unlinked to a crawler. It lives in `<noscript>`, because a
  second skip link tripped axe on all 32 states.
- Regenerate whenever the catalogue changes; the mtime guard fails otherwise.
- **A grade page is only generated where the grade narrows the catalogue** —
  the cut is 85% reachable. Pages for A, A-, B+ and B would list 429–436 of 436
  courses each: the same page four times, which is duplicate content and the
  doorway pattern by another route. C and below is also where the question is
  actually asked.
- **Course identity is (name, institution), not name.** Five institutions run a
  "Bachelor of Science in Nursing" at B, B, C, C+ and C+; a name-only test
  flagged the C page for listing the B ones when it was correct.

**One list, not a guard per surface.** The fifth instance was the partnership
proposal: `docs/njia-pitch-deck-aug-2026.pdf` was linked from exactly one
place, a footer link `js/app.js` draws client-side. Not in the served
`index.html`, not in the 53 generated pages, not in `sitemap.xml`, not in
`llms.txt`, with no landing page of its own — and its audience is a funder or a
ministry contact, every one of whom arrives by search or by a forwarded link,
the two routes that cannot run JavaScript.

There were already three guards for exactly this, one each in
`open-data.test.js`, `provision-analysis.test.js` and `seo.test.js`, each
written when its own surface shipped. **That is the flaw.** A per-surface guard
has to be remembered by the person adding the next surface, which is precisely
the thing that keeps not happening. `seo.test.js` now holds one `SURFACES` list
and checks all three properties — served link, sitemap, `llms.txt` — at once.
Add a surface, add a line.

## The app is not the whole site

This mistake has now been made **five** separate times, by five different
routes, and every instance had the same shape: something was verified in the
app, worked in the app, and was silently absent from everything else.

- **Dark mode.** The scheme is keyed to `data-theme="dark"`, an attribute an
  inline script in `index.html` stamps pre-paint. The generated pages carry no
  script on purpose, so every county and grade page rendered cream at midnight
  on a phone set to dark, for as long as both had existed.
- **The accessibility sweep.** Its first section was labelled "static pages" and
  loaded `/index.html`, then drove `navigateTo()` — it was auditing the app's
  routes. The label had been wrong since it was written, and the committed pages
  had been audited in neither scheme. Adding them found **76 serious violations**
  immediately: every scrollable table was a scroll region that could not take
  focus, so at 390px a keyboard-only reader could not reach the Tuition column.
- **The favicon.** `index.html` declared an SVG icon and a PNG fallback; the 54
  generated pages declared only the SVG. A browser without SVG-favicon support —
  older Android WebView, in-app browsers, which is this audience's hardware —
  got no icon at all on any of them.
- **The print header.** Ctrl-P on a county page produced a branded brief. The
  grade pages went without, so the sheet a *career teacher* prints came off the
  printer unbranded and undated, while the sheet for a county officer was a
  proper deliverable.

When you add anything that affects presentation — a theme, an asset, a meta
tag, a print rule — the question is not "does it work" but "does it work on the
53 pages that have no JavaScript". Assume it does not until you have opened one.

## A green suite is not evidence

Every defect worth fixing this session was found by measuring, printing, or
driving the rendered page. **Not one was found by the test suite**, which stayed
green through all of them: 9.6px body text, dark mode missing from 53 pages, 76
unfocusable scroll regions, four FAQ answers invisible to every JavaScript
reader, a help page throwing on render, a form label sheared in half, and a
404 favicon.

That is not an argument for fewer tests. Every one of those defects now has a
guard, and the guards are what stop them coming back. It is an argument about
what the suite is *for*: it protects against regression, and it does not find
anything. Finding needs `emulateMedia('print')`, a screenshot you actually look
at, a measurement of the rendered box, or a request for the URL a crawler asks
for.

Two specific blind spots worth naming, because both look like coverage:

- **axe cannot see type that is too small.** All 56 states passed while text sat
  at 9.6px. WCAG governs contrast and resize behaviour, not a minimum size.
- **A guard that reads source text cannot see broken structure.** The FAQ parity
  check matched question strings in the source and passed while the help page
  threw `undefined is not iterable` on render — both questions *were* in the
  text. It now evaluates `HELP_FAQ` and checks every entry is a real pair.

A third, found by an audit that turned all four layers green and then went
looking anyway: **every layer runs against a server where every request
succeeds.** Nothing here had ever asked what happens when a file does not turn
up, and the answer was that the app stopped — `renderRoute()` retried a missing
page module by awaiting a cached promise that resolved on failure, so it
re-entered on the next microtask and never yielded. Main thread silent for 6s, a
click timed out at 4s. 253 unit tests, 21 functional checks and 64 axe states all
green. `tests/functional-probe.mjs` now has a degraded-network section that
aborts a real request in a real browser, with service workers **blocked** — an
installed worker serves the module from its precache and the failure cannot be
reproduced at all, which is a genuine second line of defence and exactly why the
section has to opt out of it. The exposure is the first visit, before any cache
exists, which is when a new reader on a weak signal arrives.

**A lazy split is a dependency graph, and these are classic scripts.** Moving
the catalogue off the critical path — 86.3KB gzipped of `data/courses.js`,
`data/institutions.js` and `js/decide.js`, to render eight integers on a page
that shows no course — took DOMContentLoaded on throttled 3G from **5,661ms to
3,605ms, a 36% cut** (median of five, alternating, over a gzipping server; first
paint moved only 176ms because it waits on the stylesheet, so this buys
interactivity, not appearance). The figures are precomputed by
`tools/build-landing-stats.mjs`, which calls the *same* `feeBasis()` and
`sectorForCourse()` rather than a second copy, and `tests/landing-stats.test.js`
recomputes every field — so they still cannot silently go stale.

The trap is that there are no `import` statements to read. Deferring `decide.js`
once threw `feeBasis is not defined`; listing only the data files for Discover
threw `GRADE_ORDER is not defined`, because the report's suggestion sort uses
`GRADE_ORDER` and `meetsGradeRequirement`, both defined in `decide.js`. **Same
mistake, twice, and both times the unit suite was green and the functional probe
caught it.** `tests/landing-stats.test.js` now reads the top-level declarations
out of `decide.js`, finds which page modules reference them, and requires
`PAGE_MODULE` to list the provider — and checks the *order*, because
`async=false` makes insertion order the execution order and `decide.js` builds
its county list at module scope.

**And making it lazy must not make it optional.** Nothing in the served HTML
references the catalogue any more, so `CACHE_ASSETS` is now the only thing
putting it on the device. Verified by installing the worker, going offline and
driving the app: Decide renders "469 of 469 places to apply match" with the
network down.

**And a guard can fail its own failure message.** `every printable sheet carries
the branded header` reported that a failing page prints with "no Njia header,
date or address", and checked only that the header `<div>` existed. It existed on
all 53 pages and carried **no date on any of them** — found by print-emulating
the pages and searching for a date token, not by reading the test. This is the
paraphrase trap from the Dataset caveat one level up: there the guard accepted a
paraphrase of the claim, here it accepted a *substring* of it. When a failure
message lists three things, assert three things.

## Bytes are an access question, and nothing was counting them

Every coverage question in this repository that has a guard is answered, and
every one without a guard drifts — that is the observation
`tests/university-coverage.test.js` was written on. Payload was the next one.

The lazy split took DOMContentLoaded on throttled 3G from 5,661ms to 3,605ms by
moving 86.3KB gzipped of catalogue off the critical path, and then **nothing
measured it again**. Two PRs in one afternoon took the catalogue from 469 to 664
courses, a **15.5% rise in the lazy bundle**, and the only number anyone looked
at afterwards was a Lighthouse score — which this file separately establishes is
evidence in neither direction.

It was not, in that instance, the payload: measured, the page Lighthouse audits
grew **528 bytes gzipped, 0.6%**, because the split did its job. The reading of
94 was noise, and blaming the diff would have been the same error as inventing
the signal you wish you had missed. **A payload argument has to stand on its own
bytes**, and here they exonerated the change.

Measuring properly to prove that found something else, which is the actual
lesson: **the critical path is 146KB gzipped, not the ~87KB an earlier estimate
in this very session claimed**, because that estimate counted the files someone
remembered rather than the files `index.html` actually loads. Read the surface,
do not list it.

And on that path sat **`data/labour-market.js` at 34.7KB gzipped — the largest
single item, bigger than `js/app.js`.** Its only critical-path consumer was
`js/app.js`, which used **two of the thirty symbols it defines**:
`PLACEMENT_CALENDAR` and `PLACEMENT_MECHANICS`, both for the Application Clock.
The other twenty-eight are Discover, Decide and Connect content that every
reader who opened none of them was paying for.

**Now split**, and the cut is at the consumers rather than the subject matter:
`data/placement.js` holds the two the landing page needs and stays on the
critical path; `data/labour-market.js` keeps the rest and is loaded by
`PAGE_MODULE` for the three routes that use it. A placement date and a sector
salary look like the same kind of fact — one is needed at first paint and the
other is not, and that is the only distinction the reader pays for. **The
critical path fell 145.8KB to 115.4KB gzipped, a 20.9% cut for every
first-time reader**, and the ceiling was ratcheted 150 to 125KB to hold it: a
ceiling left at its old value after a win is not a ratchet, it is headroom for
the next regression to hide in.

`tests/payload-budget.test.js` holds three guards, and the shape of each matters
more than its number:

- **The catalogue is not on the critical path** — a property, not a byte count.
  It is the invariant the whole split exists for, it cannot be re-derived from a
  total, and regressing it throws nothing and fails nothing else. It would look
  like a slower first visit for the reader on the weakest signal.
- **A hard ceiling on the critical path**, kept at ~3% headroom on purpose.
  Nothing there should grow when the catalogue does, so a failure means
  something got wired to the wrong side of the split — and the message prints
  the per-file breakdown, because a failure reporting only a total sends you
  hunting.
- **Bytes per course, not total catalogue size.** Capping the total would fail
  on data that got better, the exact trap the artisan entry-grade guard fell
  into. Adding courses is the project; each record getting fatter is not.
  Verified by simulating +200 records: the figure *falls* from 112.4 to 104,
  so growth is genuinely free and only bloat trips it.

The unit is gzip level 9, a proxy — Netlify serves brotli and sends fewer bytes.
It is deterministic, in Node's standard library, and moves with the real thing.
The ceilings mean nothing in absolute terms; what they defend is the delta.

**And the break-test caught itself.** The first attempt to prove these guards
work produced no failure on two of the three, and the guards were fine — the
*breaks* were malformed. `index.html` writes `<script defer src="./data/…">`, so
an insertion looking for `<script src="data/…"` was a no-op; and 664 *identical*
padding strings gzip to almost nothing, so the bloat break had to use random
bytes to be incompressible. Both restored to a real failure once written
correctly. This is the Kisumu/KCPE lesson in a new place: **a break that does not
fail is more often a bad break than an inert guard, and the difference is worth
five minutes of looking.**

## A split is only proved by asking the page, and the question has to be right

The `labour-market.js` split is the third time this project has moved a classic
script off the critical path, and the first that did not ship a
`X is not defined`. What made the difference was not care — both earlier
attempts were careful — but *what was asked of the running page*.

**The unit suite went green immediately and meant nothing**, exactly as it did
both previous times. **The functional probe also passed, 26/26, including "no
uncaught page errors" — and that was not proof either.** The symbols that would
have thrown are read inside functions that the probe's route checks never reach
without a completed questionnaire, so a genuinely broken split would have sat
there silent. A probe that renders a route is not the same as a probe that
exercises what the route needs.

What settled it was asking each route directly, in a **cold context per route
with the service worker blocked** — the first visit, which is the only state
where a missing dependency is reachable — whether every symbol it references
actually resolves. Twenty-two symbols across discover, decide and connect;
`design`, `track` and `help` assert the empty set, so the check fails if a
dependency is invented as readily as if one is missed.

**Two instrument errors on the way, both of which looked exactly like a real
failure**, and both worth recognising again:

- **`typeof window[name]` is the wrong probe for a classic script.** A top-level
  `const` creates a binding in the global *lexical* environment, not a property
  on `window`. The first run reported all 22 symbols missing on all three
  routes. The code was correct; the question was wrong. The tell was that the
  one check written differently — `typeof PLACEMENT_CALENDAR !== 'undefined'`,
  an identifier lookup — passed in the same breath.
- **"Fetched on first paint" is not "on the critical path".** A request log up
  to the load event showed `labour-market.js` *and* `courses.js` being fetched,
  which reads as a total regression — `courses.js` coming off that path is the
  invariant a guard in this repo asserts. Both were the idle prefetch in
  `js/app.js`, which pulls every page module after load by design.
  DOMContentLoaded was 71ms. The critical path is what `index.html` blocks on,
  not what the tab eventually asks for.

That is the same lesson as the malformed break-tests one section up, arriving
from the other direction: there, a break that did not fail was a bad break
rather than an inert guard; here, **a failure that did fire was a bad question
rather than broken code.** Both cost five minutes to tell apart, and both would
have been expensive to believe.

The class is now guarded rather than the instance. `tests/landing-stats.test.js`
already read decide.js's declarations and required `PAGE_MODULE` to list the
provider; `data/labour-market.js` is a fourth entry in that same `PROVIDERS`
list, with its symbols read out of the file rather than hand-copied. The same
change closed a **transitive hole** that had been open the whole time: the guard
checked only `js/<page>.js`, so a symbol needed by `js/decide.js` was unguarded
on the `discover` route that pulls decide.js in — which is precisely the shape
of both historical failures. It now treats every `js/` file a route injects as a
consumer, since they all land in one shared global scope.

Both breaks were watched to fail: removing `data/labour-market.js` from the
connect route, and listing it *after* `js/connect.js` so it would execute too
late.

**And lazy still must not mean optional.** Verified the way this file already
requires: worker installed, network off, all three routes driven, every
labour-market symbol resolving, and Decide rendering "664 of 664 places to
apply match" offline.

## The fourth split, and the probe that passed on a broken one

`data/funding.js` was 10.1KB gzipped on the critical path, and `js/app.js` read
**two things** out of it: `FUNDING_SOURCES.length` for the landing figures, and
the name and deadline of at most four records for the Application Clock. The
other sixteen fields on each record — description, eligibility, requirements,
`bandAppeal`, `legalStatus`, `verification_note`, interest rate, repayment
period — are Decide content, paid for by every reader who never opened Decide.
That is the `labour-market.js` case exactly, and the same fix: **114.7 → 105.4KB
gzipped, 8.1%**, ceiling ratcheted 125 → 109.

Measured end to end rather than inferred from the bytes: on throttled 3G
(400kbps, 400ms RTT) over a gzipping server, cold context with the worker
blocked, alternating and median of five, **DOMContentLoaded falls 3,096 →
2,979ms — 117ms, 3.8%**. Report that honestly against the first split's 36%:
the remaining critical path is `css/styles.css` and `js/app.js`, so there is far
less left to take off it, and each further split buys less. **First paint does
not move** (1,856 vs 1,884ms, inside the run-to-run spread) for the reason this
file already gives — FCP waits on the stylesheet, and claiming a split makes the
page appear faster would be wrong in the same way both earlier times.

**Precomputed into `LANDING_STATS`, not split into a second data file.** The
earlier splits moved whole symbols, so a new file was right. Here the landing
page needs a *field subset of the same records*, and a hand-written file of
those would be a second copy free to drift — the thing
`tools/build-landing-stats.mjs` exists to prevent. It emits all qualifying rows
rather than the four the clock can show: capping there would couple the
generator to a `slice()` constant, and the difference measured 0.47KB against a
9.4KB saving. The filter is the app's own (`verified` **and** carrying a
deadline) and `tests/landing-stats.test.js` recomputes it — a deadline is more
perishable than a count, and this is the panel that once announced a KMTC
window four weeks after KUCCPS closed it.

**And the per-route symbol check passed on a genuinely broken `PAGE_MODULE`.**
The check this file prescribes — cold context per route, service worker
blocked, identifier lookup rather than `window[name]` — was run, reported all
six routes clean, and was *inert*. Removing `data/funding.js` from
`PAGE_MODULE.decide` changed nothing, because **the idle prefetch in
`js/app.js` warms every page module on `load`** and had already fetched the
file. The tell was in the output the whole time: `design`, `track`, `connect`
and `help` were reported as resolving symbols they do not reference, which is
the empty-set assertion failing to be empty.

Suppressing the prefetch with `window.requestIdleCallback = function () {}`
before `app.js` runs makes it exact — and that is not an artificial state, it
is a reader tapping a nav item before the prefetch completes on a weak signal,
which is the connection this project designs for. With it suppressed the same
break produced `FUNDING_SOURCES is not defined` on `decide` and the empty sets
came back empty.

This is the **third** instrument error in this family and the first of its
polarity. The two already recorded were failures that fired for the wrong
reason — `typeof window[name]` on a classic script, and "fetched on first paint"
read as "on the critical path". This one is the opposite: **a pass that should
have been a failure.** The rule covers both directions — *a break that does not
fail is more often a bad break than an inert guard* — and the corollary is
that a probe reporting a property it cannot actually observe is worth five
minutes of suspicion even when every line says PASS. The permanent guard is
still the `PROVIDERS` list in `tests/landing-stats.test.js`, which caught both
breaks (missing entry, and listed after `js/decide.js`) with the right message;
the cold probe is what proves the guard is describing the running page.

## Type has a floor, and it is 12px

An audit found **nineteen distinct sub-1rem font sizes** in `css/styles.css` —
0.6, 0.65, 0.66, 0.68, 0.7, 0.72, 0.74, 0.75, 0.76, 0.78, 0.8, 0.8125, 0.82,
0.85, 0.86, 0.88, 0.9, 0.92, 0.95rem — several within a third of a pixel of each
other on screen. That is not one decision repeated nineteen times, it is a
decision never made: each value was picked to make one component look right and
none of them knew about the others. Seven rendered below 12px; the smallest
carried real content at 9.6px.

They are now four tokens — `--fs-xs` through `--fs-lg`, 12 to 15px — with a hard
floor, guarded by `tests/type-scale.test.js`. The guard bans hand-written
sub-1rem values entirely, because the failure mode is not someone lowering a
token, it is someone adding a twentieth size for one new component.

The floor is not a style preference. These readers are on cheap Android phones,
often outdoors in bright light, and a real share of the adult-learner audience
the app deliberately courts is over forty. 9.6px is not density for them, it is
an exclusion — the same category of mistake as an entry grade recorded a tier
too high, because it removes information from the person least able to work
around it.

## Reclaiming space can cost more than it saves

The generated pages once sat in a 957px column at 1600px, leaving ~40% of the
viewport empty while the six-column table wrapped "Open entry", "Not published"
and "Ksh 134,378" onto two lines each. The reader was paying for the margins
twice — once in emptiness and once in scrolling.

The fix is a rail-plus-content split at **85rem**, and both numbers in that
sentence were arrived at by measuring after a first attempt made things worse:

- **The split first cut in at 64rem and lengthened the page.** A rail plus its
  gap left the Nairobi table 621px, *narrower* than the 957px it had, so it
  scrolled sideways and wrapped harder: 9,099px of document became 12,074px. A
  layout meant to reclaim wasted space spent 3,000px of extra scrolling doing
  it. The rail only pays once what is left fits the table, which for six columns
  is about 950px.
- **`white-space: nowrap` on the short columns is gated to 48rem and up.** At
  390px it widened the table from 647px to 738px and the page got no shorter
  (13,580 to 13,560px). The rows were never the constraint on a phone, the
  viewport was, so all it bought was 91px more sideways scrolling.

**Two more measured attempts, one kept and one rejected.**

- **Kept: `--page-max` 1480 → 1760.** At 1920 the Decide grid sat at 1120px
  inside a 1480px container, fitting three 362px columns; course cards are
  ~964px tall, so narrow columns wrap harder and the page grows. Raising the
  cap took Decide from 9,560px to **8,368px** and the grid to four columns.
  Nothing below 1480 moved — 1440, 1280 and 390 measured identical, because a
  container narrower than its own cap never touched it. Prose is unaffected:
  it is capped separately by `--prose-max` at 68ch, which is why those are two
  tokens rather than one.
- **Rejected: two-up cards on Connect.** It looked like the obvious next win —
  five cards stacked single-file in a 1,332px column. Measured, it saved
  **30px at 1920 (1.5%) and cost 148px at 1440 (6.7%)**. Two reasons, both
  general: a grid row is as tall as its tallest card, so pairing tall and
  short cards banks nothing; and these cards hold prose, so halving their
  width makes them wrap. Cards full of running text do not behave like a
  course grid, and a layout that helps one can hurt the other on the same page.

The general rule: a layout change that claims to save space has to be measured
in *document height and content width at several viewports*, before and after.
"It looks less empty" is not the same as "the reader does less work", and on a
phone the two frequently point in opposite directions.

## A date is a claim, and it perishes faster than a fee

The Application Clock in the landing hero already had four guards on it, all
green: a closed window cannot render, `-0` cannot say "Closes today", the
calendar cannot silently run dry, and no window can close before it opens. On
8 September 2026 that panel told every reader **"KMTC September intake · 23
days left · closes 2026-09-30"**. KUCCPS opened that window on 24 July and
closed it on **11 August**. It had been shut for four weeks.

Every guard was working. All four asked whether the app handled the numbers
correctly, and **not one asked where the numbers came from** — the two dates
had never been sourced at all; they were the shape of a September intake
rather than its published window. The whole rest of this project already knows
the answer to that: a figure is either sourced or absent, and `published` is a
declared claim rather than a fall-through. Fees had that discipline and the
dates, which are more perishable and end in someone standing at a portal, had
none.

So `PLACEMENT_CALENDAR` entries now carry `source` and `verified`, and
`tests/placement-clock.test.js` enforces both. The second guard is the one with
teeth and it is deliberately asymmetric: a window still open on the clock must
have been verified within **120 days**, chosen against the 90-day expiry runway
so a date is re-read before the calendar it sits in starts warning it is about
to run out. A stale *closed* window is invisible to every reader; a stale
*open* one is an instruction to go somewhere that will not take them. That is
the eligibility direction, not the fee direction — under-claim on money, never
on a door.

Two things the same sweep turned up, both of which the wrong date was hiding:

- **The live window was missing entirely.** KUCCPS reopened KMTC and Kenya
  Utalii College applications on 8 September, closing **14 September** — six
  days. The catalogue's fabricated 30 September window was occupying the row
  that should have carried it, so the fake deadline was also *displacing* the
  real one. A wrong figure is not just wrong; it fills the slot.
- **An empty clock has two meanings and rendered as one.** With no window
  open, `renderApplicationClock()` fell back to funding rows reading "Rolling"
  and "Varies — check annually". "No intake is open this week" and "Njia's
  dates ran out" looked identical, and the second reads as the first. It now
  names the last date Njia holds and points at kuccps.net, so a reader can see
  how old the answer is instead of trusting a calm panel. The 90-day guard
  should mean nobody ever meets it; it is the second line for a deploy that
  outlives the refresh.

The search per window is the same shape that works for institutions: name the
body and the cycle (`KUCCPS KMTC September 2026 intake deadline`), not the
concept. Every date in the calendar was confirmed or corrected against two or
more outlets in one pass, and the only one that was wrong was the only one that
had never been searched for.

**And a stale comment about provenance is a provenance defect.** `data/funding.js`
opened with "Every record carries `data_confidence: 'illustrative'`" while
eleven of fifteen records were `'verified'`. That flag is not documentation:
`js/decide.js` renders a verification tick from it and `js/app.js` chooses
which deadlines reach the landing hero by filtering on it. The file's account
of itself was *weaker* than what the app displays from it, which points the
next editor at downgrading a real citation to match a comment. The header now
describes the two tiers that actually exist.

## The 48 answers that had no URL

Asked why the platform is absent from search indexes, the technical answer was
that nothing is wrong: robots.txt invites crawling, the sitemap carries every
generated page, canonicals and JSON-LD are in place, and 55 static pages exist
precisely so a crawler has something to read. The submission to Google Search
Console has never been made — that is credential-gated and stays the
maintainer's — but it is not the whole story, and the rest of it was a gap
nobody had looked for.

**`HELP_FAQ` is six groups, forty-eight question-and-answer pairs and roughly
4,600 words — the largest single body of prose this project has written — and it
had no URL.** It lived entirely inside the app, drawn client-side by
`js/help.js`. A crawler asking for the front door got **2,980 characters** of
chrome. The counties got static pages, the grades got static pages,
`/open-data/`, `/analysis/` and `/docs/` all got static pages. Help never did,
and nothing noticed, because in the app it works perfectly.

That is the sixth instance of *the app is not the whole site*, and the most
expensive one, because those forty-eight questions are the closest thing this
catalogue holds to what a learner actually types into a search box: "can I do
nursing with a D+", "does my data leave my phone", "is the Germany 250,000
figure real". `/help/` now carries all of it — **35,622 crawlable characters on
one page**, against 2,980 for the entire app.

**And the first version of that page fixed one third of the problem.** It
published `HELP_FAQ` and stopped, because that was the array this section was
written about. `js/help.js` holds *three* top-level structures, and the other
two — `HELP_TUTORIALS` (five walkthroughs, ~621 words) and `HELP_GLOSSARY`
(sixteen terms, ~285 words) — stayed exactly as invisible as before. Caught by
being asked "does the tutorial have its own SEO page", not by any guard, and the
honest answer at the time was no.

The glossary was the sharpest of the three to nearly lose: **KCSE, KUCCPS, HELB,
HEF, TVET, TVETA** are definitional queries a learner types verbatim, and each
now has its own anchor (`/help/#kuccps`). Sixteen answers to "what does this
abbreviation mean" were reachable only by tapping a tab inside a single-page app.

The lesson is narrower than "check your work": **a page generated from one named
export will silently omit the others in the same file.** The generator now reads
all three by name and the build line prints all three counts, so a fourth added
later shows up as an absence in the output rather than as nothing at all.

Two decisions worth keeping:

- **One page, not forty-eight.** A page per question would be forty-eight thin
  documents differing by a paragraph, which is the doorway pattern the grade
  pages were capped at 85% reachability to avoid. Grouped headings with an `id`
  per question give a search engine a deep link without the doorway.
- **The content is read from `js/help.js` at build time, never restated.**
  `tools/build-structured-data.mjs` already reads the same array for the same
  reason: a hand-written second copy is a second thing free to drift, and this
  project has already had to stop a third being made.

And it is in `SURFACES`, so the one-list guard checks all three properties —
served link, sitemap, `llms.txt` — rather than someone remembering. Verified by
pointing the `<noscript>` link at a wrong path and watching the guard fail.

**The prospectus went in the same pass.** `/docs/` now carries the problem the
platform exists for, the five partner relationships, the four levels of
commitment and what would be reported back — 4,030 characters to 7,465. Every
figure in it is computed at build time from `EDUCATION_PIPELINE` and the
catalogue rather than typed, because a partnership page quoting a stale
candidate count is the same defect as a course card quoting a stale fee. The
partnership deck's own numbers were checked against the live data first and
matched exactly — 664, 404, 164, 14, 7, 47 — which is what made integrating it
safe.

## A ban on one phrasing is not a ban on the claim

`tests/analytics.test.js` banned the string "no analytics of any kind" and
checked the privacy modal, because that sentence had once promised something
milestone counting made false. It has been guarding one sentence on one surface
ever since.

Meanwhile the landing page's privacy block opened **"No accounts, no tracking,
no analytics."** — a different wording, the same false claim, on the surface far
more readers actually see. And the FAQ answered "Is there any tracking or
analytics?" with **"None."** Both were found by widening the guard, not by
reading the app.

That is the paraphrase trap for the third time in this file: the Dataset caveat
guard accepted a hedge instead of the claim, the branded-header guard accepted a
substring of what it reported, and here a ban on one sentence let its synonyms
stand for months. The fix is the same every time — **assert the property, not the
wording.** The guard now sweeps every shipped script and `index.html`.

**And the first version of the widened guard flagged its own fix.** "No
analytics scripts", "no third-party analytics" and "no analytics pixels" are all
true, and the privacy modal says two of them; a pattern aimed at the word
matched them too. Only the *blanket* claim is false, so the pattern excludes
anything that qualifies the noun. A guard aimed at a word rather than at a claim
will fail on the correct text, which is the same failure as passing on the wrong
text wearing different clothes.

Timing worth noting: the FAQ instance was caught **while publishing `/help/`**,
which would have put a false privacy claim on a crawlable, indexed URL. Widening
the guard and publishing the page happened to be the same change, and each
caught something for the other.

## The submission that needs an account, and the one that does not

Getting indexed has exactly one step that genuinely requires the maintainer, and
it is worth being precise about why rather than repeating "credential-gated".
Submitting the sitemap to **Google Search Console** needs a Google account, a
browser and a verified property. Checked again rather than assumed: every
relevant host answers `000` from here, and the agent proxy logs the reason in
plain text — `connect_rejected — gateway answered 403 to CONNECT (policy
denial)` for `www.google.com`. No connected MCP exposes Search Console or any
webmaster API; that was searched, not guessed. The block is real, it is current,
and routing around it is forbidden by the first section of this file.

**IndexNow is the half that needs nothing.** No account, no OAuth, no dashboard:
host a key file at the domain root, POST the URL list to
`https://api.indexnow.org/indexnow`, and Bing, Yandex, Seznam and Naver are all
notified at once. `tools/submit-indexnow.mjs` does it, zero-dependency, from any
machine with outbound network.

**Google does not participate in IndexNow**, still true as of May 2026. So it is
an addition to the Search Console submission and never a substitute — written
into the script's own header, because a tool named "submit" is exactly what
someone later assumes covered everything.

Two details that are the whole reliability of it:

- **The key is read from the key file, never written twice.** A key that
  disagrees with the file it is served from is rejected, and rejected
  *silently* — the engines simply ignore the submission. Same failure shape as a
  milestone marker that 404s and reads as "nobody got there".
  `tests/indexnow.test.js` asserts there is exactly one key file, that its
  contents equal its own name with no stray whitespace, that the script carries
  no hardcoded copy, that the file is not in the sitemap (an ownership token is
  not a page), and that `robots.txt` still lets the engines fetch it.
- **The error message has to name the real cause.** Run inside this environment
  the POST returns `403 Forbidden`, which reads exactly like IndexNow rejecting
  the key — and would send the next person to check a key file that is perfectly
  fine. The proxy's refusal is detected from the body and reported as what it
  is. A tool whose failure message blames the wrong thing is the same defect as
  a guard whose failure message lists three things and checks one.

## Measurement: count steps, never people

Njia takes exactly one usage measurement. A milestone — questionnaire finished,
course saved, application started, report downloaded — requests a static marker
file from `/m/`, and Netlify's server-side analytics reports how many times each
path was asked for. That is the whole mechanism.

The properties that make it acceptable are enforced in
`tests/analytics.test.js`, not promised in a comment:

- **The path is the entire message.** No query string, no body, no second
  argument at any call site. `recordMilestone()` may not touch `AppState`,
  `localStorage`, `uid()` or a timestamp — anything that could correlate two
  requests into a session turns a count into a trail.
- **Every name has a marker file and every marker file is fired.** A missing
  file 404s and reads as "nobody got there", which is a wrong answer that looks
  like a real one.
- **The service worker must never answer `/m/`.** Cached, every visit after the
  first is served locally and the count collapses to first-installs.
- **`robots.txt` excludes `/m/`.** A crawler fetching a marker is
  indistinguishable from a school-leaver reaching that step, and it errs in the
  flattering direction.
- **The privacy modal says all of it in the reader's words.** It used to promise
  "no analytics of any kind"; that sentence was withdrawn rather than left
  standing with a caveat elsewhere, and a test fails the build if it returns.

Fire on the state *transition*, never on the render — `finishQuestionnaire()`,
not the results page, which re-renders on every reload of a completed
questionnaire and would count one person many times.

Figures are a **floor**: DNT and Global Privacy Control suppress everything, and
offline readers are never counted. Queueing events until a device reconnects
would mean storing behaviour on a reader's phone, which is the worse trade.

## Fire on the outcome, never on the intent

The PDF button on the report ran three lines: record the milestone, promise a
print dialog, call `window.print()`. On a desktop browser that works, and it is
what every layer of verification here runs on.

Inside the **Facebook, Instagram and WhatsApp in-app browsers**, and on the
older Android WebViews this file already names as this audience's hardware,
`window.print()` is absent or a silent no-op. The reader tapped PDF, read
"Opening print dialog — choose Save as PDF", and got **nothing**. No dialog, no
error, no explanation. On the share route this project relies on most.

And `recordMilestone('report-downloaded')` fired **first**, so the single usage
measurement Njia takes counted a completed download on every failed attempt.
That is the defect `tests/analytics.test.js` exists to prevent, arriving from a
direction it did not cover: not a missing marker file reading as "nobody got
there", but a *present* one reading as "everybody did" — a wrong number that
looks real and errs in the flattering direction. The rule was already "fire on
the state transition, never on the render". It now extends: **fire on the
outcome, never on the intent.**

`beforeprint` is the discriminator, and it was measured rather than assumed:
real Chromium fires it; a deleted `print` throws and never fires it; a no-op
`print` returns cleanly and never fires it. Nothing else separates the last case
from success, which is why feature detection alone is not enough —
`typeof window.print === 'function'` is `true` for the no-op.

**Nothing in four layers could have seen this.** The unit suite has no browser.
The axe sweep does not click. And the probe's own print checks
`emulateMedia('print')`, which never goes near `window.print()` — so the two
existing "printed report" checks passed throughout. It took reproducing an
in-app browser to find, so the guard reproduces one: both failure shapes, plus
the happy path, because a fix that silenced the milestone everywhere would pass
a failure-only test while breaking the measurement it was meant to protect.
Verified by restoring the original three lines and watching all four new checks
fail.

The general form, and it is the third instance in this file: **a feature
verified only on the hardware the developer has is verified on the wrong
hardware.** Dark mode was missing from 53 pages, the favicon fell back to
nothing on older WebViews, and now the PDF button did nothing on the browsers a
forwarded WhatsApp link opens in.

## Where the outcome cannot be read, do not report one

The rule above was applied to the PDF button and **not to the button beside
it.** `exportMyData()` built a blob, called `a.click()`, and showed *"Backup
downloaded."* unconditionally. Inside the Facebook, Instagram and WhatsApp
browsers a download anchor is inert, so the reader tapped Export, read a green
success toast, and had nothing.

It is worse than the PDF case, and the reason is what the app says next. The
privacy panel says *"Switching phones? Export a backup below"* and the FAQ —
now crawlable at `/help/` — says *"Export a backup first if you want to keep
it."* Both instruct the reader to back up **before wiping a handset**, so the
false toast was the last thing between them and losing everything. The PDF
button failing costs a printout.

**The fix is not a better detector, because there isn't one.** `beforeprint`
made the print case observable; there is no completion event for a download
started from an anchor. That rules out detecting the failure — it does not
license claiming the success. So the unverifiable claim was withdrawn rather
than qualified, which is the same trade every fee record in this catalogue
makes, and a route that works everywhere now sits **beside** it rather than
being offered after the first one has silently failed: **Copy Backup Text**,
clipboard with a selectable-textarea fallback. The toast now says where to look
and what to do if it isn't there.

Two details worth keeping:

- **Feature detection catches only half, exactly as it did for print.**
  `'download' in HTMLAnchorElement.prototype` finds the older WebViews;
  it is `true` for the in-app browsers whose click is inert, the same way
  `typeof window.print === 'function'` is `true` for a no-op print.
- **`URL.revokeObjectURL()` ran in the same tick as the click**, which has
  historically cancelled the download before it began. Now deferred.

The guard reproduces both failure shapes and the happy path, in
`tests/functional-probe.mjs` alongside the print checks — a fix that simply
deleted the download would pass a failure-only test while removing the feature.
Verified by restoring the original `showToast('Backup downloaded.', 'success')`
and watching two checks fail, and by gutting the fallback panel and watching a
third.

## A guard split in two is two guards free to disagree

`every printable sheet carries the branded header` was split into a second test,
`every printable sheet is dated`, because the first failed its own failure
message — it reported "no Njia header, date or address" and asserted only that
the div existed. That split fixed the message and **left a worse bug behind
it**: the two were then free to disagree about *which pages they covered*, and
they did. The header guard scanned counties and grades. The date guard scanned
counties, grades **and `analysis`** — one directory bolted on by hand.

What fell through the gap between them: `/help/` and `/docs/` carried the header
only by the generator's care, with nothing holding them to it, and
**`/open-data/` carried none at all** — the one generated surface printing
unbranded and undated, which is the dataset page a county planner or a
journalist prints. `/docs/` is the funder-facing prospectus.

That is the per-surface-guard flaw this file already diagnosed for served links,
sitemap and `llms.txt` — *add a surface, add a line* — recurring **inside the
pair of guards written to fix a different instance of it.** So the fix is the
same one, with one improvement: a single `PRINTABLE_SHEETS()` list, both
properties asserted off it, and **the list read off the disk rather than
typed** — because a typed list is precisely the thing that drifted. A new
surface is covered the day it is generated, without anyone remembering.

Both breaks were watched to fail, and deliberately on the two surfaces the old
guards could not see: stripping the header from `/open-data/` and the date from
`/help/`.

## The lesser destructive action was the unguarded one

`deleteOkr()` and `deleteApplication()` filtered the array, saved and
re-rendered. One tap, gone, no confirmation and no undo — while **"Clear My
Data", which destroys strictly more, has always been behind a confirmation**,
as has "Retake Discovery". The guarded action was the big one; the everyday one
was not. There is no recovery path either: state lives only in that browser,
and the backup a reader would restore from is one most of them have never made.

Confirmation rather than an undo toast, because this app already has a
confirmation pattern and a second mechanism for the same job is a thing to
maintain twice. Each dialog **names what is about to go** — the objective, or
the course and how many steps are marked done — so the reader is deciding about
this record rather than agreeing to a generic warning. The application dialog
also says the course stays saved in Decide, because that is the fear that would
make someone hesitate and it is unfounded.

Found by driving Track in a browser. Nothing in the suite covered that module's
interactive state at all: the probe rendered the route and never created,
toggled or deleted anything in it.

## Count the bars, then ask what a reader actually hears

The same audit said the progress bars needed `role="progressbar"`. Measured
against the accessibility tree rather than applied on sight, that was **wrong in
both directions**.

It was wrong about the count. The audit found one bar, because the probe
listing selectors guessed at `.progress-track`, `.progress-fill`, `.score-bar`
and missed `.score-bar-track` and `.report-bar-track` entirely. There are
**four**.

And it was wrong about the fix for three of them. `Question 3 of 16` is text
directly above the questionnaire bar; both Element bars sit beside their own
`${score}%`. Giving those a progressbar role would make a screen reader
**announce the same figure twice**. They expose no node at all as empty styled
divs, which is the correct outcome for a graphic that duplicates adjacent text,
so they were left alone.

The OKR bar is the one that was genuinely carrying information: its percentage
is **never rendered as text**, so a reader got the objective, the status badge
and each key result and no summary of how far along it was. Confirmed by
reading the CDP accessibility tree — `(no exposed node)` — rather than by
inferring it from the markup. It now carries the role, the value, a name from
its objective, and `aria-valuetext` phrased as *"1 of 3 key results done"*
rather than leaving the reader with "33 percent", because the count is the
sentence the bar is drawing.

The general rule, and it is the same one this file keeps arriving at from new
directions: **an accessibility fix is a claim about what a reader receives, so
measure what they receive.** "Add ARIA to the bars" is the vocabulary answer;
"three of these already say it in words" is the property answer. Adding a role
where the information is already spoken is not a neutral improvement — it is
noise added to the reader least able to skip it.

**And the probe for it asked the wrong question first.** `clickByText('Delete
OKR')` reported "confirming actually deletes the OKR" as a failure while the fix
was correct: once the dialog is open there are **two** visible buttons with that
exact text, and an unscoped `querySelectorAll` finds the card's. Scoped to
`.modal-sheet` it passes. That is the same five-minute distinction as always —
a failure that fires can be a bad question rather than broken code — and it is
now the second one in this session alone.

## The questionnaire made a promise and the app did not keep it

`id_5` and `ho_2` are the diagnostic's only free-text questions. Both were
stored and read back in **exactly one place** — refilling the textarea if a
reader navigated backwards — and reached no result, no report and no printed
sheet. Njia asked a young person to write something reflective and discarded it.

Stated that way it reads as an unused field. It is worse, and the placeholder
is where it announces itself: `ho_2` asks *"If money and image were not a factor
at all, what would you do?"* and tells the reader, in those words, **"this feeds
your 'Life Three' Odyssey Plan"**. `design.js` has that plan — `life3`, subtitle
*"What you'd do if money or image were no object"*, the same question — and it
opened blank, so the reader retyped what they had just written. That is the
`"Backup downloaded."` defect in a different place: **a claim the interface
makes and does not keep.**

The difference is what to do about it. The backup toast asserted something
unverifiable, so the claim was withdrawn. Here the claim is *deliverable* — the
answer exists and the destination exists — so it is kept rather than deleted.
**Withdrawing is the fix only when the promise cannot be met.**

Two decisions inside it:

- **Echoed onto the plan, not written into its year fields.** Those are a design
  exercise the reader authors; putting their questionnaire sentence into one as
  though they had typed it there is presumptuous, and it makes a five-year plan
  out of an offhand answer. Showing it where they are writing is what "feeds"
  honestly means.
- **Printed verbatim and never scored.** Mining the text for keywords to move
  cluster totals would be a claim about what the words mean, made by a matcher
  nobody could check — the thing this catalogue refuses everywhere else. Their
  value is that they are the reader's own sentences on a sheet carried into a
  conversation with a parent or a bursary committee, beside figures that are
  otherwise all Njia's. The report says so: *"Njia does not score these."*

The helper lives in `js/app.js` rather than `js/discover.js` because
`js/design.js` needs it and does not load discover.js — putting it there would
have thrown on the Odyssey tab, which is the shape this repo has shipped twice
and the `PROVIDERS` guard exists to catch. It costs 0.6KB gzipped on the
critical path with the CSS, leaving 3.0KB under the ratcheted ceiling.

**And a third instrument slip in the same session**, worth recording because it
is the cheapest kind to believe: the verification run printed the report section
sliced to 190 characters and `ho_2` fell off the end, which read exactly like
"the second answer is missing". It was present. Print the whole thing before
concluding something is absent.

## Under-claim on a figure. Never on an eligibility.

"When sources conflict, record the more restrictive figure" is this project's
instinct and it is usually right. It is **backwards for entry grades**.

Quoting a **fee** high leaves a reader pleasantly surprised. Quoting a **grade**
high removes the card from their screen altogether — the learner never discovers
the course exists and cannot even ring up to ask. The conservative direction on
money is the exclusionary direction on eligibility.

Sixteen artisan records at Kisumu and Eldoret national polytechnics carried a
minimum of D for exactly this reason, deliberately and with the reasoning
written in the note. It hid two national polytechnics from the readers with the
fewest options, and it was why those counties still read as blind while their
polytechnics sat in the catalogue.

**E is the KUCCPS national floor for artisan (Level 4) placement.** No artisan
record may sit above it beyond the D- some institutions publish — guarded in
`tests/sector-coverage.test.js`. Where sources genuinely conflict, show the
course at E and put the conflict in the note: a reader told to confirm keeps
their agency; a reader shown nothing does not.

Before adding a course, check whether the institution is already listed. Kisumu
National Polytechnic already had all five artisan courses that looked missing —
the duplicate guard caught the attempt to add them again.

## An either/or in a published requirement is not a floor

Sigalagala (Kakamega) and Siaya National Polytechnic both publish their artisan
minimum as **"a KCPE certificate or a KCSE mean grade of D-"**. Seven records
read that as D- and wrote the reasoning into the note: "the explicit KCSE figure
is recorded rather than reading the slash as open entry".

That is the Kisumu/Eldoret mistake again, at two more institutions, and it was
what left Kakamega and Siaya reading as blind while their own national
polytechnics sat in the catalogue. **A KCPE certificate is an alternative to the
KCSE grade, not an addition to it**, so a learner holding an E clears the
published bar. KCPE is not marked in letter grades at all, which is why "KCPE
mean grade D-" cannot be the reading.

It was not even a judgement call by the time it was found: five institutions
with the identical wording — Kisumu, Eldoret, Kisii, Michuki, Bureti — were
already at E, one of them saying outright "or a KCPE certificate, so an E clears
it and E is recorded". Two were out of step with sixty. **When a record's own
note explains why it departs from the rule, read the explanation — that is where
this kind of error announces itself.**

## A proxy guard fails on data that got better

`artisan entry grades reflect what each institution publishes` required **three
or more distinct entry values** across the artisan tier, on the reasoning that
institutions publish different bars. Its comment named four: "Eldoret states D,
Sigalagala D-, Meru D- or KCPE, Kabete E". Every one had since moved. The tier
now legitimately holds two values, E and open, so the count fell to two and the
guard failed — **on data that was more correct than the data it was written
against**.

Variety was never the property worth defending; it is an accident of which
institutions happen to be listed. The property is that **no record claims the
floor without evidence for the floor**. Asserted directly — a record at E must
say *why* E in its own note — it immediately found eight records the count could
never see, at Lodwar, Mandera and Laisamis. All eight were correct: they word
their open tier as "open-ended" and "other course categories open", so the
guard's vocabulary was widened rather than the records changed, exactly as the
Don Bosco and St. Kizito case in the same file already records.

Two smaller traps from the same change. **Break a guard properly before
believing it works** — the first attempt to prove this one stripped one KCPE
mention from a note that contained two, saw no failure, and nearly concluded the
guard was inert. And **`COURSES` comes out of a `vm` context**, so arrays
derived from it carry that realm's `Array` prototype and `deepStrictEqual`
rejects them against a literal `[]` even when both are empty. That is why every
other check in `provenance.test.js` joins to a string first.

## Money may reach Njia, but never the catalogue

Njia is free to every learner and funded from the institutional side: county and
institutional deployment, data licensing, programme funding, and paid
institution listings. All four are set out on `/docs/`, which now carries a
contact address — it previously carried none, so a funder could read the whole
proposal, spend 2.6MB on the deck, and have nowhere to write. **A conversion
path that ends in a dead end is worse than one never built**, because the reader
has already spent the attention.

The listing route is the one that could end the project, so its refusals are on
the page in the reader's words rather than in a policy nobody opens, and
`tests/partnership.test.js` asserts them **one at a time**:

- Payment never affects **ranking or ordering**. No paid placement.
- Payment never affects a **fee basis or an entry grade**. A paid listing meets
  the same provenance standard as every other record.
- A paid listing is **disclosed** as one.
- A listing that cannot be honest is **declined**, and the money with it.

A page keeping three of the four has kept most of a sentence and lost the claim,
which is why the guard does not accept the paragraph as a whole. The address
must also stay byte-identical between the page and `llms.txt`: an answer engine
quoting a mailbox the page does not advertise is the same dead end by a longer
route.

## The yield floor is real, and Nakuru is still behind it

Three fresh searches against Rift Valley National Polytechnic confirmed its
artisan bar again — "KCPE or KCSE mean grade of D- and E", so an E clears it —
and returned **not one artisan course name**, the same result recorded the last
time. The course lists are in institutional PDFs on egress-blocked hosts.

Kenya's **first e-mobility curriculum** — Electric Vehicle Assistant Technician,
NSC II, **KNQF Level 3**, developed by Pamoja for Transformation with GIZ WE4D,
the WTS Foundation and NITA — is a genuine finding and sits *below* artisan,
which makes it precisely this catalogue's reader. It is still a pilot training
180 trainees with **no named delivering institution**, so it yields a lead and
not a record. Recording it against a plausible polytechnic would be the
placeholder trap with a curriculum attached.

## Every coverage question with a guard is answered; every one without is drifting

This project measured county reach to the county and did not measure its own
institution register at all. So the county floor was accurate to the name, and
the answer to "is this university listed" was whatever it happened to be —
discovered only when a reader asked about a specific institution.

What that concealed: **Gretsa**, chartered November 2025, absent. **Baraton**,
**Great Lakes Kisumu**, **Kenya Highlands**, **Scott Christian**, absent. **The
Co-operative University of Kenya** — a public university publishing a
certificate-to-diploma-to-degree ladder, the rarest and most useful shape in
this catalogue — absent. Njia held 16 of 36 chartered public universities and 16
of 32 chartered private ones, and nothing in 270 tests said so.

None of it was found by the suite. All of it was found by being asked, one name
at a time, which is the slowest possible way to audit a register and the one
that leaves the gaps you were not asked about.

**The generalisation is the point.** A catalogue that ratchets one coverage
metric and leaves the rest unmeasured is not careful, it is careful in one
direction. `tests/university-coverage.test.js` now holds the CUE denominators —
36 public and 32 private chartered, read August 2026 — ratchets both counts,
fails if a listed university carries no course, and caps the number of
single-course stubs, because eleven of seventeen private universities were stubs
when it was first measured and a stub is not coverage.

It also **names the institutions known to be missing** rather than reporting a
number, for the same reason the closed counties are named: a gap inside an
aggregate is a gap nobody looks at.

**Before adding data, diff against the register.** Not after, and not when
prompted. The question "what does the authority say exists" is one search, and
it reorders everything that follows.

## The instructions drift too, and nothing was watching them

An audit found this file quoting **469 courses** against a catalogue of 664,
a unit suite of **270** against 283, an institution register of **149** against
164, and "**Twenty** remain" three hundred lines above another paragraph in the
same file saying sixteen. Every figure was true when it was typed.

That is this file's own rule turned on itself — *every coverage question with a
guard is answered; every one without is drifting* — and the drift is worse here
than in a data file, because CLAUDE.md is what a new agent reads first. A stale
figure in the instructions is a wrong instruction, and the specific error it
invites is the one already warned about under `/open-data/`: quoting a number
from earlier instead of re-measuring.

`tests/claude-md.test.js` now recomputes the figures this file asserts about the
**present** and fails when the prose falls behind. Two rules for extending it:

- **Only guard a sentence that claims the current state.** "It was 23", "40,
  then 19, then zero", "56 states passed while text sat at 9.6px" are incident
  history. Rewriting history to match the present is how the lesson is lost.
- **Where a number will keep moving, stop stating it.** The institution register
  said "the two numbers agree at 149" as a present-tense claim. It now says they
  must agree, and the guard defends the *absence* of a pinned value — because
  the next 164 is just as perishable as the last 149.

And the guard nearly shipped with the defect it exists to catch: its failure
message read "(sentence not found at all)" instead of naming the stale figure,
because the regex it built to find that figure was itself malformed. Same shape
as the branded-header guard that reported three things and checked one. **Break
a guard and read the message it actually prints**, not the one you meant to
write.

## Coverage: measure what a reader can reach, not what exists

County coverage was tracked as "single-cluster counties". That metric flattered
the catalogue, because it counts what EXISTS rather than what a given reader can
REACH. Twenty-three counties held one KMTC campus running nursing at C+ and D+,
so a school-leaver with a D or an E who filtered Decide to their county and
their grade got an **empty list** — not a short one. To the person least able to
move away from home, that reads as "there is nothing here for you", and it was
never true: Njia simply had not listed the county technical provision.

The metric is now the **eligibility floor**, ratcheted in
`tests/sector-coverage.test.js`: the number of counties where an E-grade learner
sees nothing may fall but never rise, and the four closed deliberately (Turkana,
West Pokot, Mandera, Marsabit) are named so a future edit cannot quietly reopen
one inside an aggregate that still looks fine. Zero remain — lower the constant when you close more. It was 23; Kakamega and
Siaya were closed by re-reading an either/or in a published entry requirement
rather than by finding new provision, and Bomet from the funding side.

**The gap is almost always a missing institution, not a missing course.** Eight
counties were closed in one pass by searching per county for its technical
college and finding one that had never been listed — Baringo Technical College,
Bumbe TTI (Busia), Kaiboi National Polytechnic (Nandi), Kisii National
Polytechnic, Taita Taveta National Polytechnic, Michuki National Polytechnic
(Murang'a), Bungoma National Polytechnic and Bureti TTI (Kericho). Every one of those counties already had a KMTC campus and a
university in the catalogue and still read as blind, because the tier that was
missing was artisan — the only tier this metric's learner can enter.

The query that works is the county TVET roll-up first (`Technical and Vocational
Education Training institutions in <county> County`), then the named institution
(`<institution> artisan courses list entry requirements`). Going straight to the
institution fails when you do not yet know its name, and the roll-up alone names
no courses.

**Watch for the name collision.** Rift Valley National Polytechnic (Nakuru,
formerly RVIST) and Rift Valley Technical Training Institute (Eldoret) return in
each other's result sets, and the Eldoret one is already listed. A course
attributed to the wrong county is worse than a missing one.

Every county in Kenya has public technical provision. When a county looks empty,
the gap is in this catalogue, not in the county. Find the institution by naming
the county and searching per institution, then list only the courses a reachable
source actually names — all four of these run more than is listed, and each note
says so rather than padding the catalogue with plausible programme names.

**Two more counties closed, and both were a missing institution.** Homa Bay held
**Mawego National Polytechnic** — elevated from Mawego TTI on 1 January 2024 and
never listed here, which is why the county read as blind while a national
polytechnic sat inside it. It publishes the Konoin ladder verbatim ("C- for
Diploma; D plain for Certificate; other course categories are open"), so artisan
is open entry. Kajiado held **Masai Technical Training Institute**, teaching
since 1986, whose county TVET guidance gives the artisan minimum as E outright
and whose published list names two artisan courses. Eighteen counties remain.

**Two more, and the first private institution to close a county.** Kirinyaga was
closed by **Sagana Technical Training Institute** — private, TVETA licence
`TVETA/PRIVATE/TVC/0059/2016`, five named artisan courses and *no published fee
or entry bar*. So the records carry a null fee saying the institute publishes
none, and the KUCCPS national floor of E rather than a stricter figure invented
for it. A private institution with named courses and no fee is still worth
listing; a public one with a published fee and no named course is not.
Nyandarua was closed by **Nyandarua National Polytechnic**, whose artisan bar is
the familiar "KCPE or KCSE mean grade of D- and E". Sixteen counties remain.

**The yield floor is a property of the source, not the county.** Four counties
were worked and failed in the same pass, and all four failed the same way: the
institution was confirmed and no artisan *course name* was published anywhere
reachable. Embu has Manyatta TVC ("Diploma, Craft and Artisan courses", no
artisan named). Elgeyo-Marakwet has Kerio Valley TVC, public, five departments,
and an aggregator that lists its course count as literally `(0)`. Wajir South
TVC names only craft and diploma. Nakuru has been searched three times now.
**A named department is not a named course** — the Bungoma and Mawego records
exist because a source states that department runs artisan *alongside* craft and
diploma, which is a different claim from listing five department names.

The pattern still holds without exception: **every county closed so far was
closed by finding an institution, never by finding a course at an institution
already listed.** When a county reads as blind, search the county roll-up first and ask
which institution is missing.

**A count of institutions is not a count of institutions that do anything.** The
provision-analysis guard reports the number that actually carry a course, and it
caught that `mku` and `maseno` sat in `data/institutions.js` with **zero courses
attached** — invisible to every reader, and enough to make the register size
disagree with the page's own rows. Both now carry records and the two numbers
agree — 164 at the last count, and the figure moves every time a university is
added, so re-measure it rather than quoting this line. Whenever the register
grows, check the two numbers against each other rather than quoting the register.

Closing those two also settled how to list a university whose bar is not
published. **Record the floor you can defend and drop the programmes you
cannot.** Maseno is public, so there is no per-programme price and the SCFM note
applies; MKU is private and publishes its fees where this build cannot read
them. Both take the national KUCCPS degree minimum of C+ — but MKU's Bachelor of
Pharmacy and BSc Nursing are *competitive*, and quoting C+ against them would
send a C+ learner at an application they cannot win. They are **left out
entirely**, and the note says they exist and why they are absent. Narrowing the
scope is the honest move where narrowing the claim is not available; the
eligibility rule says never quote a grade high, and it does not license quoting
one low to look generous.

**The search has a yield floor, and it has been reached for the thin counties.**
Eight searches across Nakuru, Kwale, Makueni, Kitui and the county roll-ups
returned exactly one usable institution-level fact — that Rift Valley National
Polytechnic's published artisan minimum is "KCPE or KCSE mean grade of D- and E",
so an E clears it — and **not one artisan course name**. Wote TTI (Makueni) went
the same way: entry confirmed at "D- downwards", 80+ courses claimed, names
surfaced only as a mixed-level fragment prefixed "some specific course examples".
The course lists live in institutional PDFs and every host is egress-blocked, and
the summariser bleeds RVTTI/RVIST results into every RVNP query.

A confirmed institution with no sourced course name yields **no record**. Not a
plausible one, not a "Certificate in General Studies" placeholder. The 14
remaining thin counties each hold one KMTC campus and two courses; closing them
needs a source this environment cannot currently reach, and saying so is the
honest end of that thread rather than a reason to invent the last mile.

## Agriculture is a quarter of the economy and was 44 courses

`data/sectors.js` has said all along that agriculture is "nearly a quarter of
the entire economy and the largest single employer in the country". The
catalogue held **44 agriculture courses of 664**, across 15 institutions in
**13 of 47 counties**, and exactly **one** of them was artisan — the only tier
this project's core reader can enter.

The gap was not the universities. Bukura, Egerton, Baraka and JKUAT were all
listed. What was missing was an entire family of national training institutes
that nobody had thought to search for, because they sit under the **State
Department for Livestock Development** rather than under TVETA or KUCCPS, and
they do not appear in a TVET roll-up:

- **Dairy Training Institute, Naivasha** (Nakuru)
- **Animal Health and Industry Training Institute (AHITI)** — five campuses:
  Kabete, Nyahururu, Naivasha, **Wajir**, Ndomba
- **Meat Training Institute, Athi River** (Machakos) — established 1972 and the
  only institute in Kenya mandated to teach meat inspection

**Nakuru is closed, on the fourth attempt.** This file records three previous
searches against Rift Valley National Polytechnic that confirmed an entry bar
and returned no artisan course name. The Dairy Training Institute has two —
Dairy Farm Management and Dairy Plant Management, six months, **Ksh 47,800**,
and an entry requirement of *"a KCSE or KCE certificate"* rather than a grade.
That is the Sigalagala either/or pattern again: a certificate is not a mean
grade, so the tier is open entry and a learner with an E clears it. Sixteen
E-blind counties become fifteen.

**The query that worked was the funder, not the county.** This is the
scholarship-listing lesson generalised: when provision searches come back dry,
search *who runs the training* rather than where it is. A ministry's own intake
advertisement names institutes, courses, entry bars, durations and — unusually
for this catalogue — **per-course fees**, all in one document.

Three honest limits, recorded because the temptation was to round them up:

- **AHITI Wajir and Nyahururu do not close their counties.** Both are in
  E-blind counties and both advertise artisan courses, but no artisan course is
  *named* in any reachable source — only certificates at C- and diplomas at C.
  A confirmed institution with no sourced course name yields no record, so the
  provision is listed and the floor is explicitly not claimed to have moved.
- **The Meat Training Institute publishes the Konoin ladder verbatim** — "C-
  and above for Diploma; D plain and above for Certificate; other course
  categories are open" — so its artisan tier is open entry. Six certificates
  are named; no artisan course is. Only the six are listed.
- **A published range is not a fee, but its upper bound can be.** The Diploma
  in Dairy Production and Processing is advertised at Ksh 160,300–165,300 for
  one named course at one institution. The midpoint rule forbids splitting it;
  the money rule says quote high. So 165,300 is recorded and the note states the
  range. That is the opposite direction from the entry-grade rule on purpose:
  over-quote a fee and the reader is prepared, over-quote a grade and the card
  disappears.

**And the sector register did not know the words the ministry uses.** "Dairy
Plant Management", "Meat Inspection" and "Abattoir Operation" matched no sector
at all — the pattern knew `farm` and `livestock` but not `dairy`, `meat` or
`abattoir`, so three of the new courses would have been invisible to every
sector filter. Vocabulary widened, course names left alone, exactly as the
Don Bosco and Co-operative University cases in this file already record.

**The insert broke and the script said it worked.** `data/courses.js` ends its
last record with `}` and *no* trailing comma, so appending a block produced
`} {` and the file stopped parsing — while the script printed "wrote 4
institutions and 15 courses". Caught by the three-line read-back this file
mandates, not by the script's own report. The second failure was subtler and
the same shape: ten null-fee notes said the institute "publishes no per-course
fee", which is not one of the four literal phrases the absence guard requires.
Both were found by asserting the properties on the parsed data, which is the
whole reason that rule exists.

## Agriculture, measured again: the count was the least useful number

Asked to fix the agriculture gap, the headline was 122 of 1,334 records against
roughly a quarter of GVA. The **shape** turned out to matter more: **68 of those
122 were degrees at C+**, with 25 at D or below, and 22 counties in the register
held no agriculture record at all. In the sector that employs most Kenyans this
catalogue was top-heavy — which a percentage cannot show you.

**Agricultural Training Centres are absent as a category.** Found by searching
the register for a KIND of provider rather than a name, the way the
mission-hospital schools were. They are county-run, one per county, and they
train at exactly the band that is thin here. Worth working; mostly short farmer
courses, so check whether a given ATC award is an entry route from KCSE before
recording it.

**Three counties closed, and two of the three were missing institutions.**
Kitale National Polytechnic — in Kenya's main grain-growing county, absent
entirely — and Bunyala TVC in Busia. The third, Kisii, is the rarer case: the
polytechnic was already listed and the whole course FAMILY was missing. Worth
checking wherever a polytechnic sits in a county that reads as blind for
something.

Two rulings from the pass:

- **A duration can come from the award when the campus does not publish one.**
  Kisii publishes no length for its KNEC Diploma in General Agriculture; the
  same award is published at three years by Kitale, Bunyala and KSA. Three
  institutions agreeing is a fact about the award, and the note says so because
  the fee is scaled from it. This is not the artisan case, where two
  institutions here disagree about one award's length — that disagreement is
  the evidence that no national figure exists.
- **The KSA award names were not the school's own.** Eight records carried
  titles the school does not confer. Renamed to its published awards with the
  previous title kept on each card. Course identity is (name, institution), so
  a reader searching the exact programme title is who that convention is for.

**And agribusiness had been filed under Business** — in a sector literally named
"Agriculture and agribusiness". `business` sits ahead of `agriculture` in the
first-match-wins array. Seven degrees, shipped and invisible. Third instance of
the wrong-sector shape, third caught by printing the resolved sector on insert;
`tractor` was a fourth find in the same pass, and that one announced itself
because it matched nothing.

**Stated plainly because it would otherwise flatter the work: the reclassification
moved agriculture by 8 records without adding any provision.** A metric moved by
re-filing is not a gap closed, and the two should be reported separately.

### The ATC question is settled: the category can yield records

The open worry above was that ATCs run short farmer courses and so might never
produce a row in a catalogue read by school-leavers. **Nakuru ATC is certified
as an A-TVET institution** — Agricultural Technical and Vocational Education and
Training — so at least some ATCs are accredited to award framework
qualifications, and the KNEC agriculture certificate tier admits at **D plain**.
The category is workable. What it still needs is an ATC **in a county that reads
as blind**, with award titles rather than a department name; Nakuru already has
agriculture four times over, so it closes nothing.

### Three more attempts, and all three failed differently

Worth recording because each names a different blocker, and "search Homa Bay"
otherwise sends the next person over ground already covered:

- **Michuki National Polytechnic (Murang'a) — a clean negative.** Its five
  departments are ICT, Electrical, Mechanical, Applied Science and Institutional
  Management. There is no agriculture department to find. That is a fact about
  the institution, not a yield floor, and Murang'a will not close this way.
- **Mawego National Polytechnic (Homa Bay) — the yield floor exactly.** Two
  differently phrased searches confirm an *Agriculture and Environmental Studies*
  department, an aquaculture centre of excellence, and the entry tiers (C- for
  diplomas, D+ craft, E artisan) — and **name no agriculture award at all**. A
  named department is not a named course, so no record. Homa Bay stays blind.
- **Jeremiah Nyagah National Polytechnic (Embu) — a contradiction.** Absent from
  this register entirely and a genuine gap (1984 as Rwika Technical Institute,
  TVETA accredited, 50+ courses). Its own site names five departments with no
  agriculture among them, while its programme portal lists a *Diploma in
  Agriculture (Module I)*. That attributes nothing. **Listing the institution on
  its other departments is legitimate and separate work.**

**Two of the three are institution facts rather than search failures**, which is
the distinction worth carrying: a polytechnic with no agriculture department is
answered, and re-running it wastes a pass. Only Mawego is worth another look,
and only with a source that names an award.

## The floor is not the catalogue, and only the floor was measured

Asked why the work kept fixating on E-grade counties, the honest answer is that
**the eligibility floor is the only coverage question in this repository with a
ratchet, so it is the only one that ever got answered.** That is this file's own
warning — every coverage question with a guard is answered, every one without is
drifting — with the author of the warning as the example.

Measured across the grade range for the first time, the fixation was also
**partly redundant**: the D-blind set is 11 counties and the E-blind set is 14,
and they are very nearly the same counties. Closing an artisan course moves both
at once, so the marginal reader reached by the fourteenth E closure is small.

What no metric here had ever asked is **how much a county holds at all**:

- **Four counties list exactly two courses**, and in all four the only provider
  in the catalogue is a **KMTC campus** — Isiolo, Lamu, Makueni, Tana River. It
  was six; Nyamira and Vihiga were closed by finding their technical institutes.
- KMTC teaches one national programme set at forty-odd campuses, so those are
  not six small catalogues. They are the same two records, six times.
- Not one of them is "blind" at the top of the range. A learner there opens
  Njia, is shown nursing and community health, and that is the county.

The floor metric is structurally unable to see this: it asks whether the
*lowest* door in a county is open, never how many doors exist. A county with two
courses and a county with forty are identical to it.

So there are now two ratchets, in `tests/sector-coverage.test.js` — counties
whose entire provision is a single institution, and the sharper subset whose
only provider is a KMTC campus — and **the finding is published on `/analysis/`
as Finding 1** rather than living in a test file. That placement is the whole
lesson repeated: the eligibility floor went unnoticed for months precisely
because the most decision-changing number this project held existed only as a
constant in a test.

The remaining figures, measured in the same pass and left unguarded on purpose
because they are findings about Kenya rather than about this catalogue:
**the institution's own published figure for that named course sits on 14
records** - a count that has not moved since it was first measured, because
earning it means reading a fee off a schedule this build cannot open - and
about two thirds of the catalogue carries no figure at all. Re-measure both
rather than quoting this line: the denominators move every pass, and the second
figure moved by twenty points while this sentence sat still. `employment_rate` and `median_salary_kes`
are null on **every single record**, which llms.txt already declares as a
refusal rather than a gap. Agriculture remains **14.4 percentage points** below
its share of GVA. Do not fill any of these by inference.

## The gap can be a duration, not a course name

Kwale is closed. **Kinango Technical and Vocational College**, public, in Samburu
in Kinango sub-county, was never listed — the county read as blind while a
Ministry of Education TVC sat inside it, which is the pattern this file has now
recorded a dozen times: *the gap is almost always a missing institution*.

Its artisan entry is the Sigalagala either/or for the eighth time. One source
gives a KCSE minimum of D-, the college's own artisan requirement is "a KCPE
certificate or equivalent", and KCPE is not marked in letter grades at all — so
the certificate is an alternative to the grade and an E clears it. Recorded as
open entry with the conflict in the note. Fourteen E-blind counties remain.

**But two counties failed on something this file had not seen before, and it is
worth naming because it is not the yield floor as previously described.** That
floor was always "a confirmed institution with no sourced *course name* yields
no record" — Nakuru three times, Embu, Elgeyo-Marakwet, Wajir South. Vihiga and
Nyamira are a different shape:

- **Ebukanga TVC (Vihiga)**, public, under the Ministry of Education, names
  **Artisan in General Fitting** and **Artisan in Welding and Fabrication**.
- **Borabu TVC (Nyamira)**, public, names **Artisan Certificate in Electrical
  Installation and Wiring**, and publishes the artisan minimum as **E outright**.

Course names, tier, ownership and entry are all in hand. What is missing is
**`duration_months`**, and no record in this catalogue carries a null one — it
is displayed to the reader and it is what scales the national public-TVET rate
into a total. So the missing field blocks two otherwise complete records.

**The tempting fix is the placeholder trap wearing new clothes.** 109 of 131
artisan records run twelve months, so twelve is the obvious guess and it would
be invisible in the data — which is exactly what made Ksh 420,000 on twelve
degrees invisible. A duration is a fact about a course, and a wrong one is the
same class of defect as a wrong fee. Searched for a national standard to cite
the way the Ksh 67,189 rate is cited, and KUCCPS publishes none: artisan sits at
KNQF Level 3/4 with a 300–599 hour band, and turning a band into "three months"
is the midpoint rule this file already forbids.

So both are recorded here as leads rather than as records, with the exact
missing field named, because "search Vihiga" sends the next person over ground
already covered.

**And the follow-up search settled WHY it cannot be filled, which is worth more
than another dry attempt.** Three further angles were worked: the KUCCPS
programme portal directly (`students.kuccps.net/programmes/detail/…`), the
per-institution "KUCCPS course list, requirements, fees & duration" aggregator
pages, and the examining body's own standard. The last one is the answer:
**KNEC publishes no single artisan duration.** Sources give one year at some
institutions, two years — four semesters with industrial attachment — at others,
and 2–3 years elsewhere. Duration is genuinely institution-specific for this
tier, which is exactly why no national figure can be cited the way the
Ksh 67,189 rate is, and why picking twelve months would be inventing an
institution's fact rather than applying a national one.

So the remaining route is the institution itself: Ebukanga's registrar
(`registrarebutvc@gmail.com`) or Borabu's prospectus. That is a phone call or an
email, not a search, and it is the honest end of this thread from here. Do not
re-run the county, institution or national-standard searches; all three are
done and recorded.

## The field audit: two dead columns, and one live claim with no provenance

Asked for *data* gaps rather than eligibility ones, the right instrument is
field completeness across every record, and it found three different things
that look alike and are not.

**Honest absence.** `employment_rate` and `median_salary_kes` are null on every
record in the catalogue. Every one was invented, all were removed, and `llms.txt` declares
the refusal outright because Kenya publishes no per-course graduate outcomes.
`paybackMonths()` therefore returns null for every course — and it stays,
documented and unit-tested, because it is correct arithmetic waiting for
evidence rather than dead code. Read the comment before deleting it.

**Honest repetition.** 43 records share a description and 44 a career-path
list. That is not the placeholder pattern: KMTC teaches one national curriculum
at forty-odd campuses, so identical text is the *true* answer. The repeated-fee
guard exists because a repeated **number** is indefensible; repeated prose about
one national programme is not. Do not "fix" it.

**And the real gap: `intake_months` is the only claim on a course card with no
provenance at all.** Every record carries it, most the same
`["January","May","September"]`, twelve distinct patterns across the catalogue —
and **not one record has an intake source or verification field**. That is the
shape of a TVET intake cycle rather than a set of published calendars, which is
precisely what `closes 2026-09-30` was to a September intake. The placement
calendar got `source` and `verified` after that incident; the per-course intakes
never did, and there are 680 of them against one calendar row.

It errs in the exclusionary direction as well: over-quote a fee and the reader
is prepared, but tell them a college runs a May intake when it only takes
September and they arrive at a door that will not open, a year late. That is the
eligibility direction, where this project under-claims.

Sourcing every record is not available — the yield floor established across a
dozen counties is that institutional calendars sit in PDFs on egress-blocked
hosts. So the fix is the one this file already prescribes when research fails:
**stop stating it as fact.** The card now reads "Intakes (confirm with the
institution)", and `tests/provenance.test.js` fails if that caveat goes while no
record carries intake provenance — so sourcing the months is what removes the
hedge, not editing the string.

Two institution websites were found and added in the same pass (Mandera TTI,
Meat Training Institute Athi River). The two AHITI campuses keep `website: null`
on purpose: they are campuses of a State Department for Livestock Development
institute with no per-campus site, and a null is the accurate value.

## The registrar was not the only route left, and the award page was

Two counties were recorded as blocked on one field - `duration_months` for three
named artisan courses - with the honest conclusion that only a registrar could
supply it. Pushed on that, **two of the three were closed from the open web**,
and the lesson is about which page was asked rather than how hard.

- **Borabu TTI (Nyamira)** publishes the duration on **its own department page**:
  artisan is Level 4, KNEC-accredited, **one year**. Aggregators had never
  carried it; the institute's own site did. Search the institution's own domain
  before concluding an institution does not publish something.
- **Ebukanga TVC (Vihiga)** does not publish a duration - but the **KNEC award
  does**. The Artisan Certificate in Welding and Fabrication is published as two
  years, four semesters, with industrial attachment. That is a qualification-level
  fact about the named award, which is a different and legitimate source from a
  national average applied to an institution.

**And the third is now listed with its duration absent, which is the correction
that matters.** Ebukanga's *Artisan in General Fitting* has no published
duration for that award; the nearest hit is *Artisan Certificate in Fitting and
Turning* at one year, a DIFFERENT named award, and course identity here is
(name, institution) - transferring it would be the placeholder trap by
adjacency. The first instinct was to leave the record out entirely.

**That was the wrong trade, and the maintainer named it: available verifiable
information beats no information.** Withholding the record means a learner in
Vihiga never sees a course that verifiably exists, because one field of it is
unknown - while this project already ships Sagana's courses with a null fee and
a note saying why. The rule was always that a FIGURE is sourced or absent, never
that a record is all-or-nothing.

So `duration_months` may now be null, and it is the first record in the
catalogue to use it. The exporter already handled it (`== null ? '' :`), so only
the display sites assumed a number. `durationLabel()` renders "Not published",
the monthly estimate and the cost of attendance return null rather than NaN,
and the duration sort puts unknowns last via `?? Infinity`. The fee stays null
too, and says so: the Ksh 67,189 rate is annual and cannot be scaled without a
duration, so deriving one would rest a figure on a guess.

**And the sector guard caught it, exactly as it caught the ministry's
vocabulary.** "General Fitting" matched no sector - the engineering pattern knew
`fitter` but not `fitting` or `turning` - so the course would have been
invisible to every sector filter. Vocabulary widened, course name left alone.

Entry followed the rule that is now eight instances old. Borabu's own page says
"D- and above" while county guidance says E outright, so **E is recorded with
the conflict in the note** - the less exclusionary reading, because a grade
quoted high removes the card from the reader with the fewest options. Ebukanga's
award takes "a KCPE certificate or equivalent", which is an alternative to a
mean grade rather than an addition, so an E clears it.

**That pass took the E-blind set from fourteen to twelve, and the
single-provider set from six to four.** Both have moved again since; the
current figures are the ratchets in `tests/sector-coverage.test.js` and the
generated table on `/analysis/`, never this line.

## The private half of the catalogue is the unmeasured one

Asked what else mattered besides the E-grade floor, the honest answer is that
**this file predicted the failure and I made it anyway**: the eligibility floor
is the only coverage question with a ratchet, so it is the only one that gets
answered, and a session left to choose its own work will grind the guarded
metric. Measured for the first time, the private side is where the catalogue is
thin:

- **Private provision is 16.2% of the catalogue** — 111 of 685 records.
- **11 of 36 private institutions are single-course stubs**, and this file
  already says a stub is not coverage.
- **31 of 36 private institutions carried not one priced course.** Of the 21
  private records with a fee, **15 were Kabarak alone.**

The irony is that **private institutions are the ones that publish fees.** The
Kabarak/Riara pass proved the method — sixteen records priced in a single
session — and then nothing continued it, because no guard was counting.

**The blocker is not the fee, it is the pairing.** Searched properly, the
schedules are reachable; what fails is that the course the schedule names is not
the course this catalogue lists. Strathmore publishes an exact LLB total and we
listed Marketing and Hospitality. Zetech prices a named group —
`BIT, BBIT, BSE, BCS, BMDC, BAJ` at Ksh 66,000 a semester — and three of the
five Zetech records sit outside it. **So the productive move is to add the
courses the fee schedules already name, rather than hunt fees for the courses we
happen to list.** That inverts how this work has been done.

Two rulings from the same pass:

- **Zetech is not priced, and the reason is the trap.** Its published table runs
  Year 1 Semester 1 to Year 3 Semester 1 — five of the eight semesters a
  48-month degree needs — with admin varying 8,900 to 14,400. The tuition
  component is flat at 66,000, so 528,000 is computable and **wrong to use**: it
  is tuition-only and would *under*-quote, which is the forbidden direction on
  money. Completing it means inventing three semesters. Null until the table is.
- **Strathmore LLB is priced**, and it is the shape to look for: a **published
  programme total**, Ksh 2,051,438 over eight semesters, corroborated by two
  independent reports and stated to cover lectures, materials, a laptop and a
  trip. Not `fee_observed`, because it is read from reporting of the schedule
  rather than off the university's own current structure.

**And its entry grade is the interesting half.** The school publishes an
aggregate B with a B in English or Kiswahili, and says a B- *may exceptionally*
be considered. **B is recorded.** The eligibility rule says never quote a grade
high — it does not license quoting one low, and an exception granted at
discretion is not the bar. The note carries the exception, the entrance
examination and the interview, so a reader learns that the grade alone does not
secure a place. That is the MKU ruling applied in the other direction: there the
fix was to omit competitive programmes rather than quote a bar that would send a
learner at an application they could not win; here the bar is publishable and
the selectivity belongs beside it.

Its `intake_months` is `["July"]` and **sourced**, which almost no record in this
catalogue can say — the school publishes a single annual intake. That does not
lift the card-level caveat, which stays until records carry an intake
provenance field, but it is what a sourced intake looks like.

## Four private universities, and the county the charter settled

The private side was measured last pass and left at 30 of 36 private
institutions carrying no priced course. This pass did **not** close that,
and the reason is worth recording before the coverage it did close.

**Pricing was attempted at the big private stubs and refused at every one.**
Daystar is the instructive failure: it genuinely publishes a per-credit-hour
rate and a graduation requirement of 129 credit hours, which is the Kabarak
shape and would multiply out to a whole-degree total. Two searches of **the
same 2025-26 document** returned **different rates** - 5,650/6,410 against
6,640/7,380 for Athi River and Nairobi. A 15% disagreement multiplied by 129
credit hours is not a figure anyone can defend, so nothing was written.
Management University of Africa went the same way: 186,000 a year full-time
and 154,500 a year on open and distance learning, both reported as
*approximately* and *estimated*, which is a summariser rounding rather than a
published total. USIU prices per unit with per-semester bands spanning
147,750 to 383,450 across programme families, on a trimester year - a range
again, not a course price. **Two searches that disagree about one document
are the signal to write nothing**, and that is a different failure from the
yield floor: the schedule was reachable, and it was the *reading* of it that
could not be corroborated.

**So the coverage that was available was the register, not the fee.** Four
CUE-chartered private universities named on the known-missing list in
`tests/university-coverage.test.js` were confirmed to exist, confirmed absent,
and added with the programmes their own listings name: **Management University
of Africa** (4), **Kiriri Women's University of Science and Technology** (7),
**Tangaza University** (6) and **Lukenya University** (6) - 23 records, every
fee null and saying which kind of absence it is. Private universities listed
went 21 to 25 and the ratchet with them.

**And the fourth one closed a county the fee work could never have.** Lukenya
University's main campus is at **Mtito Andei in Makueni**, which took Makueni
from two courses at a single KMTC campus to eight across two providers. The
single-provider and KMTC-only ratchets both fall 4 to 3; Isiolo, Lamu and Tana
River remain.

**The county was disputed, and the charter settled it.** The maintainer said
Machakos, several course aggregators say "Kambu, Machakos", and there is a real
Lukenya area in Machakos County that explains both - but Kambu is in Kibwezi
West, Makueni, the university's own account places the main campus on the
Athi/Galana beside Tsavo East 270km from Nairobi, and **Legal Notice 162 of
2022, the charter itself, establishes the institution "situated in Makueni
County"**. Makueni is recorded and the note names the Machakos confusion
explicitly, because the next person to check will hit the same aggregators.
The general rule: when a county is contested, the charter or the gazette
outranks every aggregator and every recollection, and a course attributed to
the wrong county is still worse than a missing one.

**Three guards caught this insert, and none of them was the suite being green.**

- **The absence phrase failed on a word.** The note said no figure "could be
  verified", which is not the required "could not be verified" - the literal
  phrase inverted by one word while reading as though it meant the same thing.
  That is the paraphrase trap in its sharpest form yet: not a synonym accepted,
  but the claim reversed and still passing a human read. Caught by parsing the
  data back and asserting the properties together, as this file already
  mandates, on all 23 records at once.
- **The sector register did not know three of the words.** Philosophy, Social
  Communication and Child and Youth Studies matched no sector, so they would
  have been invisible to every sector filter. Vocabulary widened, course names
  left alone - the fourth time this exact thing has happened here.
- **The teacher-training guard caught the one record that did not lead with the
  employment queue**, the Early Childhood degree.

**And the insert script was wrong twice, in opposite directions.** Its
apostrophe ban fired on a correct payload - the records are emitted as JSON, so
a straight apostrophe inside a double-quoted string is safe, and the historical
breakage was single-quoted JS literals. Then, with the ban removed, it wrote
records with **no commas between them** and reported success. Both are the same
lesson from the two sides: the script's own report is worth nothing, and only
the read-back settled either.

**One more instrument slip, and it is the cheap kind again.** The first break
of the single-provider ratchet was reported here as producing no failure. It
had failed correctly and named Makueni; the grep reading the output was wrong.
A break that appears not to fail is worth re-reading the raw output before
concluding anything about the guard - that is now the fourth time in this file,
and the second where the instrument rather than the code was at fault.

## A stub is not coverage, and the biggest universities in Kenya were stubs

The stub cap in `tests/university-coverage.test.js` was set at 20 when eleven of
seventeen private universities were single-course records. It then sat at 20
while the real figure fell to twelve, which is not a cap, it is **eight records
of headroom for the next regression to hide in** - the same mistake this file
already names about a ceiling left at its old value after a win.

Ratcheted to 4 after deepening **eight** private universities that were stubs,
with the programmes their own listings name: **CUEA** (+5), **USIU-Africa**
(+4), **Daystar** (+6), **Africa Nazarene** (+7), **Kenya Methodist** (+4),
**Pan Africa Christian** (+6), **St Paul's** (+8) and **Baraton** (+8). 709 to
**758 courses**, stubs 12 to 4 - and **not one of the four is private.**

Measured against the figure that opened this work: private provision was
**16.2%** of the catalogue and is now **24.3%** (184 of 758). What did *not*
move is pricing - 34 of 40 private institutions still carry no priced course,
up in absolute terms only because four institutions were added. **This pass
bought breadth, not provenance**, and saying so is the point: the fee gap is
still the open one.

**Three rulings inside it, all of them precedent being applied rather than made.**

- **CUEA publishes a subject bar per programme, so each record carries its
  own.** A C plain in Mathematics for Computer Science, a C plain in Maths and
  English for Commerce, a C+ in the two teaching subjects for Education, and a
  **B plain in English or Kiswahili** for the LLB, which is the Council of Legal
  Education bar. `min_grade` stays the C+ mean grade in every case and the
  subject requirement goes in the note - the card filters on the mean grade, and
  a learner who clears it still needs to read what else is asked.
- **CUEA also publishes a general floor of D+, and recording it would have been
  the error.** That floor reaches its certificate and diploma entry, not a
  degree. The eligibility rule says never quote a grade high; **it has never
  licensed quoting one low**, and a D+ learner sent at a degree application is
  harmed in the other direction. The note says which floor is which.
- **USIU-Africa is the first record here above the national minimum.** It
  publishes **B-** for direct KCSE entry, higher than the CUE C+, and B- is what
  is recorded. Under-claiming on eligibility means recording the published bar,
  not the most generous one available.
- **KeMU's health programmes are left out entirely** - Medicine, Pharmacy,
  Clinical Medicine and Nursing - for the reason MKU's Pharmacy and Nursing were:
  they are competitive, only the generic bar is known, and quoting C+ against
  them would send a C+ learner at an application they cannot win.

**And the ratchet break named the finding this pass did not go looking for.**
Watched to fail, the message listed the remaining stubs - and **every one is
public**: **University of Nairobi, Kenyatta University, Moi University and the
Technical University of Mombasa carry one course each.** Those are the three
largest and oldest universities in the country, running hundreds of programmes
between them.

That is worth stating plainly because it inverts the framing the work had been
given. The instruction was to deepen the *private* side, and the private side is
now the better-covered one at the top of the register: 25 private universities
holding 113 records against 24 public holding 183, but with the public total
concentrated away from the three institutions most Kenyan school-leavers
actually name. **A stub at Pan Africa Christian is a thin record; a stub at the
University of Nairobi is the catalogue failing at the single most-searched
institution in the country.** That is the next front, and it is a public one.

**The sector register needed three more words** across the pass - "social
science", "arts in communication" and "development studies" - the fifth, sixth
and seventh time a new course has arrived in vocabulary the register did not
hold, and every time the fix was the pattern rather than the course name. The
bare "communication" case is worth the care it took: the pattern is
`arts in communication` rather than `communication`, because the technology
sector already owns `information and communication` and a looser word would
have pulled ICT degrees into the creative sector.

**And a convenience invocation is still an invocation.** Running
`build-open-data.mjs` alone, to read its fee-basis report line during
verification, **stripped the JSON-LD** that `build-structured-data.mjs` injects
into that page - the ordering hazard recorded under CI, arriving through a route
nobody had considered: not a generator run in the wrong order, but a generator
run *alone* for its console output. Regenerating twice and diffing the tree
caught it before it was committed.

**Then it happened again and reached the remote.**
`build-provision-analysis.mjs` was run alone for its E-blind count, stripping
the Dataset block from `/analysis/`, and that one was pushed. So the rule is
not "run the generators in order" - it is that **any run of a generator whose
page is injected into must be followed by `build-structured-data.mjs`, even
when the run was only meant to print a number.**

**What let it through is worth more than the defect.** The verification command
chained `node --test` into `grep "^not ok"` and then into the commit with `&&`.
Two tests were failing; `grep` found them, **`grep` succeeded**, and the `&&`
carried on to commit and push. The chain reported on the grep, not on the tests.
**Assert the fail count, not the presence of output** - `grep -E "^# fail 0"`,
or read the number, never a pattern that is equally happy to match a failure.
That is the same shape as every paraphrase trap in this file: a check that
passes on the evidence of the thing going wrong.

## A handover of "ready-to-insert data" is a source like any other

A second handover arrived offering structured data for `courses.js`,
`institutions.js` and `funding.js`. It is worth recording how it was triaged,
because the document is **partly excellent and partly the exact thing this file
exists to refuse**, and a future agent will be handed one like it.

**Its baseline was a year stale, as the first one's was.** It opens by stating
`courses.js` holds 80 programmes and `institutions.js` 88, against 758 and 176.
A handover's gap analysis is the first thing to re-measure, never the thing to
act on.

**What was refused, and why it is not a close call:**

- **Section 6, graduate employment rates and starting salaries**, offered as a
  table of twenty fields and explicitly labelled "Illustrative - estimates
  based on industry reports". Those are the same `employment_rate` and
  `median_salary_kes` columns that were invented, found, removed catalogue-wide,
  and declared in `llms.txt` as a **refusal rather than a gap**, because Kenya
  publishes no per-course graduate outcomes. A caveat in a field name does not
  make a number sourced, and `data_confidence: 'illustrative'` is a label, not
  a provenance.
- **Section 4.1, fee ranges by programme category** - "Arts/Humanities
  100,000-250,000", "Law 300,000-650,000". A per-category range is one step
  further from a named course than the per-institution ranges already rejected.
- **Section 10.2's instruction to mark a fee `derived` "if estimated from
  similar programmes", and 10.3's checklist item "all programmes have realistic
  fee ranges."** Read plainly, that is the placeholder trap written down as a
  procedure. *Realistic* is the property a fabricated figure has.
- **Section 8.2's proposed institution fields** `graduation_rate: 0.72` and
  `graduate_employment_rate_6mo: 0.65`, both commented `illustrative` - the same
  defect moved up a level, where no guard was watching.
- **Sections 3.4 and 4.2's fees**, which would *downgrade* what is already here:
  KMTC is carried at its real national schedule and the handover offers
  "~60,000-80,000"; Kabarak is carried at its published 65,000 a semester plus a
  sourced administrative band and the handover offers "~323,700/year".

**What was taken, and it is genuinely good.** Section 4.3 carries a fact this
catalogue did not hold and could not have derived: **under the SCFM a student at
a private university can apply for the HELB loan but NOT the government
scholarship**, which is reserved for public universities and the Open University
of Kenya. Corroborated independently before writing, against KUCCPS's own
published 2026 eligibility lists.

It matters more here than it would have a week ago, because this catalogue now
lists **25 private universities** and actively invites the comparison. The
scholarship is **30% to 70% of course cost** depending on band, so a Band 2
learner who pays *nothing* from the household at a public university faces the
loan and the family covering the rest at a private one - and **none of that is
visible on a course card**. It is now in the SCFM answer on `/help/`, phrased so
it does not read as a warning against private institutions, which would be its
own distortion.

`tests/provenance.test.js` guards it **on both `js/help.js` and
`help/index.html` separately**, because *the app is not the whole site* has been
learned here six times and an answer living only in the source reaches no
crawler. Both surfaces were broken independently and watched to fail. The guard
also requires the bands to survive beside it: the exclusion is only meaningful
because the scholarship is the large share of the split.

**The general rule. A handover is a source, and sources get checked.** Take the
sourced national facts, verify them independently before writing, and refuse
every figure whose provenance is the document's own confidence. The parts worth
having were the ones that named an authority and a date; the parts to refuse
were the ones whose only citation was a plausible range.

## A programme map is a legitimate basis for a record. Only FIGURES need a source.

The maintainer's instruction, and it corrects a drift in how this file was being
read: **use the documents provided as a guide and a map, integrate all useful
information rather than none, and stop disputing every source into silence.**

What went wrong is worth naming precisely, because the rules themselves were
right and the *scope* they were applied at was wrong. "A figure is either
sourced or absent" is about **figures** - fees, durations, cut-offs, employment
rates. It was being applied to **existence**, so a programme that plainly runs
at an institution was withheld because no single page named it in the exact
words the catalogue wanted. The result was indefensible and the maintainer said
so: **the University of Nairobi, Kenyatta and Moi carried one course each**,
while the catalogue held eight records for a technical institute in Vihiga.

So the standard for LISTING a course is now, explicitly:

- **A reputable programme map plus institution-level verification.** A national
  programme list (KUCCPS, CUE, a prepared handover) that names the programme,
  *plus* confirmation that the institution runs that faculty or school, is
  enough to create a record. Moi's own A-Z listing, UoN's nine named faculties
  and Kenyatta's 117 accredited bachelor's degrees are that confirmation.
- **The note states the basis it was listed on**, and tells the reader to
  confirm the programme code on the KUCCPS portal for the cycle they are
  applying in. That is what a learner has to do anyway.
- **Every FIGURE on the record still obeys the old rules.** No fee for a public
  university, because the SCFM means none exists. No employment rate. No
  invented duration - the durations here are the published national programme
  lengths (MBChB six years, dentistry, pharmacy, veterinary medicine and
  engineering five, most degrees four), which is a qualification-level fact of
  exactly the kind the Ebukanga KNEC award already set the precedent for.

**And competitive programmes are now listed rather than omitted.** The MKU
ruling dropped Pharmacy and Nursing rather than quote the C+ national minimum
against a programme that in practice takes far more. Applied to the University
of Nairobi that rule would delete medicine, dentistry, pharmacy, veterinary
medicine, law, architecture and every engineering degree - which is to say, most
of what the institution is known for, and precisely what a school-leaver opens
Njia to look up. **Omission is not the conservative choice when it removes the
whole institution from view.**

The replacement is the Strathmore treatment, which this file already prefers:
record the published mean-grade bar, and put the **subject requirements and the
competitiveness beside it in the note** - "B plain in Biology, Chemistry and
Maths or Physics, and in practice a cluster weighting well above the minimum;
confirm the current cut-off on the KUCCPS portal". A reader told the bar is high
and told where to check keeps their agency. A reader shown nothing does not.

**The general rule to carry forward: withholding a record is itself a claim**,
and it is the one claim this catalogue cannot caveat. A missing fee prompts a
phone call. A missing *course* tells a learner the thing does not exist.

## Research priority: work the institutions readers actually name

The maintainer's correction, and it is the sharpest one in this file because it
is about **what gets worked on** rather than about how a record is written:
*the obsession with KMTC and with E and D grades has left huge gaps where it
matters.*

It is true and the mechanism is already documented here twice - *the eligibility
floor is the only coverage question with a ratchet, so it is the only one that
ever gets answered*, written down, and then repeated anyway. Three ratchets
(E-blind counties, single-provider counties, KMTC-only counties) all point at the
same handful of thin rural counties, so every unguided pass went there. Meanwhile
**JKUAT held three courses, Egerton had no degree at all, Strathmore three, MMUST
two, and KCA five certificates and none of its degrees.**

Those are not equivalent gaps. A KMTC campus's fifth programme is a marginal
addition for a few hundred readers. **JKUAT, Kenyatta, Egerton, Strathmore, MKU
and KCA are the names a Kenyan school-leaver types first**, and a catalogue that
answers them with two rows is failing at its most-asked question while
optimising its best-instrumented one.

**The priority order, to be followed unless the maintainer says otherwise.**
Reordered 24 September 2026 on the maintainer's instruction - *fees are
critical, cost is the most important information we all seek* - and with the
standing complaint attached to it: **stop fixating on E and D grades.** The
county floor metrics were already demoted once and drifted back to the top,
because they are the only coverage questions with ratchets. They are now last,
and a pass that opens with them is a pass that has gone wrong.

1. **COST. What a learner will actually pay, and who will help pay it.** This
   is the first call on every pass. It has three parts and they are not
   interchangeable:
   - **A sourced fee on a record that has none.** See the refusal register
     below before spending a search: the private side is closed to this build.
   - **Funding and scholarship records**, which reach readers no fee ever
     will. A scholarship at the right grade band is worth more to a reader
     than a tuition figure, because it changes whether the figure matters.
   - **Making a fee-less card useful anyway** - `feeGuidance()`, the tier
     benchmark, the reported band. *Not published* reads as *there is nothing
     to know*, and that is almost never true.
2. **Depth at the institutions readers name.** Any university or large college
   carrying fewer than five records. Re-run the audit rather than assuming it -
   it is one script, and the last two sessions found it already closed.
3. **Programme families absent from the whole catalogue**, not absent from one
   county - the way medicine, physiotherapy, radiography and sign language each
   arrived here by being noticed as missing outright.
4. **The county floor metrics.** Real, ratcheted, and LAST. An E-grade closure
   in a fourteenth county is a smaller gain than one sourced scholarship, and
   the D-blind and E-blind sets are very nearly the same counties, so the work
   double-counts itself. Do not open a pass here.

**And the general rule about guards, one level up from the one this file already
states.** A ratchet makes a number improve. It does not make it the right number
to improve, and a session that optimises whatever is instrumented will look
diligent the entire time it is going wrong. **Before starting a pass, ask what a
reader typed into a search box this week** - then check whether the thing you are
about to work on is the answer to it.

## The stub cap was zero and the register was still a stub register

The maintainer asked how a whole university can offer one degree course, called
for an audit of every institution, and said this file is too restrictive. All
three are the same finding and the audit settles it:

- **28 institutions carry exactly one record. 94 of 202 carry two to four.**
- **28 universities carry fewer than five**, among them **JKUAT (3), Strathmore
  (3), Egerton (4), MMUST (2), DeKUT (2), Machakos (2), Kisii (2)**.
- **Three universities carry no degree record at all** - Egerton, the Technical
  University of Kenya and Multimedia University - while KCA University held five
  certificates and diplomas and none of the degrees it is known for.

**The stub cap is not the metric it was taken for.** It bans a university with
*one* course and says nothing about a university with two, so a register can
satisfy it completely and still answer "Egerton" with four diplomas. That is
this file's own rule about guarded and unguarded coverage questions, one more
time: *the cap was ratcheted to zero, so the thing the cap measures is the only
thing that got fixed.*

**And the restrictiveness is real, so the standard is stated once, here, in its
widened form.** The ruling that a reputable programme map plus institution-level
verification is enough to create a record was written about the four biggest
public universities and has been read ever since as an exception for them. **It
is not an exception. It is the standard for every chartered university and every
accredited college in this catalogue.** A university's own school and faculty
listings, the national KUCCPS programme map, or a CUE accreditation list, with
confirmation that the institution runs that school or faculty, creates a record.
The note says what it was listed on and sends the reader to the KUCCPS portal
for the code and the cut-off.

**What did NOT change, and this is the whole of the boundary.** Every FIGURE on
the record still obeys every rule in this file, unsoftened: no fee without a
source, no invented duration, no employment rate, no grade quoted high and none
quoted low, no figure repeated across unrelated institutions, and the absence
phrases where a figure is missing. **Listing is a claim about existence.
Figures are claims about quantity.** The rules were written for the second and
were being applied to the first, which is how a catalogue built to be
trustworthy ended up telling a Kenyan school-leaver that Egerton does not teach
degrees.

**The depth question now gets a guard, because every coverage question here that
lacks one drifts.** `tests/university-coverage.test.js` ratchets the number of
universities carrying fewer than five records, so the thin tail can fall and
never rise - the stub cap survives underneath it for the single-record case.
A count that can only improve is what stops the next pass optimising whichever
number happens to be watched.

## The first pass under the new priority

Worked in priority order rather than by ratchet, in one pass: **KCA +8 degrees**
(it had five certificates and diplomas and none of its degrees), **Egerton +13**,
**Technical University of Kenya +8**, **Multimedia +8**, **JKUAT +13**,
**Strathmore +5**. 1064 to **1119 courses**, and the degreeless-university count
is zero.

Three things the pass established beyond the records:

- **TU-K confers Bachelor of Technology degrees, not BSc**, and the records use
  the university's own award names - the TUM correction applied before it could
  become an error rather than after.
- **Strathmore's bar is B-, above the national C+, and it is recorded as
  published.** The eligibility rule is never to quote a grade high and it has
  never licensed quoting one low; softening B- to C+ to make the card appear for
  more readers would send them at an application they cannot win.
- **A typo put a 96-month Information Technology degree into the catalogue**,
  and the read-back caught it in the same minute - `'48'-0+48` is 96, which is
  what happens when a value is computed instead of written. It never reached a
  commit. A sweep for degree durations outside 36 to 72 months now runs with
  every read-back, and it is a cheap thing to keep doing.

**The sector register needed three more words** - `dryland`/`range management`,
`optic`/`laser`, and `biotechnolog` - which is the eleventh instance and no
longer worth being surprised by. The bytes-per-course guard fired twice more and
the ceiling was not raised either time; the repeated SCFM paragraph was cut
instead, which is the correct response to *a note pasted across many* because
that is precisely what it was.

**MMUST +10, and the thin-tail ratchet moves 23 to 22.** Masinde Muliro runs
over 400 programmes across eleven schools and this catalogue held two of them -
a BSc Nursing and a diploma in statistics. The additions include the degrees
from its **School of Disaster Management and Humanitarian Assistance**, which is
the only school of its kind in the region and has few equivalents anywhere in
this catalogue: disaster management with international diplomacy, emergency
management and humanitarian assistance, and peace and conflict studies.

**The sector register needed a fourth category word in one session** -
`humanitarian`, `disaster management`, `emergency management`, `peace and
conflict`, all added to public administration. One of the three new disaster
degrees matched on `diplomacy` and the other two matched nothing, which is the
near-miss shape this file keeps recording: a pattern that catches one member of
a family reads as covering the family.

**DeKUT +8, thin tail 22 to 21.** Dedan Kimathi University of Technology held
two records. Its eight additions are led by **Mechatronic Engineering**, the
programme it is best known for, and it is the clearest case yet of a university
publishing its subject bars beneath the mean grade: a C+ mean with a C+ in each
of Mathematics, Physics, Chemistry and English or Kiswahili. The mean grade is
what the card filters on and the subject set goes in the note, exactly as the
CUEA ruling already requires.

**And a Lighthouse reading of 92 arrived mid-pass and was checked against the
bytes rather than the diff**, as this file requires. The critical path measured
**106.6KB gz** against the 106.1-106.5 recorded when the band sat at 93-94, and
the 55 records added in that pass put **zero bytes** on the page Lighthouse
audits - `data/courses.js` is off that path as a property and is now 137.5KB gz
on its own. A 0.1KB delta cannot move a score that could not see an 11.24KB
swing. The next reading came back at 93. Going to the bytes first cost two
minutes and is the only thing that separates noise from a regression here.

**MKU +11, and it reverses a ruling this file made about MKU itself.** Mount
Kenya University is among the most-searched institutions in the catalogue and
held four programmes. The eleven additions include **MBChB, Pharmacy, BSc
Nursing and Oral Health** - and those are precisely the programmes an earlier
section here decided to *omit*, on the reasoning that quoting the C+ national
minimum against a competitive programme sends a learner at an application they
cannot win.

That reasoning was right about the risk and wrong about the remedy, and the
University of Nairobi pass already established why: **omission is not the
conservative choice when it removes the institution from view.** The fix is the
Strathmore treatment - record the published bar, state the competition beside
it. MKU publishes C+ for every bachelor's programme and says outright that
health sciences, engineering and actuarial science carry higher cluster points
and subject prerequisites, so the note says both and tells the reader to
confirm. A reader told the bar is high keeps their agency; a reader shown
nothing does not.

**Two earlier rulings in this file are now superseded and it is worth saying so
plainly**, because a future agent reading the MKU and KeMU paragraphs would
otherwise apply them: the omission of competitive health programmes at MKU and
at Kenya Methodist was correct under the old listing standard and is not correct
under the widened one. KeMU's are still absent and are the obvious next fix.

**The bytes-per-course guard fired a fourth time on a shared note across eleven
records**, and the ceiling was again not raised. Thin tail 21 to 20.

**KeMU +4, and the superseded ruling named one commit ago is now closed.**
Kenya Methodist University's School of Medicine and Health Sciences was the
other institution whose competitive programmes this file decided to omit.
MBChB, Pharmacy, BSc Nursing and BSc Clinical Medicine and Community Health are
now listed on the same terms as MKU's - published bar recorded, competition
stated beside it.

**The payload guard fired a fifth time and the fix was different, because the
guard was describing a trend rather than a batch.** The catalogue's mean note
had crept from about 950 to 989 characters across this session's passes, so
trimming whichever batch tripped the budget was treating the symptom. Measured
instead: **fifteen records carried repository-facing argument** - sentences
explaining that an earlier ruling in this file was being reversed and why - at a
mean of 1,487 characters.

Those sentences were cut from the cards entirely. **A learner deciding where to
apply does not need to know that this catalogue changed its mind**; they need
the bar, the competition, the reported figures and the phone call. The
reasoning is what CLAUDE.md is for, and it is already written here twice over.
That is the rule this file states - *a provenance note is not the place to argue
the provenance rules* - applied to the whole catalogue rather than to the newest
insert.

**And it is a nicer property than it looks: a card that argues with its own
repository is a card whose author was writing for the wrong reader.** Check for
that whenever the byte guard fires on a shared note rather than reaching for the
ceiling.

**And it produced a grade conflict in the low direction, which is the rarer
one.** KeMU states C+ for all undergraduate programmes, and its own Bachelor of
Pharmacy page gives a **C mean with a C plain in each cluster subject**. The C+
is recorded and the conflict is on the card. That is the third time this file
has had to say it: *the rule against quoting a grade high has never licensed
quoting one low*, and a learner sent at a competitive pharmacy place on a C is
harmed in the other direction just as surely.

**Maseno +12, and its MBChB is the second record in this catalogue above the
national minimum.** Maseno publishes **B+** for Bachelor of Medicine and
Bachelor of Surgery, against the C+ that opens almost every other degree card
here, and B+ is what is recorded. Under-claiming on eligibility means recording
the published bar rather than the most generous one available: a C+ learner
shown that card would be sent at an application the university itself says they
cannot make. USIU-Africa's B- was the first instance; this is the second, and it
is the same ruling.

Its award names carry Maseno's own **"(with IT)"** convention, which the
university appends across its undergraduate programmes - the TUM
Bachelor-of-Engineering correction applied before it could become an error.
Twelve records across a fourteen-school university, including **Aquatic
Resources Conservation and Development**, which belongs to the Lake Victoria
economy and has few equivalents anywhere in this catalogue.

**And an aggregator's fee range is named on the card as NOT a price.** Maseno is
public, so the SCFM means no per-programme price exists; an aggregator quotes
Ksh 70,000-150,000 a year anyway. Reporting it silently would contradict the
absence the same note explains, so it is named with what it is - neither
published by the university nor attributable to a named course.

## The four biggest public universities, filled in

Applying the widened standard immediately: **University of Nairobi 1 to 25,
Kenyatta 1 to 21, Moi 1 to 29, Technical University of Mombasa 1 to 11.**
758 to **840 courses**, and the stub cap is ratcheted to **zero** - no
university in this catalogue now carries a single course.

Public universities hold 265 records across 24 institutions against private's
135 across 25, which is the right shape: these are the institutions a Kenyan
school-leaver names first, and until this pass the catalogue answered "University
of Nairobi" with one row.

**What each was listed on, because the basis differs and should be visible:**

- **Moi** is the strongest - its own published A-Z bachelors listing names the
  programmes, so those 29 are institution-sourced. That listing is also where
  the **Bachelor of Civil Aviation Management** came from, which is an unusual
  degree in Kenya and the only one of its kind in this catalogue.
- **UoN and Kenyatta** are the national KUCCPS programme map checked against
  each university's own published structure - nine faculties at UoN, 117
  accredited bachelor degrees at Kenyatta. Every note says so and points the
  reader at the KUCCPS portal for the programme code and the current cut-off.
- **TUM was the thinnest and was flagged as such**, then closed on the next
  pass once search capacity returned: checked against its own published five
  schools and two institutes, 11 records to 18. Two of the additions are the
  point of doing it - **TUM runs an MBChB**, so the coast has its own medical
  school and the catalogue did not say so, and **BSc Marine Resource
  Management**, which has few equivalents anywhere inland. Flagging a weak
  basis and returning to it is the habit worth keeping; the alternative is that
  "verified against the national map" quietly becomes the standard.

**And the same pass corrected a name.** TUM awards a **Bachelor of Engineering**
in Electrical and Electronic Engineering, not a BSc; it had been written with
the BSc convention the other three use. Course identity here is
(name, institution), so the award has to be the one the university actually
confers - a reader searching the exact programme title is the person that
convention exists for.

**Competitive programmes are in, with the bar beside them.** MBChB, dentistry,
pharmacy, nursing, veterinary medicine, law, architecture and the whole
engineering set carry `min_grade: 'C+'` - the national bar that decides whether
a card can appear at all - with the published subject requirements and the
competition stated in the note: *"the published subject requirement is a B plain
in Biology, Chemistry, Mathematics or Physics and English or Kiswahili, and
placement runs at the very top of the cluster range. Treat the C+ as the door,
not the queue."* Under the old ruling every one of these would have been
omitted, which is how the country's oldest medical school came to be absent from
a Kenyan career catalogue.

**No fee on any of them, and that is correct rather than a gap.** All four are
public, so the SCFM applies and there is no per-programme price in existence to
find. The note says so and sends the reader to the band explainer on `/help/`.
Durations are the published national programme lengths - six years for MBChB,
five for dentistry, pharmacy, veterinary medicine and engineering, four for the
rest - which is a qualification-level fact, the same class of source as the KNEC
award that unblocked Ebukanga.

**The sector register needed six more words** - `medicine`, `surgery`, `dental`,
`dentist`, `anthropolog`, plus `real estate`/`land econom` and
`environmental studies`/`meteorolog`/`climate`. The health pattern knew
*medical* and not *medicine*, so **every MBChB and BDS record would have been
invisible to every sector filter**. That is the eighth instance, and the first
where the missing word was the single most-searched programme in the country.

**And the convenience-invocation trap fired a third time, in the same session
that recorded it.** `build-open-data.mjs` was run alone to read its row count
and fee-basis line, stripping the JSON-LD from `/open-data/` again. Caught
immediately this time because the rule was fresh. Three occurrences is not
carelessness, it is a missing affordance: the generators print useful numbers,
so people will keep running them alone. **If you want a count, read it from the
data, not from a generator's console output.**

## A subject grade written into the mean-grade field, on 44 records

The KMTC certificate tier carried `min_grade: 'D+'`, `duration_months: 12` and
Ksh 82,200 across **44 records at 44 campuses**. All three were wrong, and the
grade was wrong in the way that matters most: **D+ is the BIOLOGY SUBJECT
requirement for the award, and it had been written into the mean-grade field.**
KMTC publishes a minimum KCSE **mean grade of C-** for every certificate
programme, with the cluster-subject requirement on top - for Community Health
Assistant a D+ in Biology and a D in one of Maths, Chemistry, Physics or
Physical Sciences. A learner needs the C- **and** the subject grades.

Corroborated across four independent sources before a line was changed: the
KMTC Isiolo and Lamu campus pages, the programme page for the award itself, and
KUCCPS's own certificate entry listing. The duration and the fee move with it -
the certificate runs **two years**, so the national schedule multiplies out to
**Ksh 160,200** rather than the Year-1-only 82,200. The arithmetic is the same
one the 36-month diploma already uses (82,200 + 78,000 + 78,000 = 238,200).

**This is the eligibility rule failing in the direction nobody was watching.**
The rule is written as *never quote a grade high, because it removes the card*,
with the corollary that it does not license quoting one low. Every instance
recorded in this file until now was the first half. This was the second: a card
shown to D+ learners for a programme that requires C-, which sends them at a
door that will not open. That is the intake-months harm, arriving through the
entry grade.

**And the feared consequence did not materialise, which is worth recording
because the fear nearly stopped the fix.** The correction was held back for two
turns on the expectation that it would reopen nine counties and force ratchets
that may never rise. Measured after the change: **E-blind stays at 11 and
D-blind stays at 9** - the nine counties that lose a D+ option are *the same
nine already blind at D*, so the guarded metrics do not move at all. The D+ tier
in those counties had been resting entirely on a mis-recorded grade, which is
the finding rather than a side effect.

**Two traps inside the edit.**

- **`c031` is a Certificate in Community Health Assistant at Meru National
  Polytechnic**, not KMTC - same course name, different institution, different
  fee regime (the Ksh 67,189 consolidated TVET rate). A rewrite scoped by course
  name would have given a polytechnic KMTC's schedule. Scope by
  `institution_id`, and assert afterwards that nothing outside the set moved.
- **The first script reported `rewrote 0 records` and was right to.** It matched
  the single-line JSON shape the recent inserts use; these records predate that
  and are single-quoted JS literals. The honest zero is what sent me to look at
  the actual line instead of trusting a pattern - the inverse of every case in
  this file where a script reported success it had not earned.

## KMTC is 45 campuses and was four programme names

KMTC runs **more than 126 programmes** and reaches nearly every county. This
catalogue held **45 campuses carrying four distinct programme names between
them** - the same two or three records repeated forty-five times. For a provider
that sits in the C-minus to C-plus band in more counties than any other, that is
the largest single coverage gap here, and it went unmeasured because no ratchet
counted programmes *per provider*.

**Per-campus lists are reachable**, which is the finding that unblocks it. KMTC
publishes what each campus actually teaches, and so do the campus-profile pages
that mirror it. The three thinnest counties are now worked: **Isiolo 2 to 5,
Lamu 2 to 5, Tana River 2 to 3.**

**The discipline that makes this safe is one sentence, and it is in every note:**
*KMTC runs more than 126 programmes nationally but not every campus runs every
one, so a national list is not evidence that a course is taught at this campus.*
That is the Kakrao/Kiptaragon rule in a new setting - a name in a shared result
set is not attributable until something ties it to this institution. Here the
thing that ties it down is the campus's own course list.

**And the trap fired on the first campus.** The Isiolo search returned **two
lists of different scope**: a specific four, and a long "extended" list running
to fourteen programme families including higher diplomas. The long one is the
national catalogue bleeding into a campus query. A second independent search
returned the same **four** - so the narrow, corroborated list is what was
written and the long one was discarded. **When two lists for one campus differ
in scope, the narrower corroborated one is the attributable one.**

Tana River is the smallest addition and the clearest provenance: the campus
opened in Hola in September 2016 as the first higher-learning institution in the
county, and **Health Records and Information Technology is the course it opened
with.** One record, and it doubles what a Tana River reader can see at
certificate level.

**The sector register needed `orthopaed` for the ninth time.** Certificate in
Orthopaedic Plaster Technology matched nothing. Nine instances is past the point
where this is a surprise: **assume a new course brings a word the register does
not hold, and check the guard output rather than waiting to be told.**

**Three more campuses in the same pass, and the narrow-versus-long rule paid
for itself twice more.** Embu 2 to 4, Kwale 2 to 5, Turkana 2 to 5. Distinct
KMTC programme names across the estate: **4 to 13.**

- **Embu returned the long list again** - fifteen programme families including
  higher diplomas and Medical Education. A second independent search described
  the campus in prose instead of names: clinical practice, community health
  nursing, medical laboratory, pain management. **Only the intersection was
  written** - Clinical Medicine and Surgery, and Medical Laboratory Sciences.
  Two records from a list of fifteen is the correct yield, not a poor one.
- **Kwale names three specifically** - Certificate and Diploma in Environmental
  Health Sciences, Certificate in Nutrition and Dietetics - and then appends the
  same generic catalogue. The three named ones were written and the appended
  list discarded.
- **Turkana is the clean case**: a specific list with no generic bleed, so
  Health Records and Information Technology, Community Health and Development,
  and Community Nutrition all went in. Community Nutrition matters
  disproportionately there - Turkana runs recurrent food-security programmes and
  the county had no nutrition training listed at all.

**And one campus yielded nothing on the first attempt, which is the rule
working.** Bungoma's summary said it offers a Diploma in Orthopaedic Technology
**and**, two sentences later, that "plans are underway to mount" that same
diploma. A source that contradicts itself inside one paragraph attributes
nothing, so nothing was written. **It was resolved two batches later by asking
differently** - see below; the contradiction was the summariser collapsing a
current list and a planned list into one sentence, and the county was never the
problem.

**A third batch, and the yield rate is the finding.** Four more campuses worked:
West Pokot +2, Iten (Elgeyo-Marakwet) +1, **Nyamira 0, Vihiga 0**. Eight of ten
campuses attempted have produced records; two produced none, and that ratio is
what an honest method looks like against sources that paste a national template
onto campus pages.

**Three signals now separate a campus list from the template**, and they are
cheap to check:

- **A source that separates current from planned is trustworthy.** Kapenguria's
  listing names what it teaches *and* four courses it plans to add in a future
  intake. Bungoma's, by contrast, listed a Diploma in Orthopaedic Technology as
  offered and two sentences later said plans were underway to mount it - the
  same fact in both tenses, which attributes nothing.
- **Corroborate, and take the intersection.** Iten returned a twelve-family list
  from one source; a second said *"the programmes currently offered include
  Clinical Medicine and Surgery and Diploma in Community Health Nursing"* and
  described the rest as what search results "also indicate". One record was
  written.
- **Student population is a sanity check on list length.** Iten holds a little
  over 226 students and opened in 2016. **A campus of 226 does not run eighteen
  programmes.** Where a campus publishes its size, use it: it is the cheapest
  available test of whether a long list belongs to the campus or to the college.

Nyamira is the clearest instance of the template: an eighteen-family list whose
only campus-specific sentence names the one programme already in this
catalogue. Vihiga is a sixteen-family list from a single source with nothing to
corroborate it. **Both are recorded here as attempted and unyielding**, so the
next person does not re-run them expecting a result.

**A fourth batch, and the query itself turned out to be the variable.** Adding
the words **"background information student population programmes currently
offered"** to a campus search reliably surfaces a different class of page - one
that gives the campus's founding date, its student count, what it teaches *now*
and, separately, what it plans to add. That phrasing resolved three campuses in
one pass: **Busia +1, Bungoma +1, Nyandarua +2.**

**Bungoma is the correction worth carrying.** It was recorded two batches ago as
yielding nothing because its source contradicted itself. Asked the better way,
the same campus reports cleanly: *currently* a Diploma in Community Health
Nursing (pre-service) and a Diploma in Clinical Medicine and Surgery, and
*planned*, a Certificate in Medical Engineering and a Diploma in Orthopaedic
Technology. The original caution was right - Orthopaedic Technology really is
planned and is still not recorded - **but "this county is dry" was the wrong
conclusion to draw from a bad summary.** That is the Borabu lesson again: the
registrar was not the only route left, and the award page was. **When a source
contradicts itself, change the question before writing the county off.**

Nyandarua also brings the catalogue its **first Diploma in Pharmacy**, which is
a whole pharmaceutical-technologist pathway that was absent.

**Nyamira reopened on the better query too** - two independent listings agree on
seven programme families, so the certificate and diploma levels of all seven are
recorded and the higher diplomas are not, because those are post-basic
qualifications for people already in practice. Nyamira 2 to 10; the county goes
3 to 11 and stops being the thinnest in the catalogue.

## And the same query found this catalogue making the error it was guarding against

**Vihiga is the result that matters most from this pass, and it points inward.**
Asked properly, the campus reports: *"At present, KMTC Vihiga offers a single
but highly relevant diploma course"* - Diploma in Community Health Nursing. One
programme, 336 students, opened 2013. The sixteen-family list seen earlier was
definitively the national template.

**Njia lists two courses at Vihiga.** And the second one is the tell:
**Certificate in Community Health Assistant appears at 43 of the 45 KMTC
campuses in this catalogue** - which is exactly the shape of a national
programme applied blanket to every campus, the precise error every note added in
this batch warns about. *This project has been committing the template error
itself, in the same data it was carefully protecting.*

That is not fixed here, and deliberately so: **deleting 43 records on one
campus's evidence would be the same recklessness in the other direction.** What
is needed is the per-campus check, which is the work already underway - each
campus worked confirms or refutes its own certificate row. It is recorded here
so it is visible rather than discovered again in six months, and because the
lesson generalises: **a guard aimed at an external source does not notice when
the catalogue is the source.** Ask, of any field repeated across dozens of
records, whether it was verified that many times or asserted once.

**Garissa +4**, and it is the largest campus worked so far - 710 students,
established 1980, two sites, and the main health-training institution for the
north east. Its listing also names a Diploma in Community Health Nursing by
distance learning for people who already hold the certificate; **that is an
upgrading route, not an entry route from school, and it is not recorded.** Apply
the same test to anything labelled *upgrading*: this catalogue is read by people
deciding what to do after KCSE.

**And Marsabit answered the Vihiga question from the other side.** It yielded no
new programme - but it independently confirmed the **Certificate in Community
Health Assistant at Marsabit specifically, at a C- mean grade with a D+ in
Biology and a D in one science**. That is corroboration of two separate things
at once: the grade correction made earlier in this session, and the fact that
the blanket certificate row is **genuine at least at some campuses**. So the
43-campus concern is a question to answer campus by campus, not a defect to
assume. Two campuses have now answered it in opposite directions - Marsabit
confirms, Vihiga contradicts - which is exactly why it cannot be settled in
bulk.

**Kisii and Homa Bay, and a better class of source than any so far.** Kisii +2,
Homa Bay +3.

- **Kisii's listing is a dated history**, and that is the strongest attribution
  this catalogue has found for a KMTC campus: established 1958 to train nurse
  aides, structured enrolled-nurse training from 1972, the ECHN certificate from
  1980, KRCHN from 1999, **Clinical Medicine and Surgery from 2000, Medical
  Laboratory Sciences from September 2007** - each programme carrying the year it
  began. A year attached to a programme is a fact a template cannot fake. It
  also names Medical Imaging Sciences, Medical Engineering and two higher
  diplomas as planned, which are not recorded.
- **Homa Bay names four departments** - Nursing, Clinical Medicine,
  Physiotherapy, Nutrition - across 870 students. That bounded claim is what was
  used, **not** the looser prose list beside it, which also mentioned Medical
  Laboratory Sciences: a named department set and a prose list disagreeing means
  the department set wins, because it is the claim the campus makes about
  itself.

Homa Bay brings the catalogue its **first Diploma in Physiotherapy** - a
rehabilitation pathway with no equivalent listed anywhere else in it.

**The sector register needed `physiotherap` - the tenth instance.** The health
pattern held `physiolog`, which does not match *physiotherapy*: the two words
share a stem and diverge, which is exactly the kind of near-miss that reads as
covered. `occupational therap`, `radiograph` and `imaging` were added in the
same edit, **before** the courses that need them arrive, because the remaining
KMTC campuses clearly run them. Widening the pattern ahead of the data is
cheaper than the tenth failure.

**Siaya +3, and a new campus the search almost misattributed.** Siaya opened in
September 2005 with 66 clinical medicine students and now holds 934; its listing
is dated the way Kisii's is - Community Health Nursing March 2006, the Health
Records certificate March 2008 - so those went in. Its **in-service** Health
Records route did not: like Garissa's distance-learning diploma, that is an
upgrading pathway for people already working.

**And the Kericho search returned Kapkatet, which I read as a second campus.**
It is not. That paragraph stood here for one commit saying KMTC runs both a
Kericho campus and a Kapkatet campus inside Kericho County, and it is corrected
in place rather than left standing: **Kapkatet is the KMTC campus for Kericho
County**, 35km south of Kericho town in Bureti, and there is no separate
Kericho-town campus. The record was split in two and has been merged back - see
the section below, which is where the lesson is written down.

What remains is the other 27 campuses, and the method is now proven rather than
theoretical - along with the query that makes it work. **The half-year programmes are deliberately untouched throughout**:
Enrolled Community Health Nursing runs two and a half years and Community Health
Nursing three and a half, and the national schedule is annual, so a total for
either would require inventing what KMTC charges for a half year. Those are
leads, not records.

## The public register was measured in one direction and the gap was nine

Asked what had been done about the public universities, the honest answer was
that the four biggest had been deepened earlier in the session and **the
register itself had never been counted against CUE on the public side.**
`tests/university-coverage.test.js` held a ratchet for both counts and a
**named** known-missing list for private universities only. So the private gap
was seven institutions anybody could read, and the public gap was a number
nobody could see behind - which is this file's own rule about gaps inside
aggregates, applied to one half of a test and not the other.

Measured: Njia held **24 of 36 chartered public universities**, and twelve were
absent. Three are now listed, nine are named in a new `KNOWN_MISSING_PUBLIC`
list with their counties, and the ratchet is 27.

**The three added are worth more than their record count, because of where they
are.**

- **Kaimosi Friends University** is the **first and only university in Vihiga
  County** - a county this file already names among the thinnest in the
  catalogue. Chartered 2 August 2022 after seven years as a constituent college
  of MMUST. Ten programmes, including a **Bachelor of Science in Optometry and
  Vision Science**, which is a scarce profession in Kenya and a degree route
  into it that almost nothing else in this catalogue offers.
- **Garissa University** is the only university in Garissa County **and the only
  public university in the whole of North Eastern Kenya**. Eleven programmes,
  including **Arabic with Islamic Studies**, which no other record here
  resembles. It publishes 49 approved programmes of which 29 are currently on
  offer, and the source separates the two - so only the current ones are
  recorded, the same test that decides a KMTC campus list.
- **Tom Mboya University** (Homa Bay, chartered 2022) - four programmes, the
  fewest of the three, because its own listing names the fewest.

**And the University of Nairobi gained eighteen, read off four faculty
domains rather than off an aggregator.** The faculty sites enumerate
programmes the roll-up pages do not: fifteen named BSc degrees at Science and
Technology alone. This is the Borabu lesson at a much larger institution -
*search the institution's own domain before concluding it does not publish
something* - and it is why a university with 300-plus programmes had been
sitting on a partial list.

**Alupe is a lead, not an oversight, and the blocker is named.** It is
chartered, reachable and absent, because exactly one of its programmes -
Bachelor of Education (Arts) - is named in any source this build can reach.
The rest surface as school names, and *a named department is not a named
course*. One record would make it a single-course stub, which this file
refuses as coverage. Do not re-run the general search; the specific missing
thing is a per-programme listing.

**Four guards caught this batch, and the suite being green caught none of them.**

- **Every cluster id in the payload was invented.** `thinker`, `organiser`,
  `builder` and `grower` are plausible English and **none of them exists**: the
  catalogue's clusters are `business`, `carer`, `creator`, `maker`, `numbers`,
  `people`, `tech`. Twenty-nine records would have pointed at nothing. Caught by
  `every course points at a real institution and a real cluster`, and the lesson
  is the placeholder trap in a new field - a value that *reads* right is the
  dangerous kind.
- **The absence phrase, for the third time in this file.** Forty-three notes
  explained at length that a public university has no per-programme price to
  quote and used **none of the four literal phrases** the guard requires.
  Explaining an absence is not declaring one.
- **The teaching descriptions did not lead with the queue.** Seven new Bachelor
  of Education records mentioned the TSC employment queue in their second
  sentence, which the guard rejects by design: *a caveat below the fold is a
  caveat most readers never reach.*
- **The sector register had no honest home for two of the new courses**, and the
  first fix was worse than the gap. Widening the existing patterns put
  **Astronomy and Astrophysics into "Mining, quarrying and extractives"** and
  **Arabic with Islamic Studies into "Law and governance"** - which would have
  attached a Council of Legal Education caution to a languages degree. Both were
  reverted. Two sectors were added instead, **Physical sciences and research**
  and **Languages, humanities and religious studies**, each with an honest
  `unsourced` KNBS mapping and a declared gap.

That last one is the general point and it is new here. Every previous instance
of this was *vocabulary* - the register knew `medical` but not `medicine`,
`physiolog` but not `physiotherap` - and the fix was always to widen a pattern
and leave the course name alone. **This time the register was missing a
category, not a word**, and widening a pattern to swallow the course is how a
reader ends up filtering for law and being shown a degree in Arabic. When a
course matches no sector, ask which of the two it is before reaching for the
regex.

## The public register is closed: 36 of 36

Alupe was the last, and the way it closed is the lesson rather than the count.

It sat as a **lead with its blocker named** for two passes: chartered, in Busia,
reachable, and a general "Alupe University courses" query returned **school
names and cluster cut-offs and no programme names**. A named school is not a
named course, so the only listable thing was one Bachelor of Education (Arts) —
which would have been the single-course stub this file refuses as coverage. The
honest move was to record it as a lead and say exactly what was missing: a
per-programme listing.

**Asking per school found it.** The School of Business, Economics and Human
Resource Development publishes its own programmes, and four are named across the
university's listings. That is the Borabu ruling for the third time in this
session — *search the institution's own domain, and when the institution is
large, its school's* — and it is why "blocked" was written as a named blocker
rather than as a dry county. **A lead that names the missing field gets closed;
a lead that says "nothing found" gets re-run from scratch.**

**Its diplomas are deliberately absent, and that is the MKU ruling.** Alupe runs
diplomas in business management, banking and finance, hotel and restaurant
management and tourism management. None has a published entry requirement
reachable from here, and a university diploma bar is genuinely variable — so
narrowing the scope beat narrowing the claim, and the note says the diplomas
exist, names them, and says to ring the university. Recording a guessed C- would
have been the placeholder trap in the eligibility field.

**`KNOWN_MISSING_PUBLIC` is now an empty array rather than a deleted constant.**
The empty list is the finding: it says the register was measured and closed,
where a deleted list would say only that nobody is looking. If CUE charters a
37th, the gap belongs there by name.

## How the rest of the public register closed

The nine named in `KNOWN_MISSING_PUBLIC` were worked in one pass and **eight
of them closed**, taking public coverage from 27 to **35 of 36**. The list now
holds one name, which is the shape a known-missing list should end in.

Kibabii (Bungoma), the University of Embu, JOOUST (Siaya), Karatina (Nyeri),
Meru University of Science and Technology, the University of Eldoret, Tharaka
University and **Bomet University** - the 36th public university in Kenya,
chartered 4 February 2026 - all now carry the programmes their own listings
name. 935 to **1,019 courses**.

**What this pass bought that a fee pass could not.** Six counties gained their
first or second university-level provider, and the agricultural depth is the
part worth naming: Embu and Eldoret between them publish **range management,
agro-ecosystem management, water resource management, agricultural
biotechnology, animal production, horticulture and crop protection**. This file
has recorded for months that agriculture is a quarter of the economy and was
14.4 percentage points under-represented here. That gap does not close by
searching for agriculture; it closes by listing the universities that teach it,
which were absent for an unrelated reason.

**Bomet is two records and that is not a shortfall to be padded.** It runs 28
undergraduate programmes and exactly two are named in any reachable source,
which is normal for a university chartered seven months ago - its own listing
is the last thing to be indexed. Two is above the single-course stub floor, so
it is listed with the other 26 declared in the note as a known gap rather than
guessed at.

**Alupe is the one left, and it stays a lead.** Chartered 2022, in Busia,
reachable, and exactly one of its programmes - Bachelor of Education (Arts) -
is named anywhere this build can read. One record would be the single-course
stub this file refuses as coverage. The blocker is a per-programme listing, not
a search that has not been run.

**And the sector register failed again, four more times, but as vocabulary
rather than as category.** `agro-ecosystem` (the pattern knew `agri` and not
`agro`), `development policy`, `spatial planning`, and `electronic` - which the
engineering pattern missed because it held `electric`, and *electric* is not a
prefix of *electronics*. That is the same near-miss shape as `physiolog`
against `physiotherap`. The distinction drawn one section up held up under
use: these four had an honest home and needed a word, the previous two had no
home and needed a sector.

## Two campuses of one college in one county defeat every geographic check

KMTC Kapkatet was added as a new institution alongside the existing
`kmtc_kericho`, on the belief that they were two campuses. **They are one.**
Kapkatet sits 35km south of Kericho town in Bureti, and it *is* the KMTC
campus for Kericho County; no separate Kericho-town campus exists, and a
search naming Kericho returns Kapkatet every time - which is exactly what
made the split look like a finding rather than a duplicate.

Caught inside the same session by searching for the thing that should have
existed and finding nothing. Merged: the duplicate institution deleted, its
clinical medicine and imaging records repointed to `kmtc_kericho`, its KRCHN
record deleted as a duplicate `(name, institution)` pair, the survivor renamed
to Kapkatet, and both surviving notes rewritten - they asserted in so many
words that this was "a SEPARATE campus from KMTC Kericho", a sentence that
became false the moment the merge was right.

**The class of error is new here and it is worth naming.** Every collision
this file already records - Rift Valley National Polytechnic against Rift
Valley TTI, Kakrao against Kiptaragon - is two institutions in *different*
counties, where the county is the check that catches it. Two campuses of one
college **in the same county** pass every geographic check there is, and the
only thing that separates them is asking whether the second one exists at all.

The check to run before adding a campus of a multi-campus college: search for
the campus you believe is already listed, **by its own name**, and require a
source that describes it as a distinct facility. Absence of a result is the
finding. **Baringo is the same shape and is sound** - `kmtc_baringo` is named
Kabarnet Campus, and Chemolingot (opened 2 August 2024, 69 students) is a
genuinely distinct second campus, so it may be added as one.

**And Mombasa is the same error inverted: ONE record standing for TWO campuses.**
Kapkatet was two records for one campus, caught by searching for the second and
finding nothing. Mombasa was the opposite, and it hid for far longer because the
record's own name contained both: `kmtc_mombasa` was called *"Port Reitz,
Mombasa Campus"*, which reads as one campus with a district attached.

It is two. **Port Reitz Campus** opened in 1985 beside Moi International
Airport, the SGR terminal and Port Reitz Hospital, with its own admissions
address (`portreitz@kmtc.ac.ke`). **Mombasa Campus** is older and elsewhere:
founded 1948 at Lady Grigg maternity to train enrolled nurses and midwives,
moved to Tononoka on Mombasa Island in 1980, next to Coast General Hospital,
about 1,200 students. Different founding years, different sites, different
programme lists, and KMTC's own channel posts them separately.

**The tell was in the name, and a comma is not a county check.** Both campuses
sit in Mombasa County, so every geographic guard passes - the same blind spot
Kapkatet exposed. What is new is the direction: **a record whose name contains
two place words is worth one search.** "Port Reitz, Mombasa" looks like
"Kabarnet, Baringo" and is not; it is two institutions wearing one row.

So the check now runs both ways. Before adding a campus, search for the one you
think is listed and require a source calling it distinct - *absence is the
finding*. And when a campus record's name carries a second place name, search
that name **on its own** and require a source that merges them - *presence of a
second distinct facility is also the finding*.

**The split is deliberately uneven, and that is the honest yield.** Port Reitz
gains Clinical Medicine and Surgery, Physiotherapy and Medical Laboratory
Sciences - all three named by two independent listings, with the campus's own
published physiotherapy gymnasium tying that one down. Mombasa Campus gains
**one** record, because the two honest searches of it returned different lists
and Clinical Medicine and Surgery is their whole intersection. Its note names
the four programmes the other listing claims and says plainly that they are not
recorded because a second search did not repeat them - the *report what was
found* ruling applied to courses rather than to fees.

**And the seeded-query rule caught me inside the hour it was written.** The
first Mombasa Campus corroboration named the four courses in the query, and the
summary came back "the search results confirm that all the courses you
mentioned..." - which is the Pan Africa Christian trap exactly, one source asked
twice. Re-run without the names, the campus reported a *different* list, and
that disagreement is what reduced four candidate records to one. **A rule
written in the morning is not a habit by the afternoon; the query you are about
to send is the one to check.**

**The sweep that finding implies was run and came back empty**, which is worth
recording so nobody runs it again: no other institution in the register carries
a comma in the campus half of its name. Mombasa was the only one of its shape.

## Silence is not corroboration, and a partly seeded query yields partial evidence

Three more campuses in the same batch - **Kisumu 0, Nakuru +6** - and both
outcomes turned on how a second search behaved rather than on what the first
one said.

**Kisumu is the yield floor, cleanly.** Two searches confirm the campus in
detail: Kondele, next to Jaramogi Oginga Odinga Teaching and Referral Hospital,
two kilometres from town, operational 1953, 1,052 students, over 200 graduates a
year. Neither names a single programme taught there - both fall back on the
national framing of 126 courses across 7 faculties. A confirmed campus with no
sourced course name yields no record, so Kisumu is recorded here as **attempted
and unyielding** rather than left looking unworked.

**Nakuru needed a distinction this file had not drawn.** Its first listing is
strong - 1973, 52.6 acres shared with Nakuru County Teaching and Referral
Hospital, 1,530 students across pre-service, upgrading and post-basic, and an
explicit claim of **14 courses** with eight programme families named. The second
search corroborated the campus and said **nothing at all about courses**,
returning the national "more than 120" line instead.

That is not agreement and it is not contradiction. **Silence is not
corroboration** - a second source that does not mention the thing has not
confirmed it - and treating it as either would be wrong in opposite directions.
So a third search was run, and it is the one with the lesson in it: **it was
partly seeded.** The query named pharmacy, oral health and imaging, so those
three came back and cannot count, exactly as the Pan Africa Christian figure
could not. But the same result *also* named four families the query did not
mention - Clinical Medicine and Surgery, Medical Laboratory Sciences,
Orthopaedic and Trauma Medicine, and Health Records and Information Technology -
and those four are genuine second sightings.

**A partly seeded query is not worthless; it is worthless for the part you
seeded.** Read the result in two halves and keep only the half you did not ask
for. Six records written, all from that half.

What the notes say is not recorded matters as much:

- **The long tail is template bleed.** One listing added Dental Technology,
  Nursing, Public Health, Nutrition and Dietetics, Occupational Therapy and
  Health Promotion; the other did not, and a list that long is the national
  catalogue rather than a campus that states it runs fourteen courses.
- **Pharmacy, Community Oral Health and Medical Imaging Sciences are left out on
  the narrower ground** - they are real programmes at a campus of this size and
  they appeared only in the search that named them. That is the honest reason,
  and it is in the note so a reader rings the campus rather than reading their
  absence as evidence.
- **Physiotherapy is left out because the sources disagree**: one places a
  physiotherapy department inside the referral hospital, the other omits it from
  the course list. The Bungoma rule - a source that contradicts itself, or two
  that contradict each other, attributes nothing.
- **Higher diplomas are not recorded anywhere in this batch.** Clinical
  Medicine, Medical Laboratory Sciences, Medical Imaging and Medical Education
  all run at that level here, and all are post-basic qualifications for people
  already in practice.

Nakuru county goes to 45 courses. The campus itself goes 2 to 8, which is the
second-largest single-campus gain of this whole KMTC effort after Nairobi.

**Machakos is the batch's smallest yield and its clearest method.** A dated
history again - opened 1959 as a training school for Enrolled Nurses under
Machakos General Hospital, the award scrapped in 1978 for Kenya Enrolled
Community Health Nursing, replaced in turn by the KRCHN diploma in 2000, about
900 students beside Machakos County Teaching and Referral Hospital. Two
independently phrased searches, and their intersection is **one** programme:
Diploma in Medical Laboratory Sciences. Four others appear in one listing each
and are named in the note rather than recorded.

**And its second source tried to lower an entry grade.** One listing gives the
diploma bar as a **C- mean grade**, against the C plain KMTC publishes and that
several campus listings corroborate. Recording the C- would have been quoting a
grade LOW, which this file has had to say twice now is not licensed by the rule
against quoting one high: a learner sent at a diploma on a C- they cannot
actually use is harmed in the other direction, and it is the same shape as the
CUEA D+ floor that reaches certificates and not degrees. C plain is recorded and
the conflict is in the note.

**The batch in one line: Mombasa +4 and a register defect, Kisumu 0, Nakuru +6,
Machakos +1.** Four campuses, eleven records, and the two that produced least
are the two worth reading - one for what a dry campus looks like when it is
genuinely dry, the other for a second source that disagreed in the exclusionary
direction.

**Thika +1 and Meru +3, and the register defect recurs in a second county.**

Thika's history is dated the way Kisii's and Machakos's are - opened 1969 as
Thika School of Community Nursing with Norwegian government support and thirty
students, opened officially by Jomo Kenyatta on 16 November 1969, about 1,000
students beside Thika Level 5 Hospital - and its two listings still intersect on
only **one** unrecorded programme. **And its second listing repeats this
project's own worst data error back at it**: a diploma entry bar given as
"Mean Grade D+" with subject grades beneath. D+ is a cluster-SUBJECT
requirement, and writing it into the mean-grade field is exactly what went wrong
on 44 KMTC certificate records here. Seeing the same mistake in the wild is a
reminder that the aggregators are where it came from.

**Meru is the best-attributed campus of the batch.** Its listing dates each
programme: School of Nursing 1979, School of Medical Engineering 1987, merged
1993, nursing upgraded to KRCHN in 1999, **Clinical Medicine and Surgery from
September 2006, Medical Laboratory Sciences from September 2008**. A second
search names the same programmes and, usefully, **corroborates the C plain
diploma bar independently** - which settles the Machakos conflict one paragraph
up rather than leaving it as one source against another.

**Its third record is a new shape of corroboration and worth naming.** The
Certificate in Medical Engineering Technology rests on two sources describing
the same thing *at different grain*: the campus history records a School of
Medical Engineering established in 1987 to train technicians for hospital
equipment, and the second listing names the award. **A school is not an award**,
so neither alone would have done it - this file has refused a dozen records on
exactly that ground. Together they attribute it, and the note says which source
supplied which half.

**And Mombasa's defect is not unique.** Meru County's searches surfaced KMTC
campuses at **Maua** and **Miathene**, and the county government has announced
one at **Imenti**; the register holds one KMTC Meru. They are recorded as named
leads, not rows, because each needs its own background and programme search -
but the pattern is now twice-seen, and the question to carry into every
remaining campus is *how many KMTC campuses does this county actually have*,
not *what does this campus teach*.

## The largest provider in this catalogue had no denominator at all

Asking that question once, at the national level rather than per county, found
the biggest coverage gap on this page - and it had been invisible for exactly
the reason this file keeps writing down.

**KMTC's own site says 92 campuses across 46 of the 47 counties.** Its
e-learning page still says **71**. A third source says 88 campuses plus 5
satellites, which lands back near 93. **Njia holds 47.**

Against 71 that is a third of the estate absent. Against 92 it is half. Either
figure is a larger gap than every university gap in
`tests/university-coverage.test.js` put together - and that file measured
universities against CUE's denominator while **the provider this catalogue
leans on hardest had no denominator at all.** Every coverage question with a
guard is answered; every one without is drifting, and this is the most
expensive instance of it yet, because KMTC sits in the C-minus to C-plus band
in more counties than any university does.

**The low figure is the one in the guard, deliberately.** 71 against 92 is a
real disagreement between two pages of the same institution, and picking the
high number would let this catalogue look worse than the evidence supports
while picking neither would leave it unmeasured. A floor nobody can argue with
is the honest instrument: `KMTC_CAMPUSES_CLAIMED_LOW = 71`, with the
disagreement written into the comment so the next reader re-reads it rather
than trusting it.

Two guards, both watched to fail and restored:

- **A ratchet plus a named-missing list.** Maua, Miathene and Imenti are in it
  by name, because a gap inside an aggregate is a gap nobody looks at. It also
  fails if the register ever *exceeds* the low denominator - which would mean
  either a duplicate campus (Mombasa and Kapkatet both were) or a stale
  denominator, and both are worth stopping for.
- **A ban on the shape that hid Mombasa.** Not two campuses in one county -
  Mombasa and Meru genuinely have those - but a campus *name* carrying a second
  place name, which reads as one campus with a district attached. Restoring
  "Port Reitz, Mombasa Campus" fails it immediately.

**And the closing instruction matters more than the count.** Do not close this
gap from KMTC's national campus list. A campus earns a row the way every other
institution here does: its own background-and-programmes listing, and at least
one course named by two independently phrased searches. Six campuses worked
this session produced 15 records and one produced zero, which is what that
standard costs - and it is the only reason the 47 rows already here mean
anything.

**The first name came off that list the same hour it went on.** KMTC **Maua**
is listed: a satellite in Maua town, Igembe South, built with the Igembe South
NG-CDF and inspected and approved by the KMTC national board, designed for 200
students across four programmes. Two independently phrased searches name it,
and they agree on exactly **one** programme - Certificate in Health Records and
Information Technology - so that is the one row it gets. 47 campuses to 48, and
`KNOWN_MISSING_KMTC` is down to Miathene and Imenti.

**Two things it did not get, and both are the guards working.**

- **Its other certificates are not recorded**, because the two searches name
  *different* ones: Community Health Assistant in the first, Health Care
  Assistant in the second. Those are different awards, so neither is
  corroborated - and Community Health Assistant is in any case the row this
  file already flags as appearing at 43 of 45 campuses, which is the shape of a
  national list applied blanket.
- **Its student population is not recorded, and the near-miss is the keeper.**
  The first search returned **824 students for Maua** - which is *exactly* the
  figure KMTC **Meru** publishes for itself, read three searches earlier in the
  same session. One campus's number bleeding into another campus's query, the
  same failure that nearly attributed Kiptaragon's courses to Kakrao. Maua was
  approved for 200. **A figure that matches one you read a moment ago for a
  different institution is not corroboration, it is contamination** - and the
  tell is that it matched *too* well.

**And the third campus settled it.** KMTC **Miathene** - Tigania West, built
with the Tigania West NG-CDF, first students 13 March 2023 - came back with
**824 students as well.** Three campuses in one county carrying one figure is
not coincidence and is no longer a suspicion: a source is pasting a county-level
number across every Meru KMTC query. Nothing about size is recorded for any of
them. **Contamination announces itself by repetition; the second instance is
where you should stop trusting the field, not the third.**

Miathene is listed with **two** records, and the reason it earns both is worth
the contrast with Maua: its two sources agree on its *whole* list rather than on
one item of it - the Certificate in Orthopaedic and Trauma Medicine it opened
with in March 2023, and the KRCHN diploma. **A short list two sources can repeat
in full is what a genuinely small, genuinely new campus looks like**, and it is
the opposite signal from a sixteen-family list that matches the national
catalogue. 48 campuses to 49, and `KNOWN_MISSING_KMTC` is down to Imenti alone.

Meru County now carries **three** KMTC campuses where the register held one this
morning. That is the answer to the question this section opened with, and it
suggests the remaining gap is concentrated rather than spread: counties with one
listed campus and an NG-CDF that has built others.

## Told to stop grinding KMTC, and the private register had the sharper defect

The maintainer's correction, and it is this file's own warning quoted back:
*a session left to choose its own work will grind the guarded metric.* Six KMTC
campuses and a new ratchet in one stretch is exactly that, with the ratchet
making it worse rather than better - a fresh metric is the most attractive thing
in the repository to grind.

**The private register had seven names sitting unworked on its own missing
list**, and most of them are faith-based: Africa International University,
Adventist University of Africa, KAG EAST, Presbyterian University of East
Africa, Aga Khan University, The East African University, Islamic University of
Kenya. Two are now listed - **AIU +3, KAG EAST +2**, private universities 25 to
**27 of 32** - and the list is down to five.

Two rulings inside them:

- **AIU's second record is the Meru medical-engineering shape again.** One
  search names development studies as an undergraduate programme AREA, the
  other names the degree. A programme area is not an award; together they
  attribute it, and the note says which source gave which half.
- **KAG EAST's county is contested and is recorded with the conflict stated.**
  Both sources place a precisely addressed campus at Buru Buru in Nairobi - next
  to Mutindwa Market, Mumias South Road - and both also describe a Kitengela site
  in Kajiado, one calling it the current main campus and the other a 58-acre
  property being *developed* into one. Nairobi is recorded because it is the
  campus both sources pin down; Kitengela is a lead for a separate row. That is
  the Lukenya ruling without a charter to settle it, so the note carries the
  disagreement rather than hiding it.

### And the sector register was filing every theology degree under Law

This is the find of the pass, and it was sitting in the data the whole time.

`data/sectors.js` had `theolog` **inside the legal pattern** -
`/law|legal|paralegal|theolog/i` - so **Bachelor of Theology at Kabarak and at
Kenya Highlands both resolved to "Law and governance"**, the sector that carries
a Council of Legal Education caution.

That is *precisely* the error this file already records reverting: widening a
pattern put Arabic with Islamic Studies into law, and it was caught because
someone looked at a new course. **The theology case was identical, already
shipped, and invisible** - because nothing re-checks the mapping of records that
already have a sector. A guard aimed at courses with NO sector cannot see a
course with the WRONG one.

Fixed by narrowing `legal` to `/law|legal|paralegal/i` and widening the
humanities sector - which exists precisely for this - to hold `theolog`,
`biblical`, `intercultural studies`, `church educational`, `christian ministr`
and `divinity`. Legal falls 14 records to 12, theology moves to Languages,
humanities and religious studies, and **no course is left without a sector**,
which is the check that proves the narrowing did not strand anything.

The lesson to carry: **when a course matches no sector you find out immediately,
and when it matches the wrong one you never find out at all.** Every instance
recorded in this file until now was the first kind. Before widening any pattern,
read what it already matches - `theolog` in a law pattern is the kind of thing
that looks deliberate until you ask why.

### And two invented enum values were caught by guards, not by review

`fees_confidence: 'unverified'` and `fee_regime: 'private_university'` are both
plausible English and neither exists: the catalogue's values are
`illustrative`/`verified`, and `private_own_rate`. Five course records and two
institutions carried them. That is the invented-cluster-id failure again -
`thinker`, `organiser`, `builder`, `grower` - in two new fields, and it is the
same lesson: **a value that reads right is the dangerous kind**, and the only
thing that catches it is a guard asserting membership of a known set.

### The private register, closed as far as it honestly closes: 29 of 32

Four of the seven names came off the list by being **listed** - Africa
International University (+3), KAG EAST (+2), the Presbyterian University of
East Africa (+4) and the Islamic University of Kenya (+3). A fifth came off for
a different reason, and that reason is the useful part.

**Adventist University of Africa is postgraduate only.** Two schools, a
Theological Seminary and a School of Postgraduate Studies, and every award in
both is a master's or a doctorate. It can never produce a row in a catalogue
read by people deciding what to do after KCSE - so leaving it on a *missing*
list would overstate the gap permanently, and the aggregate would never close
with nobody able to say why. It now sits in `OUT_OF_SCOPE_PRIVATE` **with its
reason on the same line**, and a guard requires that reason to be there.

**A missing list should only hold gaps that can be closed.** That is the
correction this pass makes to the shape the public list already set: naming a
gap is better than counting it, and naming a *permanent* one as though it were
temporary is worse than either.

**Two names remain and both have named blockers rather than "not done yet".**

- **Aga Khan University** - its Kenyan work is medical and nursing and runs
  heavily at postgraduate level; no reachable source names an undergraduate
  award with an entry requirement.
- **The East African University** - worked, and it yielded **one** corroborated
  programme: Bachelor of Business Information Technology, named by two
  independently phrased searches, with its three schools corroborated too. Its
  other degrees rest on a single listing. **One record would make it the
  single-course stub `MAX_STUBS` forbids**, so it stays a lead - the Alupe
  ruling exactly, and the blocker is corroboration rather than effort.

### The category nobody had looked for: mission-hospital training schools

Pushed further on faith-based provision, the register was searched for the
pattern rather than for a name - and **not one mission-hospital training school
was listed**. Kenya has a well-known set of them, church-run, Nursing Council
accredited, training at exactly the grade band this project exists for, and the
catalogue held none.

**AIC Kijabe College of Health Sciences is the first**, inside Kijabe Mission
Hospital at Lari in Kiambu, run by the Africa Inland Church. One record, and it
carries three things worth more than the count:

- **Its entry bar is MORE OPEN than KMTC's, which is the whole point of listing
  it.** The published requirement is a **C plain** mean grade with a C plain in
  English or Kiswahili and in Biology, and a C- in Mathematics, Physics or
  Chemistry. KMTC asks **C+** for the same award. A learner holding a C plain
  who has been told nursing is closed to them has a route here, and until today
  this catalogue could not show it to them. *A whole category of provision
  missing is an eligibility-floor problem as much as a coverage one.*
- **Its duration is sourced at three and a half years** - 42 months, published
  by the college itself - and it is the **first record in the catalogue to carry
  the longer figure from its own source.** That is the KRCHN question parked
  with the maintainer, arriving from outside KMTC: 36 months is recorded across
  the rest of the estate, this record says 42, and the discrepancy is now
  visible in the data rather than only in a note.
- **Its fee is reported and not written.** Ksh 56,000 per semester, payable in
  instalments. No total, because the number of semesters in a three-and-a-half
  year programme is published nowhere reachable and multiplying by a count I
  picked myself would invent the part that matters. The per-semester figure is
  in the note under the *what Njia found* heading, which is that ruling doing
  exactly the job it was written for.

**And its intake months are deliberately unsourced.** One search says March and
October, the other January and September. Two sources disagreeing about a date
is the one thing this catalogue treats as more perishable than a fee, so the
card keeps its standing confirm-with-the-institution caveat.

**The lesson is about how the gap was found.** Every previous register gap here
was found by checking a *list* - CUE's, KMTC's, a county roll-up. This one was
found by searching the register for a **pattern** (`kijabe|tenwek|chogoria|
mission|catholic|methodist`) and finding it empty. **Ask what KIND of provider
is absent, not only which named one**, because a category with no examples
returns nothing from a list you never thought to consult. Tenwek, PCEA Chogoria,
PCEA Kikuyu, Maua Methodist and the Mater are the obvious next ones and are
recorded here as leads.

**And TEAU produced a duration conflict worth recording.** One source says its
degrees take **two and a half years**, another that most take a minimum of
**four**. Nothing was written, because a duration is a fact about a course and
this catalogue has already refused to guess one at Ebukanga and Kakrao. If TEAU
is ever listed, that conflict has to be settled or the field left null - an
accelerated trimester route and a four-year degree are different products, and
a reader planning around the wrong one loses eighteen months.

## Migori, and the name collision that nearly wrote a course into the wrong county

Eleven E-blind counties, from twelve. **Kakrao Technical and Vocational College**
— public, TVETA `TVETA/PUBLIC/TVC/0031/2017`, Suna East sub-county, opened
January 2019 — was never listed, so Migori read as blind while a government TVC
with 600 trainees sat inside it. The pattern this file has now recorded a dozen
times: *the gap is almost always a missing institution.*

It publishes its artisan bar as **"a KCSE mean grade of D- or below"**, so an E
clears it and E is recorded. Two trade-test courses are named with their licensed
trainee caps — Grade III-I Masonry (20) and Grade III-I Arc Welding (15) — which
is the same TVETA licence shape the Maralal VTC records already use.

**Both carry a null duration and a null fee, and that is the finding rather than
a shortfall.** No duration is published for either award, and this file already
establishes that KNEC and NITA publish no single artisan duration; 12 months is
the catalogue's commonest value, which is exactly what would make a guess
invisible. Without a duration the consolidated Ksh 67,189 rate cannot be scaled,
so the fee goes too — deriving one would rest a figure on a guess. The Ebukanga
precedent applies: a record is not all-or-nothing, a *figure* is sourced or
absent.

**The near-miss is the part worth keeping.** The search that named those two
courses also returned **Kiptaragon TVC** in the same result set, and this file
already warns that Rift Valley National Polytechnic and Rift Valley TTI bleed
into each other's results — *a course attributed to the wrong county is worse
than a missing one*. The trainee-cap phrasing is licence data, but licence data
for whom? It was not written until a second, independent search returned the
TVETA licence number against Kakrao by name **and** described it as running "36
KUCCPS-listed programmes plus NITA trade-test courses", which is what
attributes the trade tests to this college rather than to the one beside it in
the results. **When two institutions share a result set, the course names are
not attributable until something institution-specific ties them down.**

**And the read-back caught the absence phrasing, again.** The notes explained at
length why no fee is shown and used none of the four literal phrases the guard
requires, exactly as the ministry-advert insert did. Caught by parsing the data
back and asserting every property together — never by the insert script's own
report, which said it had written two records and had.

Checked at the reader's end rather than in the data alone: `counties/migori/`
prints "25 courses · 2 open to an E", its blind-county warning is gone, both
rows show "Not published" for duration and fee, and both appear on `/grades/e/`.
The ratchet was broken to 12 and watched to fail, naming Migori.

## The egress question, settled by test rather than assertion

Asked to use every tool to reach the blocked sources, and the answer is now
measured rather than repeated:

- **Playwright Chromium launches fine and reaches nothing.** Every host returns
  `ERR_TUNNEL_CONNECTION_FAILED`, **including `example.com` as a control** - so
  this is not Kenyan hosts being blocked, it is no browser egress at all. The
  first run of this test was also wrong in an instructive way: Chromium does not
  read `HTTPS_PROXY` from the environment, so the proxy has to be passed to
  `chromium.launch({ proxy })`. Configuring it changed nothing, which is what
  makes the negative trustworthy.
- **`curl` through the same proxy: `CONNECT tunnel failed, response 403`** for
  every host, while `registry.npmjs.org` returns 200 - because package
  registries sit in the proxy's `noProxy` list and bypass it entirely. The
  allowlist is package registries and Anthropic APIs; everything else is denied
  at the gateway.
- `curl -sS "$HTTPS_PROXY/__agentproxy/status"` prints that policy and its
  recent denials in plain text. Run it before theorising about the network.
- **PDF readers cannot help**, because no institutional PDF can be obtained. The
  only PDFs on the machine are Njia's own deck and print-test output.

So WebSearch is the single external channel, and it is more capable than the
yield floor suggested - two counties closed on the strength of asking a
different page. What genuinely cannot be reached is a document that only exists
as a PDF on an institution's own host.

## A flat institutional rate is attributable; a per-programme one is not

"The private institutions usually publish their fees. Find them." They do, and
the earlier ruling - that private schedules are unreachable PDFs - was true of
some and lazy about the rest. Searched properly, two shapes appear and they are
not the same fact.

**Kabarak publishes ONE tuition rate across all its undergraduate programmes:**
Ksh 65,000 a semester, plus mandatory administrative charges of
Ksh 29,350-30,850, over two semesters an academic year (its own published
calendar - September and January, fifteen weeks each). A flat institutional rate
**is** attributable to a named course, in exactly the way KMTC's national
schedule is and a per-institution *range* is not. Fifteen records priced, the
administrative band taken at its upper bound because over-quoting leaves a
reader prepared.

**Riara publishes per programme, and says so.** Bachelor of Business
Administration is Ksh 97,300 a semester; the university states that computing,
engineering and hospitality courses attract higher fees. So **one** record is
priced and the other three keep a null fee. Transferring the BBA figure to
Bachelor of Computer Science would be inventing a number the source explicitly
warns against - the placeholder trap arriving through a legitimate-looking door.

The distinction to carry forward: **ask whether the institution prices the
institution or prices the course.** One flat rate closes every record at that
institution; a per-programme schedule closes only the programmes it names.

Sixteen records gained a sourced fee this way. 348 fee-less became 333.

## Private fees: the schedules are reachable and the READINGS are not

The fee gap on the private side has been recorded here twice as the open one,
both times with the implication that it is simply work nobody has done yet.
Seven more institutions were worked in one pass and **every one was refused**,
and the refusals are consistent enough to change what the gap actually is.

| Institution | What came back | Why nothing was written |
|---|---|---|
| Africa Nazarene | 269,250 in one search; 921,600-1,057,700 in the next | Two readings of one structure, and its own FAQ says the fee depends on the programme |
| Umma | "56,000 per trimester" in one search; "Business 49,000, Islamic Sharia 17,500" in the next | Prices per programme - a 3x spread - and the two readings disagree on Business |
| Mount Kenya | "about Ksh 45,550 to 59,550 per semester" for business degrees | A per-CATEGORY range, which is one step further from a named course than the per-institution ranges already refused |
| Baraton | Credit-hour based; fees cut 20-30% and trimesters changed to semesters in 2026 | The Daystar shape, and the structure moved this year |
| Gretsa | **45,300, then 55,000, then 67,000-72,000** across three searches | Three readings of one programme |
| St Paul's | No figure at all | Nothing reachable to read |
| Kiriri Women's | No figure at all | Nothing reachable to read |
| CUEA | "tuition 8,000 + statutory 12,000 = 20,000 per semester" | 160,000 for a four-year degree is not a private-university price; almost certainly a per-unit rate, and the same source says fees vary by programme |
| Kenya Methodist | Per-SCHOOL rates, then ranges of 50,000-68,000 for later years, on 2023/24 data | The Mount Kenya per-category shape, and stale |
| Scott Christian | Ksh 72,700 per semester for degrees, 3,995 per credit hour | Not corroborated, unit words disagree, and a cross-border name collision - see below |
| Tangaza | "Ksh 78,480 to 109,000" for bachelor's degrees, with no unit word | A per-programme range whose source could not say whether it was a semester or a year |
| Kenya Highlands | Ksh 10,000 a semester government-sponsored, Ksh 25,000 self-sponsored, neither attached to a named programme | Two sponsorship regimes and no programme named in either |
| Great Lakes Kisumu | BSc Nursing at 65,000 a trimester, then 67,000 a trimester, then 66,700 a semester | Three readings of one programme, and the unit word moves with them |
| Uzima | No figure at all | Nothing reachable to read |
| Amref | Per-semester 111,700-115,200 and a four-year total of 1,363,100 in one search; 155,700-160,700 a semester and "over 1.8 million" in the next | A 40% disagreement on the total, and the first summary contradicted itself inside one paragraph |
| Lukenya | Tuition "starts at" 38,500 a semester; the next search gave a flat 38,000 across BCom and BEd, and 27,500 school-based | The right SHAPE and the wrong readings - see below |
| Pan Africa Christian | 126,390 a semester twice, then 99,000 + 9,000 statutory on a TRIMESTER calendar | See below: the first two agreed because I seeded the number |

**The finding is the third column, not the first.** This file already says the
private schedules are reachable, and that remains true - Gretsa's own fee PDFs
came back in the result set, on its own domain. What fails is one level in:
**the only channel this build has cannot read a fee table consistently.** Three
searches returned three different numbers for one programme at one university.
That is not a yield floor and it is not an egress block; it is an instrument
that is unreliable on exactly the field where an unreliable reading does the
most damage.

So the honest reframing: **private fees are not unreached, they are unread.**
The remaining route is the institution itself - the Ebukanga registrar case at
university scale - and that is a phone call, not a search. Do not re-run the
seven above; each one's blocker is named.

**And the near-miss in the Gretsa pass is the part to carry forward.** The
first search returned "Computing and Library & Information Science, Ksh 25,000
per semester" and it was about to be written onto the BSc in Computer Science.
It is the **DIPLOMA** in Computer Science - a different named award at the same
institution, in a PDF that sits beside the degree's in every result set. The
degree is priced at roughly twice that. Writing it would have **under-quoted a
fee by more than half**, which is the forbidden direction on money, and it
would have looked entirely plausible on the card.

That is the Ebukanga *Fitting and Turning* ruling arriving at a university:
**course identity is (name, institution), and "Computer Science" is not one
course - it is a diploma and a degree with a 2x price gap.** When a fee comes
back for a subject rather than for an award, check which award it belongs to
before anything else.

**And Scott Christian brought a collision class this file has not recorded: a
CROSS-BORDER one, with numerically adjacent figures.** The first search
returned Ksh 72,700 per semester for its degrees. The second returned **Scott
Christian College, Nagercoil, Tamil Nadu** in the same result set - a different
institution in a different country - whose flagship programme totals **INR
72,000**. Two near-identical names, two currencies, and two figures three
digits apart. Every collision this file already records is domestic, where a
county check is the defence; there is no county check for India.

The Kenyan institution also failed the unit test in the same breath: the second
search describes it as running **trimesters** while the first quoted figures
**per semester** and "18 credit hours per semester". That is the Gretsa
mismatch again, so nothing was written on either ground.

**And the arithmetic that looked like corroboration was mine, not the
source's.** 18 credit hours x Ksh 3,995 = 71,910, which sits close to the
72,700 quoted and reads as two figures agreeing. It is one figure and a
multiplication I performed. A sum you computed yourself is not a second
source, however neatly it lands.

**Two things this pass did NOT do, deliberately.** It did not take Gretsa's
55,000 x 8 semesters: the same sentence called those terms both "semesters"
and "trimesters", and a total resting on two mismatched unit words is the
Bungoma self-contradiction in arithmetic form. And it did not extend the
**tier benchmark** to private degrees. That exclusion's stated reason is the
SCFM, which is a PUBLIC university mechanism and does not apply here - so the
reason is wrong for this case even though the outcome is right. The 20-sibling
floor is what correctly blocks it: there are 17 priced private degree records
and **15 are Kabarak**, so the median would be Kabarak's own number wearing the
authority of a computed benchmark, shown to a reader looking at Tangaza.

Measured at the start of the pass, and unchanged by it: **22 of 184 private
records carry a fee, 15 of them Kabarak, and 3 of 25 private universities have
any priced course at all.**

**The register of attempts is now closed, and that is the result.** The table
holds seventeen institutions; this file separately records refusals for
**Daystar** (two searches disagreed on one document), **USIU** (per-unit
bands), **Management University of Africa** ("approximately" and "estimated"),
**Zetech** (a table covering five of eight semesters) and **KCA**
(Ksh 28,400-55,867 per trimester, a range). That is **twenty-two private
universities attempted and twenty-two refused**, which is every private
university in this catalogue bar the three already priced. Do not re-run any
of them expecting a different answer; each blocker is a property of what the
institution publishes or of how it reads back, not of how hard the search
tried.

Twenty-two for twenty-two is a stronger statement than the seven that opened
this section. Seven refusals could still be a run of bad luck. Twenty-two is
the instrument, and it says the same thing every time: **the schedules are
reachable and the readings are not.** The route left is the institution
itself.

**Two of the last seven are worth more than their refusal.**

- **Lukenya had the right shape and failed on the reading.** One flat tuition
  figure across Bachelor of Commerce and Bachelor of Education is the Kabarak
  case exactly - an institution pricing the INSTITUTION - and it would have
  closed all six Lukenya records at once. It failed on nothing structural:
  38,500 in one search against 38,000 in the next, with the first summary
  saying "starts at" in the same breath. A floor is not a price, and quoting
  one as a price under-quotes, which is the forbidden direction on money.
  **The Kabarak shape is not rare; reading it to the shilling twice is.**
- **Pan Africa Christian is a new trap, and I walked into it.** The first
  search returned a flat undergraduate rate of Ksh 126,390 a semester. The
  second returned the same figure - **because I put the figure in the query.**
  A search seeded with the number you are hoping to confirm will find the
  page you got it from and report agreement, and that is not two sources, it
  is one source asked twice. The third search, phrased without it, returned
  **Ksh 99,000 plus 9,000 statutory** and described the calendar as
  **trimesters** rather than semesters - so the figure and the unit word both
  moved the moment the question stopped leading.

That belongs beside the rule it resembles: *a sum you computed yourself is not
a second source*. This is the same error with the arithmetic taken out.
**Corroboration has to be able to disagree with you.** Phrase the second
search from the programme and the institution, never from the figure, and if
a number appears in your own query it cannot come back as evidence.

## Refusing to WRITE a figure is not a licence to DISCARD what you found

The maintainer's standing correction, and this is the third time it has had to
be made: **any useful information beats none.** The first two instances were
about withholding a whole record (Ebukanga's missing duration) and withholding a
whole institution (the University of Nairobi's competitive programmes). This is
the third and the least obvious, because the rule being over-applied is the
strongest rule in the file.

Twenty-two private universities were worked for fees and all twenty-two refused,
correctly, on the rules above. Then the research was **thrown away**. Every one
of those refusals had produced real figures - Gretsa's 45,300, 55,000 and
67,000-72,000; Daystar's per-credit-hour rate against a published 129-credit
graduation requirement; Amref's two irreconcilable totals - and all of it went
into *this file*, an internal document no learner will ever open. What the
reader got on the card was:

> *"The university publishes no fee for this programme in any source reachable
> from this build, so it could not be verified."*

Read plainly by someone deciding where to apply, that says **there is nothing to
know**. It is the most discouraging possible rendering of "we found four numbers
and could not tell you which one is right", and it is the *opposite* error from
the placeholder trap while wearing the same clothes.

**The distinction that was missing, and it is a clean one:**

- **WRITING a figure** into `total_fees_kes` is a claim by Njia that this is
  what the course costs. Every rule above still stands, unchanged and
  unsoftened. Two searches must agree, the unit words must match, the award must
  be the right one, a floor is not a price, a range is not a quote.
- **REPORTING what was found** is a different speech act: it is Njia saying what
  its research turned up and why it would not stand behind it. That is not a
  fee, it cannot be mistaken for one, and it is strictly more use to a reader
  than silence.

So 92 records now carry a **`WHAT NJIA FOUND, AND COULD NOT RECONCILE:`**
paragraph naming the actual figures, the actual disagreement, and the reason
nothing was recorded. `total_fees_kes` stays null on every one, the required
absence phrase stays, `fee_basis` does not move and the five-way partition still
sums to `COURSES.length` - verified on the parsed data, not asserted here.

**That is the same architecture the tier benchmark already uses** - *shown but
never written* - and it should have been reached for the moment the refusals
started stacking up. A median of sourced siblings is displayed beside an absence
without entering the catalogue; a reported band is displayed on exactly the same
terms. The precedent existed and was not applied because the refusal felt like
the end of the work rather than the middle of it.

**The test to apply from here, to any refusal.** When you decline to write a
figure, ask what the reader ends up holding. If the honest answer is "less than
I know", you have not finished - you have stopped. The three questions:

1. **Is the number unsafe, or is the CLAIM unsafe?** Gretsa's figures are real
   quotes from real sources; what is unsafe is asserting one of them as the
   price. Report them and the assertion problem disappears.
2. **Would a reader act differently knowing it?** A learner choosing between a
   public university at SCFM band rates and a private one is deciding on order
   of magnitude. "Somewhere between 45,000 and 72,000 a semester, confirm it" is
   decision-changing. "Not published" is not.
3. **Does the reader have a route you do not?** They can ring the registrar; this
   build cannot. Anything that makes that phone call sharper - which award to
   ask about, which figure to challenge, what the range looks like - is worth
   giving them even when it is not worth recording.

**What this does NOT license, and the boundary matters more than the permission.**
A reported band may never migrate into the fee field, never set `fee_observed`,
never be averaged, never be multiplied out into a total, and never be written for
an institution where nothing was actually found - St Paul's, Kiriri Women's and
Uzima returned no figure at all and their records say exactly that, with no
invented bracket. **A paragraph reporting research is only honest while it is
reporting research that happened.** The moment it starts describing a plausible
range rather than a found one, it is the placeholder trap with a better
vocabulary, and it will be harder to catch than the original because it reads
like diligence.

## The second mission-hospital school, and a college that publishes its own size

Tenwek Hospital College of Health Sciences, in Bomet, has trained nurses inside
Tenwek Mission Hospital since June 1987 under the Africa Gospel Church and World
Gospel Mission. It is the second record in the category AIC Kijabe opened, and
it was found the same way: by searching the *pattern* - a mission hospital that
trains - rather than a name already on a register.

**Its student population is the cheapest available test of its course list, and
it passed.** The college publishes 130 to 150 students at any one time. Two
independently phrased searches named the same two entry-level diplomas and
nothing else, which is what a college that size should look like. This file
already uses population against KMTC Iten - *a campus of 226 does not run
eighteen programmes* - and here the check confirms a short list rather than
refuting a long one, which is the other half of the same instrument.

**Entry is C plain, below KMTC's C+ for the same awards**, with a C plain in
English or Kiswahili, a C plain in Biology and a C- in one other science, plus
an entrance examination in English and Mathematics and an interview. The
Strathmore treatment applies: the published bar is recorded and the selectivity
goes in the note, because a grade alone does not secure a place and a reader
should know that before spending an application on it.

**No fee was found at all, and that is stated as a found absence rather than as
a refusal.** The reporting paragraph this file introduced exists to publish what
research turned up; here research turned up nothing, so the note says so
explicitly and names the college's own phone number as the route. Writing a
plausible bracket there would be the placeholder trap wearing the vocabulary of
diligence, which is the boundary that section already draws.

**And the third school in the category split the duration question open.** Clive
Irvine College of Health Sciences, inside PCEA Chogoria Hospital in
Tharaka-Nithi, has trained nurses since 1951 - the oldest mission-hospital
school here - and publishes its KRCHN at **three years**, which is the 36 months
this catalogue already records across the estate. Kijabe and Tenwek publish
three and a half. Three sources now say 36 and two say 42, for the same named
award. **That is not a discrepancy to average or to resolve by majority**: each
record carries what its own institution publishes about its own programme, and
the split is stated on the cards rather than smoothed away. A national figure
would be exactly the kind of institution fact nothing sourced supports.

**Its entry bar is C plain and it survived the seeding test.** The first query
that returned it had the words *C plain*, *biology* and *english* in it, and the
summariser duly reported that the results "confirm" them - the Pan Africa
Christian trap firing again, in the eligibility field this time rather than the
fee field. A second query naming no grade at all returned the same C plain mean
with a C- in one science, and that is what the record rests on. **A grade
recovered from a seeded query is worth no more than a fee recovered from one.**

**And its only published money figure is a meals charge.** Ksh 15,500 a semester
for day-scholar meals is the sole number any reachable source carries, and
writing it into the fee field would understate the course by an order of
magnitude - the forbidden direction on money, arriving through a figure that is
genuinely published and simply not the thing being asked about. It is reported
in the note with what it actually buys, and the reader is told to ask for
tuition separately.

**A fourth school, and a month recorded alone because the sources split on the
second one.** Methodist College of Health Sciences sits inside Maua Methodist
Hospital in Igembe South, Meru - a 230-bed referral hospital serving about
600,000 people, training there since 1942. Its KRCHN entry bar is C plain with a
C plain in English and Kiswahili and a C- in one science, unseeded, and its
duration is three years, which makes it the fourth source on the 36 side of the
36-versus-42 split.

Its nursing intakes run twice a year and every source agrees one of them is
April. One says the other is October and two say September, so **only April is
recorded.** That is the placement-clock rule applied at record level: a stale
fee surprises a reader and a wrong month sends them to a door a year late, which
is the exclusionary direction this project under-claims in.

**And four named courses are left out on a field, not on a doubt.** The college's
own listing names medical records and information technology, clinical
counselling psychology, community health development and social work, and
community health and HIV management as current, and medical laboratory sciences
as planned. The planned one is excluded as planned ones always are. The other
four are excluded because **no reachable source says whether each is a
certificate or a diploma**, and level decides the entry bar, the duration and
which grade page the card appears on. Naming the missing field is what makes
this a closable lead rather than a dry county - the Alupe ruling, at a college.

**A fifth school, and the first in this category listed on award-level facts
alone.** PCEA Kikuyu Hospital School of Nursing trains inside a hospital founded
in 1908, is NCK-accredited and TVETA-registered, and publishes **no mean grade
and no programme length at all** - three searches, one of them naming no grade,
returned what documents to attach and a Ksh 1,000 application fee and nothing
else. What is published is the national requirement for the award: C plain with
a C in English or Kiswahili, a C in Biology and a C- in one science, over three
years.

So the record rests on the **Ebukanga KNEC precedent** - a qualification-level
fact about a named award is a legitimate source where the institution publishes
none - and the note says so on the card in those terms, because a reader should
know which half of what they are reading the school itself stands behind. The
three other mission colleges here all publish C plain for the same award, which
is corroboration of the award bar rather than of this school's.

**Its only published figure is an application fee**, and that is the Chogoria
meals charge in a new costume: a real number, genuinely published, and not the
thing the fee field asks about. Ksh 1,000 to apply is not what it costs to
train.

**The sixth school closes the recorded leads, and it is the one that is NOT more
open than KMTC.** Catherine McAuley Nursing School, inside The Mater
Misericordiae Hospital in South B, Nairobi, run by the Sisters of Mercy since
1972, publishes **C+ with a C+ in English, Biology and Chemistry** - the same
bar KMTC asks - and admits a maximum of 20 trainees. Every other school in this
category was listed partly because its bar is lower than KMTC's, and the note
says outright that this one's is not. **A category is not a thesis**: if five
records support a pattern and the sixth does not, the sixth is recorded as it
is, not omitted for spoiling it.

Its fee is the clearest case yet for the reporting paragraph: Ksh 60,000 to
100,000 a semester is a 67 per cent spread with no published semester count
behind it, so nothing is written - and a reader ringing the school now knows the
order of magnitude and knows to ask whether that range is per programme or per
year, which is the question the range itself raises.

**All five mission-hospital leads recorded in this file are now worked**: Tenwek,
Chogoria, Maua, PCEA Kikuyu and the Mater, alongside AIC Kijabe which opened the
category. Six schools, eight records, **not one of them carrying a fee** - which
is the honest summary of the category and the reason the note on every card
names the phone call as the route.

**And the payload guard caught this category, correctly.** The first version of
these six notes ran 2,100 to 2,700 characters each against a catalogue mean of
about 950, and `data/courses.js` crossed the bytes-per-course budget at 125.4
against 125. That guard exists for exactly this - *adding courses is the project;
each record getting fatter is not* - and the temptation was to raise the ceiling
by a rounding error, which this file separately calls headroom for the next
regression to hide in.

The notes were cut instead, by roughly a third, and the cut improved them: what
went was the discursive explanation of *why* a rule was applied, which belongs
here rather than on a card a learner reads on a phone. What stayed was every
fact - the bar, the basis it rests on, the reported figures, the excluded
programmes and the missing fields. **A provenance note is not the place to
argue the provenance rules**, and a byte budget is a reasonable thing to be
reminded of that by.

**One record carries a null duration on purpose.** The KRCHN is published at
three and a half years and is recorded at 42 months - the second record in the
catalogue to carry the longer figure from its own source, after Kijabe, and the
estate-wide 36 months is still flagged rather than settled. The Diploma in
Clinical Medicine and Surgery publishes a September intake and **no length**.
This catalogue records 36 months for that award elsewhere because those
institutions publish it; transferring the figure here would assert an
institution fact nothing sourced supports, which is the Ebukanga *Fitting and
Turning* ruling in the duration field rather than the fee field.

## Fees are the most important thing after the course itself

The maintainer's instruction, and it reorders the priority list written one
section above: **fees come before depth.** With it came the number that makes
the case - **14 of 1,027 courses carried a fee the institution itself publishes
for that course**, plus 294 worked out by applying a published rate - and the
instruction to *provide verifiable guidelines rather than no information at
all.*

**The 14 cannot move from here, and saying why is not an excuse.** `fee_observed`
means someone read that total off the institution's own schedule for that
course. This build cannot open a schedule: every host is egress-blocked and
WebSearch returns a summary of a page, not the page. That is exactly why the
Strathmore LLB total is priced and NOT observed. So the honest position is that
the observed tier is capped by the environment, and the tiers that can move are
the sourced ones - which went 421 records with a figure, and the KEWI diplomas
are what moving one looks like.

**KEWI is the shape to look for.** The Kenya Water Institute publishes a Diploma
Fee Structure on its own domain: Year 1 Ksh 80,300, Years 2 and 3 about
Ksh 70,600, **grand total Ksh 221,500**, corroborated by three independently
phrased searches, the last naming no figure at all. The record here said the
institute *publishes no fee structure that could be confirmed* - which had
become false. **A note asserting an absence is a claim, and it goes stale like
any other**; re-read the ones that say a source does not exist.

**And the fee correction dragged a duration correction with it.** The record said
24 months; KEWI publishes a three-year KNQF Level 6 diploma, and the fee
structure is itself broken into Year 1, Year 2 and Year 3 - the length
corroborated from a second and independent angle. Applying a three-year total to
a two-year record would have been right in the fee field and wrong on the card.
**When a published total arrives in years, check the years.**

### What a fee-less card can say without inventing anything

740 records carry no figure and the card said so and stopped. Read by someone
deciding where to apply, "not shown" is indistinguishable from *there is nothing
to know* - and for **459 public-university degrees that is plainly false**: the
SCFM band shares are published, they are percentages of the course cost, and a
reader who knows their band can work out their own number.

`feeGuidance()` in `js/decide.js` now names the **published instrument that
governs the price**, per fee regime:

- **Public university** - the band shares, household nothing in Band 2 up to
  about 40% in Band 5, and the point that follows from them: a cheaper
  programme costs you less in shillings at the same band.
- **Private** - you can take the HELB loan but NOT the government scholarship,
  so the same band leaves far more with your household.
- **Consolidated public TVET** - the Ksh 67,189 published annual fee, and the
  capitation reading that says you are not asked for all of it.
- **Everything else** - the three questions that turn a quoted rate into a
  price: which award, what period, how many of them.

**It is the tier-benchmark architecture applied to a METHOD rather than to a
median** - shown at render time, never written. `total_fees_kes` stays null, the
fee basis does not move, the five-way partition is untouched, and
`tests/provenance.test.js` asserts all of that plus one more thing: the
percentages are **read from `SCFM_HOUSEHOLD_SHARE` in `data/funding.js`**, which
carries its own source line, rather than typed into the renderer. A guard bans a
hardcoded band percentage in `js/decide.js` outright, because a number typed
there cannot be traced to anything.

**And the byte guard paid for the whole change.** It failed on the Maseno batch,
and measuring rather than trimming found the real load: **the same SCFM
explainer, 647 characters, repeated across 442 records - 286,000 characters of
one national instrument stored 442 times.** With the card rendering that
instrument from one sourced constant, the prose no longer had to be in the
notes at all. Stripping it took the mean note from 992 to 956 characters and put
the budget back inside its ceiling.

**The strip was done per record and not by regex**, because two checks said a
sweep was unsafe: 362 of the 442 used older wordings, and **80 carried the
required absence phrase INSIDE the block that was about to be removed**. Every
record was re-parsed afterwards and every one still declares which kind of
absence it is. That is the read-back rule doing the job it exists for, on the
largest single edit this catalogue has had.

Verified at the reader's end rather than in the source: the Decide route drawn
in a real browser shows **14 of its first 25 cards carrying guidance**, and the
functional probe is 49/49.

### And the guidance shipped a defect of exactly the kind it was fixing

The first `feeGuidance()` keyed on `fee_regime` alone, so a **county vocational
training centre** was told the consolidated public-TVET fee of Ksh 67,189 a year
governs its artisan course. It does not: that rate is for a college a learner is
PLACED into by KUCCPS, while a county VTC sets its own far lower county-funded
charge. The card would have overstated the cost many times over **to the readers
with the least room** - the exclusionary direction, arriving through the fee
field this time.

Caught by rendering a Maralal card rather than by the suite, which was green.

**And narrowing the test surfaced an older bug underneath it.** The card's own
inline predicate matched the word `vocational`, so **"Ebukanga Technical and
Vocational College" and "Kakrao Technical and Vocational College" were being
given village-polytechnic advice** - ring the centre, mind the NITA trade test -
when between them they run 36 KUCCPS-listed programmes on the consolidated rate.
Match the institution KIND, not a word that appears in both names. The predicate
is now one shared `isVocationalCentre()` rather than two copies, because two
copies of a test are two things free to disagree.

**The break-test on it was inconclusive and is recorded as such.** Breaking
either half alone changes nothing, because each half independently catches the
case; only breaking both reproduces the original bug. That is worth knowing
about the guard rather than claiming a clean red-green.

### Four more, and the inverted absence phrase for the fourth time

Kisii +10, Machakos +8, Riara +5, Taita Taveta +5, thin tail 19 to **15**.
Taita Taveta is worth naming: it is **Kenya's mining university**, a declared
Centre of Excellence with a School of Mines and Engineering, and its Mining
Engineering and Mineral Processing degrees have no equivalent anywhere else in
this catalogue.

**And the Riara notes said "No figure for this programme could be verified".**
That is the required phrase inverted by one word, reading exactly as though it
meant the opposite, on five records - the same failure recorded here for
Lukenya and for the ministry advert. It is the fourth instance. The read-back
caught it, as it has every time, which is the argument for running it on every
insert rather than on the ones that feel risky.

**The sector register needed `mineral processing` and `metallurg`** - thirteenth
instance, and the pattern is now so reliable that the right move is to check the
guard output before the guard has to tell you.

### The thin tail is closed: no university carries fewer than five records

It was **28** when the audit that prompted this work was run, with three
universities carrying no degree at all. It is **zero**. The ratchet in
`tests/university-coverage.test.js` now holds at 0, underneath the single-course
stub cap that already held there.

**The last two closed the same way, and it is the ruling this file keeps
re-learning.** Bomet was recorded as carrying two programmes because its own
listing "is the last thing to be indexed"; Alupe sat as a named lead for
several passes because a general query returned school names and no programme
names. Both publish their programmes on their **school** sites - `sbe.buc.ac.ke`
and `soe.buc.ac.ke`, `ss.auc.ac.ke` - so both closed in one search each.
**Search the institution's own domain, and when the institution is large, its
school's.** That is the fourth time, and the corollary holds every time: *a lead
that names the missing field gets closed; a lead that says nothing found gets
re-run from scratch.*

Worth naming from the tail rather than the count: **Taita Taveta's mining
degrees**, **PUEA's occupational therapy**, **Umma's Islamic banking and
finance**, **AIU's translation and linguistics**, **Alupe's parasitology**, and
the **D+ certificates at Scott Christian and KAG East** - a chartered university
made reachable to a reader most degree provision is closed to. A thin tail is
not a uniform thing; it was hiding the least duplicated provision in the
catalogue.

### A note that says "this institution publishes nothing" is a claim with a shelf life

Two records this pass said exactly that and both had become false. **KEWI** does
publish a Diploma Fee Structure - Ksh 221,500 over three years, now recorded.
**The Railway Training Institute** publishes a term-based one: a Level 6 diploma
at nine terms, a Level 5 certificate at six, corroborated by two independently
phrased searches, with hostel at Ksh 19,500 a term.

Neither institution changed. **The catalogue's account of them had gone stale
and nothing re-reads an absence**, because a guard can check that a missing fee
says WHICH KIND of absence it is and cannot check whether that is still true.
Re-read the notes that assert a source does not exist; they are the only claims
here with no expiry and no guard.

**RTI is not priced even so, and the reason is instructive.** Its per-term
figures come with the source giving the diploma Term 1 as Ksh 38,600 - the
figure it separately gives for a HIGHER diploma - so it contradicts itself
inside one paragraph, and a Term 1 charge usually carries one-off costs, so
multiplying by nine would overstate the course. The structure is reported and
no total is written.

**And its duration was deleted rather than converted.** The record said 24
months; RTI publishes a term COUNT, and turning nine terms into months needs
the number of terms in its academic year, which is not published anywhere
reachable. Three terms a year is the common pattern and "common pattern" is not
a citation - it is exactly the reasoning that put twelve months on every artisan
record. The field is null and the note says nine terms.

### Morendat is priced, and a standing instruction stopped being stored 226 times

**MIOG publishes an annual tuition of Ksh 71,700**, corroborated by two
independently phrased searches along with the five programmes it placed on the
KUCCPS portal and their entry bars - C- for the three-year diplomas, D plain for
the two-year certificate. An annual institution-wide rate scales to a named
award the way a per-institution RANGE never can, so those five are listed and
priced: Ksh 215,100 for a diploma, Ksh 143,400 for the certificate.

**The institute's own pipeline-technician awards are NOT priced from it**, and
that restraint is the point: both sources attach the rate to the KUCCPS-placed
programmes, the older records' entry bars do not match the published ones, and
assuming they are the same product is how a figure ends up on the wrong award.
The rate is reported on those cards with the question to ask.

**And the byte guard found another standing instruction stored per record.**
*Confirm the programme code and the current cluster cut-off on the KUCCPS
portal* was written into **226 notes in six slightly different wordings** - which
is how one instruction becomes six claims free to drift. It is a property of the
placement system rather than of any course, so it now renders once on every
university degree card, including the several hundred that never carried it.
Mean note 967 to 946.

That is the second time in two days that the byte guard has pointed at a
**category error rather than at bloat**: a fact about the national system was
being stored as if it were a fact about a course. Ask that question whenever it
fires on a sentence that appears in more than a handful of notes.

### The third and fourth copies of the same national facts

Stripping the SCFM explainer from 442 notes earlier caught the wordings that
existed then. Measured again, **two more variants had survived by phrasing** -
one at 388 characters across 131 records, another KUCCPS confirmation sentence
across 89 - because the sweep matched text rather than meaning. Both are now
the single canonical sentence or rendered on the card.

**Mean note 992 to 913 across the day, with no fact removed from any record.**
Everything cut was a statement about the national system - how the SCFM works,
where to check a cut-off - stored as though it were a fact about a course.

The rule worth keeping: **when the byte guard fires, look for a sentence that
appears in dozens of notes before looking for a note that is too long.** Four
times out of five this week the answer was a category error rather than
verbosity, and each fix improved the copy as well as the bytes.

**Kenya School of Agriculture** was corrected in the same pass and is not a byte
story: its diploma ran at 24 months here against the school's own published
three years, and its craft certificate at 12 months against nothing at all -
that field is now empty with the module count stated instead. Its campus list
also disagrees with the school's own, which names Wambugu, Thika, Nakuru,
Ainabkoi and Ugenya where this catalogue holds Wambugu, Ugenya, Ainabkoi and
Pap Konam. Thika and Nakuru are absent here and Pap Konam is not on the current
list; the notes say so rather than the register quietly disagreeing with its
source.

### The accessibility sweep caught the fee guidance, and it is a repeat

The two links the guidance added - *how the bands work* and the *KUCCPS portal* -
sit mid-paragraph on a course card, and axe flagged **link-in-text-block four
times** the moment they shipped. This file already records that exact failure
from the landing page's sources paragraph, with the fix written down: **in
running prose the underline IS the affordance, not decoration.**

Two things worth keeping. The unit suite was green through it and the browser
sweep was not - which is this file's oldest lesson arriving again. And the
selector is written against `.course-card p a` rather than against the two
paragraphs that happen to carry links today, because **the property belongs to
prose containing a link, not to a component**: writing it narrowly is what
guarantees the third instance.

Sweep back to **72 states, 0 violations**; probe 49/49.

## An indicative tier benchmark, shown but never written

For the records still without a fee, "nothing" is a poor answer to a learner who
needs an order of magnitude. So the Decide card now shows the **median of the
sourced siblings at the same ownership and level** beside the absence, labelled
as a typical figure rather than as this course's price. 133 records gain one.

The whole safety of it is that **it is never written into the catalogue**:
`total_fees_kes` stays null, the record keeps its `unpublished` basis, and the
five-way partition is untouched. Writing the benchmark in would turn a national
median into a confident per-course price - the placeholder trap with better
manners - so `tests/provenance.test.js` guards the absence.

**Two defects in the first version, both found by reading the diff rather than
by a failing test.** The card opened every benchmark with "This institution
publishes no fee for this course" — false for 26 of the 133, whose own notes say
the fee *could not be verified*, a different claim: the schedule exists and Njia
could not read it. The card was overriding the record with the more flattering
absence, which is exactly what the absence rule exists to stop. It now derives
the sentence from the note, and a guard bans the hardcoded one. And the first
implementation filtered all 686 courses with an `INSTITUTIONS.find` inside the
predicate **per card** — about 116,000 operations for every card drawn, on the
cheap Android phones this project designs for. The medians are identical between
cards, so they are computed once: 200 full passes now take 20ms.

Two exclusions, both deliberate. **Degrees never get one**, because the SCFM
means a student's cost is set by an assessed band and a median would be wrong
for almost every reader. **A thin base never gets one**: the floor is 20 sourced
siblings, which excludes every private tier.

It is called a *tier* benchmark rather than the obvious word because a guard
forbids that word appearing in `js/decide.js` at all - Decide must never gate
the catalogue on an unsourced CBE mapping, and keeping the vocabulary out is the
cheapest way to keep that true. The guard caught the naming immediately.

## The SCFM is a method, and a method can be explained

Refusing to quote a per-programme price for a public university is right. Saying
nothing about what a student will actually pay is not - it is the pedantry the
maintainer named, and it left 110 records ending at "there is no single number".

The **method is published**, so `/help/` now carries it: a Means Testing
Instrument run by HELB weighs household income, family size, school type,
marginalisation and disability, and places a student in one of five bands, each
fixing the split between government scholarship, HELB loan and household:

- **Band 1** (vulnerable) - 70% scholarship + 25% loan, household **5%**
- **Band 2** (extremely needy) - 70% + 30% loan, household **nothing**
- **Band 3** (needy, reported to ~Ksh 70,000 a month) - 50% + 30%, household
  **20%**, upkeep loan Ksh 50,000
- **Band 4** (less needy, reported to ~Ksh 120,000) - 40% + 30%, household
  **30%**, upkeep loan Ksh 45,000
- **Band 5** - 30% + 30%, household **40%**

The usable insight for a reader is that the shares are **percentages of the
course cost**, so a cheaper programme lowers the shilling amount even when the
band does not move - and two students in the same lecture hall can owe very
different sums, by design rather than by error. What Njia will not say is which
band anyone lands in: that instrument weighs household circumstances this
project does not hold and should not hold.

## Funding is a barbell, and Njia's reader is in the gap

A sweep of the funding landscape — government, county, constituency, corporate,
faith-based, foundation and overseas — found the same shape the county metric
found, for the same reason.

Provision is heavy at **both ends and thin in the middle**:

- **Before KCSE.** Palmhouse (Form 1, KJSEA), Equity Wings to Fly, Elimu, and
  the Safaricom/M-PESA Citizens of the Future programme all fund *secondary*
  schooling. Generous, well-publicised, and over by the time a learner has a
  KCSE grade in hand.
- **Above C+.** Safaricom Foundation (university degrees, STEM and health),
  Mastercard Foundation, Zawadi, and every overseas scheme worth naming —
  Chevening, DAAD, MEXT, CSC, Fulbright, Erasmus Mundus, Australia Awards — are
  degree or master's programmes. Fully funded, and structurally closed to a
  learner with a D.
- **In between, where Njia's core reader stands**, there are four things:
  NG-CDF, the county bursary, the HEF/HELB TVET window, and a small number of
  regional employer trusts.

**The two universal ones have the shortest windows.** NG-CDF reaches every
constituency in Kenya and its 2025/26 cycle issued forms on 8 December and
received them only between **5 and 9 January** — five days. That is the widest
net in the country closing faster than any scholarship on the list, and it is
the one a reader is least likely to hear about in time. Timing is the product
here, not the amount.

Rules that follow:

- **Record the level a source actually reaches, not its prestige.** A Chevening
  entry impresses; it does not help the reader this app exists for. Where a
  source is degree-only, the record has to say so plainly enough that a D-grade
  learner does not spend a week on an application they cannot win.
- **Do not conflate funding streams that use different denominators.** The
  existing TVET record cites HELB *loan* figures (339,726 applications, 157,376
  funded). Sector reporting also gives a *scholarship* stream (440,826 targeted,
  89,054 funded). Those are different programmes; quoting one shortfall against
  the other's base would be a fabricated statistic assembled from two true ones.
- **A scholarship listing is also an institution register.** Bomet was closed
  from the funding side: the Finlays Community Trust names Konoin TTI as one of
  two institutes its scholars attend, and Konoin had never been in this
  catalogue. When the provision searches come back dry for a county, read who is
  paying for training there.

## Being found is three circuits, not one

Submitting a sitemap to Google Search Console is the only discovery step that
genuinely needs the maintainer's credentials. Treating it as *the* discovery
problem was too narrow — there are two other indexes Njia can enter from here,
with no credentials at all, and it was in neither.

- **Rich results.** The county and grade pages carried an `ItemList` of `Course`.
  `index.html` — the most-linked URL on the domain, where every share and every
  backlink lands — carried **nothing**. A crawler at the front door learned less
  than one three clicks in. It now emits `Organization`, `WebSite` and a
  `FAQPage` built from all 48 `HELP_FAQ` entries.
- **Google Dataset Search.** `/open-data/` and `/analysis/` are datasets and are
  now marked as `Dataset` with real `distribution` URLs. That is a *separate
  index with a separate audience* — researchers, journalists, county planners —
  who will never search "TVET courses in Turkana" but do search
  datasets.google.com. Njia holds the only fee-provenance dataset in the country
  and was absent from the index built to find it.
- **Answer engines.** `llms.txt` is what ChatGPT Search, Perplexity, Gemini and
  Claude read. Its most important content is not what Njia offers but **what
  Njia refuses to claim** — no employment rates, no public-university fee, and
  that a zero describes the catalogue rather than the county.

**Markup is invisible, which is exactly why it needs weighing.** The first
version of this work also emitted a `FAQPage` covering all 48 `HELP_FAQ`
entries on `index.html`. Measured afterwards: **11.24KB gzipped**, taking the
page from 15.62 to 27.18KB gz — a **74% increase on the one page every learner
loads first**, on the cheap Android phones this project designs for. What it
bought was nothing: Google restricted FAQ rich results to government and health
sites in August 2023 and **deprecated them entirely on 7 May 2026**.

**And Lighthouse could not see any of it.** The preview scored 96 with the
FAQPage and **96 again with it removed** — an 11.24KB gzipped swing on the
audited page moved the number not at all. I had briefly claimed the drop was
caused by the payload; it was not, and the correction matters more than the
original point. On this site the Performance score is dominated by the ~220KB
gz of JavaScript every page loads, so an 11KB HTML delta sits below its
resolution entirely.

The real lesson is sharper than "check whether the diff touched `index.html`":
**a payload argument has to stand on its own bytes, because the score is
evidence in neither direction.** Removing this was right on the measurement and
on the dead-feature grounds, and would have been right if the score had gone
*up* by a point. `Organization` and `WebSite` stayed, at 0.32KB gz; a test
guards the FAQPage's absence, because re-adding it reads like free SEO and is
neither free nor SEO.

The rule that follows: **structured data is written for a reader who cannot push
back.** A person who sees a wrong fee rings the college. A machine republishes
it as a rich result to people who never reach the page. So the JSON-LD is held
to the course-card standard plus one more — it may not assert anything the app
does not — and `tools/build-structured-data.mjs` therefore *reads* `HELP_FAQ`
and the catalogue rather than restating them. A third hand-written copy of the
FAQ would be a third thing free to drift.

It runs **last**, because it injects into pages the other generators own.

**And beware a guard that accepts a paraphrase.** The Dataset caveat test first
matched `not a census` OR `what Njia has listed`. Deleting the sentence that
actually explains what a *zero* means left both hedges in place and the test
passed — found by deleting it and watching nothing happen. It now requires the
specific sentence. A guard that accepts a paraphrase of the wrong claim is not
guarding the claim.

## The analysis layer: a zero is about the catalogue, not the county

`/analysis/` publishes the eligibility floor as a 47-row table, generated by
`tools/build-provision-analysis.mjs` and guarded by
`tests/provision-analysis.test.js`. It exists because the most decision-changing
number this project holds lived only as a constant in a test file.

The finding it carries: **0 counties list nothing an E-grade leaver can enter,
and it lists no artisan course at all.** It was 23 and 21 when this page
shipped; the page is generated, so it is correct by construction and this
paragraph is the copy that goes stale. The blindness is one missing
tier, not a high bar — which is why the fix is an institution rather than a
filter, and why the "single-cluster counties" metric never saw it.

Rules for anything published at this level of aggregation:

- **A zero must be disclaimed where it is read, not in a footnote.** The
  disclaimer is in the first screen, in a bordered block, in the meta
  description and in a test, because this is the page that gets screenshotted
  into a slide deck with the prose cropped off. "Turkana has no artisan
  training" is a sentence that could defund the thing it misdescribes.
- **Every figure asserted in prose is recomputed from `data/courses.js` in the
  test**, not compared against the generator's own variables. A brief whose
  headline disagrees with its own table is worse than one with no headline.
- **Highlight only the zeros that are findings.** The first render flagged all
  of them, which meant 34 highlighted zeros under Degree — where zero is normal,
  most counties have no university — and 43 under fees, where zero is so nearly
  universal it says nothing. Emphasis spread across everything is not emphasis;
  the two zeros that matter were invisible in the noise. Three columns now carry
  it: artisan, at E, at D.
- **A distinction stated must be drawn.** The caption promised closed counties
  were "named in bold" while every `<th>` rendered bold by default. Unflagged
  rows had to be lightened for the flagged ones to be the bold ones — a promised
  distinction that does not render is worse than none, because the reader trusts
  it and reads the wrong rows.
- **A key belongs outside its scroll container.** As a `<caption>` the sentence
  explaining which zeros matter inherited the table's width, so on a 390px phone
  the one thing a reader must not miss sat behind a horizontal scroll. The
  `<caption>` stayed for screen readers, shortened; the key became a `<p>` above.
- **Add the page to `tests/a11y-sweep.mjs`.** Two links dropped into the app
  footer's sources paragraph added four `link-in-text-block` violations
  immediately — in running prose the underline is the affordance, not decoration.

## A push that prints success is not evidence the commit moved

Work committed while `HEAD` was on `main`, then pushed with
`git push -u origin <branch>`. That pushes the **local ref of that name**, not
the current commit — and the branch was still at its old tip, so the pull
request compared identical content and squash-merged an **empty diff**. Eight
course records and two institutions never reached production, while `main`,
the deploy and a status report all said they had.

The failure survived every check that looked plausible: the suite was green,
the generators were clean, the merge succeeded, and the deploy reported
`state: ready` with a `commit_ref` that genuinely existed. None of those
inspect *what the remote branch actually contains*.

**The signal was there and was misread.** The PR's own first Netlify comment
names the commit it is building: `Latest commit | c88dedf` — the stale tip, not
the work. A deploy-preview comment naming a commit you do not recognise is the
cheapest possible tell that the push went somewhere other than you think.

Two things to do instead, both cheap:

- **Check the remote ref, not the push output.** `git show
  origin/<branch>:data/courses.js | grep -c "^  { id: 'c"` before opening the
  PR. One line, and it compares content rather than trusting a success message.
- **Confirm the PR has a non-empty diff before merging.** `get_files` returning
  22 files and +561/-151 is the confirmation; a merge that squashes nothing
  still reports success.

And do not reach for a piece of evidence that flatters the story. The first
account of this blamed Netlify's *"All files already uploaded by a previous
deploy with the same commits"* — a routine file-hash cache note that appears on
the correct deploy too, and never indicated anything. Inventing the signal you
wish you had missed is the same error as inventing a figure.

## Verify a script by its effect, never by its own report

A script that resolved the last nineteen uncited fees printed `records updated:
19` and had attached **zero** notes. It nulled the fee and tested `rec != orig`,
which was true because of the fee change alone — so it counted *a* change rather
than the change it was asked to make, and left all nineteen in the one state
this file explicitly forbids: a missing fee that does not say why. The insertion
had silently failed because records end `" },"` and the pattern looked for
`" }\n"`.

The check that caught it was three lines of Node reading the parsed data back
and asserting both properties were true together. Do that every time a script
edits `data/`. A count of rows touched is not a count of rows correct.

The same discipline applies to guards. When you write one, **break the thing it
guards and watch it fail**, then restore. Done four times this session — a
flipped `fee_basis` value, a reintroduced missing comma, a corrupted ICO
dimension, a reverted CSS rule — and it is the only way to know a guard tests
what its name claims.

## Deliverables the data already supports

Two things shipped this session that needed no new data, only a different view
of what was already there. Both are worth remembering as a pattern: before
building a feature, check whether the catalogue already answers the question and
simply has no surface for it.

- **`/open-data/`** publishes every course in the catalogue as CSV and JSON. The column that
  justifies it is `fee_basis` — anyone can list Kenyan courses and fees; almost
  nobody says which of their numbers they can stand behind. It is **computed by
  reading `feeBasis()` out of `js/decide.js`** at build time, not reimplemented,
  because an export that classified fees by its own copy of the rule could
  disagree with the app while both looked right alone. RFC 4180 quoting is not
  optional: **every one** of the notes contains a comma or a quote and the
  longest is 1,420 characters. (It was 444 when the exporter was written; the
  last 19 gained notes when the uncited-fee tier was closed. Re-measure rather
  than quoting a figure from earlier in the same session — this note is here
  because I nearly wrote the stale one down as permanent.)
- **Printable briefs.** Ctrl-P on any county or grade page produces a branded,
  dated sheet — no library, no server, just a print stylesheet over data already
  in the page, so it works offline. The county sheet is for an education officer
  or bursary committee; the grade sheet is for a career teacher, who is the
  distribution channel this project otherwise lacks. One teacher reaches a whole
  Form Four class.

**Two empty cells in a CSV are where it lies.** A blank reads as "no data" to one
person and as zero to another. In this export a blank `min_grade` means *open
entry* — the most permissive value, not a missing one, so there is an explicit
`open_entry` column — and a blank `tuition_kes` means unsourced, **not free**;
the three genuinely free courses carry `0`. Both are stated on the landing page,
not only in a header row.

## A midpoint of a range is not a fee

Seventeen records displayed a figure their own note described as "the middle of
the published range" — EASA at Ksh 171,000 against a published band of
115,950–226,700, Kenya Airways Pride Centre at Ksh 235,000 against
170,000–300,000. **Neither number appears in any source.** They are arithmetic
performed on a range that was never per-course to begin with.

Two things made it worse than an ordinary estimate:

- **The figure did not move with duration.** Ksh 171,000 rendered identically on
  a 36-month diploma and an 18-month one; Ksh 235,000 on a 12-month diploma and
  a 6-month certificate. One number pasted across unrelated courses is the
  placeholder pattern, and the existing guard could not see it because that one
  checks for a value repeating across institutions of *differing ownership*.
- **The note did not describe its own records.** It claimed "the middle of the
  published diploma range" while the certificates showed the bottom of the IATA
  range instead.

This had already been ruled on twice. Eleven records lost their figures because
a per-institution range "cannot be attributed to a named course", and c026 lost
Ksh 560,000 because a note calling it a "four-year mid-range estimate" does not
survive into the card. The rule did not need re-deciding, only applying: **if
the number is not the thing you can defend, remove the number.** All seventeen
now carry a null fee saying the institution publishes no per-course figure.

The guard checks the *pairing*, not the vocabulary — a record with no fee may
narrate midpoints freely, because there is no figure left to mislead anyone.
That matters, because the honest notes now explain exactly what was removed.

**And a shared note is a shared defect.** These sat behind `PARASTATAL_NOTES.easa`,
one const serving thirteen records, so a `grep -c` for the offending sentence
returns 1 while thirteen cards render it. An assertion written against the
record count failed and stopped the write — correctly, and for the wrong reason.
Count what the reader sees, not what the file says.

## The placeholder trap

An audit found **Ksh 420,000 on twelve different degrees** at twelve different
universities — public and private, nursing to design to actuarial science —
plus 650,000 and 720,000 each used twice across unrelated institutions. Those
were never observations. They were one made-up number pasted repeatedly, and
because each carried no citation they were being reported as "uncited fees"
awaiting sourcing, which flattered them enormously.

`tests/sector-coverage.test.js` now fails the build if one fee value repeats
across institutions of differing ownership. If you are tempted to fill a gap
with a plausible number, that guard is aimed at you.

## CI: git does not preserve mtimes

The repo's staleness guards compare **file modification times** — is
`counties/nairobi/index.html` older than `data/courses.js`. That is right on a
working copy and carries **no information in CI**, because git stamps every file
with the moment it wrote it, in its own order. A clean `git clone` therefore
fails them on an unmodified tree: measured at 5 failures from a fresh clone and
4 from a `git checkout main`, and in both cases regenerating produced a
**byte-identical** diff. The artefacts were correct; only the timestamps moved.

So all seven mtime guards share one definition in `tests/mtime-guard.js` and
skip when `CI` is set — skipped rather than silently passed, so the log says
which checks did not run.

**What replaces them is stronger.** `.github/workflows/node.js.yml` regenerates
the four content generators and runs `git diff --exit-code`. Comparing *content*
beats comparing timestamps and has no false positive. Two things it needs:

- **Pin `NJIA_BUILD_DATE`** to the `<lastmod>` already in `sitemap.xml`, or the
  sitemap's build-date stamp makes every run dirty.
- **Run `build-structured-data.mjs` last.** It injects JSON-LD into pages that
  `build-open-data.mjs` and `build-provision-analysis.mjs` own, so any other
  order silently drops its blocks — which is itself a diff, caught the same way.

The three rasterisers are not in CI: they need Playwright, and they stay covered
locally, which is where someone edits the SVG and forgets to rasterise.

**The starter workflow was wrong for this repo, not slightly misconfigured.**
`cache: 'npm'` needs a lockfile, `npm ci` needs a `package.json`, `npm test`
needs a test script; none exists and none should. CI here is a checkout, a Node,
and `node --test tests/*.test.js`. And the first fix for it was *also* red on
every run until a clean-clone simulation caught it — **simulate the runner
before pushing a workflow**, because a red `main` is what teaches people to stop
reading CI.

## Resolve it here. Do not hand back an assignment.

The standing instruction from the maintainer is that an agent working on this
repository **finishes the work**, using every tool available to it, rather than
closing with a list of things for a human to do. A report that ends "you must
now create this mailbox / check this setting / run this command" has moved the
task, not completed it.

That does not license guessing. It changes what to do when something cannot be
verified from here, and the rule is:

- **Find a route that works with nothing set up.** The partnership page needed a
  contact address. The obvious one, `partnerships@njiacareerpathways.work`, is
  on the project's own domain and is the right thing to advertise — and it
  cannot be confirmed from this environment, because every host is
  egress-blocked. Publishing only that would have recreated the dead end it was
  written to close, *silently*: the reader writes and hears nothing, which is
  worse than finding no address. So the page carries the issue tracker as a
  second route, which is live today and needs no configuration, and
  `tests/partnership.test.js` fails the build if it goes.
- **Verify the channel, do not just pick one.** The address above was published
  with the issue tracker underneath it as a fallback, which still leaves the
  *primary* route a dead end for whoever tries it first. A raw DNS query settled
  it: `njiacareerpathways.work` returns NOERROR with **zero MX answers** from
  8.8.8.8, 1.1.1.1, 9.9.9.9 and 8.8.4.4, against a control that resolves
  google.com's MX fine. The domain has no mail exchanger, so anything sent there
  bounces. That is a verified negative, not an unknown, and publishing the
  address anyway recreates the silent dead end. It is now gated behind
  `DOMAIN_MAIL_LIVE` in `tools/build-static-pages.mjs` — configure an MX record,
  flip the flag, regenerate, and the address appears on the page and in
  `llms.txt` at once. There is no dig, host or nslookup in this environment; the
  query was 30 lines of `socket` and `struct`, and it is worth writing again.
- **Never publish the maintainer's personal address** as the fix for this. A
  personal mailbox on a funder-facing page is both a disclosure decision that is
  not an agent's to make and a weaker signal than the domain.
- **Where a thing genuinely cannot be done from here, do the part that can.**
  Google Search Console submission and reading Netlify Analytics still need
  credentials this environment does not hold. Say so once, in one line, having
  already shipped everything around them.

## CI can fail before it starts, and the run object will not say why

CI went red on `main` on 19 August and stayed red, and the first audit of this
session **missed it** — because it checked repository contents, the test suite
and the open pull requests, and never looked at the Actions run history. A green
local suite says nothing about whether CI ran at all.

The signature is `conclusion: startup_failure` with **zero jobs**, `created_at`
equal to `run_started_at`, and no log to read: the run never began, so
`list_workflow_jobs` returns an empty array and `get_job_logs` has nothing to
give. Everything the normal drive-to-green loop reaches for is absent.

What to check, in this order, because it is cheap to expensive:

1. **Diff the workflow file between the last green run and the first red one.**
   Here it was byte-identical, which rules out the YAML immediately. Note that
   PyYAML parses `on:` as the boolean `True` and tolerates duplicate keys that
   GitHub rejects, so "it parses locally" is weak evidence.
2. **Check repository visibility.** Njia is public, so Actions minutes are free
   and unlimited and a billing ceiling cannot be the cause. On a private repo it
   usually is.
3. **Bisect by content.** The only difference between the last green commit and
   the first red one was two files, one of them `.github/mcp.json` — a Copilot
   MCP config for a server this repo does not use in CI. Removing it is both the
   experiment and the cleanup, because the file was inert clutter either way.

**What the bisect actually established.** Removing `.github/mcp.json` changed
nothing, so the copilot's file was not the cause. Rewriting the workflow to use
**no `uses:` at all** — a `git clone` for checkout, the runner image's own Node —
moved the conclusion from `startup_failure` to an ordinary `failure`. That is
the proof: the workflow now *compiles*, so what was blocking it was `uses:`
resolution, which is an Actions policy and not anything in this repository.

**A second layer sits behind it.** The job that now compiles fails in two
seconds with `runner_id: 0` and an empty `runner_name` — no runner was ever
assigned. That is not a step failing; it is the job never being placed. Same
root, one level up: this repository's Actions settings changed four minutes
after the copilot merge on 19 August, and the API paths that would read or write
them are blocked by the build proxy on purpose.

**All three event types fail identically.** push, pull_request and
workflow_dispatch alike: run created, dead in about four seconds, `runner_id: 0`,
empty `runner_name`, no log, and `get_check_run` returns empty `title`, `summary`
and `text` because nothing ever wrote any. That rules out an event-scoped
restriction and leaves runner availability, which is a repository setting the
build proxy blocks on purpose.

**So the guards moved to infrastructure that works.** Netlify builds run on every
push and every deploy preview, so `netlify.toml` now runs the suite in
`[context.deploy-preview]`. That is the half of CI that changes a decision: a
pull request whose preview fails is one you do not merge.

Production stays an `echo`, deliberately. A guard going red must never be the
reason a learner cannot reach the site, and `tests/provenance.test.js` already
required the build command to be a no-op after a production deploy failed on an
npm ECONNRESET in August 2026. **That guard was right and I nearly overrode it** —
the first attempt put the suite on the production command, which the
`CI=true` simulation caught immediately. The guard now permits a preview command
and asserts it stays dependency-free, because the original incident was an
*install* failing, not a test.

The lesson is the one this file already states about the CI workflow: **simulate
the runner before pushing.** `CI=1` and `CI=true` are not the same environment —
Netlify sets the latter, and the difference is what surfaced the conflict.

So this is the rare case the section above allows for: **the part that can be
done from here is done** — the workflow is policy-independent and will run the
moment a runner is available — and the remaining step is a repository setting
under Settings → Actions → General, which no agent working in this environment
can reach. Merging past it is legitimate here only because `main` is red for the
identical reason, which makes it a base-branch failure rather than the branch's.

`workflow_dispatch` is now on the workflow. It was absent, which meant there was
no way to re-run CI against a ref on demand — the exact capability needed to
test a hypothesis about why CI would not start.

## Verification before any deploy

Regenerate first — the guards fail on stale artefacts, which is the point:

```
node tools/build-icons.mjs        # 4 PNGs + favicon.ico, needs Playwright
node tools/build-og-image.mjs     # share card; rewrites its own hash in index.html
node tools/build-brand-assets.mjs # lockups + social banner, needs Playwright
node tools/build-landing-stats.mjs # data/landing-stats.js — the landing page's figures
node tools/build-open-data.mjs    # CSV + JSON + /open-data/
node tools/build-provision-analysis.mjs  # county CSV + /analysis/
node tools/build-insights.mjs     # /insights/ from data/insights.js (national figures)
node tools/build-after-kcse.mjs   # /after-kcse/ from data/after-kcse.js + the catalogue's grade counts
node tools/build-static-pages.mjs # 54 pages + sitemap + /docs/; reads the others
node tools/build-structured-data.mjs # JSON-LD + llms.txt; run LAST, it INJECTS into the pages above
```

Then four layers, all of which must be clean:

```
node --test tests/*.test.js       # zero-dependency unit suite; re-measure, do not quote
node tests/functional-probe.mjs   # drives the real app, port 8080
node tests/a11y-sweep.mjs         # 72 axe states, port 8106
```

The axe sweep is 72 states, not 32, because it now covers the generated county,
grade, help and open-data pages as well as the app's routes. Its first section used to
be labelled "static pages" and audited neither.

Plus a manual drive of every page at 1440px and 390px in both colour schemes,
**and a print check** — `emulateMedia('print')` on a county and a grade page,
because two defects this session were visible on paper and nowhere else.

Bump `CACHE_VERSION` in `sw.js` on every deploy. Icons are cache-first, so a
stale version means readers keep the old ones.

**On the Lighthouse score: 95 to 97 is this site's noise band.** Production has
measured 95, 97, 97, 95 and 97 across consecutive deploys whose payloads both
grew and shrank, and previews swing the same way within a single branch. Do not
chase a point, and do not do what I did once — declare the variance "confirmed"
off a single reading. If it ever leaves that band, measure the app-side payload
before assuming the diff caused it; most changes here touch only the generated
pages, which the audit of `/` never loads.

**The band has since moved down, and the instruction above is what found it
rather than what missed it.** Four consecutive preview readings on one branch
went **93, 94, 94, 93**, with production itself sitting at 94 - below the 95-97
recorded here. So the payload was measured before the diff was blamed, and it
exonerates the diff completely: across those same four commits the catalogue
grew **892 to 1,019 records**, roughly 25KB gzipped, and the critical path moved
**106.1 to 106.5KB gz** - 0.4KB, all of it two new entries in `data/sectors.js`.
`data/courses.js` is off that path as a property, and 128 new records added
**zero bytes** to the page Lighthouse audits.

Two things follow, and the second is the more useful one. A 0.4KB delta cannot
move a score this file already establishes could not see an **11.24KB** swing,
so 93 is noise at a slightly lower centre rather than a regression.

**And the control case then arrived for free, which is better evidence than the
measurement.** The commit that recorded this paragraph changed
`CLAUDE.md` and nothing else - **zero bytes of shipped payload** - and its
preview scored **94, "no change from production"**, a point ABOVE the 93 before
it. Five readings now run 93, 94, 94, 93, 94. A score that moves up a point when
the served page is byte-identical is the cleanest possible demonstration that
the swing is the instrument rather than the diff, and it cost nothing but
waiting for the next comment. **When a score moves and you suspect noise, the
next docs-only commit is a free control - read it before arguing from bytes
alone.**

The other half stands: **the noise band is itself a perishable figure** -
exactly the kind this file warns about everywhere else. It has sat at 93-94
across every reading since it moved, and that is deliberately not written as a
count, because the count keeps moving and this paragraph would go stale the
next time a preview posts. Re-measure it rather than quoting either range, and
go to the bytes before the diff every time.

## A manual step is usually a missing build step

The share card once needed a human to "re-scrape the URL in the Facebook
debugger" after every change, because social platforms cache a card against its
URL and keep it. That instruction had no guard, could not be verified, and had
to be remembered every time.

`icons/og-image.jpg` is now referenced with a content hash — `?v=<sha256[0:10]>`
— written into `index.html` by `tools/build-og-image.mjs` and read back out of
it by `tools/build-static-pages.mjs`, so 56 pages share one source of truth.
Change the card and the URL changes; the platforms refetch on their own. Change
nothing and the hash is identical, so nothing is invalidated for nothing.
`tests/artefacts.test.js` fails the build if the hash stops matching the bytes,
because a stale hash looks like cache-busting and busts nothing.

Two things genuinely cannot be automated from here, and it is worth writing
down why so nobody re-litigates it: **Google Search Console submission** and
**reading Netlify Analytics**. Both need credentials this environment does not
hold, and every external host is egress-blocked — `curl` to google.com,
api.indexnow.org, bing.com and the site's own public URL all return 000. The
Netlify MCP exposes projects, deploys, teams and extensions, and no analytics
endpoint. Those two are the maintainer's; the rest should be a script.

## Regenerating the app icons

`node tools/build-icons.mjs` rasterises `icons/logo-mark.svg` into the four
PNGs using the Playwright Chromium. The PNGs once drifted a full rebrand
behind the SVG, so a test asserts they are never older than their source.

It also writes **`favicon.ico`** at the repo root, at 16/32/48. That file is
requested by PATH rather than by link — Google and most crawlers and
link-preview services fetch that exact address to decide what icon sits beside a
result — and it 404'd while the app's own tab was perfectly correct. With 57
URLs in the sitemap, every search result was rendering blank.

It is packed by hand because there is nothing here to pack it with: no
dependencies, no ImageMagick. ICO is a 6-byte header, a 16-byte directory entry
per size, and — since Vista — PNG payloads directly rather than BMP. The guard
parses the container and asserts each entry's declared dimensions match the
actual PNG IHDR, which is the classic way a hand-packed ICO renders as nothing
while still looking like a valid file.

## Verifying a production deploy

Netlify's `currentDeploy` on this site is repeatedly stale — it reported the
previous deploy for over a minute after several merges. **Always confirm
`commit_ref` on the deploy object**, never `state: "ready"`. The MCP endpoints
502 independently and intermittently; back off 60s and retry the other one.

Budget for the API being unavailable rather than treating it as an error. In one
session the Netlify MCP 502'd five times and once timed out at 60s, and the
GitHub API exhausted its hourly quota repeatedly — a merge took several
ten-minute backoffs. Neither is a failure of the change; both are the normal
weather here. **Do not report a deploy as verified until `commit_ref` has
actually been read.** "Merged" is confirmable from git alone and is a different
claim from "live", and it is worth keeping them apart out loud.

Note also that `get-deploy-for-site` needs a `deployId`, which only
`get-projects` returns — so when `get-projects` is the endpoint that is down,
there is no way round it and waiting is the whole strategy.

## Merging

Squash-merging replaces branch history on `main`, so a branch that keeps
committing after its PR merges will hit a false conflict on the next PR. Fix
it by rebasing only the new commits:

```
git branch -f backup HEAD
git rebase --onto origin/main <last-commit-in-the-previous-squash>
git diff backup..HEAD --stat      # MUST be empty
git push --force-with-lease
```

Then re-run the full suite. A clean rebase is not evidence of clean code.

## Re-reading an absence: what the stale-absence sweep is actually for

558 records assert that a source does not exist. This file already names them as
the only claims here with no expiry and no guard, and the sweep now has three
passes behind it — KEWI and RTI, where the claim had simply *become false*;
MIOG, which yielded a published rate; and EASA, which yielded neither and was
still worth the two searches.

**EASA is the useful shape, because nothing was written and the note improved
anyway.** Thirteen records rest on one shared note. It said *"Published 2026
figures give a diploma range of roughly Ksh 115,950 to 226,700"*. Two
independently phrased searches, neither seeded with a figure, agree that there
are **two** schedules and not one — KNEC diplomas over three terms at about
115,950 to 158,450, and EASA's own diplomas over one or two years at about
120,500 to 180,500, with IATA on a third schedule — and both date them to
**2023/24**, not 2026.

So the note was wrong twice about its own provenance while every figure in it was
real. The quoted 115,950–226,700 span is the KNEC band's floor joined to the
price of a *separately priced six-month Aircraft Maintenance Licence course* —
two documents read as one range, which is how a band ends up spanning nearly two
to one and looking like a schedule. And "2026" overstated a three-year-old
reading, which is the perishability warning this file applies to dates
everywhere else, arriving inside a note about fees.

**A figure being genuinely published is not the same as the note describing
where it came from.** The reporting paragraph exists to say what research turned
up; it inherits the discipline of everything else here, so the *year* and the
*document* are part of the claim, not decoration. Re-reading an absence is worth
doing even when it stays an absence, because the reported band is a claim with
the same shelf life as a fee.

The rewritten note names the three schedules separately, says none of their
durations matches the length on the card, and tells the reader to ask which
schedule their programme sits on — a sharper phone call than a single invented
span could produce. It also lost the paragraph arguing *why* a midpoint is not a
fee, which belongs here and not on a card a learner reads on a phone; that cut
paid for the added facts and the note came out shorter.

**And the discursive cut was not the only thing the pass bought.** Don Bosco
Karen's note told the reader to "ask admissions" and gave no way to; its centre
publishes two numbers. CITC Mombasa's note inferred open artisan entry from the
KCPE route, and the centre in fact **publishes the Konoin ladder verbatim** —
C- for diplomas, D plain for certificates, other categories open — so the
inference is now a published statement. **A note that says ring them should say
what to ring**, and an entry claim resting on an inference should be upgraded
the moment the institution states it outright.

**The seventh course at CITC Mombasa was found by the fee search, not by a
coverage one.** Its listing names Grade III-I Motor Vehicle Mechanics (NITA)
alongside the KNEC Artisan in Motor Vehicle Mechanics, and this catalogue held
only the second — while already carrying *both* variants for electrical, which
is what shows the omission was an accident rather than a ruling. Course identity
is (name, institution) and these are two named awards from two examining bodies,
so it earns its own row. Corroborated by a second search naming no course.

Its `duration_months` is null, and that is the Kakrao ruling rather than a gap:
NITA publishes no single artisan duration, this catalogue's own Grade III-I
records run 15 months at one institution and 24 at another, and without a
duration the consolidated rate cannot be scaled — so the fee goes too. **Two
institutions in this catalogue disagreeing about one award's length is the
evidence that no national figure exists**, and it is sitting in the data rather
than in a source.

**The guard caught the record the sweep almost got right.** `artisan entry
grades reflect what each institution publishes` failed on it: the new note
carried the provenance of the award and the fee and dropped the sentence
explaining *why* entry is open, which the six records beside it all carry. The
record claimed the floor with no evidence for the floor — exactly what that
guard was rewritten to assert after the variety-count proxy failed on data that
had got better. Copying a record's neighbours is not the same as copying their
reasoning.

## The repo contradicts itself about five fees, and the sweep found it sideways

Looking for a *fee* at the two county vocational training centres turned up
neither a fee nor an absence, but a **disagreement inside this repository**.

`isVocationalCentre()` exists because `feeGuidance()` told a Maralal card that
the consolidated public-TVET rate of Ksh 67,189 governs its course. That ruling
is written up above in these words: *the rate is for a college a learner is
PLACED into by KUCCPS, while a county VTC sets its own far lower county-funded
charge*, and the card would have *overstated the cost many times over to the
readers with the least room*.

**Five records at those same two centres carry 67,189 in `total_fees_kes`** —
c281, c287 and c298 at Kitale, c289 and c300 at Maralal, all CDACC Level 5
certificates, all `derived` from that rate because both institutions are set to
`fee_regime: 'tvet_consolidated'` in the register.

So the card is forbidden to *mention* a rate that the catalogue *displays as a
number* for the same institution. Guidance is prose a reader weighs; a figure in
the fee field is what they budget against, so if the ruling is right this is the
worse half of the same defect — and it is the half nobody looked at, because the
fix was written where the bug was noticed.

**It is NOT being resolved here, and the reason is the part worth keeping.**
The ruling and the register can both be defensible: a CDACC **Level 5**
certificate is a craft qualification above the artisan tier, and a KUCCPS-placed
Level 5 trainee plausibly does sit on the consolidated rate *even at a centre
whose Grade III-I trades do not*. If that is so, these five records are right and
`isVocationalCentre()` is too blunt an instrument — it keys on the institution
where the distinction may belong to the programme. One search failed to settle
it, and a fee touching five cards is not a thing to flip on an inference.

Two things follow, and the first is the general one:

- **A ruling applied at one site is not applied at the others.** The VTC
  distinction was written into the renderer and never checked against the data,
  so the sweep for it should have been the same commit. Whenever a predicate is
  added that says *this rate does not apply here*, grep the catalogue for that
  rate at those institutions before closing the change.
- **The question to settle is narrow and it should be asked as such**: does the
  consolidated rate follow the KUCCPS-placed PROGRAMME or the institution TYPE?
  Everything else here follows from the answer. That is a closable lead in the
  Alupe sense, not a dry search.

**And one figure was refused inside the attempt.** A source gave the 67,189 as
including a Ksh 30,000 government capitation and *"leaving a balance of
Ksh 26,420"*. 67,189 minus 30,000 is 37,189. Two numbers in one sentence that do
not reconcile is the Bungoma self-contradiction in arithmetic, so neither was
written — and the capitation reading the guidance already gives is the safer
form of the same fact.

**Kitale's note gained a phone number and Maralal's gained nothing**, which is
the honest split: the first publishes one, the second publishes only a post
office box, and a PO box is not a route a school-leaver can use this week.
Maralal's note was already the more complete of the two — licence number,
registration date, the 20-trainee caps, and the NITA trade test being charged
separately — and the search corroborated every part of it without adding one.
**A re-read that confirms a good note is a result, not a wasted search.**

## The check-in's own priority list was stale, and re-running it was the instruction

The scheduled check-in fires with the standing priority order, and its first
item named **21 universities carrying fewer than five records**. Re-run as that
same instruction requires — *the audit is one script and should be re-run rather
than assumed* — the answer is **zero**: 65 universities, none under five, none a
single-course stub, `MAX_THIN` already ratcheted to 0.

Priority 1 is closed and the trigger did not know. That is this file's drift
rule arriving in a new place: **a prompt is a document and it goes stale like
any other**, and the cheapest possible waste is a session re-deriving a list
that was closed two passes ago. The trigger says re-run rather than assume for
exactly this reason, so the instruction protected itself — but only because it
was followed. Read the audit, not the list in the prompt.

### Priority 2, measured rather than guessed

*Programme families absent from the whole catalogue* is the second call, and the
right instrument is a probe rather than intuition: 94 candidate family words
against every course name found **43 with zero records** — among them
radiography, prosthetics and orthotics, speech therapy, anaesthesia, baking and
pastry, sign language, panel beating, spray painting, upholstery, tiling,
glazing, roofing and driving instruction.

Two readings of that list, and the second is the more useful:

- **Radiography is a whole regulated health profession and the catalogue had no
  route into it at all** — the same shape as the physiotherapy, pharmacy and
  optometry gaps this file already records approvingly. **JKUAT's Bachelor of
  Radiography** closes it: the university's own College of Health Sciences
  listing, corroborated by a second search naming no grade, four years, C+ mean
  with a B- in Physics and Biology beneath it. The award is *Bachelor of
  Radiography* and not *BSc Radiography* — JKUAT's own pages carry the former
  and an aggregator the latter, which is the TUM Bachelor-of-Engineering
  correction applied before it became an error.
- **The building-finishing trades are the bigger absence and they are artisan.**
  Panel beating, spray painting, upholstery, tiling, glazing, roofing and
  baking are NITA and KNEC trades taught widely, open at the bottom of the grade
  range, and this catalogue holds none of them. That is a family gap sitting
  exactly where the core reader stands, and it is recorded here as the next
  pass rather than worked in this one.

**And the sector register did not need a word, for once.** `radiograph` and
`imaging` were added to the health pattern *ahead of the data* when the KMTC
work made it obvious those courses were coming. The new record resolved to
Health and care on the first try. Widening a pattern before the course arrives
is cheaper than the eleventh failure, and this is the first time that bet paid.

### The byte guard fired on the fifth category error, and it was the largest yet

One record cannot move a mean across 1,258, so the guard tripping on this insert
meant something was already at the ceiling. Measured rather than trimmed, as
this file now requires:

- **433 records** carried *"…so no fee is shown - see the funding note on this
  card for what you would actually be asked for."* — 72.3KB of one sentence
  pointing at a panel that `feeGuidance()` already renders live on the same
  card. The pointer outlived the reason for it.
- **131 records** carried *"What a household actually pays therefore depends on
  assessed circumstances rather than on the programme"* — a third surviving
  fragment of the SCFM explainer, after two earlier sweeps caught the wordings
  that existed then.

**The trap this file warns about was live in the big one.** That 433-record
sentence *contains* the required absence phrase, so deleting it wholesale would
have stripped `does not publish` from a third of the catalogue — precisely the
failure recorded when 80 records carried the phrase inside a block about to be
removed. Only the tail was cut and the phrase kept, verified by re-parsing all
1,258 records and finding **zero** without an absence phrase.

Mean note **914 to 877**, no fact removed from any record. That is the fifth
time the byte guard has pointed at a national fact stored per course rather than
at a verbose note, and the rule is now simply the default: **when it fires,
measure the most-repeated sentences before reading any single note.**

### The next absent category: NITA's own training centres

The building-finishing and food trades measured as absent, and working them found
something one level up. **Eight institutions in this register use NITA as an
examining body — CITC Nairobi and Mombasa, YMCA, Don Bosco, Kitale VTC, Kilifi
Saidia, Kisii National Polytechnic, Kakrao — and not one of NITA's OWN training
centres is listed.** NITA Nairobi, NITA Athi River, NITA Mombasa, NITA Kisumu and
the NITA Textile Training Institute are government centres training at exactly
the artisan band this project exists for.

That is the mission-hospital finding again, and by the same instrument: searching
the register for a **kind** of provider rather than for a name. *A category with
no examples returns nothing from a list you never thought to consult* — and here
the near-miss is sharper, because the register is full of the word NITA while
holding none of the institutions.

**It is a lead and not a record, and the missing field is named.** Two
independently phrased searches of nita.go.ke agree on NTTI — Commercial Street,
Industrial Area, Nairobi — and on **Garment Making**. Everything else arrives as
a *section* (Leather Technology, Upholstery) or a **value-chain area** (spinning,
weaving, processing), and *a named department is not a named course* has refused
a dozen records here already. What is missing is the **award name and its level**
for each, and both sit in NITA's own course brochure, a PDF on its domain — the
yield floor exactly as this file defines it, not a search nobody ran.

Two figures that would have been written carelessly, and were not:

- **Entry is open.** NITA's artisan requirement is *"a KCPE certificate or
  equivalent"*, which is the Sigalagala either/or for the ninth time: a
  certificate is an alternative to a mean grade, not an addition, so an E clears
  it. That much is safe to carry into the records when they are written.
- **The duration cannot be.** *"Up to five terms"* is a range whose
  terms-per-year is published nowhere reachable — the Railway Training Institute
  ruling in the same field, where a term COUNT was deleted rather than converted
  into months on the common-pattern assumption that put twelve months on every
  artisan record.

Do not re-run the trade-name searches; they are done and their result is above.
The closable step is the brochure, which is a phone call or an email to NITA.

### The building-finishing trades did not close, and two leads are named

Worked, and the result is the yield floor rather than records. Two institutions
were confirmed and neither yielded one:

- **Beacon Technical Training College** (Nairobi, TVETA-accredited, a KNEC *and*
  NITA examination centre) publishes **Artisan in Painting and Decoration** on
  its own domain — and that is a family this catalogue already holds. A second,
  differently phrased search confirmed the college in detail and **named no
  course list at all**. Its entry bar surfaced only as a generic artisan
  requirement that contradicted itself across two sources — E in one, D plain in
  the other — never as something the college states about itself.
- **Nachu Technical and Vocational College** names an Artisan Certificate in
  Plumbing Pipe Fitter, and plumbing is already eight records here.

So both are **confirmed institutions whose one named course closes no gap**, with
no institution-specific entry bar, no duration and no fee. One record each would
add a row and answer nothing. The missing field for both is a **published course
list on the college's own domain**, which is what makes these closable leads
rather than dry searches.

**The absent trades are absent for a structural reason, not a search reason.**
Tiling, glazing, aluminium fabrication, roofing, panel beating, spray painting,
upholstery, baking and pastry are overwhelmingly **NITA trade tests and county
VTC courses**, and both of those publish course lists as PDFs or not at all —
which is the same wall the NITA brochure sits behind one section up. The
aggregators that carry artisan listings carry the KNEC-examined trades well and
the NITA-examined ones barely.

That is worth stating because it changes what would close this family: not more
county searches, but **one document** — NITA's course brochure — which would
close the trades, the awards and their levels together. Do not re-run the trade
searches; three phrasings are now recorded as done.

## Told to focus on the universities, and the ratchet was hiding the thin end

The maintainer's correction, the second time in two days and the same one:
*focus on the universities, you are too obsessed with TVETs and Es and Ds.* It
is exactly right, and the mechanism is this file's own warning again — I had
spent the pass on artisan trades, NITA brochures and county VTCs.

**The thin-tail ratchet said the university side was closed and it was not.**
`MAX_THIN` sits at 0, so no university carries fewer than five records and every
guarded number reads green. Measured properly — sorted ascending, against the
*median* rather than against the floor — the university median is 10 and the
thin end is full of the names a school-leaver actually types: **Strathmore 8,
Daystar 7, USIU-Africa 6, CUEA 6**, alongside Zetech, Amref, Tom Mboya and
Murang'a at 5.

That is the stub-cap lesson for the third time. A floor of five is not depth,
and a guard that can only see the floor will report success while the
most-searched private universities in the country answer with six rows. **Sort
by count and read the top of the list; do not ask whether the ratchet passed.**

**Strathmore held eight records and not one of them was actuarial science** —
the programme it is best known for in Kenya and benchmarked to the UK Institute
and Faculty of Actuaries. Its Bachelor of Business Science runs as three named
specialisations, all three now listed: **Actuarial Science, Financial Economics
and Financial Engineering**, corroborated across the university's own Institute
of Mathematical Sciences pages, its undergraduate prospectus and a second search
that named no grade.

Entry is **B-**, recorded as published rather than softened to the C+ that opens
most degree cards here. That bar is stated explicitly for the actuarial
specialisation and is the university's general undergraduate minimum, with
strong Mathematics and English on top and an entrance examination and interview
for every candidate who clears it — so the note says the grade alone does not
secure a place, which is the Strathmore treatment this file already prefers.

**No fee, and the reason is the useful half.** Strathmore prices per programme
rather than per institution, and the only total this catalogue has ever sourced
to the shilling there is its LLB. The note says so and tells the reader to ask
whether a quoted figure is per semester or for the whole course — the question
the per-programme shape itself raises.

**And the sector register held, which is worth recording because the near-miss
was live.** *Financial Engineering* is precisely the shape that gets pulled into
the engineering pattern the way `electric` once missed *electronics* and
`physiolog` missed *physiotherap*. All three resolved to Business, finance and
accountancy on the first try. Checking the mapping on insert is now cheap enough
that there is no excuse for finding out later — and the one time it fails
silently is when a course matches the WRONG sector, which no guard can see.

Still thin and named, so the next pass starts here rather than re-measuring:
**USIU-Africa (6), CUEA (6), Daystar (7)**, then Zetech, Amref, Great Lakes
Kisumu, Murang'a, Tom Mboya, MUA and IUK at five.

### USIU-Africa: a subject grade in the mean-grade field, for the second time

USIU was next on the thin list at six records, and deepening it found a defect
rather than only a gap. **This file recorded a ruling that USIU-Africa publishes
B- for direct KCSE entry — "the first record here above the national minimum" —
and that is a cluster-SUBJECT grade written into the mean-grade field.**

Two independently phrased searches, both citing USIU's own admission and
entrance-requirements pages, give the general undergraduate bar as an
**aggregate KCSE mean of C+**, with cluster-subject minima on top — Mathematics
and English at B- for several programmes — and B- as the *programme-specific
aggregate for Bachelor of Pharmacy*, alongside C+ subject minima in Maths or
Physics, English or Kiswahili, Chemistry and Biology.

So B- was real and was the wrong field, which is precisely the 44-record KMTC
certificate error — D+ in Biology recorded as the mean — arriving at a private
university. **It runs in the exclusionary direction**: six USIU cards were
hidden from C+ learners who meet the published bar, on a university most of them
would want to see. All six are corrected to C+ with the subject requirement in
the note, which is the CUEA ruling applied exactly.

Worth naming as a habit rather than an incident: **the prior ruling was written
confidently and was wrong, and nothing re-reads a recorded entry grade.** A
guard can check that a grade is in the valid set; none can check that it came
out of the right row of the source. Ask, of any bar above the national minimum,
whether it is the aggregate or a cluster subject — that is now two instances and
both were found by re-reading rather than by a test.

**Five programmes added**: BSc Accounting, BSc Finance, BSc Hotel and Restaurant
Management, BSc Software Engineering, and **Bachelor of Pharmacy** at its own
published B- with the Pharmacy and Poisons Board competition stated beside it.
USIU 6 to 11.

**BSc Artificial Intelligence and Robotics is deliberately not recorded.** It is
named once, flagged "New!", on the School of Science and Technology's own list,
and the second search did not repeat it. A programme announced as new and named
by one source is the current-versus-planned test this file already applies to
KMTC campus lists; it is a lead, not a row.

**And the absence phrase failed on a paraphrase for the fifth time.** The new
notes said *"none could be verified"* — which is not the literal
`could not be verified`, and reads as though it means the same thing. The
read-back caught all five before the commit, as it has every time.

**The byte guard then fired on the sixth category error.** Two sentences of
standing instruction about how to read a reported fee band — *"None of these is
recorded as this course's fee and Njia does not stand behind any single one of
them…"* plus *"Treat it as a bracket to check against, ask which AWARD…"* — sat
on **92 records each, about 35KB** of one reporting convention stored per
course. Compressed to a single canonical sentence keeping every fact: mean note
880 to 861. Six times running the guard has pointed at a national or conventional
fact stored per course rather than at a verbose note.

### CUEA, and philosophy had been filed under Health and care

CUEA 6 to 10: **BSc Nursing, BSc Community Health and Development, BA Philosophy
and BSc Library and Information Science**, each named on the university's own
bachelors listing and corroborated at a second grain by its published faculty
structure — theology, arts and social sciences, education, science, law and
library and information science, with schools of business and of nursing. *A
faculty is not an award*, so neither grain would have done it alone; together
they attribute, which is the Meru medical-engineering shape.

Entry is the published C+ aggregate, and the note repeats the ruling this file
already made about CUEA: its separate **D+ floor reaches certificate and diploma
entry, not a degree**, so it must not be read as the degree bar. Nursing carries
the Nursing Council subject requirements and competition beside the C+, the
Strathmore treatment.

**And printing the sector on insert caught a defect that was already shipped.**
`philosoph` sat inside the **Health and care** pattern, so *Bachelor of Arts in
Philosophy* resolved to health — at CUEA and at Lukenya, where it had been
sitting wrong since the day it was listed.

That is the theology-in-Law error exactly, and this file records the cause:
philosophy "matched no sector", so the vocabulary was widened — into whichever
pattern was nearest rather than the one that fits. **The fix for a course with no
sector is the right sector, not the nearest one**, and a word added to close a
gap is a word that will silently misfile everything else matching it. Moved to
Languages, humanities and religious studies alongside theology, with `ethic`
added for the same family; no course is left without a sector, which is the
check that proves the narrowing stranded nothing.

The habit that found it is cheap and should stay: **print the resolved sector
for every new record at read-back time.** A guard can see a course with NO
sector; nothing sees a course with the WRONG one, and both instances so far were
humanities words sitting in services patterns.

## Daystar +9, and a teaching award had been filed by its subject

Daystar University held seven records, all C+ degrees and all of them arts and
social science, while its own academic-programmes listing names a School of
Science, Engineering and Health, a School of Nursing and a music department.
Nine records added on two independently phrased searches, the second naming no
programme and no grade: economics, actuarial science, nursing, environmental
health, biomedical science, physics, BA Music, BEd Music and BEd Mathematics.

**Biomedical science had no record anywhere in the catalogue**, which makes it
one of the 43 family gaps the priority-2 probe measured. **BA Music and BEd
Music are the first degree-level music records here** - the only music provision
listed was a single production diploma.

**Its nursing bar is published beneath the mean grade and is recorded that
way.** Daystar asks a C+ mean with a C+ in Mathematics or Physics, in
Biological Sciences and in English, and two principal passes in Chemistry and
Biology from A-level candidates. `min_grade` stays the C+ mean the card filters
on and the subject set goes in the note - the CUEA and DeKUT ruling, and the
opposite of the USIU defect corrected one pass ago, where a cluster-subject
grade had been written into the mean-grade field.

**Its fee is still not written and the reporting paragraph is why the pass is
not a loss.** The Daystar refusal already recorded here - two readings of one
2025/26 document giving Ksh 5,650/6,410 against Ksh 6,640/7,380 per credit hour
across 129 credit hours - is now on the cards rather than only in this file, so
a reader ringing admissions knows the order of magnitude and knows which
disagreement to put to them.

### The sector register was filing teaching degrees by their subject

This is the find of the pass and it points inward, exactly as the theology case
did. `sectorForCourse()` is first-match-wins over an ordered array, and
`business` sits ahead of `education`. So **Bachelor of Education (Mathematics)
resolved to "Business, finance and accountancy"** - because the business
pattern holds `mathematic` - and **Bachelor of Education (Business Studies)**
with it, while **Bachelor of Education (Guidance and Counselling)** and
**Bachelor of Education (Arts) with Guidance and Counselling** resolved to
"Health and care". Three of those four were already shipped.

**Every previous sector defect in this file was a missing word or a missing
category. This one is neither**: education's pattern matches all four names
perfectly well, and never got the chance. *Order matters* is written into this
file's own comment above `SECTORS` and was reasoned about only for the pairs
someone thought of - maritime before transport, aviation before engineering.

The fix is not to reorder the array, which would move things nobody measured.
**A teaching award belongs to education whatever subject it names**, so
`sectorForCourse()` now tests the award shape first - `bachelor|master|diploma|
certificate of/in education`, or `education (` - and returns the education
sector directly. Deliberately narrow: the eight *Bachelor of Science in
Agricultural Education and Extension* records stay in Agriculture, which is
where they belong, and they are the check that the rule is not swallowing the
word rather than the award.

**And the only reason it was found is that the read-back now prints the
resolved sector for every new record.** That habit was added two passes ago
after philosophy turned up under Health and care; it has now caught a defect in
each of the three passes since. A course with no sector announces itself. A
course with the wrong one never does, so print it.

## The parked VTC question, settled: the rate follows the INSTITUTION, and two other sites were live

This file parked a narrow question and said it was closable rather than dry:
*does the consolidated Ksh 67,189 rate follow the KUCCPS-placed PROGRAMME or
the institution TYPE?* Two independently phrased searches, neither naming a
figure, settle it as the institution - and the reason is not about programmes
at all, it is about **who has the power to set the fee**:

- The Ministry's **May 2026 standardisation directive scopes itself** to
  national polytechnics, technical training institutes, institutes of science
  and technology and vocational colleges. That is the national estate.
- **Vocational training is a DEVOLVED function** under Fourth Schedule Part 2
  of the 2010 Constitution, and county governments develop the guidelines
  determining the fees chargeable in their own VTCs. Village polytechnics were
  transferred to the counties on promulgation.

So a CDACC Level 5 certificate at a county VTC is not on the national rate no
matter who placed the trainee, because the county sets that centre's charge.
`isVocationalCentre()` was right, and the five records deriving Ksh 67,189 at
Kitale and Maralal were wrong - over-quoting many times over, to the readers
with the least room, which is the exclusionary direction arriving through the
fee field. All five now carry a null fee, the absence phrase, and a paragraph
naming the withdrawn figure and why.

**A new `county_vtc` fee regime carries the ruling in the register**, because
leaving the two centres on `tvet_consolidated` leaves in place the exact field
that derived the wrong number - a future pass would re-derive it in good faith.

### And the withdrawal armed a SECOND national figure, larger than the first

This is the part worth the whole entry. `tierBenchmark()` keys on
`ownership|level` and had no VTC exclusion, so the moment those five fees went
null the same cards became eligible for the median of every sourced public
certificate: **Ksh 160,200 - more than double the figure just withdrawn**,
rendered beside the absence and labelled as typical. Measured, not feared: the
126 sourced siblings are polytechnics on the national rate and KMTC on its own
national schedule, and a county VTC is neither.

**That is the third time a ruling written at one site has failed to reach the
others**, and each time the fix went where the bug was noticed: the guidance
renderer when a Maralal card was read, the catalogue when the sweep found the
contradiction sideways, the benchmark only because the fix to the second one
happened to arm it. The generalisation this file already states - *whenever a
predicate is added that says this rate does not apply here, grep for that rate
at those institutions* - was too narrow. **Grep for the rate, then enumerate
every mechanism that can put a national figure on the card: the fee field, the
guidance, and the benchmark.**

So the guard asserts all three together on every VTC record rather than one
each, and all three breaks were watched to fail and restored: the derived fee
back on c281, `kitalevtc` back on `tvet_consolidated`, and the benchmark
exclusion deleted.

### The byte guard fired on the seventh category error

**86 records carried 312 characters** of *"KMTC publishes one national fee
structure across all campuses, so this figure does not depend on which campus
you attend…"* - 26.2KB of one national schedule stored per course, the seventh
consecutive time this guard has pointed at a category error rather than at a
verbose note.

Two things made the cut safe, and both are checks this file already mandates:
**all 86 carry a fee**, so no absence phrase was inside the block being edited
- the trap that nearly stripped `does not publish` from a third of the
catalogue - and the `kmtc` entry in `DERIVATION_SIGNATURES` requires the literal
*"KMTC publishes one national fee structure"*, so only the tail could be
compressed. Every fact kept: both figures, the student category, the year and
the source. Mean note back to 861.

### And Vihiga no longer refutes the blanket certificate row

The Certificate in Community Health Assistant appears at 43 of the 45 KMTC
campuses here, and this file records the concern as a question two campuses had
answered in opposite directions: **Marsabit confirms, Vihiga contradicts.** The
Vihiga half has now dissolved.

Re-asked with the background-and-programmes phrasing that works, the campus
reports *"At present, KMTC Vihiga offers a single but highly relevant diploma
course"* - and, two sentences later, *"Additionally, the Vihiga campus also
offers a Certificate in Community Health Assistant programme."* Both claims,
one summary. That is the Bungoma self-contradiction exactly, and the rule is
symmetrical: **a source that contradicts itself attributes nothing, and it
un-attributes nothing either.** The record stays.

So the blanket row has one campus confirming it and none refuting it, which is
weaker evidence of a defect than this file previously recorded. The per-campus
check is still the only way to settle it, and the count of campuses that have
actually answered is **one**, not two.

**The wider lesson is about how a concern was carried forward.** "Vihiga
contradicts" was written from a reading that happened to stop before the
contradicting sentence, and it then sat here for several passes as one of the
two legs the concern stood on. A worry in this file is a claim like any other
and goes stale like any other - so when a recorded finding is about to justify
deleting data, re-run the search that produced it before acting on it, not
after.

## The Lighthouse band reached 89, proved by a zero-byte control

Three consecutive previews on one branch read **93, 92, 89** — and the last
step is the useful one, because **the commit that scored 89 changed CLAUDE.md
and nothing else.** `git diff --name-only` between the 92 and the 89, excluding
that file, returns **empty**: the served page is byte-identical. A three-point
drop on a page that did not change by a single byte.

**And a second docs-only commit then landed on top and scored 90.** So the last
three readings on this branch are **92, 89, 90** across a served page that is
byte-identical at every step — `git diff --name-only` excluding CLAUDE.md
returns empty for all three pairings. That is a **three-point spread with zero
bytes changing**, measured rather than argued.

This file already records a docs-only commit scoring a point ABOVE the reading
before it, and calls that the cleanest demonstration available that the swing
is the instrument. Two more controls have now arrived unprompted, and together
they are stronger than any of the three alone: a single control shows the score
can move without the payload, a *spread* shows how far. **The recorded 91–94
band was too narrow.** It reaches at least 89.

The practical consequence is the one worth carrying: **a preview comment
reporting "down 4 from production" on this project is not, on its own, evidence
of anything at all.** Two of the three commits that produced these numbers
shipped nothing a reader could download.

**The bytes were measured before the control arrived, not after**, which is the
order that matters. Critical path **107.0 → 107.3KB gz** across the whole
session — 0.3KB, all of it the `TEACHING_AWARD` pattern added to
`data/sectors.js`. Both files this session changed most are off that path as
properties, and that was checked rather than assumed: `data/courses.js` is not
on it and in fact *shrank* 10.3KB when the KMTC sentence was compressed, and
neither is `js/decide.js`, so the `tierBenchmark` exclusion and its comment put
**zero bytes** on the page Lighthouse audits.

So two independent lines of evidence agree, and neither needed the other: a
0.3KB delta cannot move a score this file already establishes could not see an
11.24KB swing, and the byte-identical control moved three points anyway.

**Do not quote 89 as the new floor.** That is the mistake this file warns about
everywhere else — the band is a perishable figure and writing a count down is
how the next paragraph goes stale. What is durable is the method: when a score
leaves whatever band you remember, measure the critical path first, then look
for a docs-only commit on the same branch. The second one is free and settles
it outright.

## Working the gaps systematically: Zetech, Amref, Murang'a, and a scholarship in the barbell gap

Told to fill the gaps systematically and to stop fixating on KMTC and on E and D
grades. Re-measured rather than assumed, and the queue is the university thin
end: **65 universities, median 10 records, 16 sitting at seven or fewer.**

**Zetech 5 to 16.** Its own academic listing across five schools - Health
Sciences, the School of Laws, Education Arts and Social Sciences, Business and
Economics, and ICT Media and Engineering - with a second search naming no
programme returning the bars: C+ general, C+ in BOTH teaching subjects for
Education, and additional Mathematics, Biology and Chemistry minima for Nursing.
Eleven records including its LLB, its Nursing degree and Data Science.

**Murang'a +2 rather than +3, and the duplicate guard is why.** Two searches
intersected on Bachelor of Education (Science), Bachelor of Science (General)
and Bachelor of Education (Arts) - and the third was already listed as c685.
*Check whether the institution already holds it before writing*, which this file
has said since the Kisumu artisan attempt.

What makes the two records attributable is worth naming: the second search
returned each programme's **KUCCPS cluster cut-off AT MURANG'A specifically**
(22.4 for BEd Science, 14.8 for BSc General) rather than a national figure. A
cut-off attached to a named university is institution-specific evidence in the
way a national programme map is not.

### Amref: a grade recorded LOW, and the rarer direction again

Amref's first search returned only the four programmes already listed plus a
brochure PDF on an egress-blocked host. **The second, differently phrased search
is where everything came from** - the department, the entry route, and a defect.

Its own BSc Nursing page publishes a **C+ KCSE aggregate** with cluster minima at
C+ in English or Kiswahili, Mathematics or Physics, Chemistry and Biology.
**c365 carried C plain, from an aggregator.** That is the USIU defect inverted:
a C-plain learner shown that card is sent at an application the university's own
page says they cannot make. Corrected to C+ with the subject set in the note and
the previous figure named.

**c366 was deliberately left at C plain.** It is a DIPLOMA, a different award,
and nothing contradicted it - the same distinction as the CUEA D+ floor that
reaches certificates and diplomas but not degrees. Correcting the degree does
not license sweeping the institution.

**One record added and one withheld, on a field rather than a doubt.** BSc
Midwifery and Reproductive Health is the fresh/direct entry route and is
recorded; the in-service upgrading version of the same award is not, because
this catalogue is read by people deciding what to do after KCSE. A pre-service
KRCHN diploma also runs there and is a **named lead**: no reachable source gives
either its length or its entry bar, and this catalogue records 36 months for that
award elsewhere only because those institutions publish it.

### The C- rung of the funding ladder was empty, and a scholarship fills it

The maintainer pointed at Amref's scholarships page. It could not be fetched at the
time (WebFetch was banned and every host egress-blocked; both lifted 27 Nov
2026, see "Research") - but WebSearch reached it, and the find sits exactly in the hole this file's funding sweep identified:
provision is heavy before KCSE and above C+, and **thin precisely where Njia's
core reader stands.**

**The Wolfson Education Fund grants partial tuition for the Diploma in Community
Health at AMIU at a C- mean grade**, with C- in English or Kiswahili and C- in
one of Mathematics, Biology, Chemistry, Agriculture or Home Science, needs-tested
and open to marginalised communities in Kenya, **South Sudan and Somalia** rather
than to one county. Corroborated by a second search naming no grade. Sorted by
the lowest grade each reaches, the scholarship ladder now runs D, D, **C-**, B+,
A- - and that C- rung did not exist before.

**Two figures are deliberately absent from it.** The award is described as
PARTIAL tuition with no published amount or percentage, so `max_amount_kes` is
null. And **no deadline is recorded**: the reachable call for applications is
dated August 2023, and a stale open window is an instruction to go somewhere
that will not take you - the one direction this project refuses to err in.

### A journalism degree filed under ICT, and the third instance of the class

`ict` sits ahead of `creative` and its pattern holds a bare `digital`, so
**Bachelor of Arts in Journalism, Media and Digital Communication resolved to
"ICT and digital"** while the other thirteen journalism-family records resolved
to Creative correctly. The differentiator was one word in the award name.

Fixed with a `JOURNALISM_AWARD` precedence beside `TEACHING_AWARD`, and
**checked against the catalogue before it was written**: it moves exactly one
record, and the three "media technology" names that are genuinely about
production tooling already resolve to Creative and do not match it. Break
watched to fail.

That is the third wrong-sector defect and the third caught by the same habit -
printing the resolved sector on insert. `science (general)` was a fourth find in
the same pass and the easier kind: the Physical sciences and research sector
existed and simply lacked the word.

**And the absence phrase inverted for the SIXTH time.** Eleven Zetech notes said
"no total ... could be verified" where the required literal is
`could not be verified`. Six instances, every one caught by the read-back and
none by a human reading the sentence, which is the entire argument for asserting
on parsed data rather than proofreading.

### The byte guard, and why cutting repeated text barely helped

The guard fired and the usual fix **made it worse** - 125.0 to 125.44 - which is
the most useful thing this pass found. Trimming a sentence repeated across 433
records saved 8.7KB of source and almost nothing gzipped, **because gzip already
charges nearly zero for repetition.** What costs gzipped bytes is UNIQUE prose.

Measured properly: `main` was at **124.88 against a 125 budget** - essentially no
headroom - and the fourteen new records cost **165 gz bytes each**. The guard was
right and the diagnosis in this file needed refining, not the ceiling.

So the cuts that worked were the ones with genuinely distinct text behind them,
and they turned up a **ninth category error plus a leftover**:

- **70 records still carried the long KMTC national-fee sentence in three
  phrasings** that an earlier exact-string sweep missed - the *variants survived
  by phrasing* lesson, again, one day after it was last written down.
- **66 records carried the "KMTC runs more than 126 programmes" caveat** in seven
  phrasings. The attribution claim is record-specific and stays; the national
  explanation behind it does not belong on every course.
- **Six records carried KMTC Nakuru's campus history** - founding year, acreage,
  street - which is an institution fact stored on course cards.

Mean note 864 to 837, no fact removed from any record, and the `kmtc` derivation
signature intact on all 156 records that need it.

**The rule to carry: when the byte guard fires, ask whether the repeated text is
actually costing anything before cutting it.** Count the DISTINCT sentences, not
the repeated ones. A sentence on 433 records is nearly free; six copies of a
unique paragraph are not.

### And the byte guard was itself the mistake it was written to avoid

It fired four times in one pass, and the fourth time the honest answer was not
to trim anything. **Measured by simulation rather than argued**, from 1,296
records at 125.2 gzipped bytes per course:

| what is added | result |
|---|---|
| +200 records **duplicating** existing ones | **119.9** - growth is free |
| +200 records carrying **novel prose** | **154.5** - growth is expensive |

So the figure does not measure how fat a record is. **It measures how NOVEL its
text is**, because gzip charges almost nothing for repetition. Another KMTC
campus row is nearly free; a genuinely new institution - new name, new county,
vocabulary the file has never seen - is not. That penalises exactly the coverage
this project values, and it fired on a pass whose **mean note FELL from 861 to
837** while four separate blocks of repeated boilerplate were cut out of it.

That is the artisan entry-grade guard's mistake one level up: *a proxy guard
fails on data that got better.* And the fix is the one that case already taught -
**assert the property, not the proxy.** The two things the guard exists to stop
are named in its own failure message, and both can be checked directly:

- **No field added to every record.** A new column costs 1,296 copies of its name
  before it carries any information. Asserted at 18 fields.
- **The mean note may fall and must never rise.** This is the ratchet that
  catches a paragraph pasted across many, which is how every previous failure
  actually happened - **nine times, and every one a national or conventional
  fact stored per course.**

The gzip figure survives as a **backstop** at 130 with the headroom the
simulation justifies, and its failure message now says to check the two
properties first: if both hold, the cause is novel text rather than bloat, and
the honest response is to write that down rather than shave facts off good
records.

Both new properties were broken and watched to fail - a field spliced onto every
record, and a paragraph pasted into every note - then restored.

**The general lesson is about how the earlier fixes felt.** Cutting the repeated
sentences was satisfying and looked like progress every time; four of those cuts
this session moved the number by almost nothing, and one moved it the WRONG WAY
(125.0 to 125.44). A guard whose number responds to effort in the wrong direction
is not measuring what its name claims. **When a fix that should obviously work
does not, re-derive what the metric is actually counting before applying it a
fifth time.**

### The third handover, and its index was smaller than the catalogue

A third handover arrived, offering ten sections and roughly 737 programmes. Its
index was measured against the live catalogue before a line of it was acted on,
which is what this file already requires of a handover's gap analysis - and
**Njia already exceeds it in seven of the ten sections**, several by two to four
times:

| section | it claims | Njia holds |
|---|---|---|
| Public university degrees | 260 | **452** |
| Private university degrees | 150+ | **246** |
| TVET diplomas | 100 | **210** |
| TVET certificates and artisan | 80 | **300** |
| KMTC diplomas | 30 | **94** |
| KMTC certificates | 15 | **62** |
| Teacher training | 2 | **6** |
| Professional (KASNEB, ACCA) | 25 | 16 |
| **Theological and Bible colleges** | 35 | **10** |
| Specialised institutions | 40+ | 18 |

Three sections are worth mining and the rest are already answered. Two parts are
refusable before the document is even read: the private-degree section offers
**fee ranges**, and twenty-two private universities have already been attempted
and refused because a per-category range cannot attach to a named course; and
the public-degree section offers **cut-off points**, which are per-cycle and
belong in a note as context, never in `min_grade`.

**The theological gap is a category gap, and the register proved it.** Searched
for the provider KIND rather than for a name - the instrument that found the
mission-hospital schools - and **not one standalone theological college is
listed.** All ten faith-training courses sit at universities. **Manna Bible
Institute and School of Missions** opens the category: Ongata Rongai, teaching
since 1986, TVETA-registered as a technical and vocational college, with
certificate, diploma and advanced diploma awards in Bible and Theology named by
two independently phrased searches.

**It carries a null duration, a null fee and open entry, and each is sourced as
an absence rather than guessed.** No programme length is published anywhere
reachable, so the field is empty rather than carrying the twelve months a
certificate usually runs. Entry is open because the institute publishes no KCSE
requirement and describes itself as open to anyone seeking Bible-based training -
its own statement about its own access. A Certificate and Diploma in Biblical
Counselling are named by one listing and not the second, so neither is recorded,
and a BA in Practical Ministry is described as *starting* rather than running.

### Four more off the thin end, and two institutions that yielded nothing

**GLUK 5 to 8, Tom Mboya 5 to 6, MUA 5 to 8**, and two attempted and recorded
as dry so nobody re-runs them.

**GLUK's second search resolved an ambiguity the first created.** Its BSc
Nursing is published as *twelve semesters*, which reads as six years; the
second search returned the university's **tri-semester calendar**, so twelve
trimesters is four years. A programme length given in terms cannot be converted
without knowing the terms per year - the Railway Training Institute ruling -
and here the calendar was the missing half.

**Its Certificate in Community Health and Development is named and not
recorded**, on a field rather than a doubt: GLUK publishes a C plain diploma
bar and no certificate bar, and recording a university certificate at open
entry would be quoting a grade LOW. The rule against quoting one high has never
licensed that, and this is the fourth time it has had to be applied.

**And its Diploma in Clinical Medicine carries a null duration for a new
reason.** The source gives it as twelve trimesters - the *same figure* it gives
for the four-year degree beside it. A diploma and a degree of identical length
is the shape of a summary that has collapsed two rows, so the field is empty and
the note says why.

**Two published second pathways are worth more than the bars they sit beside.**
KWSTI admits to a diploma at C-, **or at D+ with three years of relevant work**.
MUA admits at C-, **or below it down to a D plain after a certificate in a
related area**. Both reopen the door to someone whose grade closed it, and
neither is visible in a `min_grade` field - so both are in the notes, and they
are the reason to ring rather than assume.

**IUK yielded nothing, and the reason is the one to record.** Its own strapline
names accredited degrees in "Business Management, IT, Artificial Intelligence,
Cyber Security, Marketing, Data Analytics and Sharia" - and a second source says
the BSc in Information Technology *covers* software, cybersecurity and
networking. So those are subject AREAS in a marketing line, and possibly
specialisms inside one degree, rather than award titles. **A strapline is not a
programme list.** Nursing, Allied Health, Law and Medicine are separately
described as planned. Do not re-run it; what is missing is an award-level
listing.

### And the new mean-note ratchet caught the author of the ratchet

Set an hour earlier at exactly the value it was measured at, it fired on a batch
that moved the mean by **one character**. At zero tolerance it had stopped
measuring a trend and started measuring rounding - which is the byte ceiling's
124.88-against-125 mistake, repeated by the person who had just written that
mistake up.

Raised to 845 against a measured 840, and the five characters are reasoned
rather than slack: what it exists to catch is a paragraph pasted across many
records, and 300 characters across 100 records moves the mean by 23. It came
down from 864 this session as four blocks of boilerplate were cut, and the
comment says to lower it again on the next cut and never to raise it.

**The general form: a ratchet needs enough tolerance to distinguish the
regression it was built for from the noise of ordinary work.** Set at today's
exact figure it fires on everything, which trains the next person to raise it
casually - the precise habit the ceiling rules here exist to prevent.

## The funding guide, and the barbell this catalogue was sitting on one end of

A maintainer-written funding guide arrived — fourteen sections covering
government, corporate, NGO, faith-based, refugee and overseas sources. It was
triaged as a source, and the first instinct was the wrong one: two entries were
taken and the rest left on the floor, which drew the standing correction this
file has now recorded four times — **any useful information beats none.**

The instinct was wrong for a reason worth naming rather than apologising for.
Every rule in this file about refusing a figure is about **figures**, and it was
again being applied to **existence**. A funder either runs a programme or does
not; that is a listing claim, and the widened standard already covers it. What
needed the discipline was the amounts, and only the amounts.

**Eight records added, and not one carries a dishonest number.** Every
`max_amount_kes` is null, because the guide's figures for award size are its own
typical-range estimates and none could be corroborated — the Rattansi
per-semester band in particular circulates widely and is attributable to no
institution. **No record carries a specific closing date**, for the reason the
Application Clock incident already established: a window that has passed is
worse than no window, and every one of these moves annually.

**Four are corroborated and four say plainly that they are not.** Equity Leaders
Program (733 scholars, Ksh 50,000 a month, six months, three selection routes),
KCB Foundation with KISE (451 disability scholarships, 240 a year post-KCPE with
40 reserved), NCPWD education assistance and the HEF government scholarship are
independently sourced. Ashinaga and Chevening are marked `illustrative` with the
note saying outright that they rest on the guide and were not corroborated here
— which is the reporting paragraph applied to provenance rather than to a fee.

### Recording the LEVEL is what stops a record doing harm

This file already rules that a Chevening entry *impresses and does not help the
reader this app exists for*. Applied here, that is not a reason to omit — it is
a reason the level goes in the **first sentence of the description**, where a
reader meets it:

- **Chevening** opens with *not for school-leavers* and says it needs a degree
  and 2,800 hours of work experience. A postgraduate award listed without that
  costs a Form Four leaver the week they spend on it.
- **KCB Foundation** opens with *mostly a secondary-school scholarship*, because
  a reader who already holds a KCSE grade cannot enter the main programme, and
  it points them at NCPWD instead — which is the route that actually reaches
  them.
- **The HEF record exists at all** because the most important application in
  Kenya had no row here. HELB and the TVET stream were listed; the scholarship
  component that is 30–70% of a public-university course cost was not, and
  *funding is not automatic with placement* is the sentence that omission was
  failing to say.

### The DAFI grade, and two sources that cannot both be scoped the same way

DAFI is the refugee tertiary route and it reaches **TVET** — accredited
programmes of two years or more — which almost nothing else at this level does.
Two searches disagreed on its bar: the Kenya call gives **C plain for male
applicants and C- for female applicants**, a second source gives **C+** and
attaches it to university study.

Those can both be true, and the temptation was to say so as though it were
established. **C- is recorded — the least exclusionary figure any source states
— and both readings are in the note with their scopes.** A grade quoted high
removes the card from the reader with the fewest options; and the sex-split bar
is itself the finding, because it is the programme deliberately closing a gender
gap and a single `min_grade` field cannot express it.

### And two national facts were stored nowhere at all

The guide's scam section and its document checklist are properties of the
**system**, not of any funder, so they went to `/help/` rather than into
twenty-three notes — the category-error fix this file has now applied nine
times, arriving before the byte guard could fire rather than after.

Njia had **no scam warning anywhere**. That is the omission with the sharpest
edge in this whole pass: *no genuine scholarship in Kenya charges an application
fee*, and the people being asked for one are families at the moment they have
least. It is now on a crawlable URL, alongside the checklist — because *missing
stamps and mismatched names are the top rejection reasons*, not weak need and
not weak grades, and that is a fact a reader can act on this week.

15 to 23 funding records, 51 FAQ pairs. Four layers clean.

## The theological gap, worked: Carlile, and a D+ that is a route rather than a dead end

The handover's index put theological and Bible colleges at 35 against this
catalogue's 10, the largest shortfall in the table, and it is a **category gap**
rather than a count: every one of those ten sits at a university, and standalone
colleges were absent until Manna Bible went in. Carlile and Kenya Baptist were
the two named blockers.

**Carlile College closed and Kenya Baptist did not, and the difference is the
usual one.** Carlile's own certificate page publishes a **D+ mean grade** for
its Certificate in Christian Mission, and the college states outright that the
award doubles as a **bridging route for applicants who fall short of its diploma
entry** — so a D+ here is a route on rather than a terminal qualification, which
is exactly the rung this catalogue is thinnest at and the opposite of the
KMTC/E-grade ground the last several passes kept returning to. Corroborated by a
second, differently phrased search naming neither the grade nor the award: Church
Army Africa, teaching since 1958, School of Mission established that year,
affiliated to St Paul's University and ACTEA.

**Its diplomas are named and not recorded, on a field rather than a doubt.** A
Diploma in Urban Mission (its Centre for Urban Mission opened in 2003), two
chaplaincy diplomas, a Higher Diploma in Theology validated by the University of
Exeter and recognised by UNISA, and a CDACC certificate in Christian Ministry
all plainly run. **None publishes an entry grade**, and the only thing the
college says is that its diploma bar sits *above* D+. Recording them at a null
`min_grade` would render as open entry — quoting a grade LOW, which this file
has now had to refuse five times. The note names all five and gives the
admissions number, which is the GLUK ruling exactly.

**Kenya Baptist Theological College is a lead with its blocker named.** Founded
1982 by the Baptist Convention of Kenya at Limuru, reachable, and every source
names **levels** rather than awards — "diploma courses, certificate courses,
advanced diploma" — with one aggregator listing it among colleges offering a
Certificate in Bible and Theology. *A named level is not a named course*, and
one aggregator's list membership is not corroboration. The missing thing is an
award-level listing on `kbtc.ac.ke`; do not re-run the general search.

### The sector register failed on a word for the fourteenth time, and the read-back caught it twice over

`christian ministr` does not match **Christian Mission**. Same near-miss shape as
`physiolog` against `physiotherap` and `electric` against `electronics`, and it
reached the read-back rather than a guard because *a course with no sector
announces itself only at insert time*. `christian mission`, `urban mission` and
`chaplainc` added — and **checked against the whole catalogue before committing:
exactly one record moves, from no sector to the right one.** That check is cheap
and is what separates widening a pattern from the philosophy-into-Health-and-care
mistake.

**And the standalone test that said it resolved was wrong about why.** Run
against a hand-written `{name, field}` object, the sector came back correct — off
the `field` text, which the real record does not carry. **A probe that feeds a
guard a field the data does not have is testing the probe.** The parsed read-back
disagreed a minute later and was right.

**The mean-note ratchet then fired at 845.1 against 845**, one day after being
raised to 845 with five characters of reasoned tolerance. It was doing its job:
the note carried a discursive clause and a business-school aside that were
repository-facing rather than reader-facing. Trimmed to 844.94 with every fact
kept, and the ceiling not touched.

1,319 to 1,320 courses, 207 institutions. Verified at the reader's end rather
than in the data: the record renders on `/grades/d-plus/` and on
`counties/nairobi/`.

### Professional courses, and an absence phrase that was never really there

The handover's professional section was 16 against 25, and ACCA and Certified
Secretaries were the named absences. Four records close most of it: **ACCA and
CPA at Strathmore**, and **Certified Secretaries at the Kenya School of Law and
at KCA**.

**The two Strathmore bars differ by one subject grade, and both are published.**
ACCA takes a C+ mean with a **C** in English and Mathematics; CPA takes a C+
mean with a **C+** in both. They sit side by side on the same institution's
pages, so the note on each says not to read one bar off the other — the CUEA
two-floors ruling, arriving at one institution rather than across two.

**The second pathways are worth more than the bars.** ACCA admits on two A-level
principal passes, an ABE certificate, CPA Part 1, the Accounting Technician
Course, a degree, or its own Foundation in Accounting certificate — six routes
in for someone whose KCSE mean fell short. CS admits on an existing KASNEB
technician, diploma or professional certificate. None of that is visible in a
`min_grade` field, which is exactly why it is in the notes.

**The KSL record carries SOURCED intake months**, which almost nothing here can
say: the School runs January, May and September intakes deliberately aligned to
KASNEB's April, August and December sittings. That does not lift the card-level
caveat, which stays until records carry an intake provenance field.

**And the read-back found a defect that had been passing the guard.** All four
notes satisfied the absence check on the words *"does not publish a fixed
programme length"* — a **duration** sentence — while none of them declared which
kind of **fee** absence it was. The guard was green on the wrong sentence, and
it only surfaced because compressing the shared KASNEB paragraph removed that
phrase and four defects appeared at once.

That is a new shape of the absence failure and the sharpest yet. The six
recorded instances were all *phrasing* — the literal inverted, or paraphrased.
This one was the phrase appearing correctly, in the right record, **about the
wrong field**. A guard that looks for four strings anywhere in a note cannot
tell which claim they qualify. Tails rewritten to carry `publishes no fee`
explicitly.

**And the sweep for it over-flagged, which is the other half of the lesson.**
A regex for `could be verified` without `could not be verified` returned eleven
records — every one **correct**: *"publishes no per-course figure that could be
verified"* means no verifiable figure exists, which is exactly right. That is
this file's own warning about a guard aimed at a word rather than at a claim,
and the correct response was to leave good text alone.

**The byte guard fired, and for once the repeated text really was the cause.**
A 370-character KASNEB paragraph on four records — registration separate from
enrolment, fees paid to the board, no fixed programme length — is a fact about
the **examining body**, not about any course. Compressed; mean note back under
the ratchet at 844.95 with every fact kept and the ceiling untouched. Tenth
consecutive time the guard has pointed at a category error.

1,320 to 1,324 courses. Four layers clean, and the records render on
`counties/nairobi/`.

### KISE, a family gap closed at D, and a guard that asked the right question

Specialised institutions were 19 against the handover's 40+. Measured against a
list of Kenya's national institutes rather than guessed, **seven are absent** —
the Kenya School of Government, the National Youth Service, KISE, the Kenya
Institute of Surveying and Mapping, and the meteorological, fisheries and mining
institutes.

**KISE is the one worth taking first**, and not because of the count. It is the
national institute for special needs education, a semi-autonomous agency under
the Ministry of Education since 1986, and it publishes a **Certificate in Kenyan
Sign Language at a KCSE mean grade of D, over three months**. Sign language was
one of the 43 programme families the priority-2 probe measured as having **zero
records anywhere in this catalogue** — a whole recognised route into interpreting
and communication-support work, absent.

**Its general floor is C- and that is not what is recorded.** KISE states a C-
minimum for certificate courses and then publishes **D** for sign language and
for Braille Proficiency specifically. The per-programme figure wins, which is the
CUEA ruling: a learner at D must not be turned away on an institute-wide floor
the institute itself overrides for the course they want.

**Its diplomas are deliberately absent.** They require a P1 teaching certificate
and two years of classroom experience — in-service upgrading routes, which this
catalogue does not record because it is read by people deciding what to do after
KCSE. The Garissa and Siaya ruling, at an institute rather than a campus.

**And a guard nobody had met asked the question the records were dodging.**
`a short course does not pretend to be a KNQF qualification` failed both
records, and it was right: a three-month institute proficiency certificate and a
KNEC-examined certificate are different objects, and **no reachable source says
which of the two this is.** The temptation was to fold them into `certificate`
and make the failure go away, which would have asserted framework status on no
evidence. Instead both notes now say outright that Njia records them as short
courses because nothing places them on the framework, and tell the reader to ask
KISE before planning a ladder on one. **A guard that fails on an honest omission
is asking for the omission to be stated, not for the record to be reclassified.**

**Braille carries a null duration beside a three-month sibling**, which is the
Ebukanga *Fitting and Turning* ruling once more: two named awards at one
institute are not one product, and borrowing the length from the course next to
it would invent the field.

**The sector register failed for the fifteenth time** — `sign language` and
`braille` matched nothing, while *Inclusive Education* resolved fine off the word
`education`. Words added to the education pattern and checked against the whole
catalogue before committing: exactly two records move, both from no sector to the
right one.

1,324 to 1,326 courses, 208 institutions. The sign language record renders on
`/grades/d-plain/`, which is the point of it.

### The agriculture search found no new institution and one wrong grade

Agriculture is the largest structural gap — roughly 9% of the catalogue against
about 23% of GVA — and this file already says it closes by listing the
institutions that teach it. The fisheries institute was the target. **The search
bled into KWSTI instead**, which sits in the same town, and that is the Rift
Valley Polytechnic collision in a new pair: **two national institutes in
Naivasha, one of them already listed.**

**Nothing was added, and the duplicate check is why.** Every programme the
results named — a Diploma in Fisheries and Aquatic Science, wildlife,
environmental management, tourism — was already recorded at KWSTI from an
earlier pass. *Check whether the institution already holds it before writing*,
for the second time this session.

**What the pass actually bought was a correction, and it is the better outcome.**
`c1329`, the Certificate in Aquaculture, carried a **null `min_grade`**, which
this catalogue renders as **open entry** — and its own note explained why: *"the
institute publishes the C- diploma bar but no separate certificate bar reachable
from this build, so none is recorded rather than one guessed downward."*

That was careful when it was written and it had **become false**. The institute
publishes **D plain** for its certificate tier, with a **D- plus three years of
relevant work experience** as a published second route. So the record was
quoting a grade LOW — the rarer direction, and the one this file has now had to
name six times: *the rule against quoting a grade high has never licensed
quoting one low.* An E-grade learner was being shown a card the institute would
turn away.

Corrected to D, with the second pathway in the note. **Verified at the reader's
end rather than in the data**: the card has left `/grades/e/` and now appears on
`/grades/d-plain/`.

**This is the stale-absence sweep arriving sideways for the second time.** The
first instance found KEWI and RTI publishing fee structures their records
claimed did not exist. This one is the same shape in the **eligibility** field,
which is worse, because a stale fee absence costs a phone call and a stale
eligibility absence puts a learner in front of a closed door. Re-read the notes
that assert a source does not exist — and note that "no bar reachable" is one of
those assertions, not a neutral gap.

### Surveying was six records and all six were degrees

The specialised-institution sweep named the Kenya Institute of Surveying and
Mapping as absent, and checking what the catalogue held before searching found
the more useful thing: **six surveying and geospatial records, every one a
degree.** Geomatics at TTU and DeKUT, geospatial engineering at UoN, quantity
surveying, geospatial information at TU-K and Maseno. **A learner at D or C- had
no visible way into the profession at all** — not a thin route, none.

**KISM is the technician ladder, and it publishes the whole of it.** Training arm
of the State Department for Lands and Physical Planning, set up in 1994 with the
Survey of Kenya, at Ruaraka. Five records off its own course pages, with a second
differently phrased search corroborating the institute and the award families
without naming a grade: land surveying at **diploma (C-, three years)** and
**certificate (D, two years)**, cartography, map reproduction and printing, and a
printing technology certificate at D.

**Each carries its own subject set, and they are not interchangeable.** Land
surveying asks a C- in English, Mathematics and **Physics**; cartography asks a
C- in Mathematics, English and **Geography**; map reproduction asks **Chemistry
or Physical Science**. The mean grade is what the card filters on and the subject
triple is the rest of the door, which is the CUEA ruling — and stating it matters
more than usual here, because three diplomas at one institute look like one door
from the outside.

**Two published second routes are in the notes**: a KNEC craft certificate in a
similar field admits to the map reproduction diploma, and a KCE division II
equivalent to cartography.

**The sector register failed for the sixteenth time, and this one was a family
rather than a word.** All five matched nothing. `quantity survey` and
`land econom` were already in Built environment and construction — **`land
survey` was not**, which is the near-miss shape exactly: the pattern held the
adjacent profession and missed the one next to it. `land survey`, `cartograph`
and `photogrammetr` went to Built environment; `printing technology` and
`map reproduction` to Engineering, manufacturing and trades, because printing is
a production trade and dumping all five into the nearest single sector is the
philosophy-into-Health-and-care mistake. Checked against the whole catalogue:
exactly five records move, every one from no sector.

**Photogrammetry and remote sensing are named and not recorded** — the second
search gives them as award *families* and no reachable page gives an award title
with its own entry bar.

1,326 to 1,331 courses, 209 institutions. Verified at the reader's end: the
certificate renders on `/grades/d-plain/` and the diplomas on `/grades/c-minus/`.

### IMTR, and meteorology had been filed as agribusiness since the day it was listed

The meteorological institute was one of the six named absent, and it yielded a
record — but the record is the smaller half of what the pass found.

**IMTR is the Kenya Meteorological Department's training branch at Dagoretti
Corner and a World Meteorological Organization Regional Training Centre for
English-speaking Africa.** Its **Basic Meteorological Technicians Course** runs
three months, is published on the institute's own pages and repeated by a second
differently phrased search, and is **the only route into weather observation this
catalogue holds below degree level.**

**Entry is open because the institute asks for a certificate rather than a
grade** — an O-Level certificate, which is an alternative to a mean grade and not
a bar set above one. That is the Dairy Training Institute and Sigalagala shape
for the tenth time. The note says to ask what it expects in practice, because a
published floor and a competitive intake are different things. The advanced
technicians course and the forecasting courses above it are named and not
recorded: both are progression routes from this one and neither publishes a KCSE
bar of its own.

**And printing the sector caught a defect that had been shipped for months.**
`meteorolog` and `climate` sit inside the **agriculture** pattern, so the new
record resolved to *Agriculture and agribusiness* — and so, it turned out, did
**the University of Nairobi's BSc Meteorology**, which has been filed as
agribusiness since it was listed. UoN teaches it in its Department of Earth and
Climate Science; it is a physical science, not a farming programme.

That is the theology-in-Law and philosophy-in-Health failure for the **third**
time, and the rule holds exactly as this file states it: **a course with no
sector announces itself at insert time; a course with the WRONG one never
does.** Nothing re-checks a mapping once a record has any sector at all, so the
only reason this surfaced is the read-back habit of printing the resolved sector
for every new record.

`meteorolog` moved to Physical sciences and research. **`climate` deliberately
stayed in agriculture** — it matches no record today, and climate-smart
agriculture is where that word genuinely belongs, so moving it would be widening
on no evidence. Checked against the whole catalogue: exactly two records move,
both to the sector that fits.

1,331 to 1,332 courses, 210 institutions. The record renders on `/grades/e/`,
which is what an open entry bar is supposed to mean.

## The two worst statistics on the platform, and both were presentation

The maintainer sent a screenshot of the landing card with two figures circled:
**"14 funding sources tracked"** and **"14/1279"**. One was stale and one was a
framing defect, and the second is the one worth writing down.

**The stale one fixes itself.** Production was running four commits behind, so
it showed 14 funding sources against 23 and 1,279 courses against 1,332. Nothing
to do but merge.

**The other was true and still misinformed.** `14/1279` sat in the largest type
on the page, with the **315 derived fees buried in prose after an em-dash**. A
reader sees fourteen of one thousand two hundred and seventy-nine and concludes
the catalogue holds fourteen fees. It holds **329 traceable to something
published — a quarter of it.**

That is this file's own ruling arriving on the landing page instead of a course
card: *refusing to write a figure is not a licence to discard what you found*,
and **"not published" reads as "there is nothing to know."** The card was making
Njia's strongest claim — that its numbers can be checked — look like its weakest.

The fix is the one the fee-guidance work already established: **lead with the
representative figure and keep the strict tier named inside it.** The tile now
reads `329/1332`, with the 14 observed and the 315 derived both spelled out in
the label. Nothing is hidden and nothing is inflated — the same three numbers,
led by the one that describes the dataset.

**`published` stays visible on purpose**, because it is the honest ceiling on
what this build can earn rather than a score: `fee_observed` means someone read
a total off the institution's own schedule, and every host is egress-blocked.
It is capped by the environment, and a reader deserves to know which of the two
kinds of "sourced" they are looking at.

**The general rule: a provenance tier is not a progress bar.** When a number is
both true and unrepresentative, ask what a reader concludes from it in the
largest type on the page — not whether you could defend it if challenged.

## A maintainer-supplied poster is a primary source, and it closed a real gap

An RTI September 2026 intake advertisement arrived as an image: KNEC-examined
programmes, a deadline of **Friday 25 September 2026**, and a phone number.

**The Railway Training Institute held three records here, all railway and
transport, and not one civil or building programme** — while its own advert
lists a civil engineering diploma, a building technology diploma, a higher
diploma and a certificate. RTI was already on the stale-absence worklist as one
of seventeen state bodies; the poster is what that sweep is for, arriving from
the maintainer rather than from a search.

**Two records added, and what was refused matters as much:**

- **The modular structure is one award, not three.** Modules I, II and III are
  progression within the same diploma, so *Diploma in Civil Engineering Module
  1/2/3* is one record. Course identity is (name, institution).
- **The Higher Diploma is not recorded** — post-diploma progression, not an
  entry route from school. The Garissa and Siaya ruling.
- **The Certificate in Building Technology is not recorded**, and this is the
  fourth time: it plainly runs, and **no reachable source publishes its KCSE
  mean grade**. A null `min_grade` renders as open entry, which would quote a
  grade low. Named in the note with the blocker.
- **Duration stays null.** RTI publishes three terms per module and the number
  of terms in its academic year is published nowhere — the ruling this file
  already made about RTI's nine-term diploma, holding on new records.
- **The fee claim re-tested and is still true.** Two searches, no fee reachable,
  only a Ksh 1,000 application fee. *A re-read that confirms a good note is a
  result.*

**And the clock gained its only live window.** Every row in
`PLACEMENT_CALENDAR` had closed except the continuous TVET one; the RTI intake
closes 25 September and is the sharpest live deadline the app can show. It is an
**institution's own intake rather than a KUCCPS window**, which is a shape the
calendar did not previously carry, and the note says so because it is applied
for directly. Following the Utalii precedent, **only the closing date is relied
on** — the opening date is the cycle shape rather than a published day, and the
source field says that outright.

1,332 to 1,334 courses. Four layers clean; the diplomas render on
`/grades/c-minus/` and `counties/nairobi/`.

## Jeremiah Nyagah closed Embu, and the contradiction that blocked it was only about agriculture

This file recorded JNNP as *a contradiction* — its own site naming five
departments with no agriculture among them while its programme portal listed a
Diploma in Agriculture — and closed with the note that **listing the institution
on its other departments is legitimate and separate work.** That is what this
pass did, and the framing is worth keeping: the contradiction was about ONE
department, and it had been allowed to block the whole institution.

Six records off its published department list — food and beverage, electrical
engineering (instrumentation), motor vehicle mechanics, and two CDACC
competency awards — with its entry tiers corroborated three times over: **C- for
diplomas, D or D+ for craft, D- and below for artisan.** Every agriculture award
is still absent and the note says why, which is the honest split rather than
the all-or-nothing one.

**And it closed Embu at E, which no agriculture search could have.** The two
CDACC awards are open entry because the polytechnic publishes its artisan bar as
D- and below, so an E clears it. E-blind counties 11 to 10; the ratchet moved
with it and was broken to 9 and watched to name the ten. Embu had been worked
twice before — Manyatta TVC named "Diploma, Craft and Artisan courses" and no
artisan award — and the gap was the institution, for the fourteenth time.

**Duration and fee are null on all six**, which is the finding rather than a
shortfall: JNNP publishes no programme length anywhere reachable, and without a
duration the consolidated Ksh 67,189 rate cannot be scaled. The Ebukanga ruling.

### The backstop was left at 0.04 of headroom, and it fired on the good case

`PER_COURSE` was set at 130 when the figure measured **129.96**. That is the
124.88-against-125 mistake at a new constant, written by the same hand that had
just widened the ceiling and the mean-note ratchet for exactly this reason — the
third time this file records it and the second in a week.

It fired on six records for a national polytechnic that had never been listed,
and **both properties it exists to protect held**: field count stable at 18, and
the mean note did not move by a single character (845.00 either side). So the
cause was what the guard's own comment says it cannot distinguish — **novel
text: a new institution, a new county, vocabulary the file has never seen**,
which the simulation in that comment establishes is the expensive kind and is
precisely the coverage this project values.

Raised to 140, deliberately, which is the response the failure message itself
prescribes. **A backstop at four hundredths of headroom is not measuring a
trend, and the guidance that says raise one for growth you would defend to a
reader is what this is for.**

### And a pre-existing convention was reported rather than quietly changed

`instrument*` files **five** records under *ICT and digital* rather than
Engineering — four already shipped, plus this pass's Craft Certificate in
Electrical Engineering (Instrumentation), which follows them. Instrumentation
and control is genuinely a borderline family, nothing sourced says the existing
filing is wrong, and re-litigating it would move four shipped records on my own
judgement. **Flagged to the maintainer rather than swept**, because the
wrong-sector class is the one no guard can see and a silent bulk re-file is the
worst possible way to touch it.

## Cost is the priority, and the private fee gap is closed to this build: 23 for 23

The maintainer's instruction, and it reorders the list above: *fees are
critical and important, cost is the most important information we all seek* -
alongside the standing complaint, *avoid fixation on Es, Ds and irrelevant
content*. The priority list now opens with cost and ends with the county
floors. What follows is what a measured pass against that instruction actually
found, because the honest answer changes what the next session should do.

**Measured on `c54ed1f`, not recalled:**

| | |
|---|---|
| Courses with any fee figure | **433 of 1,352 - 32.0%** |
| of which read off the institution's own schedule | 14 |
| **Private records priced** | **22 of 334 - 6.6%** |
| Public records priced | 411 of 1,018 |
| Funding records | 23, only 9 carrying an amount |

**The private side is where the gap is, and it is not closable by searching.**
47 private institutions carry 292 records between them with **not one priced
course**, and the largest are exactly the names a reader types: KCA (17),
Daystar (16), Zetech (16), MKU (15), USIU (11), CUEA (10).

This file already recorded twenty-two private universities attempted and
refused, with the conclusion that *the schedules are reachable and the readings
are not*. **PUEA is the twenty-third**, and it was worth running because it was
added to the register after that list closed, so it was genuinely unworked. It
went the same way: fees stated to depend on the programme, a trimester
calendar, and **no figure returned at all**. Its own phone number and address
are published, which is the actionable part for a reader and is what the note
should carry.

Twenty-three for twenty-three is no longer a run of bad luck. **Do not spend a
pass hunting private tuition from this environment.** The productive responses
to "fees are critical" are the other two parts of priority 1: funding records,
and making a fee-less card carry the method, the band and the phone number.

### The re-read that confirmed, which is a result

`Ksh 67,189` underpins **411 derived records** - by far the largest single
figure on this platform - and this file separately warns that a note asserting
a figure is a claim with a shelf life. Re-read: the Ministry's standardisation
is **effective May 2026, Ksh 67,189 a year across all public institutions, and
inclusive of assessment charges**, corroborated across four independent
outlets. The figure is live and the records are sound.

Two things came with it that are NOT in the catalogue and are national facts
rather than course facts, so they belong on `/help/` if anywhere: the rate is
**inclusive of assessment**, and the reform followed public TVET charges
**nearly doubling in a year**, which had made some technical colleges costlier
than public universities and was driving enrolment down. That is context a
reader weighing TVET against a degree would want.

### The funding ladder, measured

Measured at the time: 23 records, nine with an amount, and a ladder running
D+, D, D, C-, C-, B+, A-, A-, A-. **Both figures have since moved and neither is
quoted here any more** - the counts are in `data/funding.js` and the perishable
half of this paragraph is exactly what this file warns about. What was durable
is the shape: the barbell, heavy before KCSE and above C+, thin in the middle.
Later passes closed the bottom three rungs; see the state-corporation and
NYS sections below.

**No record carries a closing date, deliberately**, because every one of these
windows moves annually and a stale open window is the one error this project
refuses. That has a cost worth naming: the Application Clock has almost
nothing to show. On 24 September 2026 it held **two open rows of ten** - the
Railway Training Institute intake closing the next day, and the continuous
TVET row running to 31 December.

**And the first-time HEF window could not be added, which is the rule working.**
Two outlets in one result set gave the 2026/27 first-time deadline as
**21 September** and as **8 September**. They contradict, so they attribute
nothing - and both are past in any case. No January 2027 KUCCPS window is
announced yet. Recording either date would have put a fabricated deadline in
the panel that once announced a KMTC window four weeks after KUCCPS closed it.

**The clock's empty state was checked rather than assumed** and it is correct:
with no window open it names the last date Njia holds and points at
kuccps.net, telling the reader not to read silence as "nothing is open". From
26 September it will show the continuous TVET row alone, which is a real open
window rather than a gap to paper over.

### The placeholder trap was in the funding table the whole time

Working priority 1's second part - *funding and scholarship records* - found the
catalogue's oldest defect living somewhere nobody had looked. `data/courses.js`
has been held to *a figure is either sourced or absent* since Ksh 420,000 was
found pasted across twelve degrees. **`data/funding.js` never was**, and three
records carried a plausible award with nothing behind it:

| | claimed | actually published |
|---|---|---|
| County Government Bursary | Ksh 20,000 | nothing - it varies by county, ward and applicant pool |
| Institutional Work-Study | Ksh 40,000 | nothing - depends on institution, role and hours |
| Faith-Based / Community Sponsorship | Ksh 150,000 | nothing - **the record's own description calls it informally arranged** |

All three were flagged `illustrative`, which this file already establishes is a
label and not a provenance. **The funding table is arguably the worse place for
it than a course card**, because a fee is what a learner checks and an award is
what they *budget on*. A learner planning around a 150,000 sponsorship no source
states is the placeholder trap doing its full damage.

All three amounts are now null. **Every funding record carrying an amount is
verified**, which is a clean invariant and is guarded by
`no funding record shows an amount it cannot source`. It asserts the property
rather than the three ids, so an illustrative record may still exist - Ashinaga
and Chevening do - it simply may not carry a number. Broken on f012 and watched
to fail, naming the record and its confidence flag. **The count is deliberately
not stated here**: it fell again when the guard was later found to check the
flag rather than the claim, and a pinned number is how this paragraph goes
stale.

**And the county bursary was upgraded rather than just emptied**, which is the
*report what you found* ruling applied to funding. Counties publish the POOL,
not the award, and the pools are large and sourced: Nairobi budgeted **Ksh 595
million** for 2025/26, disbursed **Ksh 297.5 million** in ward bursaries at
**Ksh 3.5 million to each of its 85 wards**, issued **43,978 cheques**, and runs
a further **Ksh 262.9 million** County Executive Scholarship Programme reaching
tertiary study; Nakuru budgeted **Ksh 447 million** and released **Ksh 284.4
million to more than 57,000 learners**. Those figures are quoted as pools, in
the description, where they cannot be mistaken for an award - and **Njia does
not divide one by the other**, because a quotient I computed is not a published
award, which is the same rule as *a sum you computed yourself is not a second
source*.

That record now carries a `verification_note` and is `verified`, which puts it
in the Application Clock's funding rows - 18 of 23 to 19. It earns that place:
it is need-tested with **no grade bar at all**, which makes it one of the very
few sources that still reaches the learner whose KCSE mean closed every merit
scholarship, and it matters most in exactly the weeks when no placement window
is open.

**The existing guard caught the upgrade**, which is worth recording as the
system working: flipping `data_confidence` to `verified` without adding a
`verification_note` failed `a funding record claiming verification cites a
source` immediately. The flag is not free.

**And one funding lead was checked and rejected, which is worth recording so
nobody re-runs it.** The NITA industrial training levy looks like it belongs in
this table - it funds artisan and trade-test training, which is exactly the tier
Njia's core reader enters. It does not. The levy is paid by **employers** at
Ksh 50 per employee per month and reimburses **employers** for training their
own staff, with written NITA approval required before the training starts and
retrospective claims refused outright. A school-leaver cannot apply to it.
NITA's training centres do take self-sponsored trainees, but that is a fee to
pay rather than a source of funding.

That is this file's own rule doing its job - *record the level a source
actually reaches, not its prestige*. A record here would have looked
generous and reached nobody who reads Njia.

### The level-disclosure rule holds across the funding table, and a guard for it would be the word trap

*Record the level a source actually reaches, not its prestige* was checked
across every funding record rather than assumed, and one record needed the fix:
**Elimu (f010) buried its level mid-description**. It is selected on **KJSEA**
rather than KCSE - a senior-school scholarship - so a reader already holding a
KCSE grade could have spent an application on it. It now opens *NOT FOR
SCHOOL-LEAVERS* and points at HELB, the HEF portal and the county bursary
instead, with the sourced detail beside it: achievement Levels 5 to 8, learners
with special needs qualifying regardless of level, applications at
`scholarship.jkf.co.ke` and a toll-free line. The Jomo Kenyatta Foundation
turned out to be the administrator of Elimu rather than a separate funder, so
no record was added for it.

**Every other record was already correct, and the check that said otherwise was
mine.** A regex for `SECONDARY|SENIOR-SCHOOL|NOT FOR SCHOOL-LEAVERS|
postgraduate` in the first sentence flagged f019 and f021 as failures. Both are
right: the Equity Leaders Program opens *"For top KCSE performers only"* and
NCPWD says it *"reaches beyond secondary school into college and university"* -
they state their level in the first sentence without using any of those words.

So **no guard was added**, deliberately. The property is real and worth holding,
but it is a claim about meaning rather than vocabulary, and this file already
records what happens to a guard aimed at a word: the analytics ban fired on
*"no analytics scripts"*, which was true. A test that fails on correct text
trains the next person to weaken it. This one stays a rule in prose, checked by
reading, and the reading has just been done: **8 of 8 disclose their reach in
the first sentence.**

## The placeholder trap survived inside the tier the guard could not see

Last session's sweep found three invented award amounts in `data/funding.js` and
added `no funding record shows an amount it cannot source`. That guard filters
on `data_confidence !== 'verified'` — **it checks the flag, not the claim** — and
it was green on two records the whole time:

- **f003, Mastercard Foundation Scholars Program**: `max_amount_kes: 1500000` on
  a `verified` record whose own note read *"The Ksh 1.5M figure is an indicative
  full-cost estimate, not a published award value."*
- **f004, Zawadi Africa Education Fund**: `max_amount_kes: 500000` with *"No
  fixed award value is published; the amount shown is an indicative full-support
  estimate."*

The flag was true of the **programme structure** and false of the **number**, and
a record carries one flag for both. That is *a caveat in the note does not reach
the reader* — this file's oldest fee ruling — arriving in the funding table,
where it is worse, because a fee is what a learner checks and an award is what
they **budget on**.

`a funding record showing an amount does not disclaim it in its own note`
asserts the **pairing** instead. It is aimed at the disclaimer rather than at the
word *estimate*, because a note must stay free to say a figure is not one — the
analytics-ban lesson. Written against f003, it found f004 on its first run, and
the break was watched to fail naming the record.

**Four amounts remain and every one is published**: HELB Ksh 60,000, NG-CDF
Ksh 30,000, YEDF Ksh 500,000 and the TVET capitation Ksh 67,189.

**And f003's grade was the same defect in the eligibility field.** `min_grade`
was **B+** with the note saying *"indicative of the competitive bar, not a
published cut-off"* — an invented grade quoted high, which removes the card from
the reader with the fewest options. It now carries **C+**, USIU-Africa's own
published aggregate minimum, because admission to the partner university is the
thing you must first win, with the competition stated beside it. The Strathmore
treatment; and the rule against quoting a grade low is why the bar is the
university's published one rather than nothing at all.

## Three funding records at the bottom of the grade range

The barbell this file diagnosed — heavy before KCSE and above C+, thin where
Njia's reader stands — closed three rungs in one pass, and none of the three was
found by searching for a scholarship:

- **NYS (f024)** reaches **D plain**. Enlist at 18 to 24, serve six months of
  paramilitary national service on a stipend with accommodation, meals and
  uniforms, then train free at one of 17 NYS technical and vocational
  institutions, at artisan through diploma level. Two independently phrased
  searches, the second naming no grade, both state the training carries no fee.
  Its artisan list also names **panel beating and spray painting**, two of the
  43 programme families this catalogue measured as holding zero records.
- **KeNHA (f026)** is the lowest bar in the whole table: the published minimum
  qualification is a **KCPE certificate**, not a KCSE mean grade. Tuition,
  training materials and a monthly allowance for unemployed youth beside the
  Mombasa–Mariakani highway, from KfW, EIB and EU-AITF financing. Geographically
  narrow — Kwale, Mombasa and Kilifi only — and within those three it reaches
  further down than anything else here.
- **Generation Kenya (f025)** asks for **no grade at all**, only that you are 18.
  Short employer-linked programmes, donor-funded, 84% placement across 350+
  employer partners. Its **Ksh 3,000 commitment fee is recorded** because it is a
  real cost the learner meets on arrival — and the note says explicitly that a
  provider's commitment fee is a different thing from the application fee the
  scam warning on `/help/` refuses, so the two do not read as contradicting each
  other.

**No record carries a closing date**, for the reason the Application Clock
incident settled: every one of these windows moves, and a stale open window is
the one error this project refuses. KeNHA is a *periodic call* rather than an
annual one — 2022, 2023 and 2025 — and the record says so rather than inventing
a cycle.

### Two refusals from the same pass, recorded so nobody re-runs them

- **The Uwezo Fund is not education funding.** Interest-free constituency
  lending of Ksh 50,000–100,000 to **registered youth and women's groups** with a
  table-banking structure, for enterprises. A school-leaver cannot apply to it
  for training. Same ruling as the NITA levy: *record the level a source actually
  reaches, not its prestige.*
- **Mastercard Foundation Young Africa Works – TVET is institutional
  strengthening**, not a learner-facing award. Two searches, the second asking
  directly how a student applies, returned the 18-to-35 range and the partner
  structure and **no application route for an individual**. It is a lead; the
  missing thing is a learner application channel, not a search nobody ran.

**The general shape of the pass: the three that landed were a government
service, a road-project compensation scheme and an employer-funded bootcamp.**
None would be returned by a query containing the word *scholarship*. When the
scholarship searches come back thin, ask **who else pays for training** — the
state, an infrastructure lender, an employer — which is the funder-not-county
lesson from the ministry advert, one level up.

### The category the KeNHA find implied: state corporations fund TVET

KeNHA was found sideways, in a search aimed at something else. Asked as a
**category** — which kind of body funds technical training in Kenya — the answer
is state corporations with CSR foundations, and the register held none of them.

**KPC Foundation (f027)** is the first, and the discipline it needed is the
level-disclosure rule rather than a figure rule. **INUKA Plus is not an open
application**: it extends support to students who were already INUKA
secondary-school scholars and performed well. What is open is the INUKA
secondary intake — one girl and one boy living with a disability from each of
the 47 counties each year. So the record leads with the closed entry, points a
school-leaver at NCPWD instead, and is listed rather than omitted because the
tertiary stream reaches TVET, college and university alike, which very little
disability funding in Kenya does. That is the KCB Foundation treatment exactly.

**Its Ksh 41 million a year is a pool, not an award**, and it is quoted as one
in the description where it cannot be mistaken for a figure a learner would
budget on. Njia does not divide a pool by a beneficiary count — the county
bursary ruling, which is now precedent rather than a one-off.

**KenGen Foundation was checked in the same pass and not written.** Its
scholarships reach secondary and university students from communities near its
power stations, and the search returned **no TVET stream and no published
eligibility or application route**. A confirmed funder with no reachable entry
route is the yield floor in the funding table, exactly as a confirmed
institution with no named course is in the catalogue.

**The remaining seam is named**: Kenya Ports Authority, KETRACO and the other
state corporations with community foundations. Search the corporation, not the
word *scholarship*.

## CBK-IMS: the course list went stale because the company was dissolved

The Central Bank of Kenya Institute of Monetary Studies, formerly the Kenya
School of Monetary Studies, is **absent from this register and stays absent**,
and the reason is a failure mode this file has not recorded before.

Every aggregator reachable from here lists KSMS diplomas — Banking and Financial
Services, Finance, Islamic Financial Services, Organizational Development,
Microfinance, Business Information Technology — with an entry bar of a **C plain
with a C in Mathematics and English**, which is squarely this catalogue's band.
Six ready-made records, an institution readers would recognise, and a grade tier
the register is thin at. It looks like an easy pass.

**It is not, because KSMS no longer exists.** It was a separate company jointly
owned by the Central Bank and the National Treasury; in **April 2024 that
company was dissolved** — the Registrar of Companies gazetted the notice, as The
Standard reported — and its capacity-building work was taken over by the Central
Bank directly as CBK-IMS. The institution's **own current publication**, the
CBK-IMS Training Calendar 2025/2026 on centralbank.go.ke, names only short
professional courses for central banks and the wider financial sector: monetary
policy, bank supervision, cash management and payment systems, anti-money
laundering, data analytics. **No diploma, no KCSE entry, no intake.**

So the aggregators are describing a dissolved company's prospectus, and the
institution's own site describes what actually runs now. Writing those six
diplomas would have sent a school-leaver to apply somewhere that no longer
admits them — the exclusionary direction, which is the one this project refuses.

**The class is new and worth naming.** This file already has the
*current-versus-planned* test, written for KMTC campus lists that advertise a
programme they intend to mount. This is that test **inverted**: current versus
**discontinued**. A planned course announces itself with the word *planned*; a
discontinued one announces itself with nothing at all, because an aggregator
page simply never gets updated. The tell here was that the institution's own
domain and the aggregators disagreed about what it *is*, not merely about what
it teaches.

**And the same source that supplied the diploma list got the ownership plainly
wrong**, which is the cheapest available check on it: it calls KSMS *"a private
Vocational Training center"* when it was a state-owned company of the Central
Bank and the National Treasury. A source wrong about what an institution **is**
does not get believed about what it **teaches**.

**The general rule: before recording a course list for an institution that has
been renamed, find out what the rename WAS.** A rebrand is cosmetic and changes
nothing; a dissolution and transfer of functions can end the entry-level
provision entirely, and both look identical in a search result that just shows
the new name beside the old one.

**It is a lead with a named blocker**, not a dry search. The blocker is whether
CBK-IMS admits any KCSE-entry student post-dissolution, which only the institute
can answer — `info@ksms.or.ke`, +254 20 8646000, Noordin Road off Thika Road.
That is a phone call, not a query. Do not re-run the course, entry-requirement
or rename searches; all four are done and recorded here.

## CI now fails with a name, and the name reads like a real failure

The Actions section above is still accurate about the cause and is now
incomplete about the **symptom**, which matters because the symptom is what the
next agent meets first.

The workflow no longer sits invisible. It posts a check run called
**`Unit suite and artefact freshness`**, and it goes **red on every commit**,
on pull requests and on `main` alike. A PR therefore opens with a failing check
whose name says the unit suite failed — while the unit suite passes locally.
Nothing about the underlying condition has changed: the job is still never
placed on a runner.

**Three cheap discriminators, all readable without a log:**

- **It dies in 3 to 6 seconds.** `created_at`, `run_started_at` and `updated_at`
  are within a few seconds of each other. A run that genuinely executed this
  suite takes longer than that.
- **The check output is empty** — `title`, `summary` and `text` are all `""`,
  and `get_job_logs` returns **404**. Nothing ever wrote a log, because nothing
  ever ran. A real test failure leaves a log.
- **`main` fails identically.** That is the base-branch test this file already
  prescribes, and it settles the question outright.

**And I got this wrong out loud before checking**, which is the reason it is
written down. Asked about the PR's status I read `get_status`, saw a blocked
Vercel account and a pending Netlify preview, and reported that the Vercel
failure was the only red check. **`get_status` does not return check runs.** The
CI check was red the whole time and I had not looked at it. Use
`pull_request_read` with `get_status` *and* the check-run list, or read the
workflow runs directly — a commit status and a check run are different objects,
and this repository's most confusing failure lives only in the second.

**`Vercel — "Account is blocked."`** is the other standing red and is unrelated
to this project: Njia deploys on Netlify, the status comes from an unconnected
Vercel account, and it is red on every commit in the repository. Do not spend a
pass on it.

**What actually gates a merge here is the Netlify deploy preview**, exactly as
the Actions section already concluded. When both reds above are the only reds
and the preview is ready, the PR is green in every sense this repository can
currently observe — and the standing-down comment naming both, once per PR, is
what the drive-to-green rules require rather than silence.

### M-PESA Foundation × University of Embu, and four dry leads recorded

**f028** is the strongest funder added at the bottom of the range so far. It
asks for **no grade**: a KCSE *or* KCPE certificate, or recognised prior learning
from formal or informal work. It pays **all programme fees and a monthly
stipend** for craft certificates and diplomas at the University of Embu TVET
Institute, for 1,300 youth aged 15 to 30. It rests on the university's own domain
and on the Foundation's and Safaricom's press releases of 9 September 2024.

**Its window is honest rather than current.** The call was for a *first cohort*
and closed on 7 October 2024; nothing reachable publishes a second. So no date is
recorded and the description tells the reader to ask whether a later cohort is
open. That is the placement-clock rule at record level: a closed window shown as
open sends someone to a portal that will not take them.

**And its sources disagree about reach in a way worth keeping.** One says
beneficiaries come from all 47 counties; another says paper forms went out
through Safaricom shops in 10 target counties. Those are not the same claim —
eligibility and distribution — so both are on the card, with the practical
consequence spelled out: outside the ten, apply online.

**Dry, and not to be re-run:**

- **Kenya Ports Authority** — no learner-facing TVET scholarship in any result;
  searches for it return KeNHA's port-access-road scheme instead.
- **KETRACO** — training only for its own staff through development partners;
  nothing for transmission-line communities.
- **County TVET scholarships (Makueni, Machakos, Kiambu)** — counties urging TVET
  enrolment, no named county scholarship with published terms.
- **SHOFCO TVET Scholarships** — real, but gated on completing SHOFCO's own
  five-day entrepreneurship course first and aimed at informal-sector
  enterprises, with no published coverage. A lead with a prerequisite, not a
  record; the missing field is what the award actually pays.

**The pattern holds from the last pass**: the funder that landed is a corporate
foundation paired with a named institution, found by searching the *institution*
that hosts the training rather than the word *scholarship*.

### 2Jiajiri, and the funding fact that was missing from every KMTC card

**f029, KCB Foundation 2Jiajiri**, is the second corporate-plus-TVET funder
at the bottom of the range. It sponsors vocational courses at accredited TVETs
for **out-of-school youth aged 18 to 35 with no grade bar**, plus a startup
toolkit and access to single-digit KCB loans. It has two streams: Skiller, for
people with no prior training, and Apprentice, for people with skills but no
certificate. It is a **different programme** from KCB's secondary scholarship
(f020), and the description says so, because two records under one funder name
read as a duplicate. **Co-op Bank Foundation was checked and is dry for this
reader**: it funds Form 1 entrants on KCPE results, and a parent must be a
co-operative member.

**The bigger find was not a new funder. It was a fact about the ones already
listed.** A HELB figure surfaced unsourced from a blog. A second, unseeded
search corroborated it across four outlets, and it carried the part that
matters: for 2026 the **272 Ministry of Education TVET colleges** are eligible
for the government scholarship *and* the HELB loan, but the **153 public
colleges run by other ministries — KMTC among them — are HELB-loan-only**. A
TVET HELB loan is reported at up to about Ksh 40,000 a year, of which
Ksh 26,400 is paid to the institution as tuition.

That is the private-university exclusion the third handover supplied, arriving
at a **public** college. Njia lists **KMTC as its largest single provider**, and
no KMTC card said it. The fact now lives in three places, deliberately:

- **f011**, the TVET funding record, with the sources in its note;
- **the funding FAQ on `/help/`**, crawlable, alongside the private-university
  version of the same exclusion;
- **every KMTC course card**, via `feeGuidance()` keyed on the institution id.
  It is **stated in words, not as a percentage**, because a guard bans
  hardcoded band shares in `js/decide.js` and the claim needs none.

**Before adding a card-level line, ask how many cards it reaches.** This one
reaches every KMTC record from a single sentence in the renderer. That is the
category-error fix run in reverse: a national fact belongs on the card through
the renderer, not pasted into hundreds of notes.

**The 2026/27 first-time HEF window closed on 8 September.** That settles the
21-versus-8-September contradiction recorded above in favour of the 8th. It
also means no date goes on the Application Clock, because the window is past.

## A typo sweep: the mechanical scan is mostly noise, and the real finds were code leaking into prose

Asked to check the platform for typos and punctuation, **especially the PDF and
the data outputs**, the whole reader-facing surface was swept in one script:
the pitch deck (text extracted with PyMuPDF, because `pypdf` cannot import in
this environment), the CSV and JSON exports, every data file, the help
content, `llms.txt` and all the generated pages.

**Most of what the scanner flagged was the scanner.** Recording why, so the
next sweep does not re-derive it:

- **Stripping tags with a space** turned `<strong>Isiolo</strong>,` into
  "Isiolo ," — 70 false "space before punctuation" hits. Inline tags have to be
  removed with nothing, and block tags replaced with a newline.
- **Removing URLs ate their brackets.** `(kmtc.ac.ke, August 2026)` became
  "2025/26  August 2026)", which looked exactly like a mangled note and was
  nearly reported as one. The raw export was correct. **Check the raw file
  before believing a text-processing result**, because the processing is the
  likeliest thing to be wrong.
- **Removing inline tags glued stacked tiles**: "On-device" and "your answers
  never leave the phone" are two block-rendered spans, read as "deviceyour".
- **181 "unknown" words were right**: British spelling (programme, centre,
  organisation, labour, which is correct for a Kenyan audience), institution
  acronyms, record ids, and regex fragments from `data/sectors.js` such as
  `metallurg` and `bpipeline` that no reader ever sees.

**What was real, and every item is fixed:**

- **39 notes addressed the reader in the catalogue's field names**: "so
  min_grade is null" (35), "min_grade records the…" (4) and "fee_observed is
  NOT set". A learner reading a course card should never meet a code
  identifier. Rewritten as "so Njia records it as open entry" and "The grade
  shown is…", and guarded: `reader-facing text carries no internal field names
  or empty list slots` asserts it on **every string field of every record**,
  and was broken on c197 and watched to fail.
- **Four records read "Nairobi and Mombasa, , running"**, a fragment cut out
  and its commas left behind. Guarded by the same test.
- **c711 read "off the university own current fee structure"**, missing its
  possessive. A sweep for other lost possessives and for contractions without
  apostrophes came back clean, so it was a single casualty rather than the
  apostrophe-ban insert script's pattern.
- **`llms.txt` told answer engines the help page held 48 answers when it holds
  51.** The count was typed into the template in
  `tools/build-structured-data.mjs`. It is now read from `HELP_FAQ` the same
  way `build-static-pages.mjs` reads it, so it cannot drift again.

**The pitch deck is not edited, and it is the stalest document on the site.**
It is a binary PDF with no source in the repository, addressed to funders, and
redacting and re-typesetting slides without the original is the wrong risk to
take on someone else's pitch. It contains one spelling inconsistency
("anonymized" on one slide, "Anonymised" on another) and **headline figures a
year behind the data**: 463 training places, 142 institutions and 12 funding
sources, against 1,352, 214 and 29 today, and "275+ programmes with verified
fees". Those are a snapshot and were accurate when written, but a funder
reading the deck beside the live site will see the disagreement. It needs
regenerating from its source by whoever holds it.

## Two open items from the thin-university pass, recorded so nobody re-runs them

**Tom Mboya +2** (Horticulture with IT, Agribusiness Management with IT), both
named on the university's own school pages by two independently phrased
searches. Agronomy, Agricultural Economics and Agricultural Education and
Extension (all "with IT") were named by one search and repeated only by a
query that named them, so they stay a named lead: one more unseeded sighting
closes each.

**Murang'a University of Technology is at the yield floor.** Three searches
name its schools and departments (Computing and IT, Pure and Applied Sciences,
Business and Economics, Hospitality and Tourism) and not one award title beyond
what is already listed. What is missing is an award-level listing - the
university's own `Undergraduate-Programmes-1.pdf` on mut.ac.ke, which this
build cannot open. Do not re-run the general or per-school queries.

**Maths and statistics sit in Business, finance and accountancy, and that is
flagged rather than swept.** `mathematic` and `statistic` are in the business
pattern, so 21 records - Bachelor of Science in Mathematics, Statistics,
Mathematics and Computer Science, and the rest - resolve there, while
Bachelor of Education (Mathematics) goes to education through the teaching-award
rule. It is defensible, because the sectors are KNBS employment sectors and
most Kenyan maths and statistics graduates are employed in finance, insurance
and data work; it is also arguable, because a pure-mathematics degree is closer
to Physical sciences and research. Nothing sourced says the current filing is
wrong, and moving 21 shipped records on judgement is the instrumentation case
again. It was put to the maintainer, who delegated it.

**Decided 27 September 2026: they stay.** The sectors are KNBS employment
sectors, so where graduates are employed is the test, and finance, insurance
and data work is where maths and statistics graduates in Kenya mostly go. Do
not reopen this without a source that says otherwise; a pure-mathematics degree
that reads as science is a matter of taste, not evidence.

**Two more thin-end attempts, both one sighting short.** Tom Mboya: a KUCCPS
cut-off roll-up names **Actuarial Science with IT** (26.784) and **Basic
Science with IT** (26.616) at TMU, once each; a cut-off attached to a named
university is institution evidence, but a second unseeded sighting is still
missing. KWUST: two searches name **BSc Actuarial Mathematics, Pure
Mathematics and Statistics** - and both are quoting the same Wikipedia
sentence ("mathematics (actuarial, pure, statistics)"), so that is **one source
seen twice, not two**. The seeded-query rule has a sibling: two results that
share a sentence share a source. What would close KWUST is its own
`kwust.ac.ke` course page naming the awards.

## The public TVC register is the largest institution gap left

A maintainer-supplied Kenya Times list (September 2026) puts public TVET at
about **277 Ministry of Education TVCs** plus 35 university TVET institutes.
Njia held **38** on the consolidated rate, and ten institutions the article
names at random were all absent. That is the largest remaining register gap,
and it sits at the craft and diploma band where most readers stand.

Worked the same way as every other register gap: a college earns a row when
its own domain names the award and a second listing repeats it. **Eldama
Ravine TVC** (Baringo, two agriculture awards on its own pages) and **Bungoma
North TVC** (five awards on its academics page) are in. **Emining TTI** is a
lead: its two sources list the same trades at DIFFERENT levels - welding as a
diploma in one and craft or artisan in the other - so the level, which decides
the entry bar and the grade page, is unconfirmed. Kibabii TTI, Cardinal Otunga
and Sirisia returned departments and no award list. Work down the article's
county lists; search each college's own domain first.

**Two more from the list, both one source deep.** Sirisia TVC (Bungoma,
`TVETA/PUBLIC/TVC/0033/2021`) and Kibabii TTI return only pages from a single
aggregator, educationnewshub.co.ke, and its several pages on each college list
different programmes. Several pages on one site are one source, not
corroboration. Neither college's own domain surfaces in search. Both stay leads,
and what is missing is a programme listing on the college's own site. Kibabii
also collides with Kibabii VTC (NITA trade tests) and Kibabii TTC (teacher
training) in every result set.

## KNBS, read again in October 2026

The economy section quoted only the Economic Survey 2026, which reports calendar
2025. Two newer KNBS releases are now beside it, dated and sourced in
`ECONOMY.latestQuarter` and `ECONOMY.inflation` in `data/sectors.js`:

- **Q1 2026 GDP, 5.3%** against 4.9% a year earlier. Accommodation and food
  service led at 14.7%, then mining at 9.1% and construction at 6.6%.
  Agriculture grew 4.9%. Three outlets agree on every figure. Q2 2026 was not
  yet published on 23 October.
- **August 2026 inflation, 6.6%**, with food at 9.0% and transport at 15.7%.
  One outlet gives 15.6% for transport; the higher figure is kept, because
  over-stating a cost leaves a reader prepared. No September release surfaced.

**A quarterly rate is not the annual one.** The sector table still reads 2025
against 4.6%, because a Q1 figure set against an annual baseline would compare
unlike things. The note says it is one quarter against the same quarter.

**Refused: TVET enrolment.** The 2026/27 Budget Statement gives 825,484
trainees in 2025. A Kenya Times report gives 1,201,320 as of May 2026, against
about 350,000 in 2022, while the Budget Statement gives 562,499 for 2022. Two
different 2022 baselines mean the two are counting different things. Neither
is written.

**A lead, not yet a figure: the KNBS TVET census.** It ran from 20 May to
about 28 June 2026 in all 47 counties, KNBS's first census of TVET
institutions, covering institutions, enrolment, staff and infrastructure. When
it publishes, it is the denominator the public-TVC register has never had,
the counterpart of CUE's for universities. Search for its results by name.

**KNBS, re-read 23 October 2026.** Q1 2026 GDP 5.3% and August 2026 inflation
6.6% are in `ECONOMY` (`data/sectors.js`), each with its sources; Q2 GDP was not
yet out. TVET enrolment was refused: the Budget Statement (825,484 in 2025) and
Kenya Times (1,201,320 in May 2026) start from different 2022 baselines. The
KNBS TVET census (May–June 2026) will be the public-TVC denominator once
published.

**KMTC thin campuses, worked 23 October: seven campuses, eighteen records.**
Nyeri +5, Eldoret +3, Kitui +3, Kilifi +2, Murang'a +2, Narok +2, Chuka +1.
Each record is the overlap between a background-and-programmes listing and a
second search that blocked `educationnewshub.co.ke`. That site publishes many
pages per campus, and they count as one source. Narok rests on KUCCPS's own
placement listings, and Chuka on KMTC's own site.
- **The national-price guard caught a real omission.** Clinical Medicine
  carries KMTC's published Ksh 2,750 Year 1 skills-lab fee (238,200 +
  2,750 = 240,950), and the first insert left it out. Copy the fee from an
  existing record of the same award, never from the schedule alone.
- **Left out on purpose:** the Higher Diploma in Anaesthesia at Eldoret
  (post-basic); Chuka's orthopaedic certificate (the two sources name
  different awards); Murang'a's Diploma in Pharmacy (current in one source,
  planned in another).
- **Leads with the blocker named:** Kitale (Clinical Medicine and Nursing
  diplomas) and Bomet (Clinical Medicine, and a Medical Engineering
  certificate) each rest on one aggregator. One unseeded second listing
  closes each.

**ILU and a stale-funding re-read, 8 November 2026.** International Leadership
University (Nairobi) is listed with the three bachelor's degrees its own site
(`kenya.ilu.edu`; `ilu.ac.ke` did not surface in search) names. Its diplomas and
certificates (Theology, Children's Ministry) exist but publish no reachable entry
bar, so they are a lead: recording them would read as open entry. Its charter
(reported 5 November 2026) rests on one outlet, so the record says interim
authority and flags the report. `THIN_EXEMPT` in `tests/university-coverage.test.js`
names ILU with its reason; remove it when ILU reaches five records.
- **Two funding records had gone stale, which is the stale-absence rule again.**
  The Embu M-PESA record said no second cohort existed; the university's own May
  2026 call shows one that closed 12 June 2026. The KeNHA record listed calls
  through 2025; a 2026 call closed 23 July 2026. Neither is an open window.
- **KMTC Nairobi, Speech and Language Therapy** is listed on KUCCPS's own
  programme listing. Mean grade C is agreed; subject grades differ between sources
  and the note says so. Length is published nowhere reachable, so duration and fee
  are empty. Leads, each with its blocker: Dental Technology at Nairobi (KMTC says
  "selected campuses"; one listing places it at Nairobi), Mortuary Science
  (C- and two years against an older three), Audiology and Hearing Care
  Technology (24 months at Nairobi, no bar found). The Equity Group Foundation TVET
  "Phase V" form is a PDF title with no second source, so it is not a record.

**Pathways and assessment research, 13 November 2026.** Two generated pages now
carry what the research established: `/pathways/` (KCSE and CBE routes, with the
ladder counted from the catalogue) and `/diagnostic/` (what the questionnaire
measures and what it is not). Decisions taken, so nobody reopens them:
- **No accounts, no fonts, no embedded third-party instrument.** The diagnostic
  stays an exploration aid. The O*NET Interest Profiler is **not** public domain:
  unmodified copying is CC BY-ND 4.0 and any change needs the developer licence,
  so Njia links to it and does not copy or adapt it. Holland-type models have
  mixed cross-cultural structural evidence (Rounds and Tracey) and thin African
  evidence; no Kenyan validation study was found. That absence is stated, not
  filled.
- **An unsourced endorsement was removed.** The Discover intro said the model was
  "the same model executive coaches use". Nothing sourced it and the scoring
  comment disclaims validation. `tests/pathways.test.js` bans the claim on every
  shipped surface and requires "not a validated psychological test" on each
  surface that describes the diagnostic. The hero proverb is now plain English.
- **CBE facts are reported, not official.** Three pathways (STEM, Social
  Sciences, Arts and Sports Science), pioneer cohort in senior school from
  January 2026, KUCCPS placing the first CBE learners from 2029 by a pathway
  model. Sources disagree on a fourth pathway (Languages) and on placement
  weights, so the page quotes none. No source gave how CBE learners enter TVET.
- **A lead that could invalidate data: the C+ degree floor.** People Daily
  reports KUCCPS planning to remove C+ as the minimum university entry grade
  from 2026-27; The Standard reports it staying at C+ for KCSE candidates in
  2025 to 2027. Those conflict, and most degree records here carry C+. Nothing
  was changed. Re-read KUCCPS's own guidance before the next placement cycle.
- **KNQF level mapping not published.** Ten levels is sourced (KNQA); which
  qualification sits at which level could not be read from here, so the page
  says so. Do not fill it from aggregators.

**NYOTA (the *254# youth programme), 13 November 2026.** Recorded as `f030`:
National Youth Opportunities Towards Advancement, a five-year Government of
Kenya project financed by the World Bank, for unemployed or low-income youth 18
to 29 (35 with a disability) with Form Four education or below, applied for free
by dialling `*254#`. **It asks for no KCSE grade, which makes it one of the few
records reaching the learner whose grade closed every merit route.** The Ksh
50,000 business grant is recorded because several outlets and the World Bank
agree; the target number (800,000 or 820,000), the age limit (one outlet says 35
for everyone), a monthly stipend (one outlet only), the instalment structure and
the exact round dates are **not** recorded. No open date, so it does not enter the
Application Clock. **The Hustler Fund is not a funding record**: it is a general
loan product, like the Uwezo Fund, and reaches no one for training; the report
that its defaulters may be excluded from NYOTA is one secondary source, so it
sits in the description as a report. Leads: the World Bank appraisal document
(project P179414) for the real component and stipend design; whether the
recognition-of-prior-learning strand has a published route through NITA.

**A URL that looks broken may be real (16 November 2026).** `https://kuccps.net/Placem`
was "fixed" in #173 as a truncated link. It was KUCCPS's real general placement page,
whose title is literally "Placem". Search for the URL itself before calling a link
broken. `research/sources.json` now carries a `cycle` and a `verification_status` on
every source: a year-specific notice is never general guidance, and `search_lead`
means the page was read through a search summary, not opened.

**Data pass, 19 November 2026.** Funding: f014 and f028 were the same M-PESA
Foundation and University of Embu scheme listed twice, with conflicting entry
rules (D plain against no grade). They are merged into f028. The D plain belongs
to the craft certificates in the Institute prospectus; the scholarship call
itself accepts a KCSE or KCPE certificate or prior learning, so the record stays
open-entry with the craft bar stated. **Before adding a funding record, search
the table for the funder and the institution by name, not by programme title.**
Added: f031 (KfW, Ministry of Education and Equity Group Foundation, 1,200
food-and-agriculture TVET scholarships, Level 5 and 6, 51 partner colleges),
f032 (KeNHA under the World Bank Horn of Africa Gateway project, Isiolo, Meru,
Wajir and Garissa, a different scheme from f026), f033 (NITA and Denmark,
construction trades from a KCSE D minus). Catalogue: KMTC Diploma in
Orthopaedic Technology (prosthetics and orthotics, previously absent), four
Bandari Maritime Academy awards from the 2026/27 KUCCPS list (nautical science
was absent), and a KCAA Remote Pilot Licence course at Drone Space (drones were
absent). The sector register needed `nautical`, `drone` and `remote pilot`.
The absence phrase was inverted for the seventh time ("no total could be
verified"); the guard caught it.

**Data pass, 19 November 2026 (second).** Three of the KMTC and hospitality
leads above are now records. KMTC Diploma in Dental Technology at Nairobi (C
plain on KMTC's own department page and both 2026 adverts; Nakuru is named by
one advert and left out). KMTC Diploma in Mortuary Science at Nairobi, at the
**D+** in KMTC's own September 2026 advert against an older C-; the campus lists
disagree beyond Nairobi, and no pre-service length is published, so duration and
fee are empty. Kenya Utalii College Certificate in Pastry and Bakery at C-, with
the one-year against one-and-a-half-year conflict left as an empty duration.
Commercial pilot training stays a lead: the KCAA list names schools at Wilson,
but a CPL requires a PPL and a class 1 medical, and no KCSE-entry route was
found. The sector register needed `mortuar` and `mortician`.

**Header and footer de-duplicated, 19 November 2026.** The maintainer called the
shell repetitive, and it was: "Njia" printed twice at the top (identity bar and
logo), two different taglines one line apart, Help, Open data and Privacy in
the identity bar *and* the menus *and* the footer, Start Discovery in the
header, the hero and the footer, and the word "free" four times above the fold.
Now the identity bar carries one sentence and no links (an `<aside>`, so axe
still finds it in a landmark), the logo is mark and word only, the hero pill is
gone (the eyebrow and the trust row already said it), and the footers lost
Start Discovery, the second privacy entry and the second partners entry. The
rule: **each destination gets one place in the header and at most one in the
footer.** Before adding a link to the shell, search for it there first.

**The research workflow, 19 November 2026, and what its corrections fixed.**
Eight researchers worked one gap area each, and a verifier per area tried to
refute their candidates. **The first verification pass dropped every candidate
without running a search**, because the researchers had used up the session's
shared WebSearch allowance (about 200 calls per turn). Its "drop" meant
"unchecked", not "refuted". A verifier must be able to say unchecked, and a
workflow has to budget its searches across stages, not only across agents.

Five corrections came out of the research and were checked by hand before
being written:

- **KMTC's community health nursing diploma asks a C plain, not C+.** KMTC's
  own September 2025 and September 2026 pre-service adverts say so. Forty-five
  KMTC records carried C+, quoting the grade one step high and hiding the card
  from C-plain learners. Corrected, with the subject-grade disagreement between
  the two adverts in the note. The mission-college notes no longer call
  themselves more open than KMTC. The **length** stays parked: KMTC's general
  programmes page says three and a half years, its nursing department page says
  three, and the note now tells the reader to ask about a further half-year
  charge.
- **Kenya Red Cross c367 carried a diploma's fee as an observed certificate
  fee.** The Ksh 300,000 and the 12 months belong to the Diploma in
  Paramedicine. Fee, length and `fee_observed` withdrawn, and the two certificate
  figures found (90,000 a year, 115,000 total) reported instead.
- **College of Insurance c431 and c432 showed the middle of a fee band.** That
  is the midpoint trap this file forbids. Both are now null, with the band
  reported. c432 is renamed to the college's own award name, the Craft Course
  in Insurance.
- **Primary teacher education is closed to new KCSE leavers for 2026.**
  KUCCPS limited the September 2026 intake to serving P1 teachers, and its
  2026 FAQ lists the diploma as not available. The six TTC records keep their
  fee and say so first, ahead of the employment-queue warning, which still
  leads within the first 120 characters.
- **KIM's accreditation is in dispute.** TVETA revoked it on 20 April 2026,
  and the High Court suspended that order two days later. Both KIM records say
  so.

NYOTA's Ksh 6,000 monthly stipend is now reported by two outlets independently
and sits in the description, not the amount field.

**What the research workflow added, 19 November 2026.** After the second
verification pass, 36 courses, 12 institutions and 5 funding records went in.
The **unchecked** candidates stayed out as leads: 17 thin-TVET diplomas at
Borabu, Bureti, Kinango, Ebukanga, Bumbe and Eldama Ravine, 7 Tharaka
University degrees, and four KMTC campus programmes. The two-sighting standard
still applies to them.

- **Nine KMTC campuses**, each with at least one course: Imenti, Mwingi,
  Gatundu, Othaya, Sigowet, Molo, Kombewa, Loitokitok and Kangundo. The register
  holds 58 campuses, so `KNOWN_MISSING_KMTC` is empty and the ratchet is 58.
  Machakos gains Occupational Therapy and Clinical Medicine, and Trans Nzoia
  (Kitale) gains Clinical Medicine, which closes the Kitale lead.
- **Programme families that were absent:** audiology (KU's hearing health
  diploma and certificate), animation (Multimedia, USIU, and ADMI as a new
  institution) and driving instruction (Kisumu National Polytechnic).
- **Funding at the bottom of the grade range:** Bomet's VTC full scholarship,
  Elgeyo Marakwet's free county VTC tuition, the Turkana County Education
  Fund, Safaricom Foundation Wezesha Vijana (Nairobi, Isiolo and Marsabit),
  and Nakuru's county VTC capitation. None has an amount, because each
  publishes only pools; none has a date.
- **Sector register:** `animation` joins the journalism-award precedence,
  because "Animation and Digital Media" filed under ICT on the word
  "digital". `driving instruct` and `spirituality|religious formation` were
  missing words. No course is left without a sector.
- **The CATALOGUE_ROLES guard caught a casing duplicate**: "Motion graphics
  artist" sat beside "Motion Graphics Artist". The new records' career paths
  are Title Case, the catalogue's convention.

**Closing the unchecked leads, 19 November 2026.** One unseeded search per
institution, run by hand after #189 merged. **Tharaka University +5**:
actuarial science and information technology are named in the university's own
2025 programmes document, medical microbiology in its brochure, environmental
science on the Faculty of Life Sciences page, and ecotourism in the brochure and
an older listing. Applied Statistics and Agricultural Education stay leads: the
only cut-off table found carries a Chuka course-code prefix, which is the
contamination shape. **Not closed:** Kinango's craft and diploma awards (the
search that named them had the trades in its own query), Borabu and Bureti
(departments named, no awards), Othaya's environmental health and clinical
medicine, and Eldama Ravine (a staffing advert and a truncated list). Each
still needs an award-level listing on the college's own site.

**Fees and agriculture pass, 21 November 2026.** Two research workflows (fees;
funding, agriculture, intakes, counties), each checked by a verifier.
- **Public universities now show a shilling range.** From 1 September 2025 the
  Ministry of Education charges within a national schedule of 14 cost-based
  clusters, a minimum and maximum fee per SEMESTER, for new and continuing
  students. `SCFM_FEE_CLUSTERS_2025` in `data/funding.js` holds the ranges that
  were reported consistently and re-sighted by a search naming no figure;
  `scfmCluster()` in `js/decide.js` places a degree by its name and the card
  says so. Shown, never written: `tests/provenance.test.js` fails if a public
  university (other than OUK, which publishes its own flat fee) carries a
  `total_fees_kes`, or if `js/decide.js` types a copy of a range. Economics,
  education and ICT have no consistent reading, so they get no range. The five
  SCFM bands are still in use alongside it; one outlet's claim that they were
  scrapped was not corroborated. Egerton's own 2025-26 fee PDF exists and would
  give per-programme Egerton figures if it could be read.
- **State institutes: research reported, nothing written.** Bukura (two
  figures on its own domain), AHITI (a fee table read row-misaligned), Bandari,
  KFC Londiani, MTI Athi River and KISE all yielded real figures that disagree
  or lack a period, so each card carries a WHAT NJIA FOUND paragraph. Two
  researcher claims were wrong against the data (Bandari c350 and KIHBT
  c354/c355 already carry fees): check the record before writing its note.
  Bukura diplomas are 30 months on the college's own page (24 before).
- **There is no AHITI campus in Wajir.** The ministry lists its Wajir training
  at the Livestock Training Institute (Griftu); `ahiti_wajir` was removed and
  c697/c698 repointed to `lti_wajir`, the Kapkatet same-county shape again.
  Whether c407 "Diploma in Animal Health" there is the same award as c698 is
  open.
- **The university register count was wrong, and the first fix was wrong
  too.** The coverage test counted the Open University of Kenya, which CUE
  classes as a specialised degree-awarding institution, and Kabianga was
  missing. Kabianga is now listed with five agriculture degrees. The same pass
  also named Kirinyaga University as missing and raised the denominator to 37.
  Kirinyaga was already listed as `kyu`, with 17 records: the check matched the
  search result against nothing in the register. Corrected the next pass:
  denominator 36, matching CUE, and an empty `KNOWN_MISSING_PUBLIC`. **Before
  calling an institution missing, grep the register for its name and its
  likely id.**
- Added: Kabianga +5, Kisii +4, Rongo +4, MMUST Sugar and Agro-processing, AHITI
  Ndomba and Kabete, KSA Nakuru, and funding f039 Kisumu VTC subsidy, f040
  KBEST, f041 Kakamega. Corrected f011/f018 (2026/27 HEF window closed 21
  September after an extension; the original date is disputed, 31 August or 8
  September) and f013 (2025 and 2026 award rounds separated). JKUAT and SEKU
  intake months follow their 2026 adverts.
- **The thin-county colleges went in the next pass.** Ten public TVCs and
  VTCs, each confirmed on its own domain or the TVETA register by an unseeded
  search: Mulango (Kitui), Chuka TVC (Tharaka-Nithi, not Chuka University),
  Maasai Mara TVC (Narok), Laikipia North and Laikipia East, Merti (Isiolo),
  Kibwezi West (Makindu, Makueni; KUCCPS calls it Kibwezi TVC), Iten VTC, Tana
  River TVC (Hola) and Wajir VTC. Fourteen courses; four carry a fee derived
  from the consolidated rate over a one-year length the college publishes.
  E-blind counties fell 10 to 1 and single-provider counties 3 to 1: Lamu is the
  one left in both. ACK Uthaini VTC (Tharaka-Nithi) stays a lead, because its
  TVETA licence is reported as lapsing in July 2023 and nothing confirms it is
  operating. Chuka's carpentry and motor vehicle artisan awards, and Mulango's
  other Level 4 programmes, are leads for one more sighting.
- Leads: Rongo agribusiness degree (two award titles on its own pages), AHITI
  Kabete Range Management and Leather Technology diplomas (one source),
  Makueni ATC (needs a CDACC award title), MMUST BSc Agriculture and
  Biotechnology and BSc Fisheries and Aquaculture (named on its own page, need
  a second sighting), IMTR Middle Meteorological Technician Course, KenGen GTC
  durations (sources say 21-45-day short courses; records say 6-12 months).

**Research pass, 21 November 2026 (four search-only researchers).**
- Added: Rongo BSc Agribusiness Management (its brochure and its agriculture
  school's site), MMUST Agriculture and Biotechnology and Fisheries and
  Aquaculture (own pages plus KUCCPS), Chuka TVC carpentry and motor vehicle
  artisans at E (KUCCPS plus an intake list), and **Lamu East TVC** with three
  Level 5 certificates at D from the KUCCPS portal. Lamu is no longer a
  single-provider or KMTC-only county: both ratchets are now 0. It is still
  E-blind; its county VTCs name trades but no award, and their licences lapsed
  in 2024.
- Removed: KenGen GTC and its three records. It trains KenGen and utility staff;
  the sourced lengths are 21 days (UNU-GTP) and 45 days (one blog), and no
  KCSE-entry route exists, so the 6 to 12-month certificates at C- were
  inventions of a door. c407 "Diploma in Animal Health" at LTI Wajir was a
  duplicate of c698 under a name the ministry's 2026 notice does not use.
- Fees, still not written: Zetech's business group reads 60,000 tuition a
  semester and a 576,200 eight-semester total in one reading only (the earlier
  "five of eight semesters" note may be wrong; one more unseeded reading would
  settle it). Daystar's official 2025-26 rate reads 6,640 (Athi River) and 7,380
  (Nairobi) per credit hour twice, which settles the earlier disagreement, but
  no programme credit count is published. KCA prices per unit (BCom 10,925 on
  campus, 2024-25). USIU 11,000 a unit for finance and accounting; CUEA's
  totals are on a 2023 sheet; Egerton's 2025-26 annex exists but no figure was
  read. Strathmore's LLB total is on the Law School FAQ, undated.
- Leads: MMUST Agribusiness Management and Marketing (own page only); Mulango
  automotive and carpentry artisans (KUCCPS only); whether Mulango's
  "Electrical Engineering Technician" (Level 4, one year) is KUCCPS's "Artisan
  in Electrical Installation".

**Courses and fees workflow, 24 November 2026 (five areas, each verified).**
- ADMI +4 diplomas (Music Production, Film and Television Production, Sound
  Engineering, Graphic Design), C- on its own pages; c1432 renamed to its
  current title, Animation and Motion Graphics. Its fees are reported, not
  written: its own pages say "From KES 100,000" a semester (a floor) and also
  show 85,000, 90,000, 120,000 and 150,000; 2023 guides give 145,000.
- New families: KU Aerospace Engineering, Exercise and Sports Science, and BA
  Film and Theatre; Strathmore BSc Computer Networks and Cyber Security (B-,
  its general bar); Embu BSc Cyber Security. Funding: f042 KMTC and Beyond
  Zero full scholarship at C-, f043 Murang'a Inua Masomo (Ksh 10,000 once, C+).
- **Cyber security had been filed under public administration**, because the
  admin pattern holds `security`: OUK, KCA (two) were shipped that way.
  `CYBER_AWARD` precedence in `data/sectors.js` moves exactly the six records
  naming cyber or information security; `sound engineering` joins the creative
  precedence.
- Refused or unchecked: private flat fees (Zetech total still single-read;
  MKU refuted; KCA unit count unchecked); public self-sponsored fees were
  mostly unchecked, so nothing was reported on cards. Daystar's 129 credit
  hours is for "most majors" and cannot attach to a named programme.
- The placement calendar runs out on 31 December 2026 and no 2027 dates are
  published; `PLACEMENT_NEXT_CYCLE_CHECK` records the 24 November search, which
  the guard accepts for 30 days. Re-search before 24 December.

**Fees, depth and social media pass, 24 November 2026.**
- **Five more groups of the 2025 public-university fee schedule**, each read by
  two outlets agreeing to the shilling: education (arts) and economics sit in
  the business group (7,525-30,101), education (science) with applied sciences
  (11,628-46,512), applied humanities 6,982-27,927, food sciences 11,401-45,603,
  and a professional group (hospitality, tourism, journalism, library)
  9,690-38,760. `scfmCluster()` now gives the two education groups a range.
  Public-university degrees with a range: 168 to 255 of 483. Open question:
  Njia's "law, agribusiness" group carries 9,690-38,760, the professional
  group's range; no outlet this pass placed law there, so re-check it.
- **UoN self-sponsored (Schedule II) fees are reported on four cards**, never
  written: MBChB 600,000, LLB 216,000, BCom 216,000, civil engineering 396,000
  a year, tuition only, undated.
- Added: KU Real Estate and Biomedical Engineering (EBK accreditation not
  confirmed, and the card says so), Egerton MBChB (B plain, its own advert) and
  BEd (Science), Moi MBChB, Medical Laboratory Science and Physical Therapy (C+
  shown; older adverts gave B+ and B-), JKUAT Physiotherapy. Zetech BSc Nursing
  priced at its stated programme total, Ksh 1,169,200 (derived).
- c525 Riara BBA showed no fee while its note described a withdrawn Ksh 820,000
  total; a new guard fails any fee-less note that opens by describing a fee.
- **Social media pass.** Official accounts only, every claim with a second
  channel. KUCCPS's own Facebook is `@The.Placement.Service`; "Kuccps News" and
  similar pages are impersonators. KMTC opened March 2027 deferments on 19
  November (a deferment route, not an intake). Scam patterns now on `/help/`:
  paid "service fee" transfer posters, WhatsApp-number admission letters, fake
  January intake adverts.

**Fees and depth pass, 24 November 2026 (second).** Four search-only researchers, each checked by a verifier.
- **Three more public fee groups**, each confirmed by outlets agreeing to the shilling: basic sciences (mathematics, physics, chemistry, biology) 10,659-42,636; public and allied health (public, environmental and community health, radiography, medical psychology, physiotherapy, sports science) 13,082-52,326; and social work and development studies, which join applied humanities (6,982-27,927). The health ceiling is printed as 52,236 by one outlet; 52,326 is the majority reading and four times the floor. Law is confirmed in the professional group, 9,690-38,760. Public-university degrees with a range: 296 of 501.
- **Computing has no range**: one outlet places it with built environment (12,960-51,840), and HapaKenya twice places it in the professional group (9,690-38,760). Procurement, HRM, statistics, actuarial science and agricultural economics are named in no fee group reachable from here.
- **A wrong figure corrected on three Zetech cards.** c520, c521 and c522 reported Ksh 66,000 a semester, which is Zetech's IT-group rate, not the business group's. The six business cards now report the three readings that disagree (100,000, 60,000 and 54,650 a semester).
- **Ten degrees added**, each on the university's own pages plus KUCCPS or an independent listing: UoN Biosystems Engineering and Medical Laboratory Science and Technology; Egerton LLB (B-, published), Clinical Medicine and BEd (Arts); Moi Medical Psychology; JKUAT BBIT and Clinical Medicine and Community Health; KU Bachelor of Music and Music (Technology). The two clinical medicine records carry no duration, because none is published.
- **The per-course byte backstop went from 140 to 145.** It failed at 140.1 with both of its properties holding, which means the extra bytes are new text from ten new programmes, not bloat.
- **Self-sponsored fees: reported nowhere, because almost nothing held up.** JKUAT's own BSc Computer Technology page gives Ksh 207,142 a year, but the programme is not in the catalogue. JKUAT's own pages contradict each other on Banking and Finance (168,967 against 183,600). KU's 193,800 a year appears on several unrelated rows. Moi and Egerton MBChB figures are irreconcilable.
- Leads: KU BEd (Arts) Music code (1111T50 or 1111162); JKUAT Medical Biochemistry, Medical Microbiology, Medical Social Work and Health Records (own domain only); the Zetech business-group total; KCA's unit count (its BCom runs nine trimesters, not eight).

**Own-domain pass, 24 November 2026.** Each search was restricted to the institution's own domain first, then to named news outlets. The verifier then searched other domains, phrasing its queries without the figure being checked.
- **OUK fees per programme:** 79,000 a year is confirmed for seven degrees, and 86,000 for Agri-Technology and Technology Education. Public Administration has no fee: Eastleigh Voice gives 79,000 and Education News 105,000. Three degrees were added: Business and Entrepreneurship, Economics and Statistics, and Economics and Data Science.
- **Computing fee group:** computer science, IT, software engineering and data science sit in the built environment and design group, at 12,960-51,840 a semester. BBIT sits in the professional group (9,690-38,760), and statistics and actuarial science in applied sciences (11,628-46,512). Public degrees showing a range went from 296 to 356 of 509. Procurement and HRM are still not in any group.
- **JKUAT:** five degrees added: Medical Biochemistry, Medical Microbiology, Health Information Management and Informatics, Medical Social Work, and Computer Technology. JKUAT's own fee figures for these contradict other listings, so none is recorded.
- **Biochemistry had been filed under Engineering**, because the engineering pattern's `chemist` and `chemistr` matched inside "biochemistry". The fix moves exactly five records to health.
- **Still unchecked:** Zetech's business-group total (aggregators give 54,650 a semester, against 60,000 in Zetech's 2026 PDF); KCA's unit count; MKU's BBM fee (45,550, 52,500 and 60,000 all reported); Daystar BCom credit hours (one listing gives 132-135 by specialisation); the KU BEd Music code.

**Regulatory status on every card, 26 November 2026.** The KNBS TVET census (published 26 November 2026) reported 530 of 4,679 training institutions neither registered nor licensed, mostly vocational training centres; 58.7% had not registered their qualifications on the national framework. A TVETA audit found 812 of 2,120 registered institutions (38%) holding an expired licence. The media line "most institutions lack approval" is true only of the qualification-registration figure.
- **A labelled line, never a filter.** `regulatoryStatus()` in `js/decide.js` is derived from the register, never stored per course. Chartered universities and public bodies show nothing. A private college counts as checked only when its record carries a TVETA licence number that is not an aggregator report; today that is just Sagana. Every other private college (27 of them) shows "Licence not checked by Njia", naming the right regulator: TVETA, CUE, the KCAA for aviation schools, the Nursing Council for nursing schools. KIM carries `regulatory_dispute`. Hiding a card would harm the reader the same way quoting an entry grade too high does.
- **CUE's January 2026 list of 16** was checked against the register by name, and none of those institutions is listed in Njia. "Baraton College" on that list is **not** the chartered University of Eastern Africa, Baraton (`ueab`); watch for that name collision.
- **Guard:** `a card never implies a licence Njia has not checked` in `tests/provenance.test.js`. I broke it by marking ADMI's aggregator-reported licence number as checked, and it failed.
- **Lead:** licence numbers for the 27 unchecked private colleges, each searched on the TVETA register. A checked number moves a card to "licence"; record the number and the date it was checked.

**Social media and news sweep, 27 November 2026.** Searched KUCCPS, KMTC, HELB, KNEC, TVETA and CUE news for the latest notices.
- HELB's KMTC Student Financing Scheme ran a window for new and continuing KMTC students that closed on 28 November 2026. Four outlets reported it; no HELB notice was read directly. It is now in `f011`. An earlier window for certificate and diploma students ran from 21 August to 30 September 2026.
- No 2027 dates are announced yet. KMTC calls its next intake March 2027, not January, and opened March 2027 deferments on 19 November. KCSE 2026 has no results date; the 2025 results came out on 9 January 2026. `PLACEMENT_NEXT_CYCLE_CHECK` was refreshed on 27 November.
- Theology colleges: in July 2026 the National Assembly petitions committee gave them 90 days to regularise their registration or face closure. Reports do not say when the 90 days started, and the order's text was not found. That affects the standalone Bible colleges listed in Njia (Manna, Carlile, Kenya Baptist); their cards already show the licence status line.
- On TVETA's accredited-institutions page, some public colleges show "Expired License" (Cherangany TVC, for one). That page is the place to check each of the 27 unchecked private colleges. The Kenya Times report of the KNBS census contradicts itself on the public/private split, so only the 530 total is used.

**Courses, licences and fees pass, 27 November 2026.**
- **KUCCPS publishes a Year 1 programme cost for private universities.** It appears in its degree programme list (`statics.kuccps.net/.../DEGREE_PROGRAMMES.pdf`), with the same figures in the March 2024 revision. It is a national authority's figure for a named programme. `KUCCPS_YEAR1_COST` in `data/funding.js` holds 18 of them, matched only where the award name is identical. It is shown on the card and never written into `total_fees_kes`: it covers Year 1 only, carries no cycle date, and later years can differ. Mostly read twice; the entries marked `once` were read once. Plenty more programmes are listed in that file, so this is the cheapest private-fee seam left. Search it per institution on `kuccps.net`.
- **TVETA licences checked on the register (tveta.go.ke):** Baraka, Thika School of Medical and Health Sciences (Kiambu), Sagana (expires 14 February 2027) and ADMI. `tveta_licence` on the institution carries the number, expiry and read date. **Kenya Red Cross Training Institute's licence is listed as expired on 3 November 2026**, and its card now says so. Third-party sites give numbers for Don Bosco, St Kizito, YMCA and the CITCs, but the register itself did not surface them, so those cards are unchanged.
- **The private register is closed at 32.** TEAU (5 degrees, own site) and Aga Khan University (MBChB, with its own C+ and B plain subject bar, and direct-entry nursing) were added. AKU is in `THIN_EXEMPT`, because its Kenyan undergraduate entry is two programmes.
- The absence phrase was inverted an eighth time ("none could be verified"), and the guard caught it.

**De-duplication pass, 27 November 2026.**
- **Records:** no duplicate ids, institutions or funding records. One duplicate course was removed: c173, Mwea TVC's "Certificate in Information Communication Technology", was the same award, length and fee as c297 (CDACC Level 5) at the same college. Pairs with the same name at different levels (certificate, diploma, degree) are separate awards and stay.
- **Repository history removed from reader cards:** about 350 sentences such as "This record previously carried…", "That was wrong…", "this catalogue held N of its programmes" and "THIS CLOSES A BLOCKER". Pointer sentences already rendered by the card went too. The Kisumu and Eldoret artisan notes said both "the stricter D is recorded" and "E is recorded"; they now give one account. The mean note fell from 861 to 819 characters; the ceiling is 870. No fee, grade, length or absence phrase moved; this was checked on the parsed data.
- **Repeated or unsupported copy:** the landing page's closing banner repeated the hero's "free, on your device, 20 minutes" line, and it is gone. A tutorial card and `index.html` still credited the diagnostic to "decades of executive coaching research", the same unsupported endorsement removed earlier in different words. The guard now bans `executive coach` in any form. The help page lost a duplicated eligibility sentence, and "it runs about a year" for artisan became "set by each institution".

**Header with presence and full width, 27 November 2026.** The maintainer found the header dull. Measured, it was a 36px band over a 60px white strip with an 18px wordmark and a beige hairline.
- **Header:** a 40px identity band with the brand folk-pattern strip at its foot, a 76px masthead on desktop (64px on phones), and a terracotta wordmark at 33px (24px on phones). Nav links get an animated terracotta-to-gold underline, and the call to action gets an arrow and a gold base. Both the app (`css/styles.css`, the last layer) and the generated pages (`tools/site-shell.mjs`) have it. The generated pages' warm wash is scoped to the light scheme.
- **Full width:** the landing page stopped at 1480px while the app pages used `--page-max` (1760px); it now uses the same cap. Generated pages went from 96rem to 110rem, so at 1920px the Nairobi table is 1352px wide instead of 1128px. No sideways scroll at 360, 390, 1440 or 1920px in either scheme.
- The token-optimizer plugin blocks reading PNGs, so screenshots cannot be inspected from here. Measure the rendered DOM instead, and send the images to the maintainer.

**JiPange hand-off, 27 November 2026.** Every course card that shows a fee now links to JiPange's savings-goal calculator, `jipangefinance.org/tools/savings-goal?target=<fee>`, which reads `target` from the address through `lib/share-link.ts` in PapaDanico/JiPange and opens pre-filled. Only the public fee travels in the link. A guard in `tests/provenance.test.js` fails if the link carries any other parameter, or if it appears on a card without a fee. The help answer on raising the money and `llms.txt` name JiPange too. The Decide funding panel keeps its plain sister-tool link.

**Corrected the same day (PR #198).** The link now opens JiPange's Education Planner, `jipangefinance.org/planners/education?amount=<tuition>&years=1&from=njia`, the tool built for a fee bill, and it is sent only for a fee whose basis is `published` or `derived`. #197 linked every priced card, which included 104 ILLUSTRATIVE fees: the card labels them, but the link strips the label, so a parent would have planned around a figure Njia says it cannot source. `from=njia` is a fixed string that only makes the planner say the figure was carried over and should be checked against the fee letter; it is never echoed. The provenance test now asserts sourced-only, the exact three keys, and that the real catalogue exercises both the sent and the withheld branch. The old `/tools/savings-goal?target=` address still works (JiPange redirects it), so links already shared do not break.

**KUCCPS first-year costs, second pass, 27 November 2026.** `KUCCPS_YEAR1_COST` went from 18 to 38 programmes, adding MKU (6), Daystar (3), CUEA (3), Zetech (2), Lukenya (2), KCA, GLUK, MUA and Kenya Highlands. Skipped, and worth another read: Daystar Economics (242,800 in one list and 223,900 in another), KeMU Nursing (163,500, and an older list differs), MUA Development Studies (78,000 or 78,600), and every name that did not match (Zetech "Hospitality and Tourism", GLUK "Community Health"). No KUCCPS cost surfaced for Umma or Tangaza.

## Closing evidence gaps: the deep-research workflow (adopted 27 Nov 2026)

When a question needs outside evidence (a tax rule, a fee, a regulator's
convention), run the `deep-research` skill: independent tracks in parallel
(statute, regulator documents, market practice), researchers who read the
primary document and reproduce a figure against the publisher's own numbers,
labelled notes (read in full or search summary, URL, date, confidence), then a
decision table. Verify any code finding a researcher reports yourself before
acting on it, and bring a methodology change to the owner with reference cases
first. Keep the notes and report under `docs/research/<date>-<title>/`. The
first run (Kenya bond withholding tax; credit pricing; CBK bond conventions)
is in PapaDanico/Mwangaza-Yield `docs/research/`.

**Deep-research workflow, 27 November 2026.** There were five areas, each with a WebSearch researcher followed by an independent verifier who re-searched without the figure in the query. Only confirmed results were written.
- **Fees:** 26 more KUCCPS Year 1 costs (Riara 5, Kabarak 5, KCA 2, PUEA 2, Daystar 2, Baraton 2, KWUST 3, CUEA 2, SPU, Kenya Highlands, Zetech IT). `KUCCPS_YEAR1_COST` now holds 64.
- **Licences:** 16 more TVETA register entries. CITC Mombasa (expired 15 February 2022) and Methodist College Maua (expired 20 July 2026) now show "licence shown as expired". The register lists KQ Pride as PUBLIC while Njia records it as private; check its ownership. No register entry was found for KIM Nairobi, NIBS, Moffat Bible College or Harmonics Air Centre, and Clive Irvine's entry (TVETA/PRIVATE/TVC/0101/2018) showed no status. Drone Space is on the KCAA's December 2023 list of approved drone-training organisations, not the TVETA register.
- **New courses (15):** Tom Mboya Actuarial Science with IT and Basic Science with IT; KMTC Bomet Clinical Medicine and Medical Engineering, which closes that lead; AHITI Kabete Leather Technology, Footwear Design and Animal Health and Range Management (fees reported, not written); Tharaka Applied Statistics; Kenya Baptist Theological College (a new institution) with four two-year theology diplomas at C-; MUT Software Engineering, Medical Laboratory Science (the verifier corrected the subject bar to C+ in all four cluster subjects) and Criminology.
- **Sector:** `THEOLOGY_AWARD` precedence. "Pastoral Ministry" was filing under Agriculture, and SPU's Bachelor of Theology and Community Leadership had shipped under public administration. `basic science` was added to physical sciences. Leather and footwear courses sit under "Beauty, personal care and services" alongside garments, an older convention that was flagged but not changed.
- **Dry, do not re-run:** the KUCCPS diploma and certificate cost lists cover none of Njia's private colleges, because few of them are KUCCPS members. MMUST Agribusiness Management and Marketing and the IMTR middle-level course found nothing. The Mulango Level 4 awards rest on one aggregator. The Koitaleel Samoei University College list was only partly confirmed, so it stays a lead.

**Deep-research follow-up, 27 November 2026.** Report: `reports/Njia data gaps November 2026.md`; notes in `research_notes/`. Written: ten KUCCPS Year 1 costs (Daystar, Kabarak, Baraton, KeMU, ANU, Scott Christian, PAC; seven read once), Clive Irvine's TVETA licence (0101/2018, to 29 September 2029), and Sirisia TVC with its two ICT Technician awards from its own domain. Leads: KIM Nairobi's register expiry reads 3 November 2026, the same date as Kenya Red Cross, so re-read its details page before writing it; Kenya Baptist Theological College is "Registered Only" (0017/2026), a state `regulatoryStatus()` has no line for; KQ Pride is classed public by TVETA; Koitaleel Samoei (three degrees, needs five or a THIN_EXEMPT entry); Mulango's craft awards need a published length. No funding window reaching D/E learners is open; every dated 2026/27 window has closed. The researchers treated WebFetch as banned, which it no longer is; the KMTC intake advert, Sirisia's brochure and KIM's details page are the three direct reads worth doing next.

**Review fixes, 27 November 2026.** From a measured review at 375, 768 and 1440px in both colour schemes:
- **Phone course tables.** Below 48rem the course tables (`table.stack`) become wrapped rows with labelled Entry and Tuition. At 375px the Tuition column used to sit at about x=600 inside a 340px box; it is now on-screen. The cost: the Nairobi page grew from 35.5k to 44.1k px, while D plain fell from 35.4k to 30.2k.
- **Hero.** The sub-line now says who the site is for and what it gives, instead of "fuses career psychology, life design…". The tab title now names Kenya.
- **Line length.** Generated-page paragraphs are capped at 72ch, and the landing quote caption at `--prose-max`.
- **Help page.** It has a diagnostic button under the lede.
- **Not changed.** Inline links under 24px on `/help/` sit inside running text, which WCAG 2.5.8 exempts.

**Koitaleel Samoei and Sirisia, 27 November 2026.**
- **Koitaleel Samoei University College (`ksuc`, Mosoriot, Nandi)** is the first constituent college in the register. It carries `constituent_of: 'uon'`, and `universities()` in `tests/university-coverage.test.js` excludes such records, so it counts toward neither CUE denominator. Six degrees are listed, each named both by the college's own pages or 2026/27 joining instructions and by KUCCPS. The lead degrees (Mathematics, Agriculture, Agricultural Education) rest on the joining instructions alone.
- **Sirisia** gains Library and Information Science L5, Applied Biology L6 and Science Lab Technology L5 and L6, all from its own department pages. Its intake PDF gives HRM and Supply Chain L5 at plain D, against the D+ on the department ladder, so neither is recorded.
- **Network.** WebFetch returned ENOTFOUND for kmtc.ac.ke, sirisiatvc.ac.ke, mulangotvc.ac.ke, ksu.ac.ke and tveta.go.ke on 27 November, so these hosts are outside the session's allowed domains.
- **KMTC Nairobi leads.** A single outlet names five KUCCPS September 2026 reopening programmes at Nairobi that Njia lacks: Optometry, Physiotherapy, Community Health Assistant, Emergency Medical Technician and Health Insurance Management. Each needs a second unseeded sighting.

**12px floor across every stylesheet, 27 November 2026.** The text-size guard read only `css/styles.css`. Fifteen hand-written small sizes sat in three other stylesheets (`decide-evidence.css`, `academic-editorial.css`, `advisory-components.css`), and the Decide card evidence labels rendered at 11.7px. A size written without a leading zero, such as `.74rem`, also slipped past the old pattern. Both fixed: the guard now reads every file in `css/`, and I broke it with `.74rem` and watched it fail. Paragraphs inside `.page` are now capped at `--prose-max`: at 1440 they ran 960-1370px wide, and now run at most 734px. The critical-path ceiling went from 119KB to 122KB; it had been set with no headroom, and the reading was 119.0KB.

**Benchmark against mwangazayield.org, 27 November 2026.** I measured both sites in a browser at 390, 1440 and 1920px. Mwangaza is not wider: its content box stays at 1248px at both 1440 and 1920, where Njia uses up to 1760px. Its data pages give the table the whole box. Njia did the same only below 85rem, so county and grade pages now split into rail plus table only from 110rem (1760px). At 1440px that cut C plain from 38,515 to 31,946px and Nairobi from 17,870 to 14,347px. Lamu, a short page, grew from 1,509 to 1,812px. At 1920px the rail measured shorter again, which is why the cut sits at 110rem. Mwangaza's typeface, palette, radii and pill chips belong to its brand and were not taken. The full table is in DESIGN.md.

**KCAA approved training organisations, checked 8 December 2026.** KCAA's own list (labelled January 2026, PDF created 17 December 2025, read in full from kcaa.or.ke) names 21 schools in Kenya, numbered up to 28; 15 are flight schools. The press figure of 22 adds a Bahrain maintenance school that only HapaKenya names; the Kenya Times page returns 403. Three are in Njia: EASA (ATO 1: FOD, ATC, AMEL), Kenya Aeronautical College (ATO 12: PPL, CPL, multi-engine IR, FOD; not its avionics or cabin crew courses) and KQ Pride Centre (ATO 21: FOD only). Harmonics Air Centre is on none of the January 2026, December 2024 or June 2024 lists, so its "KCAA Approved Training Organisation" claim was withdrawn. No source gives an entry grade, fee or length for any school on the list. posttraining.go.ke (Career Knowledge Space) returned 503 and is unindexed: a lead, not a link. Report: `reports/KCAA approved aviation schools.md`.

**Partnership deck, 12 December 2026.** The August deck (463 places, 142 institutions, 12 funding sources, and claims the site has since withdrawn) is replaced by `docs/njia-partnership-deck-dec-2026.pdf`, exported from the Figma Slides file "Njia partnership proposal — December 2026" (9 slides, figures from the catalogue on 8 December). `netlify.toml` 301-redirects the old PDF path. The Figma file is the editable source; regenerate the PDF from it, never edit the PDF. Its figures are a snapshot: re-check them against `/docs/` before sending it to a funder.

**HELB to TEFA, 13 December 2026.** The Tertiary Education, Placement and Funding Act (passed 3 December, signed 9 December 2026; Education News, Mt Kenya Times and Pulse agree) replaces HELB with the Tertiary Education Funding Authority and merges in the Universities Fund and TVET Funding Board. It takes effect from a Kenya Gazette commencement notice not yet seen, so HELB and the HEF portal still operate and the catalogue keeps naming them. Existing loans carry over. Repayment terms are reported inconsistently (one-year against two-year grace period, a 4% cap in one outlet), so none is quoted. Noted on `f001`, a `/help/` FAQ answer and the glossary. Lead: once the Gazette notice appears, rename HELB across funding records, `feeGuidance()` and the help copy.

**Footer credit and a sweep, 18 December 2026.** "Built in Kenya" now sits beside "Published by Danico Ventures Ltd" on one line in the app and on every generated page. The row is at the 12px floor with a 20px mark; below 375px the mark is hidden so the line still fits, and at 320px it wraps rather than overflowing. Sweep: 70 generated pages, 0 broken internal links. The Best Match note from #219 overflowed Decide at 390px: it inherited `.caption` uppercase and sat in a no-wrap flex row, with a `.filter-toolbar` child rule beating its `flex`. It now takes its own wrapped line. Data: the next-cycle check was re-searched (KCSE 2026 results due January 2027, no day; no 2027 KUCCPS, KMTC or HEF window; no TEFA Gazette notice). TEFA's record and FAQ add the President's stated January 2027 start and that existing beneficiaries keep their terms (Kenyans.co.ke, Capital FM).
A research pass (notes in `research_notes/Kenya fees and career guidance methods/`) could not confirm the "28 African countries" figure attached to Morgan and de Bruin (2018) on `/diagnostic/`; the count was removed and the citation kept.

**Fees and career-guidance research, 18 December 2026.** Report: `reports/Kenya fees and career guidance methods.md`, notes in `research_notes/Kenya fees and career guidance methods/`. Written: Zetech's own fee page (zetech.ac.ke/tuition-fees, no year printed) gives tuition per semester, reported on 12 Zetech cards, never as a total; it gives 60,000 for the business group while its 2026 PDFs gave 100,000, so both are stated. c1315 Zetech BSc Nursing lost its Ksh 1,169,200 total: the page says 122,500 "per semester" beside "12 Trimesters", so the total could under-quote. Reported only: Daystar 2026/27 (6,640/7,380 per credit hour, settling the old disagreement), Baraton, AKU and Kabarak theology/LLB rates; KMTC FAQ 82,700 against its schedule's 82,200; MMUST's programme costing sheet (26 May 2026), on which every SCFM range Njia shows is exactly 10% and 40% of a cost (our arithmetic, one document). Career research: Njia lacks the modelling and support ingredients (Brown & Ryan Krane); leads are a printable worksheet for a parent or teacher, example routes from catalogue ladders, a values card-sort, a before-you-apply checklist and Kiswahili.

**Handout C, 18 December 2026.** `/counsellors/` gains a third printable sheet, "Talk it through before you apply": five questions for a parent, teacher or bursary committee, a before-you-apply checklist (talk to someone in the job, visit, check TVETA or CUE, get the cost in writing with its period, check funding windows, refuse scholarship fees) and a sign-off line. It is the support ingredient the fees and career research found missing. `tests/counsellors.test.js` checks that the sheet exists and that its scam link resolves on `/help/`.

**School fees sweep, 18-19 December 2026.** Five researchers, one per institution type; brief, record lists, findings and notes in `research_notes/School fees sweep Dec 2026/`. 294 cards gained a "FEE FOUND (December 2026)" line naming the source, its date, how it was read and the period, never a course total (public universities stay report-only by guard). By slice: major public universities 72 (Kenyatta 2026/27 self-sponsored, JKUAT undated, Chuka, MMUST, Multimedia, TU-K), other public 93 (Embu, Rongo and JOOUST publish a programme cost, which the line says is not necessarily the bill), private universities 77 after skipping Zetech, Daystar, Baraton and AKU already applied (MKU's table is from 2023; Scott Christian's period is unclear), private colleges 27, public TVET and institutes 25. Left out as weak: KEWI c344/c346, Bandari c1423. UoN Schedule II cards now say the table is 2021/22. Not covered, each with its reason in the notes: UoN, Moi, Egerton, Maseno, Kisii, DeKUT, Laikipia, Maasai Mara, Eldoret, Karatina, Machakos, Tom Mboya (portal), Kaimosi, Bomet, Alupe, Kabianga, Pwani, KCA, GLUK, USIU, Amref, ILU, and most county VTCs and Ministry TVCs. The mean-note ratchet went 870 to 900 and the per-course backstop 145 to 155 for this new text, after the repeated tail sentence was cut.
**CI runs again, 25 December 2026.** A manual `workflow_dispatch` run of "Unit suite and artefact freshness" on `main` passed in 20 seconds (run 51708330324). It was the first green run since August. Every earlier run had died in seconds with no runner assigned. The account's GitHub billing changed (a Pro subscription) just before this. The repo is public, so Actions was already free, so the link is likely but not proven. The sections above on startup failures and `runner_id: 0` are now history: a red CI check is again real evidence. Read its log before merging. Re-checked the same day: no Gazette commencement notice for TEFA yet; KCSE 2026 results are still due "January 2027" with no day set.
