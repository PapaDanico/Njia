# Data-integrity and claims audit — 12 December 2026

Repository at `599db99` (branch `claude/nifty-planck-01ix3a`). Nothing in the repository was edited. Data was loaded in a `vm` context the same way `tests/provenance.test.js` loads it: 1,548 courses, 248 institutions and 42 funding records. All live counts below come from that load.

**Test suite:** `CI=1 node --test tests/*.test.js` gives **415 tests: 408 pass, 0 fail, 7 skipped** (the skipped ones are the mtime guards, which skip under CI). Nothing below was caught by the suite.

## Misleads a reader

**1. The Application Clock shows a deadline that was never published.**
- Where: `data/placement.js:139-142`, rendered by `js/app.js:1091`.
- What a reader sees: "TVET placement (continuous) · 19 days left · closes 2026-12-31".
- What the source says: the record's own `source` field reads *"The 31 December bound is the calendar year, not a published deadline."* The `note` explains this, but `app.js` does not render the note.
- Why it matters: this is the same kind of invented date as the KMTC `closes 2026-09-30` incident. It makes the reader feel rushed now, and on 1 January the row disappears, which reads as "TVET has closed".
- Fix: give continuous rows a `continuous: true` flag and render "Open all year, no single deadline" with no countdown. Add a guard that a `closes` value whose source says "not a published deadline" can never produce a day count.

**2. /analysis/ claims two counties have a "different problem", and there are none.**
- Where: `tools/build-provision-analysis.mjs:482-488`, output `analysis/index.html:323`.
- What a reader sees: the heading "The two that are a different problem" followed by `${nameList(blindTierTooHigh)}`. That list is empty, so the page reads "The two that are a different problem do list artisan courses, at a published minimum of D-… rather than folded into the 1".
- Fix: render the section only when `blindTierTooHigh.length > 0`, and take the count in the heading from that list.

**3. /analysis/ Finding 3 gives fee figures that contradict the table directly beneath them.**
- Where: `tools/build-provision-analysis.mjs:493, 513-523`; output `analysis/index.html:334, 361, 369`.
- What the prose says, against the table:
  - "Public degrees are **9%** priced". The table shows 13 of 521, which is 2%.
  - "**Half** the catalogue carries no tuition figure". It is 1,073 of 1,548, which is 69%.
  - "**every** private degree and every private artisan course in the catalogue carries no figure". The table shows 9 private degrees priced, from Ksh 626,400 to 2,051,438.
  - The private schedules are said to be "PDFs… the one place this project's research cannot reach". WebFetch was allowed again on 27 November, and `KUCCPS_YEAR1_COST` now shows 64 private first-year costs.
- Fix: compute the percentages from `pathways`. Replace "every private degree" with a count. Rewrite the reachability sentence to describe the KUCCPS first-year cost seam.

**4. Three mission-college notes say KMTC asks C+ for nursing. KMTC is recorded at C plain.**
- Where: `data/courses.js:1533-1535` (`c1084` Kijabe KRCHN, `c1085` Tenwek KRCHN, `c1086` Tenwek Clinical Medicine).
- The text: *"ENTRY IS MORE OPEN HERE THAN AT KMTC… KMTC asks C+ for the same award, so a learner holding a C plain who has been told nursing is closed to them may still have a route here."*
- The data: all 48 KMTC KRCHN diploma records carry `min_grade: 'C'`. CLAUDE.md records that KMTC's own 2025 and 2026 adverts give C plain, and that "the mission-college notes no longer call themselves more open than KMTC". These three were missed.
- Why it matters: the card tells a C-plain learner that KMTC is closed to them when it is not.
- Fix: delete the comparison sentence and the "MORE OPEN" claim from all three notes. Add a guard that no note may say "KMTC asks C+" while the KMTC records for that award sit below C+.

**5. Validation claims that `/diagnostic/` itself contradicts.**
- Where the claims appear:
  - `index.html:7` (meta): "evidence-based… using a research-backed career psychology…"
  - `index.html:24, 30, 85` (og, twitter and JSON-LD): "evidence-based career diagnostic"
  - `index.html:707`: "It's built on three research-backed methodologies"
  - `js/app.js:1220`: "A research-backed diagnostic"
  - `js/discover.js:1036, 1105`: the shared or printed report footer, "a free, evidence-based career pathway diagnostic"
  - `js/help.js:135`: "the evidence-based response"
- The contradiction: `/diagnostic/` says it is "not a validated psychological test" and that no Kenyan validation study exists, and the scoring comment at `js/discover.js:300` says it is not psychometrically validated. The unsupported endorsement CLAUDE.md withdrew ("executive coach…") is the same kind of claim. The guard bans only that one phrase, which is the paraphrase trap.
- Fix: describe what it actually is, for example "an exploration aid built on published career-psychology ideas (not a validated test)". Extend the guard in `tests/pathways.test.js` to `research-backed` and `evidence-based` whenever they qualify the diagnostic.

## Stale

**6. The calendar and the guard both run out within four weeks.** Every `PLACEMENT_CALENDAR` row closes by 31 December 2026. `PLACEMENT_NEXT_CYCLE_CHECK.checked` is `2026-12-08`, and the guard accepts it for 30 days, so `tests/placement-clock.test.js` will fail on about 7 January 2027. KCSE 2026 results (targeted for January) and KMTC's March 2027 applications (7-27 January in 2026) both fall in that gap. Fix: re-search in early January and add 2027 rows only when the dates are published.

**7. The NG-CDF window season is now, and the record gives only last cycle's dates.** `data/funding.js:114` (`f005`) gives the 2025/26 dates: forms from 8 December, received 5-9 January. It is 12 December 2026, so the 2026/27 forms may already be out. The record is the widest bursary for D and E readers, and the Clock does not show it. Fix: search for the 2026/27 NG-CDF notice now. If it is confirmed by two outlets, add a dated window. Otherwise add "2026/27 dates not yet confirmed (checked <date>)".

**8. Funding wording that has dated.**
- `f010` Elimu (`data/funding.js:188`): "the 2026 call opened December 2025". The 2027 call is due now.
- `f008` KCB Scholars: "the 2026 application form is published". It needs a 2027 check.
- `f011`: the KMTC window "was reported to close on 28 November 2026". It is closed, and the wording should say so.

**9. Pages that omit the 2025 public-university fee schedule now shown on cards.**
- `llms.txt` (`tools/build-structured-data.mjs:269`): "No fee for a public university programme… there is no single per-programme price to quote."
- `/analysis/` (`build-provision-analysis.mjs:514-517`): "set by an assessed means band. There is no per-programme price".
- `build-static-pages.mjs:1870`: "Njia shows the published band shares instead".
- Since 21 November, `scfmCluster()` shows a national per-semester range on 356 public degrees. Answer engines are being told less than the cards show. Fix: add one sentence on the 14-cluster schedule (ranges shown, never written as a course total).

**10. The partnership deck linked from `/docs/` ("Download the proposal (PDF, 2.5 MB) August 2026").** Per CLAUDE.md, its headline figures are 463 places, 142 institutions and 12 funding sources. The live figures are 1,548, 248 and 42. Fix: regenerate the deck from its source. Until then, label the link "August 2026 snapshot; current figures are on this page".

**11. Register inconsistencies.**
- `kqpride` is recorded `ownership: 'private'` but holds `TVETA/PUBLIC/TVC/0015/2025`.
- `kac` is private but carries `fee_regime: 'parastatal_own_rate'`.
- Fix: settle KQ Pride's ownership against TVETA, and set KAC to `private_own_rate`.

## Cosmetic (renders badly at 0 or 1)

**12. Count sentences that do not pluralise at 0 or 1.** Commit 599db99 fixed the "KMTC campus: ." case and missed these:
- `build-provision-analysis.mjs:411-413` (lede): "**1 of Kenya's 47 counties list** no course… 1 of those **1 list** no artisan course". Fix: use `plural()`, and drop "of those N" when the two counts are equal.
- `:312, :315` (meta and og descriptions): "1 of Kenya's 47 counties list…", "1 counties list nothing…".
- `:428-431` (figure tiles): "1 counties with nothing…", "0 counties still closed…". Fix: make the label singular when the count is 1.
- `:472`: "1 of those 2 is among the counties… (1 in all) — so the missing tier and the closed county are very nearly the same list". With one county this is no longer a finding. Fix: name the county instead.
- Elsewhere in `tools/`:
  - `build-static-pages.mjs:384`: "`${open}` of these `${rows.length}` courses list". It reads "1 of these 5 courses list".
  - `build-static-pages.mjs:2021`: "`${n}` counties list fewer than 10". It reads "1 counties" or "0 counties".
  - `build-static-pages.mjs:581, :932`: "N courses". The lowest county has 5 courses today, so this is low risk.
  - `build-static-pages.mjs:672`: "the median county lists N".

**13. Record-level nits.**
- `c706` (`data/courses.js:1156`): the note says "E is recorded" but `min_grade` is `null` (open entry). Pick one.
- `c1084`: `intake_months` is `["January","September"]`, while the note says the two sources disagree (March/October against January/September). The card's confirm caveat covers it, but the months should be emptied or the note should name the chosen pair.
- Notes still addressed to the repository rather than the reader: `c1084` ("This is the first mission-hospital training school in this catalogue", "a semester count I picked myself").

## Checked and clean

- No record carries a fee while its note says no fee is shown. The 4 heuristic hits were duration sentences, or text about other records (`c398`).
- No duration contradictions. The 4 hits were false positives.
- The 48 KMTC KRCHN diploma records are uniform at C plain, 36 months, Ksh 239,700.
- Generated pages and `llms.txt` counts all match the live data: 1,548 courses, 248 institutions, 42 funding sources, 58 FAQ answers, and 45 of 47 counties for KMTC.
- `open-data` has 1,548 rows. Fee basis: 13 published, 358 derived, 104 illustrative, 1,073 unpublished, 0 unsourced.
- Every funding deadline that names a 2026 window says it has closed. None implies an open window, apart from the Clock row in item 1.
- The withdrawn "no analytics of any kind" claim does not appear. The landing page's "No accounts and no tracking" (`js/app.js:1280`) is consistent with milestone counting (steps, not people), but it sits close to the claim that was withdrawn.
