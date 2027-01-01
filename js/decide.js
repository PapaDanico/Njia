/* Njia — decide.js — MODULE 3: The Evidence Engine
 * Course Matcher, Funding Finder, Feasibility Dashboard.
 * Depends on: data/institutions.js, data/courses.js, data/funding.js,
 * data/questions.js (CLUSTERS), js/app.js
 */

const GRADE_ORDER = ['E', 'D-', 'D', 'D+', 'C-', 'C', 'C+', 'B-', 'B', 'B+', 'A-', 'A'];
// Each bucket besides D corresponds to an "X and above" questionnaire option
// (e.g. "B to B+"), so defaulting to the floor of that range is the
// conservative choice — never overstates eligibility. The D bucket is the
// one inverted range ("D+ and below", spanning down to E) — there is no
// floor to default to safely, so it's deliberately absent here rather than
// reusing 'D+' (the range's ceiling), which would have silently overstated
// eligibility for the lowest-grade, most budget-constrained users.
// getEffectiveGrade() falls back to "unknown grade" for this bucket instead.
const GRADE_BUCKET_DEFAULT = { A: 'A-', B: 'B', C: 'C' };

/* Every level that actually has a record, lowest entry bar first.
 *
 * The level filter used to be a hardcoded ['certificate','diploma','degree'].
 * Adding the artisan tier to data/courses.js would have left those records
 * reachable only under "All Levels" — in the data, absent from the dropdown,
 * and invisible to precisely the learners the tier was added for. Deriving
 * the list means a level can never again exist in the catalogue but not in
 * the UI. LEVEL_ORDER only fixes the running order; a level missing from it
 * still appears, sorted to the end, rather than being dropped. */
/* 'short_course' sits below artisan because it has the lowest entry bar of
 * anything here: no grade at all.
 *
 * It exists rather than being folded into 'certificate' because Njia's whole
 * argument is that categories should not be blurred. A free government skills
 * programme that issues a completion certificate is a genuinely different
 * object from a KNEC-examined certificate that ladders into a diploma, and
 * putting them in one filter bucket would be the same class of mistake as a
 * derived fee wearing a "published" badge. The filter says which is which. */
const LEVEL_ORDER = ['short_course', 'artisan', 'certificate', 'diploma', 'degree'];
const LEVEL_LABELS = { short_course: 'Short course', artisan: 'Artisan', certificate: 'Certificate', diploma: 'Diploma', degree: 'Degree' };
const CATALOGUE_LEVELS = [...new Set(COURSES.map((c) => c.level))].sort((a, b) => {
  const rank = (l) => (LEVEL_ORDER.indexOf(l) === -1 ? Number.MAX_SAFE_INTEGER : LEVEL_ORDER.indexOf(l));
  return rank(a) - rank(b) || a.localeCompare(b);
});

function gradeRank(grade) {
  const idx = GRADE_ORDER.indexOf(grade);
  return idx === -1 ? 0 : idx;
}

function meetsGradeRequirement(userGrade, minGrade) {
  if (!minGrade) return true;
  if (!userGrade) return true; // unknown grade — don't filter out, just don't claim eligibility
  return gradeRank(userGrade) >= gradeRank(minGrade);
}

/* estimateMark() stood here. It stamped "est." on any outcome figure whose
 * provenance was illustrative, with a tooltip explaining that Kenya publishes
 * no per-course graduate outcomes — and its own comment said it must never be
 * dropped for visual tidiness. It has not been: the figures it qualified were
 * fabricated for every record, so they were removed rather than labelled, and
 * a marker with nothing left to mark is dead code. The tooltip's point now
 * lives in data/courses.js, where the fields are held permanently null. */

function institutionById(id) {
  return INSTITUTIONS.find((i) => i.id === id);
}

// Only counties with at least one actual course — a handful of institutions
// in the directory (e.g. Egerton, KMTC-Kakamega) aren't paired with any
// course yet, and are each the only institution in their county, so
// including every institution's county here would offer filter options
// (like "Nakuru" or "Kakamega") that are guaranteed to return zero results.
const COURSE_INSTITUTION_IDS = new Set(COURSES.map((c) => c.institution_id));

/* WHAT "VERIFIED" ACTUALLY MEANS, PER RECORD.
 *
 * One badge — "✓ Verified estimate" — used to render on every record whose
 * fees_confidence was 'verified', and the notice above the catalogue told the
 * reader those records had "fees or terms cross-checked against a named public
 * source". At 274 of 371 records that is a strong claim, and an audit found it
 * was true of 22 of them.
 *
 * The other 252 split two ways, and both deserve to be said out loud:
 *
 *   200 carry a fee DERIVED from a national rule — the government's
 *   consolidated Ksh 67,189, or KMTC's published 82,200-then-78,000 schedule —
 *   multiplied out by course length. The rule is real, sourced and checkable.
 *   What was never checked is whether that particular college charges that
 *   particular amount for that particular course, and colleges do vary.
 *
 *   52 have NO fee at all. Those were the worst of it: the card rendered
 *   "✓ Verified estimate" directly above "Tuition — Not published", which reads
 *   as a guarantee attached to a blank. What is verified there is an absence:
 *   we checked, and the institution publishes nothing.
 *
 * A learner deciding where to spend Ksh 200,000 deserves to know which of those
 * three they are looking at, so the badge now says which. The classification is
 * computed rather than stored because re-editing 371 records to add a field
 * would be a worse trade than reading the note that is already there — and
 * tests/provenance.test.js asserts every verified record classifies. */
/* THE BUCKET THAT WAS INVISIBLE, AND THE 51 RECORDS IT HID.
 *
 * The four categories above were reported to readers as though they covered the
 * catalogue. They did not. 'estimate' was a silent fifth outcome that wore no
 * badge and appeared in no total, and 48 courses fell into it while *displaying
 * a precise tuition figure* — Kenya Utalii College's entire diploma range among
 * them, at Ksh 180,000 each. Those are the very records whose mispricing
 * started this whole classification. A reader who added the four published
 * figures found 361 of 412; the missing 51 were never named.
 *
 * Every one of those 48 has a sourced note explaining precisely why its figure
 * is illustrative. The information was in the record and the honesty was in the
 * record. It simply never reached the surface, which for a reader is the same
 * as it not existing.
 *
 * So 'illustrative' is now a named basis with its own badge, and the five
 * outcomes below PARTITION the catalogue exactly — every course lands in one
 * and no course lands in two. tests/provenance.test.js asserts the partition
 * and asserts the totals rendered on the page sum to the catalogue, because the
 * defect here was never a wrong number: it was a total that did not add up and
 * nothing checking that it should. */
function feeBasis(course) {
  if (course.fees_confidence !== 'verified') {
    /* No figure at all — the same reader-facing fact as a verified absence, so
     * the same bucket. Keeping these separate is what made `unpublishedCount`
     * (89, counted on a null fee) disagree with the 'unpublished' basis (65,
     * counted on the confidence flag) while both were called the same thing. */
    if (course.total_fees_kes == null) return 'unpublished';
    /* 'unsourced' is the honest name for the oldest records in the catalogue:
     * a precise figure — some as high as Ksh 720,000 — carrying no provenance
     * note whatsoever. They are already flagged illustrative, so they never
     * wore a verification badge, but a confident-looking number with nothing
     * behind it is the weakest thing this app shows, and until now it looked
     * identical to an estimate that had been reasoned about. It is capped:
     * tests/sector-coverage.test.js forbids any NEW record shipping this way,
     * so the count can only fall. */
    if (!course.verification_note) return 'unsourced';
    /* A figure, and a sourced note saying what it is and why the college's own
     * price is not being quoted. Weaker than 'published', stronger than
     * 'unsourced', and it must not go on wearing neither label. */
    return 'illustrative';
  }
  if (course.total_fees_kes == null) return 'unpublished';
  /* THE STRONG CLAIM NOW HAS TO BE DECLARED, NOT INFERRED FROM PROSE.
   *
   * This line used to read the verification_note and look for one of four
   * phrases — 'derived from', 'scaled to course duration', 'multiplied out by
   * course length', 'pro-rated' — treating a match as 'derived' and anything
   * else as 'published'. The strongest badge in the app was therefore the
   * DEFAULT, awarded to any record whose note happened not to use one of four
   * blessed wordings.
   *
   * It failed exactly as that design predicts. Eleven records said "that annual
   * rate across the course duration" or "Total here = annual fee x 4 years" —
   * the same operation, different words — and so rendered "✓ Fee published by
   * the college" on a figure no college published: every Open University of
   * Kenya degree in the catalogue. A synonym moved a record up a provenance
   * tier, silently, and no test could see it because the record was internally
   * consistent and the arithmetic was right.
   *
   * So the default is inverted. 'published' is now an explicit claim a record
   * has to make — fee_observed: true, meaning someone read this figure off the
   * institution's own schedule for this course — and everything else falls to
   * 'derived', which is the weaker statement. A new record with novel wording
   * now under-claims instead of over-claiming, which is the only direction this
   * failure is allowed to run. Fourteen records carry the flag; the guard in
   * tests/sector-coverage.test.js refuses it to any note that describes a
   * calculation or hedges the figure. */
  return course.fee_observed === true ? 'published' : 'derived';
}

const FEE_BASIS_BADGE = {
  published: '<span class="verified-badge" title="This college publishes this fee for this course, and it was checked against that source.">✓ Fee published by the college</span>',
  /* Named for the operation, not for one source of it. This bucket was called
   * 'national' and its badge said "Fee from the national rate", which was true
   * of the public-TVET and KMTC records that filled it and false of the eleven
   * that joined it once the classification was fixed: OUK's degrees are an
   * annual rate the university itself publishes, multiplied by course length.
   * What every member has in common is not where the rate came from — it is
   * that the total on the card was CALCULATED rather than read off a price list
   * for this course, which is the part a reader has to weigh. */
  derived: '<span class="verified-badge verified-badge-derived" title="Worked out by applying a published rate to this course — a national fee rule for this type of institution, or the institution\'s own annual rate multiplied by course length. The rate is sourced; this exact total was not quoted for this course. Confirm before you plan around it.">✓ Fee worked out from a published rate</span>',
  /* No badge for 'unpublished': the feasibility chip beside it already says
   * "Fee not published", and a tick mark next to a blank figure is the exact
   * thing this change exists to stop. */
  unpublished: '',
  /* Deliberately not a tick. It tells a reader this particular number was never
   * checked, which is the opposite claim to the two above it. */
  unsourced: '<span class="verified-badge verified-badge-unsourced" title="This figure predates Njia\'s sourcing rules and carries no citation. Treat it as a rough guide only and confirm with the institution.">Fee not confirmed</span>',
  /* Not a tick, and not the "not confirmed" warning either — this figure was
   * reasoned about from a named source, but the college does not publish that
   * price for that course. Reusing either of the neighbouring badges would
   * misstate it in one direction or the other. */
  illustrative: '<span class="verified-badge verified-badge-illustrative" title="A sourced figure, but not this college\'s own published price for this course. The note on the course explains where it comes from and why. Confirm before you plan around it.">Illustrative — see the note</span>'
};
const COUNTIES = [...new Set(INSTITUTIONS.filter((i) => COURSE_INSTITUTION_IDS.has(i.id)).map((i) => i.county))].sort();

/* Illustrative accommodation + upkeep planning estimate (Ksh/month) — a
 * rough budgeting aid, not verified data, since actual rent/upkeep varies
 * heavily by town and student. total_fees_kes elsewhere is tuition only,
 * which understates what a course really costs to complete. */
const ACCOMMODATION_ESTIMATE_KES_PER_MONTH = { onCampus: 4000, offCampus: 8000 };

function getEffectiveGrade() {
  const f = AppState.decideFilters;
  if (f.grade === '') return null;
  if (f.grade) return f.grade;
  const bucket = AppState.questionnaire.results?.constraints?.grade;
  return bucket ? GRADE_BUCKET_DEFAULT[bucket] || null : null;
}


/* Precomputed once at load, not per render.
 *
 * The first cut ran INSTITUTIONS.find() inside a COURSES.filter() — 418 x 129
 * lookups every time the Decide page drew, which is the kind of thing that
 * costs nothing in a test and shows up as a five-point Lighthouse drop. It did:
 * 98 to 93, well outside this site's 96-99 noise band, which is the whole
 * reason that band is worth knowing.
 *
 * INSTITUTIONS and COURSES are static for the life of the page, so the county
 * index is built once. */
const COURSES_BY_COUNTY = (() => {
  const instCounty = new Map(INSTITUTIONS.map((i) => [i.id, i.county]));
  const map = new Map();
  for (const c of COURSES) {
    const county = instCounty.get(c.institution_id);
    if (!county) continue;
    if (!map.has(county)) map.set(county, []);
    map.get(county).push(c);
  }
  return map;
})();

/* WHEN A COUNTY LOOKS EMPTY, SAY WHOSE FAULT THAT IS.
 *
 * An audit of cluster spread found 28 counties where a learner sees exactly one
 * kind of work, and in 24 of them that is a single KMTC campus offering two
 * health courses. A reader in Turkana filtering to their county gets two
 * nursing results and reasonably concludes there is nothing for them at home.
 *
 * That conclusion is wrong, and Njia was causing it. TVETA's register lists
 * roughly 2,368 accredited institutions across four tiers, and this very page
 * tells readers placement runs across 251 public colleges. Njia lists a
 * fraction of either.
 *
 * The honest move is not to pad the catalogue with programme lists nobody has
 * verified — that is how twelve degrees came to be priced at Ksh 420,000 — but
 * to put the limit on screen exactly where the short result appears, and name
 * the tier most likely to be within walking distance. A VTC is community-level
 * and takes artisan entrants; that is the one a reader with an E and no bus
 * fare needs to know exists. */
function countyThinnessNotice() {
  const county = AppState.decideFilters.county;
  if (!county || county === 'all') return '';
  const inCounty = COURSES_BY_COUNTY.get(county) || [];
  if (inCounty.length === 0) return '';
  if (new Set(inCounty.map((c) => c.cluster)).size > 1) return '';
  return `
    <div class="data-disclaimer data-disclaimer-open mb-2">
      <span aria-hidden="true">↗</span>
      <span><strong>This is Njia's limit, not ${escapeHtml(county)}'s.</strong> Njia lists ${inCounty.length} course${inCounty.length === 1 ? '' : 's'} in ${escapeHtml(county)}, all in one field. Kenya has roughly <strong class="num">2,368</strong> accredited training institutions, and TVET placement runs across 251 public colleges — so a short list here is a gap in this catalogue, not a shortage where you live.
      <br><strong>Look for these four, nearest first.</strong> A <em>vocational training centre</em> is community-level and takes artisan entrants, so it is the likeliest to be within reach and the likeliest to accept any KCSE grade. A <em>technical and vocational college</em> is county-level, running craft and diploma courses. A <em>technical training institute</em> runs certificates and diplomas. A <em>national polytechnic</em> is the top tier — there are 34 in the country.
      <br>Search the <a href="https://tveta.go.ke/accredited-tvet-institutions/" target="_blank" rel="noopener noreferrer">TVETA register of accredited institutions</a> for ${escapeHtml(county)}, then check the KUCCPS portal for what they are placing into this cycle.</span>
    </div>`;
}

/* The three standing notes that used to sit between the Decide heading and the
 * filters: where each fee comes from, the "any KCSE grade, any year" TVET rule,
 * and the free-online comparison. Unchanged in wording; moved below the filter
 * bar so the control a reader came for starts on the first screen of a phone
 * (it began at y=803 at 390x800 when these sat above it). */
function decideNotesHtml() {
  /* Split by what was actually checked rather than by the confidence flag. The
   * old single "verified" total was accurate arithmetic on a field, and a
   * considerable overstatement of the evidence — see feeBasis above. */
  /* Counted straight off feeBasis, one bucket each, over COURSES alone.
   *
   * Both of those are corrections. The old totals mixed two record types —
   * 9 verified FUNDING_SOURCES were added into the published count while the
   * denominator added all 12 — and counted `unpublished` off a null fee rather
   * than off the basis, so the number reported did not match the basis of the
   * same name. Together with the unnamed fifth bucket that left 51 of 412
   * records unaccounted for in the sentence below. Funding provenance is a
   * separate claim about separate records and is now stated separately. */
  const feeBasisCounts = COURSES.reduce((acc, c) => {
    const b = feeBasis(c);
    acc[b] = (acc[b] || 0) + 1;
    return acc;
  }, {});
  const publishedCount = feeBasisCounts.published || 0;
  const derivedCount = feeBasisCounts.derived || 0;
  const illustrativeCount = feeBasisCounts.illustrative || 0;
  const unpublishedCount = feeBasisCounts.unpublished || 0;
  const unsourcedCount = feeBasisCounts.unsourced || 0;
  const totalCount = COURSES.length;
  const fundingVerified = FUNDING_SOURCES.filter((f) => f.data_confidence === 'verified').length;

  return `
      <div class="decide-notes">
        <div class="decide-notices-row">
        <div class="data-disclaimer">
          ${icon('alert')}
          <!-- This sentence used to end "no figure marked est. has been
               measured", and rendered the est. badge inline as an example.
               Both outlived the thing they described: the employment rates
               and salaries were removed rather than labelled, so the copy
               was pointing at a marker that no longer appears anywhere.

               It then claimed 274 of 371 records were "cross-checked against a
               named public source". An audit found that was true of 22. The
               rest were either worked out from a national fee rule or had no
               fee at all — including 52 that displayed a verification tick
               above the words "Not published". The three states are now named
               separately, because a learner about to commit two hundred
               thousand shillings should be told which one they are reading. -->
          <!-- Collapsed by default: this used to fill the whole first screen of
               Decide, so a learner who came for courses saw a methodology table
               and no course. The summary still states the claim that matters;
               the breakdown is one tap away and stays in the DOM. -->
          <details class="prov-block">
            <summary class="prov-lede"><strong>Where each fee comes from — all ${totalCount} of them.</strong>
              ${publishedCount + derivedCount} carry a published or worked-out fee; ${unpublishedCount} have none
              published. <span class="prov-more">See the breakdown</span></summary>
            <p class="text-sm mt-1 mb-1">Every course in the catalogue falls into exactly one of these five, and a test fails
              the build if they ever stop adding up.</p>
            <table class="prov-table">
              <caption class="visually-hidden">How the fee on each of the ${totalCount} courses was arrived at</caption>
              <tbody>
                <tr><td class="prov-n">${publishedCount}</td><th scope="row">Published by the college for that course</th>
                    <td class="prov-why">Read off the institution's own schedule.</td></tr>
                <tr><td class="prov-n">${derivedCount}</td><th scope="row">Worked out from a published rate</th>
                    <td class="prov-why">The consolidated Ksh 67,189 for public TVET, KMTC's national schedule, or a university's annual fee times the course length. The rate is real and sourced; the total was calculated, not quoted.</td></tr>
                <tr><td class="prov-n">${illustrativeCount}</td><th scope="row">Sourced, but not the college's price for this course</th>
                    <td class="prov-why">Marked <em>Illustrative</em> on the card, and the note says where the number came from.</td></tr>
                <tr><td class="prov-n">${unpublishedCount}</td><th scope="row">No fee published</th>
                    <td class="prov-why">The institution publishes none, and the card says so rather than showing a guess.</td></tr>
                <tr><td class="prov-n">${unsourcedCount}</td><th scope="row">Figure with no citation</th>
                    <td class="prov-why">Older records, marked <em>Fee not confirmed</em>. No new record may ship this way.</td></tr>
              </tbody>
              <tfoot>
                <tr><td class="prov-n">${totalCount}</td><th scope="row">Total</th><td class="prov-why">The whole catalogue.</td></tr>
              </tfoot>
            </table>
            <p class="prov-foot"><strong>You will not find an employment rate or a salary on a course here.</strong>
              Kenya does not publish graduate outcomes per course, so rather than print an estimate and
              label it, Njia prints nothing. Sourced pay ranges for the kind of work a cluster leads to
              appear with your Discover results. Separately, ${fundingVerified} of the
              ${FUNDING_SOURCES.length} funding sources have had their terms checked against a named
              public source. Confirm the fee with the institution before you decide — always, but
              especially on the three middle rows.</p>
          </details>
        </div>
        <div class="data-disclaimer data-disclaimer-open">
          <!-- Placed here rather than in the evidence layer on purpose: this is
               the one screen someone reaches when they are looking for a course
               and quietly assuming they are too old or scored too low to be
               here. The rule is the opposite of what most people assume. -->
          <span aria-hidden="true">↗</span>
          <span><strong>If you left school years ago, the door did not close.</strong> TVET placement takes <strong>any KCSE grade, A to E</strong>, from anyone who sat the exam <strong>from 2000 onward</strong> — not just this year's candidates. Intake runs continuously rather than in one annual window, across 251 public colleges, and you may hold up to 4 TVET choices alongside 6 degree choices in the same cycle. <span class="text-muted">KUCCPS 2026 placement cycle.</span></span>
        </div>
        </div>
        ${/* ONLINE LEARNING, PLACED WHERE THE COMPARISON HAPPENS.
             A reader weighing a Ksh 67,189 diploma against "I could just learn
             it free on Coursera" is making a real comparison and deserves the
             real answer: yes it is free, no it is not a Kenyan qualification,
             and the free programme with the best brand says outright it will
             not get you a job. Put anywhere else this reads as a tip; here it
             reads as the caveat it is. */''}
        <div class="decide-context-grid">
        ${typeof ONLINE_LEARNING !== 'undefined' ? `
        <details class="inline-detail mt-1">
          <summary>Could I just learn this free online instead? — Coursera, edX, Google, ALX</summary>
          <p class="text-secondary text-sm mb-1">${escapeHtml(ONLINE_LEARNING.headline)}</p>
          <p class="text-sm mb-1"><strong>The part that decides it.</strong> ${escapeHtml(ONLINE_LEARNING.theKnqfPoint)}</p>
          <ul class="mt-1 mb-1">
            ${ONLINE_LEARNING.platforms.map((pl) => `
              <li class="text-secondary text-sm mb-1">• <strong><a href="${escapeHtml(pl.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pl.name)} ↗</a></strong> — ${escapeHtml(pl.free)} <em>Catch:</em> ${escapeHtml(pl.catch)}</li>
            `).join('')}
          </ul>
          <p class="text-sm mb-1"><strong>How to use this.</strong> ${escapeHtml(ONLINE_LEARNING.howToUseThis)}</p>
          <p class="text-muted text-sm">${escapeHtml(ONLINE_LEARNING.source)}</p>
        </details>` : ''}
        ${typeof RESTRICTED_ENTRY_INSTITUTIONS !== 'undefined' ? `
        <details class="inline-detail mt-1">
          <summary>Kenya School of Government, the Defence College, the Intelligence University — why these are not listed</summary>
          <p class="text-secondary text-sm mb-1">${escapeHtml(RESTRICTED_ENTRY_INSTITUTIONS.intro)}</p>
          <ul class="mt-1 mb-1">
            ${RESTRICTED_ENTRY_INSTITUTIONS.institutions.map((i) => `
              <li class="text-secondary text-sm mb-1">• <strong>${escapeHtml(i.name)}</strong> — <em>${escapeHtml(i.status)}.</em> ${escapeHtml(i.why)}</li>
            `).join('')}
          </ul>
          <p class="text-sm mb-1"><strong>What to do instead.</strong> ${escapeHtml(RESTRICTED_ENTRY_INSTITUTIONS.whatToDoInstead)}</p>
          <p class="text-muted text-sm">${escapeHtml(RESTRICTED_ENTRY_INSTITUTIONS.source)}</p>
        </details>` : ''}
        </div>
      </div>
  `;
}

function renderDecidePage() {
  const el = document.getElementById('page-decide');
  if (!el) return;

  el.innerHTML = `
    <div class="module-hero">
      <p class="page-eyebrow">Module 03 · Decide</p>
      <h1 class="mb-1">Decide</h1>
      <p class="text-secondary mb-2">Every recommendation answers three questions: Do I qualify? Can I afford it? Will it lead to work I care about?</p>
    </div>
    <div class="odyssey-tabs" role="tablist" aria-label="Decide sections" onkeydown="handleTablistKeydown(event)">
      <button type="button" id="decide-tab-courses" class="odyssey-tab ${AppState.decideFilters.activeTab === 'courses' ? 'active' : ''}" role="tab" aria-selected="${AppState.decideFilters.activeTab === 'courses' ? 'true' : 'false'}" tabindex="${AppState.decideFilters.activeTab === 'courses' ? '0' : '-1'}" onclick="setDecideTab('courses')">${icon('grad-cap')}Courses</button>
      <button type="button" id="decide-tab-funding" class="odyssey-tab ${AppState.decideFilters.activeTab === 'funding' ? 'active' : ''}" role="tab" aria-selected="${AppState.decideFilters.activeTab === 'funding' ? 'true' : 'false'}" tabindex="${AppState.decideFilters.activeTab === 'funding' ? '0' : '-1'}" onclick="setDecideTab('funding')">${icon('coins')}Funding</button>
    </div>
    <div id="decide-tab-content" role="tabpanel" aria-labelledby="decide-tab-${AppState.decideFilters.activeTab || 'courses'}"></div>
  `;

  renderDecideTabContent();
}

function setDecideTab(tab) {
  AppState.decideFilters.activeTab = tab;
  saveState();
  const page = document.getElementById('page-decide');
  const tabs = page?.querySelectorAll('.odyssey-tabs [role="tab"]');
  const panel = document.getElementById('decide-tab-content');
  if (tabs && tabs.length && panel) {
    tabs.forEach((btn) => {
      const isSelected = btn.id === `decide-tab-${tab}`;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
    });
    panel.setAttribute('aria-labelledby', `decide-tab-${tab}`);
    renderDecideTabContent();
    return;
  }
  renderDecidePage();
}

function renderDecideTabContent() {
  const container = document.getElementById('decide-tab-content');
  if (!container) return;
  if (AppState.decideFilters.activeTab === 'courses') renderCourseMatcher(container);
  else renderFundingFinder(container);
  replayFadeIn(container);
}

/* ---------- Course Matcher ----------
 * scoreCourseMatch is deliberately pure (course + profile in, score out —
 * no AppState, no DOM) so `node --test tests/*.test.js` can exercise it directly.
 * It also returns a factor-by-factor breakdown that renderCourseCard shows
 * under "Why this match?", so the score is explainable, not an oracle. */
function scoreCourseMatch(course, profile) {
  const { hasResults, primary, secondary, grade, budgetMax, homeCounty, courseCounty } = profile;
  const tied = Array.isArray(profile.tied) ? profile.tied : [];
  const breakdown = [];
  let score = 40;
  if (hasResults) {
    if (tied.length > 1 && tied.includes(course.cluster)) {
      /* A draw: every tied cluster scores as the top one. Scoring the one that
         happened to be listed second at 72 would rank its courses below the
         other's for no reason the questionnaire can give. */
      score = 95;
      breakdown.push({ factor: 'Career fit', detail: `${CLUSTERS[course.cluster].short} is one of your joint top clusters — your Discovery result was a draw.`, effect: 'up' });
    } else if (course.cluster === primary) {
      score = 95;
      breakdown.push({ factor: 'Career fit', detail: `${CLUSTERS[course.cluster].short} is your primary cluster — the strongest signal in your Discovery results.`, effect: 'up' });
    } else if (course.cluster === secondary) {
      score = 72;
      breakdown.push({ factor: 'Career fit', detail: `${CLUSTERS[course.cluster].short} is your secondary cluster — a good, but not strongest, fit.`, effect: 'up' });
    } else {
      score = 35;
      breakdown.push({ factor: 'Career fit', detail: `${CLUSTERS[course.cluster].short} is outside your two matched clusters.`, effect: 'down' });
    }
  } else {
    breakdown.push({ factor: 'Career fit', detail: 'Complete Discover to personalise this — without your results every course starts from the same baseline.', effect: 'neutral' });
  }

  // Locality. The catalogue now reaches 45 counties, largely because KMTC
  // teaches the same programmes at campuses nationwide. That is the point of
  // the expansion, but it means an identical course exists in dozens of
  // places, and without this a student in Kisumu would see the Lodwar campus
  // ranked exactly level with the one down the road. Studying near home is
  // often the difference between affordable and impossible — relocation means
  // rent, transport and being away from family support.
  //
  // Applied only when a county is actually selected: with "All Counties" there
  // is no home location to measure against, and inventing one would be worse
  // than staying silent.
  if (homeCounty && courseCounty) {
    if (courseCounty === homeCounty) {
      score += 3;
      breakdown.push({ factor: 'Location', detail: `Taught in ${courseCounty} — no relocation, so no rent or transport on top of fees.`, effect: 'up' });
    } else {
      score -= 3;
      breakdown.push({ factor: 'Location', detail: `Taught in ${courseCounty}, away from ${homeCounty} — budget for accommodation and travel on top of the fee.`, effect: 'down' });
    }
    score = Math.max(0, Math.min(100, score));
  }

  const eligible = meetsGradeRequirement(grade, course.min_grade);
  const gradeUnconfirmed = grade == null && !!course.min_grade;
  if (!eligible) {
    score = Math.min(score, 20);
    breakdown.push({ factor: 'Grade eligibility', detail: `Requires ${course.min_grade}; your grade (${grade}) is below it — the score is capped until that changes.`, effect: 'down' });
  } else if (gradeUnconfirmed) {
    // meetsGradeRequirement() treats an unknown grade as "don't claim
    // ineligible", which is right — but the UI still needs to show the
    // difference between "confirmed eligible" and "eligibility unverified".
    breakdown.push({ factor: 'Grade eligibility', detail: `Requires ${course.min_grade} — set your grade in the filters to confirm you qualify.`, effect: 'neutral' });
  } else if (course.min_grade) {
    // For a degree, meeting the mean grade makes you eligible to *apply* — it
    // does not mean you will be placed. KUCCPS decides degree placement on
    // weighted cluster points across the four subjects that programme requires,
    // and the "cut-off" is whatever the last student placed last cycle scored.
    // Saying "your grade meets it" and stopping there reads as "you're in",
    // which is the single most consequential thing this app could get wrong.
    const detail = course.level === 'degree'
      ? `Requires ${course.min_grade} — your grade (${grade}) meets it, so you can apply. Degree placement is decided on weighted cluster points in the four subjects this course requires, not on mean grade alone.`
      : `Requires ${course.min_grade} — your grade (${grade}) meets it.`;
    breakdown.push({ factor: 'Grade eligibility', detail, effect: 'up' });
  } else {
    breakdown.push({ factor: 'Grade eligibility', detail: 'No minimum grade requirement.', effect: 'up' });
  }

  if (budgetMax != null) {
    /* The penalty scales with HOW FAR over budget, and is read from the same
     * feasibilitySignal the card renders, so the score and the badge cannot
     * drift apart.
     *
     * It used to be a flat -25 for any overage at all. That made a course
     * Ksh 10,000 above budget rank identically to one Ksh 810,000 above it —
     * measured, both scored 15 — which is precisely backwards for this
     * catalogue. Fees here run from free to over Ksh 800,000, and the whole
     * point of showing over-budget courses rather than hiding them is that
     * something slightly out of reach may be reachable with a bursary while
     * something ten times over is not. A flat penalty threw that distinction
     * away at the moment the ranking needed it.
     *
     * The curve starts at 8 for a near miss and caps at 40 once tuition is
     * double the budget — past that, "further out of reach" stops carrying
     * useful information. */
    const feas = feasibilitySignal(course, budgetMax);
    if (feas.level === 'unknown') {
      // Neither rewarded nor punished. Penalising an unpublished fee would
      // bury the cheapest institutions in the catalogue — county VTCs are
      // where a learner with no money actually goes — and treating it as
      // affordable would be a claim the data does not support.
      breakdown.push({
        factor: 'Budget',
        detail: 'This centre does not publish a fee — ask them directly before you count it in or out.',
        effect: 'neutral'
      });
    } else if (feas.level === 'within') {
      breakdown.push({ factor: 'Budget', detail: 'Tuition fits within your maximum budget.', effect: 'up' });
    } else {
      const penalty = Math.min(40, Math.round(8 + (feas.overBy / budgetMax) * 32));
      score = Math.max(0, score - penalty);
      // Formatted inline rather than through formatKes(). That helper lives in
      // app.js, and scoreCourseMatch is deliberately AppState- and
      // document-free so tests/scoring.test.js can load it into a bare vm
      // context with only the data files — see that file's header. Reaching
      // for the helper here broke every test in it at once.
      const gap = `Ksh ${feas.overBy.toLocaleString('en-KE')}`;
      breakdown.push({
        factor: 'Budget',
        detail: feas.level === 'stretch'
          ? `${gap} above your budget — a stretch, and the kind of gap a bursary can close.`
          : `${gap} above your budget — shown rather than hidden, but treat it as a long shot without funding.`,
        effect: 'down'
      });
    }
  }

  return { score: Math.round(score), eligible, gradeUnconfirmed, breakdown };
}

/* Tuition vs the user's stated budget as a three-state signal. "Stretch"
 * means within 25% over — visible as a reachable-with-funding option
 * rather than silently lumped in with far-out-of-reach courses. Pure, tested. */
function feasibilitySignal(course, budgetMax) {
  if (budgetMax == null) return null;
  // Some institutions genuinely do not publish a fee — county vocational
  // training centres mostly say "contact the admissions office". That is
  // recorded as a null rather than a guessed number, and it has to be its
  // own state: `null <= budgetMax` is true in JavaScript, so without this
  // line an unpublished fee would report as comfortably "within budget"
  // and earn the affordability bonus. Not knowing is not the same as cheap.
  if (course.total_fees_kes == null) return { level: 'unknown', overBy: 0 };
  if (course.total_fees_kes <= budgetMax) return { level: 'within', overBy: 0 };
  const overBy = course.total_fees_kes - budgetMax;
  return course.total_fees_kes <= budgetMax * 1.25
    ? { level: 'stretch', overBy }
    : { level: 'over', overBy };
}

/* Fee comparator that sends unpublished fees to the end of the list in BOTH
 * directions. Subtracting a null yields NaN, and a NaN comparator makes
 * Array.prototype.sort's result implementation-defined — the unpublished
 * rows would have landed in arbitrary positions rather than obviously last. */
function byFee(a, b, dir) {
  if (a.total_fees_kes == null && b.total_fees_kes == null) return 0;
  if (a.total_fees_kes == null) return 1;
  if (b.total_fees_kes == null) return -1;
  return dir === 'asc'
    ? a.total_fees_kes - b.total_fees_kes
    : b.total_fees_kes - a.total_fees_kes;
}

/* How many months of the median graduate salary the tuition costs. A blunt
 * but honest return signal: a 12-month certificate that costs two months of
 * pay is a different proposition from a degree that costs fourteen. Pure.
 *
 * Retained because it is the correct arithmetic and it is unit-tested, but
 * nothing in the catalogue feeds it any more: every median_salary_kes was
 * invented and is now null, so this returns null for every real course. No
 * caller renders it. If per-course salary data is ever published and sourced,
 * this is ready; until then it is a function waiting for evidence. */
/* INTAKE MONTHS ARE THE ONE CLAIM ON THIS CARD WITH NO PROVENANCE.
 *
 * Every other figure here is sourced or explicitly absent: a fee names its
 * basis, an entry grade names the institution that publishes it, a placement
 * window in PLACEMENT_CALENDAR carries `source` and `verified` because a date
 * was once wrong by seven weeks and the panel read as authoritative anyway.
 *
 * intake_months got none of that. All 680 records carry it, 364 of them the
 * same ["January","May","September"] triplet, and NOT ONE has an intake source
 * or verification field. Twelve distinct patterns across the catalogue is the
 * shape of a TVET intake cycle rather than a set of published calendars -
 * exactly what "closes 2026-09-30" was to a September intake.
 *
 * It errs in the exclusionary direction too. Quote a fee high and the reader is
 * prepared; tell them a college takes a May intake when it only takes
 * September and they arrive at a door that will not open, having lost a year.
 * That is the eligibility direction, where this project under-claims.
 *
 * Sourcing 680 records is not available: the yield floor established across a
 * dozen counties is that institutional calendars live in PDFs on egress-blocked
 * hosts. So the honest move is the one this file already takes when research
 * fails - stop stating it as fact. The card says "confirm with the
 * institution", which costs the reader a phone call they should make anyway and
 * costs them a year if they do not. Guarded in tests/provenance.test.js, so the
 * caveat cannot quietly go while the provenance is still missing. */
/* AN INDICATIVE TIER RATE, FOR THE RECORD THAT HAS NO FEE OF ITS OWN.
 *
 * 348 records carry no tuition figure, and "nothing" is a poor answer to a
 * learner who needs to know roughly what a year costs. The maintainer's rule
 * applies: available verifiable information beats no information.
 *
 * What this is NOT is a per-course figure. Inventing one is the placeholder
 * trap - Ksh 420,000 on twelve unrelated degrees - and splitting a published
 * range is the midpoint rule this file forbids. So NOTHING IS WRITTEN INTO THE
 * CATALOGUE: total_fees_kes stays null, the fee basis stays `unpublished`, and
 * the five-way partition is untouched. This is a benchmark computed at render
 * time from the SOURCED siblings at the same ownership and level, shown beside the
 * absence and labelled as a typical figure rather than as this course's price.
 *
 * Two exclusions, both deliberate:
 *
 *   - DEGREES NEVER GET ONE. Kenya retired the Differentiated Unit Cost in May
 *     2023 for the means-tested SCFM, so what a student pays depends on their
 *     assessed band. A median of the eleven sourced public degrees would be a
 *     confident number that is wrong for almost every reader, which is worse
 *     than silence.
 *   - A THIN BASE NEVER GETS ONE. Private diploma has exactly one sourced fee;
 *     a "typical" drawn from n=1 is a single institution's price wearing the
 *     word typical. The floor is 20 sourced siblings, which leaves public
 *     artisan, certificate and diploma - where a real national rate sits
 *     underneath the median - and excludes every private tier, none of which
 *     has enough.
 *
 * Named "tier" rather than the obvious word, because a guard in
 * tests/provenance.test.js forbids that word appearing in this file at all:
 * Decide must never gate the catalogue on an unsourced CBE mapping, and the
 * cheapest way to keep that true is to keep the vocabulary out.
 *
 * Median rather than mean, because one 720,000 outlier should not drag a figure
 * a learner budgets against. */
const TIER_BENCHMARK_MIN_SAMPLE = 20;

/* Built once, not per card. The first version filtered all 683 courses and ran
   an INSTITUTIONS.find inside the predicate for EVERY card rendered - roughly
   116,000 operations per card, on a grid that can draw hundreds, on the cheap
   Android phones this project designs for. The medians do not change between
   cards, so they are computed once on first use. */
let TIER_MEDIANS = null;
function tierMedians() {
  if (TIER_MEDIANS) return TIER_MEDIANS;
  const owner = new Map(INSTITUTIONS.map((i) => [i.id, i.ownership]));
  const buckets = new Map();
  for (const c of COURSES) {
    if (c.total_fees_kes == null) continue;
    const key = `${owner.get(c.institution_id)}|${c.level}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(c.total_fees_kes);
  }
  TIER_MEDIANS = new Map();
  for (const [key, list] of buckets) {
    if (list.length < TIER_BENCHMARK_MIN_SAMPLE) continue;
    list.sort((a, b) => a - b);
    TIER_MEDIANS.set(key, { median: list[Math.floor(list.length / 2)], sample: list.length });
  }
  return TIER_MEDIANS;
}

/* A COUNTY VTC IS NOT A KUCCPS-PLACED TVET COLLEGE, AND THE DIFFERENCE IS AN
 * ORDER OF MAGNITUDE.
 *
 * The consolidated public-TVET fee of Ksh 67,189 a year governs colleges a
 * learner is PLACED into by KUCCPS. County vocational training centres set
 * their own, far lower, county-funded charges. The first version of
 * feeGuidance() keyed on fee_regime alone and told a Maralal VTC reader the
 * consolidated rate governed their artisan course - overstating it many times
 * over, to the readers with the least room, which is the exclusionary
 * direction this project refuses.
 *
 * The card already had this test inline. It is one function now because two
 * copies of a predicate are two things free to disagree, which this repository
 * has already been bitten by in a pair of print guards. */
/* REGULATORY STATUS, DERIVED AND NEVER STORED PER COURSE.
 * The KNBS TVET census (November 2026) found 530 of 4,679 training
 * institutions neither registered nor licensed, and a TVETA audit found 38% of
 * registered institutions holding an expired licence. A card must not imply a
 * licence it has not checked, and must not hide a real college either: so the
 * status is a labelled line, never a filter. Public and chartered bodies rest
 * on a statute or a CUE charter; a private college is "checked" only when its
 * record carries a TVETA licence number. Everything else is told to confirm on
 * the register before paying. */
function regulatoryStatus(institution) {
  if (!institution) return null;
  if (institution.regulatory_dispute) return { kind: 'dispute', text: institution.regulatory_dispute };
  if (institution.tveta_licence) return { kind: 'licence', licence: institution.tveta_licence };
  const acc = institution.accreditation || '';
  if (institution.type === 'university') {
    return /cue chartered|chartered/i.test(acc) ? { kind: 'chartered' } : { kind: 'unchecked' };
  }
  if (institution.ownership === 'public') return { kind: 'statutory' };
  if (/TVETA\/(PUBLIC|PRIVATE)\/[A-Z]+\/\d+/.test(acc) && !/reported|aggregator/i.test(acc)) return { kind: 'licence' };
  return { kind: 'unchecked' };
}

/* HAND-OFF TO JIPANGE, CARRYING THE FIGURE.
 * Njia says what a course costs; JiPange, the sister tool, plans how a household
 * finds it. Its savings-goal calculator reads ?target= from the address and
 * opens pre-filled (lib/share-link.ts in that repository), so a parent lands on
 * their own number instead of a blank form. Only the course's PUBLIC fee goes
 * in the link: nothing the reader typed, no ids, no campaign tags. Shown only
 * where the card shows a fee, because a link with no figure is the plain
 * sister-tool link the funding panel already carries. */
/* 27 Nov 2026, the same day: two corrections.
 *
 * WHERE IT LANDS. The link now opens JiPange's EDUCATION PLANNER, which is the
 * tool for a fee bill (it inflates the figure to the year it falls due and can
 * hold several children), rather than the general savings-goal calculator.
 * Contract: `amount` = tuition in KES, integer; `years` = years until fees
 * start (1 = next intake, editable there); `from=njia`, a fixed string that
 * only makes the planner label the figure as carried over and tell the reader
 * to check it against the fee letter. It is never echoed onto the page.
 *
 * WHICH FEES TRAVEL. Only a fee Njia vouches for: observed (`published`) or
 * calculated from a published rate (`derived`). 104 cards show an ILLUSTRATIVE
 * figure; the card labels it, but a link strips the label off, and the parent
 * would plan around a number this site says it cannot source. Those cards get
 * no hand-off, the same as a card with no fee. */
const JIPANGE_HANDOFF_BASES = new Set(['published', 'derived']);

function jipangeHandoff(course) {
  const fee = course && course.total_fees_kes;
  if (!(typeof fee === 'number' && isFinite(fee) && fee > 0)) return '';
  if (!JIPANGE_HANDOFF_BASES.has(feeBasis(course))) return '';
  const url = `https://jipangefinance.org/planners/education?amount=${Math.round(fee)}&years=1&from=njia`;
  return `<p class="text-sm mb-2"><a href="${url}" target="_blank" rel="noopener noreferrer">Plan saving for this fee in JiPange<span aria-hidden="true"> \u2197</span></a> <span class="text-muted">(free sister tool — opens with this tuition only; adjust for bursaries &amp; upkeep there)</span></p>`;
}

function regulatoryLine(institution) {
  const st = regulatoryStatus(institution);
  if (!st) return '';
  if (st.kind === 'dispute') return `<p class="text-sm mb-2"><strong>Regulatory status in dispute.</strong> ${escapeHtml(st.text)} Check the current position with TVETA before you pay.</p>`;
  if (st.kind === 'unchecked') {
    const acc = institution.accreditation || '';
    const reg = institution.type === 'university'
      ? 'the Commission for University Education list at cue.or.ke'
      : /KCAA|civil aviation/i.test(acc)
        ? 'the Kenya Civil Aviation Authority list of approved training organisations'
        : /nursing council/i.test(acc)
          ? 'the Nursing Council of Kenya and the TVETA register at tveta.go.ke'
          : 'the TVETA register at tveta.go.ke';
    return `<p class="text-muted text-sm mb-2"><strong>Licence not checked by Njia.</strong> Confirm this institution, and this programme, on ${reg} before you pay anything. A 2026 national census found about one training institution in nine operating without a licence, and many more on an expired one.</p>`;
  }
  if (st.kind === 'licence' && st.licence) {
    const l = st.licence;
    const today = (typeof NJIA_TODAY === 'string' ? NJIA_TODAY : new Date().toISOString().slice(0, 10));
    const fmt = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    const soon = new Date(Date.parse(l.expires) - 90 * 864e5).toISOString().slice(0, 10);
    if (l.expires < today) {
      return `<p class="text-sm mb-2"><strong>TVETA licence shown as expired.</strong> The TVETA register lists ${escapeHtml(l.number)} with an expiry date of ${fmt(l.expires)}, which has passed (Njia read it on ${fmt(l.checked)}). It may have been renewed since; confirm on tveta.go.ke before you pay.</p>`;
    }
    const due = today >= soon ? ' It is due for renewal soon, so check it is still current before you pay.' : '';
    return `<p class="text-muted text-sm mb-2"><strong>TVETA licence checked.</strong> Registered and licensed, ${escapeHtml(l.number)}, valid to ${fmt(l.expires)} on the TVETA register (read by Njia ${fmt(l.checked)}).${due} This licenses the college; ask whether this programme is accredited too.</p>`;
  }
  return '';
}

function isVocationalCentre(institution) {
  if (!institution || institution.type !== 'tvet') return false;
  const text = `${institution.name} ${institution.accreditation || ''}`;
  /* "Technical and Vocational College" contains the word vocational and is NOT
     one of these: a TVC is a KUCCPS-listed college on the consolidated rate.
     The loose test that preceded this one put county-VTC advice - ring them,
     mind the NITA trade test - onto Ebukanga and Kakrao, which run 36
     KUCCPS-listed programmes between them. Match the institution KIND, not a
     word that appears in both names. */
  if (/technical and vocational|\bTVC\b/i.test(text)) return false;
  return /vocational training (centre|center)|village polytechnic|\bVTC\b/i.test(text);
}

/* A FEE-LESS CARD STILL OWES THE READER SOMETHING CHECKABLE.
 *
 * "Not shown" is the honest answer about this course's price and a poor answer
 * to the question behind it, which is what a learner should budget. Where a
 * PUBLISHED national instrument governs what they will be asked for, the card
 * names it and gives its figures, so a reader can work out their own number
 * instead of being told there is nothing to know.
 *
 * Nothing here is written into the catalogue: total_fees_kes stays null, the
 * fee basis does not move, and the five-way partition is untouched. Every
 * figure comes from a constant in data/funding.js carrying its own source,
 * never restated here - a second copy is a second thing free to drift, which
 * this project has had to stop three times. */
/* The fee guidance is a national-system explainer (the SCFM bands, the HELB-only
 * rule at KMTC, the questions that turn a quoted rate into a price): the same
 * paragraph on every card of its kind, and on a course with no fee it ran to a
 * quarter of the card. The absence statement and anything specific to this
 * course stay visible; this is offered on demand under its own headline, so
 * the card is shorter without the fact being any further away than one tap. */
function collapseFeeGuidance(html) {
  if (!html) return '';
  const m = html.match(/^\s*<p class="text-sm mb-2"><strong>([^<]+)<\/strong>([\s\S]*)$/);
  if (!m) return html;
  return `<details class="fee-help"><summary>${m[1].replace(/\.\s*$/, '')}</summary><p class="text-sm mb-2">${m[2]}</details>`;
}

/* Which reported fee-schedule cluster a public-university programme falls in,
   matched on its name. Teaching awards are left out: no consistent reading
   for the education cluster was found. */
function scfmCluster(course) {
  if (typeof SCFM_FEE_CLUSTERS_2025 === 'undefined' || course.level !== 'degree') return null;
  const name = course.name || '';
  /* Only the two education groups the schedule names - arts and science - get a
     range; every other education award stays without one. */
  if (/\beducation\b/i.test(name) && !/education \(?(arts|science)|special needs education/i.test(name)) return null;
  for (const c of SCFM_FEE_CLUSTERS_2025.clusters) {
    if (c.exclude && new RegExp(c.exclude, 'i').test(name)) continue;
    if (new RegExp(c.match, 'i').test(name)) return c;
  }
  return null;
}

function feeGuidance(course, institution) {
  if (course.total_fees_kes != null) return '';
  /* The card's own VTC branch already gives the right advice for these, and the
     consolidated rate would be wrong for them by an order of magnitude. */
  if (isVocationalCentre(institution)) return '';
  const regime = institution && institution.fee_regime;
  const scfm = typeof SCFM_HOUSEHOLD_SHARE !== 'undefined' ? SCFM_HOUSEHOLD_SHARE : null;

  if (regime === 'public_university' && scfm) {
    const cluster = scfmCluster(course);
    const sched = cluster
      ? ` Under the national fee schedule in force from ${escapeHtml(SCFM_FEE_CLUSTERS_2025.effective)}, programmes in the
        <em>${escapeHtml(cluster.name)}</em> group are reported at ${escapeHtml(cluster.range)}. Where you fall depends
        on your funding assessment, so this is a range rather than this course's price; Njia placed the programme
        in that group from its name, and a university may add other charges, so confirm on its portal.`
      : '';
    return `<p class="text-sm mb-2"><strong>What you would actually be asked for.</strong>
      ${escapeHtml(scfm.reading)}${sched} <a href="/help/#scfm" onclick="if(typeof openHelpSection==='function'){openHelpSection('scfm');return false}">How the bands work</a>.</p>`;
  }
  if (regime === 'private_own_rate' && scfm) {
    const y1 = typeof KUCCPS_YEAR1_COST !== 'undefined' ? KUCCPS_YEAR1_COST.byCourse[course.id] : null;
    const y1line = y1
      ? `<p class="text-sm mb-2"><strong>KUCCPS lists a first-year cost of <span class="num">${formatKes(y1.kes)}</span></strong>
      for this programme at this university${y1.once ? ' (read once)' : ''}. That is Year 1 only, the list is not dated to
      the current intake, and later years can differ, so it is not shown as the course total. Source:
      ${escapeHtml(KUCCPS_YEAR1_COST.source)}.</p>`
      : '';
    return `${y1line}<p class="text-sm mb-2"><strong>Before you compare this with a public university.</strong>
      ${escapeHtml(scfm.privateExclusion)} Ask the admissions office for the published structure for
      <em>this named award</em>, and whether the figure quoted is per semester, per trimester or per year.</p>`;
  }
  if (regime === 'tvet_consolidated' && typeof PUBLIC_TVET_CAPITATION !== 'undefined') {
    const cap = PUBLIC_TVET_CAPITATION;
    return `<p class="text-sm mb-2"><strong>The published rate that governs this course.</strong>
      The government's consolidated public-TVET fee is
      <strong class="num">${formatKes(cap.consolidatedAnnualFeeKes)}</strong> a year.
      ${escapeHtml(cap.reading)}</p>`;
  }
  return `<p class="text-sm mb-2"><strong>What to ask for.</strong> This institution sets its own rate
    and no national instrument governs it, so there is a figure and Njia could not read it. Ask for the
    published fee structure for <em>this named award</em>, whether it is per semester, per trimester or
    per year, and how many of those the course runs &mdash; a rate without a period is not a price.</p>`;
}

function tierBenchmark(course, institution) {
  if (!institution || course.total_fees_kes != null) return null;
  if (course.level === 'degree') return null;
  /* A COUNTY VTC GETS NO BENCHMARK, FOR THE SAME REASON IT GETS NO GUIDANCE.
   *
   * feeGuidance() already refuses to tell a county vocational training centre
   * that the consolidated Ksh 67,189 rate governs its course: vocational
   * training is a devolved function, each county sets the fees chargeable in
   * its own VTCs, and a county charge is far lower. That ruling was applied
   * where the bug was noticed and NOT here - so when the five Kitale and
   * Maralal records finally lost their wrongly derived 67,189, this function
   * stood ready to hand the same cards the median of every sourced public
   * certificate instead: Ksh 160,200, more than double the figure just
   * withdrawn, labelled as typical.
   *
   * That is the third time a ruling written at one site has failed to reach
   * the others. The siblings here are polytechnics on the national rate and
   * KMTC on its own national schedule; a county VTC is neither, so the median
   * is not its tier in any sense the reader would recognise. */
  if (isVocationalCentre(institution)) return null;
  return tierMedians().get(`${institution.ownership}|${course.level}`) || null;
}

/* THE CARD MUST NOT ASSERT A KIND OF ABSENCE THE RECORD DOES NOT CLAIM.
 *
 * The first version opened every benchmark with "This institution publishes no
 * fee for this course." For 26 of the 133 records that is FALSE: their own note
 * says the fee could not be verified, which is a different claim - the schedule
 * exists and Njia could not read it. This catalogue's whole absence rule is that
 * a missing fee must say WHICH KIND it is, and the card was overriding the
 * record to say the more flattering one. Read the note, do not assert. */
function absencePhrase(course) {
  const note = course.verification_note || '';
  if (/publishes no fee|does not publish/i.test(note)) {
    return 'This institution publishes no fee for this course.';
  }
  if (/could not be verified|not reachable/i.test(note)) {
    return 'Njia could not verify a fee for this course.';
  }
  return 'No fee is recorded for this course.';
}

/* A DURATION CAN BE ABSENT, AND THE RECORD STILL BELONGS TO THE READER.
 *
 * Every record carried a duration until Ebukanga's Artisan in General Fitting:
 * the course is named in the college's published artisan list, the tier and
 * entry are known, and no reachable source states how long it runs. The first
 * instinct was to leave the record out entirely - which would mean a learner in
 * Vihiga never sees a course that verifiably exists, because one field of it is
 * unknown.
 *
 * That is the wrong trade, and this project already made the right one for
 * fees: Sagana's courses ship with a null fee and a note saying why, rather
 * than being withheld. Available verifiable information beats no information;
 * the rule was always that a FIGURE is sourced or absent, never that a record
 * is all-or-nothing. So an unknown duration renders as what it is, and anything
 * derived from it - the monthly estimate, the cost of attendance - does not
 * render for that course rather than printing NaN. */
function durationLabel(course) {
  return course.duration_months == null ? 'Not published' : `${course.duration_months} mo`;
}

function paybackMonths(course) {
  if (!course.median_salary_kes || !course.total_fees_kes) return null;
  return Math.round((course.total_fees_kes / course.median_salary_kes) * 10) / 10;
}

/* The same signal, standing on sourced ground.
 *
 * Every per-course employment_rate and median_salary_kes in this catalogue was
 * illustrative — not one had been measured, because Kenya publishes no
 * per-course graduate outcomes. Marking them "(est.)" qualified each number
 * while leaving the *differences* between them intact, and the differences
 * were the fabrication: a learner reading 88% against 45% takes that as a
 * reason to choose, and there was nothing underneath it.
 *
 * ENTRY_PAY is different in kind. It is sourced — TSC CBA scales, published
 * artisan day rates — and each band is a range attached to a named role and
 * employer type rather than a point estimate per course.
 *
 * The course card deliberately shows NO pay figure at all, and arriving there
 * took two wrong turns worth recording, because both looked like fixes.
 *
 * The first replaced the per-course salary with the cluster's lowest-floor
 * ENTRY_PAY band, on the reasoning that the conservative end is the honest one
 * to plan against. It printed "entry pay for Nurse (KRCHN diploma), private
 * hospital" underneath a Diploma in Counselling Psychology — a real, sourced,
 * correctly-cited figure attached to a job the course does not lead to.
 * Swapping a fabricated number for an accurate but mislabelled one is not an
 * improvement.
 *
 * The second widened it to a cluster span, low floor to high ceiling, with the
 * roles named as examples. That produced "entry pay ... Ksh 20,000–70,000" for
 * carer, where the 70,000 comes from a band whose own note reads "around five
 * years in". The bands are not commensurable: some are entry level, one is
 * mid-career, and the cluster tags are coarse enough that numbers and creator
 * both resolve to freelance digital work. Averaging them into a range strips
 * the very caveats that make each one true.
 *
 * ENTRY_PAY is already presented properly on the results screen, one band at a
 * time, each with its role and its note intact — which is the only form in
 * which it is honest. A course card cannot summarise it without lying, so it
 * does not try. Tuition is on the card and is verified; what that tuition buys
 * is a question the evidence layer answers in its own words. */

function computeCourseMatch(course) {
  const results = AppState.questionnaire.results;
  return scoreCourseMatch(course, {
    hasResults: !!results,
    primary: results?.primary,
    secondary: results?.secondary,
    tied: Array.isArray(results?.tiedWithPrimary) ? results.tiedWithPrimary : [],
    grade: getEffectiveGrade(),
    budgetMax: AppState.decideFilters.budgetMax,
    // Only meaningful once a county is chosen. Left null for "All Counties",
    // where there is no home location to rank against.
    homeCounty: AppState.decideFilters.county !== 'all' ? AppState.decideFilters.county : null,
    courseCounty: institutionById(course.institution_id)?.county || null
  });
}

/* Open by default only where the filters have room to stay open: the
 * 1100px rail. On a phone they start folded behind one "Filters" row, and
 * whatever the reader last chose is kept until the page is reloaded. */
let decideFiltersOpenState = null;
function decideFiltersOpen() {
  if (typeof matchMedia === 'function' && matchMedia('(min-width: 1100px)').matches) return true;
  return decideFiltersOpenState === true;
}
function rememberDecideFiltersOpen(open) { decideFiltersOpenState = !!open; }

const DECIDE_MODE_LABELS = { any: 'Any Schedule', full_time: 'Full-Time', evening: 'Evening', weekend: 'Weekend', online: 'Online' };
const DECIDE_OWNERSHIP_LABELS = { public: 'Public only', private: 'Private only' };

function countActiveDecideFilters() {
  const f = AppState.decideFilters;
  const ownership = f.ownership || 'all';
  const grade = getEffectiveGrade();
  const hasQuery = !!(f.query && f.query.trim());
  return [f.cluster !== 'all', f.level !== 'all', f.mode !== 'any', ownership !== 'all',
    f.county !== 'all', f.budgetMax != null, !!grade, hasQuery, !!(grade && f.eligibleOnly)].filter(Boolean).length;
}

function decideFilterPredicates() {
  const f = AppState.decideFilters;
  const ownership = f.ownership || 'all';
  const grade = getEffectiveGrade();
  const q = (f.query || '').trim().toLowerCase();
  return {
    f,
    ownership,
    matchesCluster: (c) => f.cluster === 'all' || c.cluster === f.cluster,
    matchesMode: (c) => f.mode === 'any' || c.mode === f.mode,
    matchesLevel: (c) => f.level === 'all' || c.level === f.level,
    matchesCounty: (c) => f.county === 'all' || institutionById(c.institution_id)?.county === f.county,
    matchesSaved: (c) => !f.savedOnly || AppState.savedCourses.includes(c.id),
    matchesOwnership: (c) => ownership === 'all' || institutionById(c.institution_id)?.ownership === ownership,
    matchesEligible: (c) => !f.eligibleOnly || !grade || meetsGradeRequirement(grade, c.min_grade),
    matchesQuery: (c) => {
      if (!q) return true;
      const inst = institutionById(c.institution_id);
      const hay = `${c.name} ${inst?.name || ''} ${inst?.county || ''} ${inst?.location || ''} ${(c.career_paths || []).join(' ')}`.toLowerCase();
      return hay.includes(q);
    }
  };
}

function renderActiveFilterChipsHtml() {
  const f = AppState.decideFilters;
  const ownership = f.ownership || 'all';
  const grade = getEffectiveGrade();
  const chips = [];
  if (f.query && f.query.trim()) chips.push({ label: `Search: "${f.query.trim()}"`, action: "removeDecideFilter('query')" });
  if (f.savedOnly) chips.push({ label: 'Saved only', action: 'toggleDecideSavedOnly()' });
  if (grade && f.eligibleOnly) chips.push({ label: 'Eligible only', action: 'toggleDecideEligibleOnly()' });
  if (f.cluster !== 'all' && CLUSTERS[f.cluster]) chips.push({ label: CLUSTERS[f.cluster].short, action: "removeDecideFilter('cluster')" });
  if (f.level !== 'all') chips.push({ label: LEVEL_LABELS[f.level] || f.level, action: "removeDecideFilter('level')" });
  if (f.mode !== 'any') chips.push({ label: DECIDE_MODE_LABELS[f.mode] || f.mode, action: "removeDecideFilter('mode')" });
  if (ownership !== 'all') chips.push({ label: DECIDE_OWNERSHIP_LABELS[ownership] || ownership, action: "removeDecideFilter('ownership')" });
  if (f.county !== 'all') chips.push({ label: f.county, action: "removeDecideFilter('county')" });
  if (f.budgetMax != null) chips.push({ label: `Max ${formatKes(f.budgetMax)}`, action: "removeDecideFilter('budgetMax')" });
  if (grade) chips.push({ label: `Grade ${grade}`, action: "removeDecideFilter('grade')" });
  if (!chips.length) return '';
  return `
    <div class="active-filters-bar" role="region" aria-label="Active filters">
      ${chips.map((ch) => `<button type="button" class="active-filter-chip" onclick="${ch.action}" aria-label="Remove ${escapeHtml(ch.label)} filter">${escapeHtml(ch.label)} <span aria-hidden="true">×</span></button>`).join('')}
      <button type="button" class="active-filter-clear" onclick="clearDecideFilters()">Reset filters</button>
    </div>
  `;
}

const DECIDE_BUDGET_MAX = 2100000;

function validSavedCourses() {
  if (!Array.isArray(AppState.savedCourses)) return [];
  return AppState.savedCourses.map((id) => COURSES.find((c) => c.id === id)).filter(Boolean);
}

function buildDecideResultsHtml() {
  const { f, ownership, matchesCluster, matchesMode, matchesLevel, matchesCounty, matchesOwnership } = decideFilterPredicates();
  const grade = getEffectiveGrade();

  const filtered = currentDecideResults();
  const gradeOpenPct = grade && filtered.length
    ? Math.round((filtered.filter(({ match }) => match.eligible).length / filtered.length) * 100)
    : null;

  // Smarter empty state: name whichever filter is actually the blocker.
  let emptyMessage = 'Try clearing the search, cluster, level, mode, ownership or county filter.';
  if (filtered.length === 0 && f.savedOnly) {
    emptyMessage = validSavedCourses().length === 0
      ? 'You haven\'t saved any courses yet — browse below and tap ☆ Save on ones you like.'
      : 'None of your saved courses match your other filters — clear a filter to see them.';
  } else if (filtered.length === 0 && f.query && f.query.trim()) {
    emptyMessage = `No listed courses match "${f.query.trim()}" with your current filters — try a broader keyword or reset filters.`;
  } else if (filtered.length === 0 && f.eligibleOnly && grade) {
    emptyMessage = `No courses matching your current filters are open at grade ${grade} — turn off "Eligible only" or try a different level.`;
  } else if (filtered.length === 0) {
    const countyOnlyBlocks = f.county !== 'all'
      && COURSES.some((c) => matchesCluster(c) && matchesMode(c) && matchesLevel(c) && matchesOwnership(c) && !matchesCounty(c));
    const clusterOnlyBlocks = f.cluster !== 'all'
      && COURSES.some((c) => matchesCounty(c) && matchesMode(c) && matchesLevel(c) && matchesOwnership(c) && !matchesCluster(c));
    const levelOnlyBlocks = f.level !== 'all'
      && COURSES.some((c) => matchesCluster(c) && matchesMode(c) && matchesCounty(c) && matchesOwnership(c) && !matchesLevel(c));
    const modeOnlyBlocks = f.mode !== 'any'
      && COURSES.some((c) => matchesCluster(c) && matchesLevel(c) && matchesCounty(c) && matchesOwnership(c) && !matchesMode(c));
    const ownershipOnlyBlocks = ownership !== 'all'
      && COURSES.some((c) => matchesCluster(c) && matchesLevel(c) && matchesCounty(c) && matchesMode(c) && !matchesOwnership(c));
    const blockers = [countyOnlyBlocks, clusterOnlyBlocks, levelOnlyBlocks, modeOnlyBlocks, ownershipOnlyBlocks].filter(Boolean).length;
    if (blockers === 1) {
      if (countyOnlyBlocks) emptyMessage = 'Matching courses exist in other counties — try "All Counties" or a different one.';
      else if (clusterOnlyBlocks) emptyMessage = 'No courses in this cluster match your other filters — try "All Clusters".';
      else if (levelOnlyBlocks) emptyMessage = 'No courses at this level match your other filters — try "All Levels".';
      else if (modeOnlyBlocks) emptyMessage = 'No courses at this learning mode match your other filters — try "Any Schedule".';
      else if (ownershipOnlyBlocks) emptyMessage = `No ${ownership} courses match your other filters — try "Public & private".`;
    }
  }

  const visible = f.visibleCount || DECIDE_PAGE_SIZE;
  return `
    ${decideNotesHtml()}
    ${renderActiveFilterChipsHtml()}
    <p class="decide-count"><strong class="num">${filtered.length}</strong> of <span class="num">${COURSES.length}</span> places to apply match your filters${gradeOpenPct != null ? ` · your grade opens <strong class="num">${gradeOpenPct}%</strong> of them` : ''}</p>
    ${/* WHEN A COUNTY LOOKS EMPTY, SAY WHOSE FAULT THAT IS.
         *
         * An audit of cluster spread found 28 counties where a learner sees
         * exactly one kind of work — and in 24 of them that is a single KMTC
         * campus offering two health courses. A reader in Turkana filtering to
         * their county gets two nursing results and reasonably concludes there
         * is nothing for them at home.
         *
         * That conclusion is wrong, and Njia was causing it. TVETA registers
         * public colleges in every county and this very page tells readers
         * placement runs across 251 of them. Njia lists a fraction. The honest
         * move is not to pad the catalogue with programme lists nobody has
         * verified — that is how the Ksh 420,000 placeholder happened — but to
         * put the limit on screen where the empty result is, and point at the
         * two registries that hold what Njia does not. */''}
    ${countyThinnessNotice()}
    ${filtered.length === 0
      ? emptyState('search', 'No matching courses', emptyMessage, 'Reset filters', 'clearDecideFilters()')
      : `<p class="decide-caveat text-muted text-sm">Cost-of-attendance totals below are illustrative and vary by town — plan against them, don't rely on them. <span class="decide-caveat-grade">*A listed grade is a preliminary screen, not a placement offer. Confirm programme requirements, current cutoffs and availability with KUCCPS or the institution. Funding requires a separate application.</span></p>
         <div class="results-grid">${filtered.slice(0, visible).map(({ course, match }) => renderCourseCard(course, match)).join('')}</div>
         ${filtered.length > visible
           ? `<div class="results-more"><button type="button" class="btn btn-secondary" onclick="showMoreCourses()">Show ${Math.min(DECIDE_PAGE_SIZE, filtered.length - visible)} more · ${filtered.length - visible} remaining</button></div>`
           : ''}`
    }
  `;
}

function updateDecideResults(syncRailControls = false) {
  const region = document.getElementById('decide-results-region');
  if (!region) { renderDecideTabContent(); return; }
  const f = AppState.decideFilters;
  const grade = getEffectiveGrade();
  const activeCount = countActiveDecideFilters();
  const countBadge = document.querySelector('[data-filters-count]');
  if (countBadge) countBadge.textContent = activeCount ? ` (${activeCount} set)` : '';
  const clearBtn = document.querySelector('[data-clear-rail-btn]');
  if (clearBtn) clearBtn.hidden = activeCount === 0 && !f.savedOnly;
  const savedChip = document.querySelector('[data-saved-chip]');
  if (savedChip) savedChip.classList.toggle('active', !!f.savedOnly);
  const eligRow = document.querySelector('[data-eligible-row]');
  if (eligRow) eligRow.hidden = !grade;
  const eligChip = document.querySelector('[data-eligible-chip]');
  if (eligChip) {
    eligChip.classList.toggle('active', !!(grade && f.eligibleOnly));
    eligChip.setAttribute('aria-pressed', String(!!(grade && f.eligibleOnly)));
  }
  const budgetLabel = document.querySelector('[data-budget-label]');
  if (budgetLabel) budgetLabel.textContent = f.budgetMax != null ? formatKes(f.budgetMax) : 'No limit';
  const sortNote = document.querySelector('[data-sort-note]');
  if (sortNote) sortNote.hidden = !((f.sortBy || 'match') === 'match' && !AppState.questionnaire.results);

  if (syncRailControls) {
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
    setVal('decide-search-input', f.query || '');
    setVal('decide-cluster-select', f.cluster);
    setVal('decide-level-select', f.level);
    setVal('decide-mode-select', f.mode);
    setVal('decide-ownership-select', f.ownership || 'all');
    setVal('decide-county-select', f.county);
    setVal('decide-budget-range', String(f.budgetMax != null ? f.budgetMax : DECIDE_BUDGET_MAX));
    setVal('decide-grade-select', grade || '');
  }

  region.innerHTML = buildDecideResultsHtml();
}

function renderCourseMatcher(container) {
  const ownership = AppState.decideFilters.ownership || 'all';
  const clusterOptions = ['all', ...Object.keys(CLUSTERS)];
  const grade = getEffectiveGrade();
  const savedCount = validSavedCourses().length;

  // Budget only penalises match score (below) rather than hiding a course —
  // a great over-budget course should still be visible as "a stretch", not
  // disappear. Only cluster/mode/county/ownership/level can actually zero out this list.
  // Derived from the catalogue, not hardcoded. These were once a literal
  // ['all','certificate','diploma','degree'], which meant adding the artisan
  // tier to data/courses.js would have left artisan courses reachable only
  // under "All Levels" — present in the data, unfilterable in the UI, and
  // invisible to exactly the learners the tier exists for. Anything with a
  // record now gets an option; LEVEL_ORDER only decides the running order,
  // and a level missing from it still appears, at the end.
  const levelOptions = ['all', ...CATALOGUE_LEVELS];
  const modeOptions = ['any', 'full_time', 'evening', 'weekend', 'online'];
  const activeFilterCount = countActiveDecideFilters();

  const sortOptions = { match: 'Best Match', fees_low: 'Lowest Fees', fees_high: 'Highest Fees', duration: 'Shortest Duration' };
  // Anyone who had 'employment' selected when it was removed still carries it
  // in saved state. Fall back rather than render a select with nothing
  // selected — which would show "Best Match" while state said otherwise.
  const sortBy = Object.hasOwn(sortOptions, AppState.decideFilters.sortBy) ? AppState.decideFilters.sortBy : 'match';
  if (sortBy !== AppState.decideFilters.sortBy) { AppState.decideFilters.sortBy = sortBy; saveState(); }
  // There is deliberately no "sort by employment rate" here. Every
  // employment_rate in the catalogue is illustrative — Kenya publishes no
  // per-course graduate outcomes, so not one of them has been measured.
  // Labelling the option "(est.)" was the old mitigation and it was not
  // enough: the label qualifies the number while the ordering still presents
  // a ranking the data cannot support. Sorting is a stronger claim than
  // display, so outcomes may be shown (marked est.) and may not rank.

  container.innerHTML = `
    <div id="subject-readiness-host">${typeof renderSubjectReadinessPanel === 'function' ? renderSubjectReadinessPanel() : ''}</div>
    <div class="decide-layout">
    <aside class="decide-rail" aria-label="Course filters">
    <div class="decide-rail-head">
      <p class="decide-rail-title">Filter the catalogue</p>
      <button type="button" data-clear-rail-btn class="decide-rail-clear" onclick="clearDecideFilters()" ${activeFilterCount === 0 && !AppState.decideFilters.savedOnly ? 'hidden' : ''}>Reset filters</button>
    </div>
    <div class="decide-search-wrap mb-1">
      <label class="sr-only" for="decide-search-input">Search courses, colleges, or counties</label>
      <input type="search" id="decide-search-input" class="form-control" placeholder="Search courses, colleges…" value="${escapeHtml(AppState.decideFilters.query || '')}" oninput="setDecideQueryFilter(this.value)" style="width:100%">
    </div>
    <!-- Rendered unconditionally and hidden when empty, so saving your first
         course toggles an attribute instead of re-rendering the catalogue. -->
    <div class="filter-row" data-saved-row ${savedCount > 0 ? '' : 'hidden'}>
      <button type="button" data-saved-chip class="filter-chip ${AppState.decideFilters.savedOnly ? 'active' : ''}" onclick="toggleDecideSavedOnly()">
        ★ Saved Only (${savedCount})
      </button>
    </div>
    <div class="filter-row" data-eligible-row ${grade ? '' : 'hidden'}>
      <button type="button" data-eligible-chip class="filter-chip ${grade && AppState.decideFilters.eligibleOnly ? 'active' : ''}" aria-pressed="${!!(grade && AppState.decideFilters.eligibleOnly)}" onclick="toggleDecideEligibleOnly()">
        ✓ Eligible for my grade only
      </button>
    </div>

    <div class="filter-toolbar decide-sortbar">
      <label class="caption" for="course-sort-select">Sort</label>
      <select id="course-sort-select" class="form-control" onchange="setDecideSortBy(this.value)">
        ${Object.entries(sortOptions).map(([key, label]) => `<option value="${key}" ${sortBy === key ? 'selected' : ''}>${label}</option>`).join('')}
      </select>
      <button type="button" class="btn btn-secondary btn-sm decide-sheet-trigger" onclick="openDecideFilterSheet()">${icon('search')} Filter Sheet${activeFilterCount ? ` (${activeFilterCount})` : ''}</button>
      <span class="caption decide-sort-note" data-sort-note ${sortBy === 'match' && !AppState.questionnaire.results ? '' : 'hidden'}>Every course starts level until you <a href="./#discover" onclick="navigateTo('discover');return false">finish Discover</a>; for now only your grade, budget and county move the order.</span>
      <span class="filter-spacer" data-compare-spacer ${savedCount >= 2 ? '' : 'hidden'}></span>
      <button type="button" data-compare-btn class="btn btn-ghost btn-sm" style="width:auto" onclick="openCourseComparison()" ${savedCount >= 2 ? '' : 'hidden'}>${icon('scale')} Compare Saved</button>
    </div>

    ${/* ONE ROW ON A PHONE. The five selects, the budget slider and the grade
         select used to stack above the results, 435px of controls before the
         first course. They now sit behind one native disclosure that names
         how many are set; at rail width (1100px and up) it renders open and
         its summary is hidden, so the desktop rail is unchanged. The open
         state survives re-renders, because every filter change re-renders
         results and closing the panel under the reader's thumb would be a
         trap. */''}
    <details class="decide-filters" ${decideFiltersOpen() ? 'open' : ''} ontoggle="rememberDecideFiltersOpen(this.open)">
      <summary class="decide-filters-toggle">Filters<span class="decide-filters-count" data-filters-count>${activeFilterCount ? ` (${activeFilterCount} set)` : ''}</span></summary>
    <div class="filter-toolbar">
      <select id="decide-cluster-select" class="form-control" aria-label="Filter by career cluster" onchange="setDecideClusterFilter(this.value)">
        ${clusterOptions.map((c) => `<option value="${c}" ${AppState.decideFilters.cluster === c ? 'selected' : ''}>${c === 'all' ? 'All Clusters' : CLUSTERS[c].short}</option>`).join('')}
      </select>
      <select id="decide-level-select" class="form-control" aria-label="Filter by qualification level" onchange="setDecideLevelFilter(this.value)">
        ${levelOptions.map((l) => `<option value="${l}" ${AppState.decideFilters.level === l ? 'selected' : ''}>${l === 'all' ? 'All Levels' : escapeHtml(LEVEL_LABELS[l] || l)}</option>`).join('')}
      </select>
      <select id="decide-mode-select" class="form-control" aria-label="Filter by learning mode" onchange="setDecideModeFilter(this.value)">
        ${modeOptions.map((m) => `<option value="${m}" ${AppState.decideFilters.mode === m ? 'selected' : ''}>${DECIDE_MODE_LABELS[m]}</option>`).join('')}
      </select>
      <select id="decide-ownership-select" class="form-control" aria-label="Filter by public or private institution" onchange="setDecideOwnershipFilter(this.value)">
        <option value="all" ${ownership === 'all' ? 'selected' : ''}>Public &amp; private</option>
        <option value="public" ${ownership === 'public' ? 'selected' : ''}>Public only</option>
        <option value="private" ${ownership === 'private' ? 'selected' : ''}>Private only</option>
      </select>
      <select id="decide-county-select" class="form-control" aria-label="Filter by county" onchange="setDecideCountyFilter(this.value)">
        <option value="all" ${AppState.decideFilters.county === 'all' ? 'selected' : ''}>All Counties</option>
        ${COUNTIES.map((county) => `<option value="${county}" ${AppState.decideFilters.county === county ? 'selected' : ''}>${escapeHtml(county)}</option>`).join('')}
      </select>
    </div>

    <div class="card decide-filters-extra">
      <div class="flex justify-between items-center mb-1">
        <label class="caption" for="decide-budget-range">Max budget (scores fit, Ksh)</label>
        <span class="text-sm num" data-budget-label>${AppState.decideFilters.budgetMax != null ? formatKes(AppState.decideFilters.budgetMax) : 'No limit'}</span>
      </div>
      <input id="decide-budget-range" type="range" min="0" max="${DECIDE_BUDGET_MAX}" step="25000" value="${AppState.decideFilters.budgetMax != null ? Math.min(AppState.decideFilters.budgetMax, DECIDE_BUDGET_MAX) : DECIDE_BUDGET_MAX}"
        oninput="setDecideBudgetFilter(this.value)" aria-label="Maximum budget">
      <div class="flex justify-between items-center mb-1 mt-2">
        <label class="caption" for="decide-grade-select">Your grade (scores eligibility)</label>
      </div>
      <select id="decide-grade-select" class="form-control" onchange="setDecideGradeFilter(this.value)" style="width:100%">
        <option value="">Not set</option>
        ${GRADE_ORDER.slice().reverse().map((g) => `<option value="${g}" ${grade === g ? 'selected' : ''}>${g}</option>`).join('')}
      </select>
    </div>
    </details>

    </aside>

    <div class="decide-results" id="decide-results-region">
      ${buildDecideResultsHtml()}
    </div>
    </div>
  `;
}

/* The filtered, scored, sorted result set. Extracted so that appending a page
 * in showMoreCourses() derives exactly the same list the renderer used — if
 * these two ever diverged, "Show more" would append cards from a different
 * ordering than the ones already on screen. */
function currentDecideResults() {
  const { f, matchesCluster, matchesMode, matchesLevel, matchesCounty, matchesSaved, matchesOwnership, matchesEligible, matchesQuery } = decideFilterPredicates();

  const sorters = {
    match: (a, b) => b.match.score - a.match.score,
    fees_low: (a, b) => byFee(a.course, b.course, 'asc'),
    fees_high: (a, b) => byFee(a.course, b.course, 'desc'),
    duration: (a, b) => (a.course.duration_months ?? Infinity) - (b.course.duration_months ?? Infinity)
  };

  return COURSES
    .filter((c) => matchesCluster(c) && matchesMode(c) && matchesLevel(c) && matchesCounty(c) && matchesSaved(c) && matchesOwnership(c) && matchesEligible(c) && matchesQuery(c))
    .map((c) => ({ course: c, match: computeCourseMatch(c) }))
    .sort(sorters[f.sortBy] || sorters.match);
}

/* The catalogue reaches 45 counties, which means a filtered list can run to
 * well over a hundred cards. Rendering them all cost 450-530ms on a mid-range
 * Android at 4x CPU throttle — and that fires on every filter change, which is
 * the core interaction of the core module. Rendering a page at a time keeps it
 * responsive; the count line above still reports the true total, so nothing is
 * hidden, only deferred.
 *
 * The counter lives in decideFilters so it resets naturally whenever a filter
 * changes (each setter clears it) rather than leaking a stale offset between
 * different result sets. */
/* Twelve on a phone, 24 above: a course card is about a screen tall at 390px,
 * so a first page of 24 meant roughly 34,000px before the reader reached the
 * "Show more" button (measured 27 November 2026). */
const DECIDE_PAGE_SIZE = (typeof matchMedia === 'function'
  && matchMedia('(max-width: 47.99rem)').matches) ? 12 : 24;

/* Appends the next page rather than re-rendering the tab.
 *
 * Re-rendering cost 138ms at 4x CPU throttle and, worse, destroyed the button
 * the user had just activated — focus fell to <body>, so a keyboard user who
 * tabbed to "Show more" and pressed Enter was thrown back to the top of the
 * tab order with the list they had just expanded now unreachable without
 * re-tabbing the whole page. axe cannot detect that; only pressing the button
 * finds it.
 *
 * Appending keeps the button in the DOM, so focus stays where the user put it,
 * and only the new cards are built. */
function showMoreCourses() {
  const grid = document.querySelector('.results-grid');
  const moreWrap = document.querySelector('.results-more');
  const prev = AppState.decideFilters.visibleCount || DECIDE_PAGE_SIZE;
  const next = prev + DECIDE_PAGE_SIZE;
  AppState.decideFilters.visibleCount = next;
  saveState();

  // No grid to append to (shouldn't happen) — fall back to a full render.
  if (!grid || !moreWrap) { renderDecideTabContent(); return; }

  const filtered = currentDecideResults();
  grid.insertAdjacentHTML('beforeend',
    filtered.slice(prev, next).map(({ course, match }) => renderCourseCard(course, match)).join(''));

  const remaining = filtered.length - next;
  if (remaining <= 0) {
    // Nothing left: remove the control, but move focus somewhere sensible first
    // so it does not fall to <body> when the button disappears.
    const lastCard = grid.querySelector('.course-card:last-of-type');
    moreWrap.remove();
    if (lastCard) { lastCard.setAttribute('tabindex', '-1'); lastCard.focus({ preventScroll: true }); }
  } else {
    moreWrap.querySelector('button').textContent =
      `Show ${Math.min(DECIDE_PAGE_SIZE, remaining)} more · ${remaining} remaining`;
  }
}

function openDecideFilterSheet() {
  let sheet = document.getElementById('decide-filter-sheet');
  if (!sheet) {
    sheet = document.createElement('dialog');
    sheet.id = 'decide-filter-sheet';
    sheet.className = 'njia-sheet';
    sheet.setAttribute('closedby', 'any');
    sheet.setAttribute('aria-labelledby', 'decide-sheet-title');
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let downOut = false;
      const outside = (e) => {
        const r = sheet.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      sheet.addEventListener('pointerdown', (e) => { downOut = outside(e); });
      sheet.addEventListener('pointerup', (e) => { if (downOut && outside(e)) sheet.close(); });
    }
    document.body.appendChild(sheet);
  }
  const f = AppState.decideFilters;
  const grade = getEffectiveGrade() || '';
  const levelOptions = ['all', ...CATALOGUE_LEVELS];
  sheet.innerHTML = `
    <div class="njia-sheet-head">
      <h2 id="decide-sheet-title">Filter Courses</h2>
      <button type="button" class="btn btn-ghost btn-sm" style="width:auto" onclick="document.getElementById('decide-filter-sheet')?.close()" aria-label="Close filters">✕ Close</button>
    </div>
    <form class="njia-sheet-body" onsubmit="applyDecideFilterSheet(event)">
      <div class="hero-finder-field">
        <label for="sheet-grade">KCSE Grade</label>
        <select id="sheet-grade" class="form-control">
          <option value="">Not set</option>
          ${GRADE_ORDER.slice().reverse().map((g) => `<option value="${g}" ${grade === g ? 'selected' : ''}>${g}</option>`).join('')}
        </select>
      </div>
      <div class="hero-finder-field">
        <label for="sheet-county">County</label>
        <select id="sheet-county" class="form-control">
          <option value="all" ${f.county === 'all' ? 'selected' : ''}>All Counties</option>
          ${COUNTIES.map((c) => `<option value="${escapeHtml(c)}" ${f.county === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
        </select>
      </div>
      <div class="hero-finder-field">
        <label for="sheet-level">Qualification Level</label>
        <select id="sheet-level" class="form-control">
          ${levelOptions.map((l) => `<option value="${l}" ${f.level === l ? 'selected' : ''}>${l === 'all' ? 'All Levels' : escapeHtml(LEVEL_LABELS[l] || l)}</option>`).join('')}
        </select>
      </div>
      <div class="hero-finder-field">
        <label for="sheet-ownership">Institution Ownership</label>
        <select id="sheet-ownership" class="form-control">
          <option value="all" ${(f.ownership || 'all') === 'all' ? 'selected' : ''}>Public &amp; private</option>
          <option value="public" ${f.ownership === 'public' ? 'selected' : ''}>Public only</option>
          <option value="private" ${f.ownership === 'private' ? 'selected' : ''}>Private only</option>
        </select>
      </div>
      <label class="compare-pick-item">
        <input type="checkbox" id="sheet-eligible" ${f.eligibleOnly ? 'checked' : ''}>
        <span>Show only courses my KCSE grade qualifies for</span>
      </label>
      <div class="njia-sheet-foot" style="margin:0 -16px -16px">
        <button type="button" class="btn btn-secondary btn-sm" style="width:auto" onclick="clearDecideFilters();document.getElementById('decide-filter-sheet')?.close()">Reset</button>
        <button type="submit" class="btn btn-primary btn-sm" style="width:auto">Apply Filters</button>
      </div>
    </form>
  `;
  if (typeof sheet.showModal === 'function') sheet.showModal();
  else sheet.setAttribute('open', '');
}

function applyDecideFilterSheet(event) {
  event.preventDefault();
  const g = document.getElementById('sheet-grade')?.value || '';
  AppState.decideFilters.grade = g || null;
  AppState.decideFilters.county = document.getElementById('sheet-county')?.value || 'all';
  AppState.decideFilters.level = document.getElementById('sheet-level')?.value || 'all';
  AppState.decideFilters.ownership = document.getElementById('sheet-ownership')?.value || 'all';
  AppState.decideFilters.eligibleOnly = Boolean(g && document.getElementById('sheet-eligible')?.checked);
  AppState.decideFilters.visibleCount = null;
  saveState();
  document.getElementById('decide-filter-sheet')?.close();
  updateDecideResults(true);
}

function renderCourseCard(course, match) {
  const inst = institutionById(course.institution_id);
  const saved = AppState.savedCourses.includes(course.id);
  // Null when the institution publishes no fee — every derived cost line
  // below is suppressed rather than rendered as "Ksh 0/month".
  const basis = feeBasis(course);
  const feePublished = Number.isFinite(course.total_fees_kes) && course.total_fees_kes >= 0;
  const durationKnown = Number.isFinite(course.duration_months) && course.duration_months > 0;
  const monthlyEstimate = (feePublished && durationKnown)
    ? Math.round(course.total_fees_kes / course.duration_months) : null;

  // Online courses don't require relocating or renting near an institution,
  // so an accommodation estimate would overstate the real cost for them.
  const requiresRelocation = course.mode !== 'online';
  const accomRate = inst?.has_hostel ? ACCOMMODATION_ESTIMATE_KES_PER_MONTH.onCampus : ACCOMMODATION_ESTIMATE_KES_PER_MONTH.offCampus;
  /* Accommodation is priced per month, so an unknown duration cannot produce a
     cost of attendance. Null rather than NaN: the block simply does not render. */
  const totalCostOfAttendance = !feePublished ? null
    : requiresRelocation
      ? (!durationKnown ? null : course.total_fees_kes + accomRate * course.duration_months)
      : course.total_fees_kes;

  /* THE CARD FACE IS A SUMMARY; EVERYTHING ELSE IS ONE TAP AWAY.
   * At 390px a card ran 1,247px - one and a half screens - because every
   * caveat, evidence row and explainer rendered open. The face now carries
   * what a reader scans to choose: name, place, level, length, entry grade,
   * the fee or the one-line reason there is none, and the fit. The evidence
   * panel, the fee guidance, the provenance note, the regulatory line and the
   * economy context follow inside one native <details>, unchanged in wording,
   * keyboard- and screen-reader-operable, and opened for print. The fee's own
   * basis badge stays beside the figure: a caveat that qualifies a number has
   * to sit where the number is. */
  const countyNote = inst && inst.county && !String(inst.location || '').includes(inst.county) ? ` · ${inst.county} County` : '';
  const regSt = regulatoryStatus(inst);
  const regFlag = regSt && (regSt.kind === 'dispute'
    || (regSt.kind === 'licence' && regSt.licence && regSt.licence.expires < (typeof NJIA_TODAY === 'string' ? NJIA_TODAY : new Date().toISOString().slice(0, 10))));

  return `
    <div class="card course-card" data-level="${escapeHtml(course.level)}">
      <div class="course-card-badges">
        ${/* No percentage before Discover: with no answers the score is a
             default, and a number on a card reads as a measurement. */ ''}
        <span class="match-badge">${AppState.questionnaire.results ? `<span class="num">${match.score}%</span> Match` : 'Take Discover for a fit score'}${!course.min_grade ? ' · Entry grade unlisted' : match.gradeUnconfirmed ? ' · Set your grade to confirm' : !match.eligible ? ' · Grade below requirement' : ''}</span>
        ${(() => {
          const feas = feasibilitySignal(course, AppState.decideFilters.budgetMax);
          /* 'unknown' is said once, by the fee line below. */
          if (!feas || feas.level === 'unknown') return '';
          const copy = {
            within: 'Within budget',
            stretch: `Stretch · <span class="num">+${formatKes(feas.overBy)}</span>`,
            over: `Over budget · <span class="num">+${formatKes(feas.overBy)}</span>`
          }[feas.level];
          return `<span class="feas-chip feas-${feas.level}" title="Tuition compared with your maximum budget filter">${copy}</span>`;
        })()}
      </div>
      <h2>${escapeHtml(course.name)}</h2>
      <p class="institution-name">${escapeHtml(inst ? inst.name : 'Unknown institution')} · ${escapeHtml(inst ? inst.location : '')}${escapeHtml(countyNote)}</p>
      <ul class="course-facts" aria-label="Course facts">
        <li>${escapeHtml(LEVEL_LABELS[course.level] || course.level)}</li>
        <li>Length <strong class="num">${durationLabel(course)}</strong></li>
        <li>Min grade <strong class="num">${escapeHtml(course.min_grade || 'Not listed — confirm')}</strong></li>
        ${inst ? `<li class="mini-${inst.ownership}">${inst.ownership === 'public' ? 'Public' : 'Private'}</li>` : ''}
        ${course.mode === 'online' ? '<li class="mini-online">Online</li>' : ''}
        ${inst?.has_hostel ? '<li>Hostel</li>' : ''}
      </ul>
      <p class="course-fee">${feePublished
        ? `Tuition <strong class="num">${formatKes(course.total_fees_kes)}</strong> ${FEE_BASIS_BADGE[basis] || ''}`
        : `Tuition: <strong>Not shown</strong> <span class="text-muted">— ${escapeHtml(absencePhrase(course))}</span>`}</p>
      ${regFlag ? '<p class="course-flag"><strong>Check the licence before you pay</strong> — see details below.</p>' : ''}
      <div class="btn-row">
        <button type="button" data-save-btn="${course.id}" aria-pressed="${saved}" class="btn ${saved ? 'btn-secondary' : 'btn-primary'} btn-sm" onclick="toggleSavedCourse('${course.id}')">${saved ? '★ Saved' : '☆ Save'}</button>
        <button type="button" class="btn btn-ghost btn-sm" onclick="startApplicationForCourse('${course.id}')">Start Application</button>
      </div>
      <details class="course-more">
        <summary>Fees, sources and details</summary>
      <div class="njia-course-evidence" aria-label="Course decision evidence">
        <div class="njia-course-evidence__heading"><span>Decision evidence</span><a href="./research/sources/" title="How Njia checks placement, accreditation and funding">How to verify ↗</a></div>
        <dl class="njia-course-evidence__grid">
          <div><dt>Grade check</dt><dd class="${!course.min_grade || match.gradeUnconfirmed || !match.eligible ? 'njia-course-evidence__warning' : ''}">${!course.min_grade ? 'No minimum listed — confirm' : match.gradeUnconfirmed ? 'Your grade not confirmed' : !match.eligible ? 'Below listed minimum' : 'Meets listed minimum*'}</dd></div>
          <div><dt>Fee evidence</dt><dd>${({published:'Institution-observed',derived:'Calculated from sourced rate',illustrative:'Illustrative only',unpublished:'Not published',unsourced:'Not independently sourced'})[basis] || 'Review required'}</dd></div>
          <div><dt>Placement</dt><dd>Current intake unverified</dd></div>
          <div><dt>Accreditation</dt><dd>Check programme approval</dd></div>
        </dl>
      </div>
      <p class="text-secondary text-sm mb-1">${escapeHtml(course.description)}</p>
      <div class="career-tags">${course.career_paths.map((p) => `<span class="tag">${escapeHtml(p)}</span>`).join('')}</div>
      <p class="text-muted text-sm mb-1">${course.intake_months.length ? `Intakes (confirm with the institution): ${course.intake_months.map(escapeHtml).join(', ')}` : 'Intakes: not published, so ask the institution'}</p>
      ${(() => {
        const rate = tierBenchmark(course, inst);
        if (!rate) return '';
        return `<p class="text-muted text-sm mb-2"><strong class="num">${formatKes(rate.median)}</strong> is the typical total for
          ${escapeHtml(inst.ownership)} ${escapeHtml(course.level)} courses Njia has sourced
          (${rate.sample} of them) &mdash; a guide to the order of magnitude, not this course's
          price. Ask the institution for its own figure.</p>`;
      })()}
      ${feePublished ? `
      <details class="cost-estimate"><summary>Monthly and living-cost estimate</summary>
      ${monthlyEstimate != null ? `<p class="text-muted text-sm mb-2">Tuition estimate averaged over the listed duration: roughly <strong class="num">${formatKes(monthlyEstimate)}/month</strong> over ${course.duration_months} ${course.duration_months === 1 ? 'month' : 'months'}. This is an arithmetic average, not an instalment plan; verify the fee basis above.${inst?.has_workstudy ? ' Work-study may be available at this institution.' : ''}</p>` : '<p class="text-muted text-sm mb-2">A monthly tuition average cannot be calculated because the course duration is not recorded. Request the official payment schedule.</p>'}
      <p class="text-muted text-sm mb-2">Full cost of attendance (illustrative): ${totalCostOfAttendance == null
        ? 'Not calculated — the duration or required cost inputs are unavailable. Confirm tuition, accommodation and living costs with the institution.'
        : requiresRelocation
          ? `tuition + ~${formatKes(accomRate)}/month ${inst?.has_hostel ? 'on-campus hostel' : 'off-campus rent'} & upkeep ≈ <strong class="num">${formatKes(totalCostOfAttendance)}</strong> total.`
          : `<strong class="num">${formatKes(totalCostOfAttendance)}</strong> tuition only — this course is online, so no relocation or accommodation cost is assumed.`
      }</p></details>
      ${jipangeHandoff(course)}` : `
      ${isVocationalCentre(inst) ? `
      <p class="text-muted text-sm mb-2"><strong>This centre does not publish its fees.</strong> County vocational training centres are usually the cheapest formal training available and often the only option without relocating — ring them to confirm the fee per term, county capitation, and whether tools or the NITA Grade III trade test are charged separately.</p>` : ''}
      ${collapseFeeGuidance(feeGuidance(course, inst))}
      `}
      ${regulatoryLine(inst)}
      ${(() => {
        const reg = typeof matchRegulator === 'function' ? matchRegulator(course) : null;
        if (!reg) return '';
        return `<p class="text-muted text-sm mb-2"><strong>Statutory licensing (${escapeHtml(reg.name)}):</strong> ${escapeHtml(reg.requirement)} <em>(${escapeHtml(reg.act)})</em> · <a href="${escapeHtml(reg.url)}" target="_blank" rel="noopener noreferrer">Official register ↗</a></p>`;
      })()}
      ${inst && inst.type === 'university' && course.level === 'degree' ? `
      <p class="text-muted text-sm mb-2">Confirm the programme code and the current cluster cut-off on the <a href="https://students.kuccps.net" target="_blank" rel="noopener noreferrer">KUCCPS portal</a> for the cycle you are applying in &mdash; the cut-off moves each year with the competition.</p>` : ''}
      ${/* For the 29 courses priced off the government's consolidated public-TVET
            fee, the tuition figure above is the PUBLISHED fee, not the invoice.
            Capitation covers Ksh 30,000 a year and the published student balance
            is Ksh 26,420 — so the number a family is actually asked for is a
            fraction of what the card otherwise shows. Left unsaid, it makes
            public TVET look further out of reach than it is, to precisely the
            readers with the least room. Matched on the verification note rather
            than on ownership, because KMTC is also a public TVET and prices off
            its own national structure, not this one. */''}
      ${typeof PUBLIC_TVET_CAPITATION !== 'undefined' && /consolidated annual public-TVET fee/.test(course.verification_note || '') ? `
        <p class="text-sm mb-2"><strong>You are not asked for all of that.</strong> ${escapeHtml(PUBLIC_TVET_CAPITATION.reading)}</p>
      ` : ''}
      ${/* KMTC sits under the Ministry of Health, not Education, and for the
            2026 cycle the colleges run by other ministries are HELB-LOAN-ONLY:
            no government scholarship, which is the large share of the split.
            A reader comparing a KMTC diploma with the same award at a Ministry
            of Education TVET cannot see that anywhere else on the card. Sourced
            on the funding record f011. */''}
      ${inst && /^kmtc/.test(inst.id) ? `
        <p class="text-sm mb-2"><strong>Funding here is the HELB loan only.</strong> For 2026, KMTC is among the public colleges run by ministries other than Education, which are eligible for the HELB loan but not the government scholarship. Apply through the HEF portal all the same, and line up a county bursary or NG-CDF alongside it.</p>
      ` : ''}
      ${/* WHAT A PUBLIC UNIVERSITY "FEE" EVEN MEANS NOW.
           *
           * 18 records at public universities carry a figure with no citation,
           * and an audit of them found something worse than a missing source:
           * the number is the wrong SHAPE. The Differentiated Unit Cost, which
           * is what a single per-programme price used to mean, was retired in
           * May 2023 for the Student-Centred Funding Model, under which what a
           * given student pays depends on their assessed means band — and a
           * further change is before Parliament right now.
           *
           * So a reader looking at one figure for a public university degree is
           * reading a sticker price for a thing that stopped having one. This
           * says so beside the number.
           *
           * Deliberately rendered as a note and NOT as a verification_note on
           * the records: adding a note to those 18 would flip their badge from
           * "Fee not confirmed" to "Illustrative — see the note", which is a
           * softer claim about a figure nobody has checked. The caveat belongs
           * next to the fee; the warning stays exactly as loud as it was. */''}
      ${inst && inst.fee_regime === 'public_university' && feePublished && typeof UNIVERSITY_FUNDING_TRANSITION !== 'undefined' ? `
        <p class="text-sm mb-2"><strong>Public university fees do not work like a price list.</strong> The single per-programme cost was retired in 2023 for a model that sets what you pay from your assessed household means, and Parliament is mid-way through changing it again — so treat the figure above as an order of magnitude, not a bill. ${escapeHtml(UNIVERSITY_FUNDING_TRANSITION.legislativeStage.split('.')[0])}. Ask the university what your intake is being billed and under which model, in writing.</p>
      ` : ''}
      ${/* WHAT NJIA FOUND BUT WOULD NOT RECORD.
           *
           * 92 records carry a paragraph naming figures real sources reported
           * for that institution, which Njia could not reconcile well enough to
           * write into total_fees_kes. Those stay in the provenance note, where
           * the detail belongs - but the note is inside a <details>, and this
           * file already establishes that a caveat below the fold is a caveat
           * most readers never reach. The same is true of INFORMATION below the
           * fold: moving the research out of CLAUDE.md and into a collapsed
           * element would have been half the fix.
           *
           * So the card face says the figures exist and points at them. It
           * deliberately does NOT repeat the numbers here: the whole reason they
           * are not recorded is that Njia cannot say which is right, and a
           * bracket rendered in the fee's own position would read as a price at
           * a glance no matter how it is labelled. The reader gets told there is
           * something to open, and what it is for. */''}
      ${/WHAT NJIA FOUND/.test(course.verification_note || '') ? `
        <p class="text-sm mb-2"><strong>Njia found reported figures for this institution and could not reconcile them.</strong> They are named below with the disagreement that stopped them being recorded — worth reading before you ring admissions, so you know the order of magnitude and which award to ask about.</p>
      ` : ''}
      ${course.verification_note ? `<details class="fee-provenance"><summary>${basis === 'unpublished' ? 'Why there is no fee here' : basis === 'derived' ? 'How this fee was worked out' : 'How this fee was checked'}</summary><p class="text-muted text-sm">${escapeHtml(course.verification_note)}${typeof PUBLIC_TVET_CAPITATION !== 'undefined' && /consolidated annual public-TVET fee/.test(course.verification_note || '') ? ` ${escapeHtml(PUBLIC_TVET_CAPITATION.residual)}` : ''}</p></details>` : ''}
      ${/* WHERE THIS SITS IN THE ECONOMY.
           *
           * Njia could tell a learner a course costs Ksh 67,189 and needs a C-,
           * and had nothing whatsoever to say about the industry on the other
           * end of it. The KNBS sector research existed — it just lived in a
           * test fixture marked "NOT SHIPPED" and no reader ever saw a line of
           * it.
           *
           * The caution renders BESIDE the figure and not behind a disclosure,
           * because a growth rate with the caveat one click away is a growth
           * rate being used as a sales pitch. Mining at 14.9% is a rebound off
           * a contraction, on a small base, in a sector that is mostly informal
           * quarrying; a reader who gets the 14.9% without that has been
           * misled by a true number. */''}
      ${typeof sectorForCourse === 'function' ? (() => {
        const sector = sectorForCourse(course);
        if (!sector) return '';
        const pace = sectorPace(sector);
        return `
        <details class="sector-context">
          <summary>Where this sits in Kenya's economy</summary>
          <p class="text-sm mb-1"><strong>${escapeHtml(sector.name)}.</strong> ${pace
            ? `KNBS puts ${escapeHtml(sector.knbs.series.toLowerCase())} at <strong class="num">${pace.growth}%</strong> growth in ${ECONOMY.year}, against <strong class="num">${ECONOMY.gdpGrowth}%</strong> for the economy as a whole — ${escapeHtml(pace.label.toLowerCase())}.${sector.knbs.mapping === 'component' ? ' This training sector is one part of that broader series, not the whole of it.' : ''}`
            : `KNBS publishes a ${escapeHtml(sector.knbs.series.toLowerCase())} series, but Njia has not sourced its ${ECONOMY.year} growth figure, so none is shown here rather than an estimate.`}</p>
          <p class="text-muted text-sm mb-1">${escapeHtml(sector.caution)}</p>
          <p class="text-muted text-sm">Qualifications in this sector are awarded by ${escapeHtml(sector.awardingBodies.join(', '))}. A sector growing fast is not a job offer — it is one input among the grade, the fee and the distance. Source: ${escapeHtml(ECONOMY.source)}</p>
        </details>`;
      })() : ''}
      <details class="match-why">
        <summary>Why ${match.score}% match?</summary>
        <ul>
          ${match.breakdown.map((b) => `<li class="match-why-${b.effect}"><strong>${escapeHtml(b.factor)}:</strong> ${escapeHtml(b.detail)}</li>`).join('')}
        </ul>
      </details>
      </details>
    </div>
  `;
}

function setDecideClusterFilter(cluster) {
  AppState.decideFilters.cluster = cluster;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults();
}
let decideBudgetTimer = null;
function setDecideBudgetFilter(value) {
  const num = Number(value);
  AppState.decideFilters.budgetMax = num >= DECIDE_BUDGET_MAX ? null : num;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  const budgetLabel = document.querySelector('[data-budget-label]');
  if (budgetLabel) budgetLabel.textContent = AppState.decideFilters.budgetMax != null ? formatKes(AppState.decideFilters.budgetMax) : 'No limit';
  if (decideBudgetTimer) clearTimeout(decideBudgetTimer);
  decideBudgetTimer = setTimeout(() => {
    decideBudgetTimer = null;
    saveState();
    updateDecideResults();
  }, 120);
}
function setDecideOwnershipFilter(value) {
  AppState.decideFilters.ownership = value;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults();
}

function setDecideGradeFilter(value) {
  AppState.decideFilters.grade = value || '';
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults();
}
function setDecideCountyFilter(county) {
  AppState.decideFilters.county = county;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults();
}
function setDecideLevelFilter(level) {
  AppState.decideFilters.level = level;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults();
}
function setDecideModeFilter(mode) {
  AppState.decideFilters.mode = mode;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults();
}
let decideQueryTimer = null;
function setDecideQueryFilter(value) {
  AppState.decideFilters.query = String(value || '').slice(0, 120);
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  if (decideQueryTimer) clearTimeout(decideQueryTimer);
  decideQueryTimer = setTimeout(() => {
    decideQueryTimer = null;
    saveState();
    updateDecideResults();
  }, 140);
}
function toggleDecideEligibleOnly() {
  AppState.decideFilters.eligibleOnly = !AppState.decideFilters.eligibleOnly;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults();
}
function toggleDecideSavedOnly() {
  AppState.decideFilters.savedOnly = !AppState.decideFilters.savedOnly;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults();
}
function setDecideSortBy(sortBy) {
  AppState.decideFilters.sortBy = sortBy;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults();
}
function removeDecideFilter(key) {
  const defaults = { cluster: 'all', level: 'all', mode: 'any', ownership: 'all', county: 'all', budgetMax: null, grade: '', query: '', eligibleOnly: false };
  if (!(key in defaults)) return;
  AppState.decideFilters[key] = defaults[key];
  if (key === 'grade') AppState.decideFilters.eligibleOnly = false;
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults(true);
}
function clearDecideFilters() {
  AppState.decideFilters = {
    ...AppState.decideFilters,
    cluster: 'all', budgetMax: null, mode: 'any', county: 'all',
    level: 'all', ownership: 'all', query: '', eligibleOnly: false, savedOnly: false,
    grade: AppState.questionnaire.results?.constraints?.grade ? '' : null
  };
  AppState.decideFilters.visibleCount = DECIDE_PAGE_SIZE;
  saveState();
  updateDecideResults(true);
}

/* Saving used to re-render the whole tab, which on a 73-course catalogue
 * threw the user thousands of pixels away from the card they had just
 * scrolled to find — losing your place on the app's core action, on the
 * phones this app is built for. Now only the things that actually changed
 * are touched: the card's own button, the saved-only chip, and the
 * compare affordance. Scroll position survives, and so does the rest of
 * the DOM. */
function toggleSavedCourse(courseId) {
  const idx = AppState.savedCourses.indexOf(courseId);
  const nowSaved = idx === -1;
  if (nowSaved) {
    AppState.savedCourses.push(courseId);
    // Only on save, never on un-save: a toggle would count indecision as interest.
    recordMilestone('course-saved');
    showToast('Saved. We\'ll remind you to apply.', 'success');
  } else {
    AppState.savedCourses.splice(idx, 1);
    showToast('Course removed from saved list.', 'info');
  }
  saveState();

  // If the saved-only filter is on, removing a course must actually drop
  // it from the list — that is a genuine change of contents, so re-render.
  if (AppState.decideFilters.savedOnly && !nowSaved) {
    updateDecideResults();
    updateSavedAffordances(courseId, nowSaved);
    return;
  }
  updateSavedAffordances(courseId, nowSaved);
}

function updateSavedAffordances(courseId, nowSaved) {
  const btn = document.querySelector(`[data-save-btn="${courseId}"]`);
  if (btn) {
    btn.textContent = nowSaved ? '★ Saved' : '☆ Save';
    btn.classList.toggle('btn-secondary', nowSaved);
    btn.classList.toggle('btn-primary', !nowSaved);
    btn.setAttribute('aria-pressed', String(nowSaved));
  }
  const count = validSavedCourses().length;
  const chip = document.querySelector('[data-saved-chip]');
  if (chip) chip.textContent = `★ Saved Only (${count})`;
  // The chip and compare button are always in the DOM, so crossing their
  // count thresholds is an attribute flip rather than a re-render.
  setHidden('[data-saved-row]', count === 0);
  setHidden('[data-compare-spacer]', count < 2);
  setHidden('[data-compare-btn]', count < 2);
}

function setHidden(selector, hidden) {
  const el = document.querySelector(selector);
  if (el) el.hidden = hidden;
}

function defaultStepsForCourse(course, inst) {
  if (inst && /^kmtc/.test(inst.id)) {
    return [
      'Confirm KMTC campus intake & cadre subject rules on kmtc.ac.ke',
      'Submit KUCCPS / KMTC placement application',
      'Apply for KMTC HELB loan (helb.co.ke) plus County / NG-CDF bursary',
      'Confirm reporting date, hostel & clinical uniform fees',
      'Register indexing with statutory health council (NCK/COC/KMLTTB/PPB)'
    ];
  }
  if (inst && isVocationalCentre(inst)) {
    return [
      'Call or visit the VTC to confirm term fee, county capitation & tool costs',
      'Confirm examination body (NITA Grade III or CDACC Level 4)',
      'Apply for County & NG-CDF bursary with admission letter',
      'Submit admission documents & report for intake',
      'Register early on NITA ITAP for industrial attachment'
    ];
  }
  if (inst && inst.ownership === 'public' && course.level === 'degree') {
    return [
      'Verify official programme code, subjects & cut-off on students.kuccps.net',
      'Submit KUCCPS degree choices in the first window',
      'Apply for HEF scholarship & HELB loan at portal.hef.co.ke',
      'Apply for County / NG-CDF bursary to cover household band share',
      'Confirm university admission letter, hostel & reporting date'
    ];
  }
  return [
    'Confirm current fee schedule, accreditation & intake dates with the institution',
    'Submit application (KUCCPS or direct institutional portal)',
    'Apply for HEF / HELB loan and County / NG-CDF bursaries',
    'Confirm enrolment, reporting date & accommodation',
    'Complete first semester / term registration'
  ];
}

function startApplicationForCourse(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return;
  const inst = institutionById(course.institution_id);
  if (!AppState.savedCourses.includes(courseId)) {
    AppState.savedCourses.push(courseId);
    updateSavedAffordances(courseId, true);
  }
  const exists = AppState.applications.find((a) => a.courseId === courseId);
  if (exists) {
    AppState.viewFilters.trackActiveTab = 'applications';
    saveState();
    showToast('You already have an application tracked for this course.', 'info');
    navigateTo('track');
    return;
  }
  const stepTitles = defaultStepsForCourse(course, inst);
  AppState.applications.push({
    id: uid('app'),
    courseId,
    courseName: course.name,
    institutionName: inst?.name || '',
    county: inst?.county || '',
    targetDate: '',
    createdAt: new Date().toISOString(),
    steps: stepTitles.map((title) => ({ id: uid('step'), title, done: false }))
  });
  AppState.viewFilters.trackActiveTab = 'applications';
  saveState();
  /* The outcome that matters most, and the one a funder will ask for: someone
   * moved from browsing to acting. Placed after the duplicate-application
   * early return above, so re-opening an existing tracker is not re-counted. */
  recordMilestone('application-started');
  showToast('Application tracker created — see it in Track.', 'success');
  navigateTo('track');
}

/* ---------- Course Comparison ---------- */
let compareSelectedIds = null;

function toggleCompareCoursePick(courseId, checked) {
  const allSaved = validSavedCourses();
  const current = Array.isArray(compareSelectedIds)
    ? compareSelectedIds.filter((id) => allSaved.some((c) => c.id === id))
    : allSaved.slice(0, 4).map((c) => c.id);
  if (checked) {
    if (current.length >= 4) {
      showToast('You can compare up to 4 courses at a time — uncheck one first.', 'info');
      compareSelectedIds = current;
      openCourseComparison();
      return;
    }
    if (!current.includes(courseId)) current.push(courseId);
  } else {
    if (current.length <= 2) {
      showToast('Keep at least 2 courses selected to compare.', 'info');
      compareSelectedIds = current;
      openCourseComparison();
      return;
    }
    const i = current.indexOf(courseId);
    if (i !== -1) current.splice(i, 1);
  }
  compareSelectedIds = current;
  openCourseComparison();
}

function openCourseComparison() {
  const allSaved = validSavedCourses();
  if (allSaved.length < 2) {
    showToast('Save at least 2 courses to compare them.', 'info');
    return;
  }
  const validPick = Array.isArray(compareSelectedIds)
    ? compareSelectedIds.map((id) => allSaved.find((c) => c.id === id)).filter(Boolean).slice(0, 4)
    : allSaved.slice(0, 4);
  const courses = validPick.length >= 2 ? validPick : allSaved.slice(0, 4);
  compareSelectedIds = courses.map((c) => c.id);

  // Rows with a `raw` getter + `better` direction get best-value shading —
  // audit-table style: mark the winner in each measurable dimension rather
  // than making the reader scan and compare digits themselves.
  const rows = [
    { label: 'Institution', get: (c) => institutionById(c.institution_id)?.name || 'Unknown institution', wrap: true },
    { label: 'County', get: (c) => institutionById(c.institution_id)?.county || 'Not listed' },
    { label: 'Ownership', get: (c) => { const o = institutionById(c.institution_id)?.ownership; return o ? o[0].toUpperCase() + o.slice(1) : 'Not listed'; } },
    { label: 'Level', get: (c) => LEVEL_LABELS[c.level] || c.level },
    { label: 'Mode', get: (c) => DECIDE_MODE_LABELS[c.mode] || c.mode || 'Not listed' },
    { label: 'On-campus hostel', get: (c) => { const h = institutionById(c.institution_id)?.has_hostel; return h === true ? 'Listed' : h === false ? 'Not listed' : 'Confirm'; } },
    { label: 'Duration', get: (c) => durationLabel(c), num: true, raw: (c) => c.duration_months, better: 'min' },
    { label: 'Tuition', get: (c) => (c.total_fees_kes == null ? 'Not shown' : formatKes(c.total_fees_kes)), num: true, raw: (c) => (['published', 'derived'].includes(feeBasis(c)) ? c.total_fees_kes : null), better: 'min' },
    { label: 'Fee evidence', get: (c) => ({
      published: 'Institution-observed', derived: 'Calculated from sourced rate',
      illustrative: 'Illustrative only', unpublished: 'Not published',
      unsourced: 'Not independently sourced'
    })[feeBasis(c)] || 'Review required' },
    { label: 'Statutory regulator', get: (c) => { const r = typeof matchRegulator === 'function' ? matchRegulator(c) : null; return r ? r.name : 'Confirm with CUE / TVETA'; }, wrap: true },
    { label: 'Placement', get: () => 'Current intake not verified' },
    { label: 'Programme approval', get: () => 'Confirm with regulator' },
    { label: 'Min Grade', get: (c) => c.min_grade || 'None', num: true },
    { label: 'Match Score', get: (c) => `${computeCourseMatch(c).score}%`, num: true, raw: (c) => computeCourseMatch(c).score, better: 'max' }
  ];
  const bestValue = (row) => {
    if (!row.raw) return null;
    const values = courses.map(row.raw).filter((v) => v != null);
    if (new Set(values).size < 2) return null; // all equal — nothing to mark
    return row.better === 'min' ? Math.min(...values) : Math.max(...values);
  };
  const pickerHtml = allSaved.length > 4 ? `
    <details class="inline-detail mb-2">
      <summary>Choose which 2–4 of your ${allSaved.length} saved courses to compare</summary>
      <div class="compare-picker mt-1">
        ${allSaved.map((c) => {
          const checked = compareSelectedIds.includes(c.id);
          const inst = institutionById(c.institution_id);
          return `<label class="compare-pick-item"><input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleCompareCoursePick('${c.id}', this.checked)"> <span>${escapeHtml(c.name)}${inst ? ` · ${escapeHtml(inst.name)}` : ''}</span></label>`;
        }).join('')}
      </div>
    </details>
  ` : '';

  openModal(`
    <h2 class="mb-2">Compare Saved Courses</h2>
    <div class="njia-compare-note" role="note">
      <strong>Compare evidence, not just prices.</strong>
      <p>Only institution-observed or sourced-derived tuition can receive a lowest-cost highlight. Illustrative or unsourced fees remain visible but cannot win a price comparison. Placement, programme approval and funding must be confirmed separately.</p>
      <a href="./research/sources/">Official verification guidance ↗</a>
    </div>
    ${pickerHtml}
    <p class="comparison-hint">↔ Swipe or scroll sideways to see every course · shaded cells mark the best value in each measurable row</p>
    <div class="comparison-scroll" tabindex="0" role="region" aria-label="Saved courses comparison">
      <table class="comparison-table">
        <thead>
          <tr>
            <th scope="col"></th>
            ${courses.map((c) => `<th scope="col">${escapeHtml(c.name)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows.map((row) => {
            const best = bestValue(row);
            return `
            <tr>
              <th scope="row">${row.label}</th>
              ${courses.map((c) => {
                const isBest = best != null && row.raw(c) === best;
                return `<td class="${row.num ? 'num' : ''}${row.wrap ? ' wrap' : ''}${isBest ? ' best' : ''}">${escapeHtml(String(row.get(c)))}</td>`;
              }).join('')}
            </tr>
          `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `);
}

/* ---------- Funding Finder ---------- */
const FUNDING_TYPES = ['all', 'scholarship', 'loan', 'bursary', 'work_study', 'sponsorship'];

function renderFundingFinder(container) {
  const activeType = AppState.decideFilters.fundingType || 'all';
  const grade = getEffectiveGrade();

  let filtered = FUNDING_SOURCES;
  if (activeType !== 'all') filtered = filtered.filter((f) => f.type === activeType);

  /* This sits above every funding card on purpose. Kenya is mid-way through
   * replacing how tertiary education is paid for, the headline "full funding"
   * was widely read as "free", and a reader who takes that at face value is
   * planning a decade around the opposite of what the Bill says. Everything
   * below this notice — every deadline, every award — is described under a
   * model that may not govern the intake they are about to join. */
  const transition = typeof UNIVERSITY_FUNDING_TRANSITION !== 'undefined' ? UNIVERSITY_FUNDING_TRANSITION : null;
  const fundingVerified = FUNDING_SOURCES.filter((f) => f.data_confidence === 'verified').length;
  const todayIso = new Date().toISOString().slice(0, 10);

  container.innerHTML = `
    <p class="text-muted text-sm mb-2"><strong class="num">${fundingVerified}</strong> of <span class="num">${FUNDING_SOURCES.length}</span> funding sources checked against a named public source — deadlines shift each cycle, so confirm directly with the funder before applying.</p>
    <div id="hef-estimator-host">${typeof renderHefFundingEstimator === 'function' ? renderHefFundingEstimator() : ''}</div>
    ${transition ? `
    <div class="data-disclaimer data-disclaimer-alert">
      <span aria-hidden="true">!</span>
      <span><strong>"Full funding" does not mean free.</strong> ${escapeHtml(transition.theMisreading.split('. ').slice(2).join('. '))}
      <br><strong>What is changing:</strong> ${escapeHtml(transition.whatChanged)}
      <br><strong>What nobody can tell you yet:</strong> ${escapeHtml(transition.theUncertainty)}
      <br><strong>What to do:</strong> ${escapeHtml(transition.whatToDo.split('. ').slice(0, 2).join('. '))}.
      <span class="text-muted">${escapeHtml(transition.source)}</span></span>
    </div>` : ''}
    <details class="inline-detail mb-2">
      <summary>${icon('calendar')} Key application windows (${FUNDING_SOURCES.length} funders)</summary>
      <p class="text-muted text-sm mb-2">Deadlines vary by funder and change yearly — confirm the current cycle directly before your window closes.</p>
      <div class="cluster-secondary-list">
        ${FUNDING_SOURCES.map((f) => {
          const expired = fundingIsExpired(f, todayIso);
          const label = f.application_deadline || 'Rolling';
          return `
          <div class="cluster-row">
            <span>${escapeHtml(f.name)}</span>
            <span class="text-muted text-sm">${escapeHtml(label)}${expired ? ` (closed ${escapeHtml(f.valid_until)})` : ''}</span>
          </div>`;
        }).join('')}
      </div>
    </details>

    <div class="filter-row">
      <select id="funding-type-select" class="form-control" aria-label="Filter by funding type" onchange="setFundingTypeFilter(this.value)" style="width:100%;max-width:220px">
        ${FUNDING_TYPES.map((t) => `<option value="${t}" ${activeType === t ? 'selected' : ''}>${t === 'all' ? 'All Funding Types' : t.replace('_', ' ')}</option>`).join('')}
      </select>
    </div>
    <div class="results-grid">${filtered.map((f) => renderFundingCard(f, grade)).join('')}</div>

    ${/* THE QUESTION THIS MODULE ENDS ON AND CANNOT ANSWER.
         *
         * Every card above tells a reader what exists and what it covers. None
         * of them tells them where the rest comes from — and the rest is the
         * part that actually decides whether a place is taken up. A bursary
         * covering 60% still leaves a number someone has to find every term,
         * out of a household budget, alongside whatever debt is already
         * running. Njia has no view on that whatsoever, and pretending
         * otherwise by saying "look for more bursaries" would be advice shaped
         * by what this app happens to hold rather than by the question.
         *
         * Borrowed from a sister tool, which carries the mirror of this card
         * for the same reason: it plans bond ladders and has nothing to say
         * about the budget the monthly contribution comes out of.
         *
         * Stated as a sister tool, not an advert. Both products earn their
         * trust by selling nothing, and a handoff written like marketing would
         * spend exactly the credibility that makes either worth using. No
         * affiliate parameters, no campaign tags — a link. */''}
    <div class="wider-view">
      <span class="wider-view-eyebrow">The wider picture</span>
      <p class="wider-view-q">Njia can tell you what a course costs and what funding exists for it. It has nothing to say about where your family's share comes from.</p>
      <p class="wider-view-a">A bursary that covers most of a fee still leaves a figure somebody has to find every term — out of a household budget, alongside whatever loan is already running. That is a different question from which course to choose, and "just save harder" is not an answer to a family already servicing debt at 20%. JiPange is our sister tool and it is built for that side of it: budgeting, debt, and what a monthly contribution actually costs you.</p>
      <a class="btn btn-secondary btn-sm" href="https://jipangefinance.org/" target="_blank" rel="noopener noreferrer">Open JiPange <span aria-hidden="true">↗</span></a>
      <p class="wider-view-note">Free, no account, and it sells nothing either. Njia earns nothing from this link.</p>
    </div>
  `;
}

function setFundingTypeFilter(type) {
  AppState.decideFilters.fundingType = type;
  saveState();
  renderDecideTabContent();
  document.getElementById('funding-type-select')?.focus({ preventScroll: true });
}

function renderFundingCard(f, userGrade) {
  const eligible = meetsGradeRequirement(userGrade, f.min_grade);
  const gradeUnconfirmed = userGrade == null && !!f.min_grade;
  const isVerified = f.data_confidence === 'verified';
  return `
    <div class="card">
      <div class="flex items-center gap-1" style="flex-wrap:wrap">
        <span class="type-badge">${escapeHtml(f.type.replace('_', ' '))}</span>
        ${isVerified ? '<span class="verified-badge" title="Cross-checked against a public source">✓ Verified</span>' : ''}
      </div>
      <h2>${escapeHtml(f.name)}</h2>
      <div class="njia-funding-evidence" role="note">
        <div class="njia-funding-evidence__head"><strong>Funding evidence</strong><span class="${isVerified ? 'njia-funding-evidence__sourced' : 'njia-funding-evidence__estimate'}">${isVerified ? 'Source reviewed' : 'Details require verification'}</span></div>
        <p>${isVerified ? 'This programme has a source record, but awards, deadlines and eligibility can change each cycle.' : 'Programme amounts and eligibility may be illustrative. Do not use this estimate as an award or approval.'}</p>
        <p><strong>Eligibility:</strong> ${!eligible ? 'Below the listed minimum grade' : gradeUnconfirmed ? 'Your grade has not been confirmed' : 'Preliminary grade screen only'} · <strong>Award:</strong> Not guaranteed</p>
        <a href="./research/sources/">Understand official funding checks ↗</a>
      </div>

      ${fundingIsExpired(f, new Date().toISOString().slice(0, 10)) ? `<p class="text-sm mb-2"><strong>This call closed on ${escapeHtml(f.valid_until)}.</strong> Check whether a new round is open before planning on it.</p>` : ''}
      <p class="text-secondary text-sm mb-2">${escapeHtml(f.description)}</p>
      ${f.checked_at ? `<p class="text-muted text-sm mb-2">Details last checked ${escapeHtml(f.checked_at)}.</p>` : ''}
      ${isVerified ? `<p class="text-muted text-sm mb-2" style="font-style:italic">${escapeHtml(f.verification_note)}</p>` : ''}
      <div class="meta-grid">
        <div class="meta-item"><div class="meta-label">Coverage</div><div class="meta-value">${escapeHtml(f.coverage)}</div></div>
        <div class="meta-item"><div class="meta-label">Max Amount</div><div class="meta-value num">${formatKes(f.max_amount_kes)}</div></div>
        <div class="meta-item"><div class="meta-label">Min Grade</div><div class="meta-value num">${escapeHtml(f.min_grade || 'None')}${!eligible ? ` ${icon('alert')} <span class="text-muted">below grade</span>` : gradeUnconfirmed ? ' (set your grade)' : ''}</div></div>
        <div class="meta-item"><div class="meta-label">Deadline</div><div class="meta-value">${escapeHtml(f.application_deadline || 'Rolling')}</div></div>
      </div>
      <p class="text-muted text-sm mb-1"><strong>Requirements:</strong> ${f.requirements.map(escapeHtml).join(', ')}</p>
      ${/* Two fields that only HELB/HEF carries today, both surfaced rather
            than left in the data. The appeal route is the single action
            available to someone the band has priced out, and the legal status
            is a disclosure the funder and the Court of Appeal both said to
            make — a caveat that lives only in a source file protects nobody. */''}
      ${f.bandAppeal ? `<p class="text-sm mb-1"><strong>Your band can be appealed.</strong> ${escapeHtml(f.bandAppeal)}</p>` : ''}
      ${f.legalStatus ? `<details class="inline-detail"><summary>The legal status of this model — read before planning around it</summary><p class="text-sm">${escapeHtml(f.legalStatus)}</p></details>` : ''}
      ${f.interest_rate ? `<p class="text-muted text-sm mb-1"><strong>Interest:</strong> ${escapeHtml(f.interest_rate)} · <strong>Repayment:</strong> ${escapeHtml(f.repayment_period || 'N/A')}</p>` : ''}
      <div class="btn-row mt-1">
        ${f.application_url ? `<a href="${escapeHtml(f.application_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="display:inline-flex">Apply / Portal ↗</a>` : ''}
        ${f.website && f.website !== f.application_url ? `<a href="${escapeHtml(f.website)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="display:inline-flex">Visit Website ↗</a>` : ''}
      </div>
    </div>
  `;
}

/* A printed course list carries the whole card: every closed "Fees, sources
 * and details" panel is opened for the print and closed again afterwards, so
 * the sheet never loses the evidence the screen folds away. */
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  let openedForPrint = [];
  window.addEventListener('beforeprint', () => {
    openedForPrint = [...document.querySelectorAll('details.course-more:not([open])')];
    openedForPrint.forEach((d) => { d.open = true; });
  });
  window.addEventListener('afterprint', () => {
    openedForPrint.forEach((d) => { d.open = false; });
    openedForPrint = [];
  });
}
