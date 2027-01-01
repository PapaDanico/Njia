/* Njia — app.js
 * Global state, routing, persistence, and shared UI utilities.
 * Loaded first; every other js/*.js file relies on `AppState` and the
 * helpers here (`Njia.*`) existing on the page already.
 */

const STORAGE_KEY = 'njia_state_v1';

const defaultState = () => ({
  currentPage: 'home',
  user: null,
  questionnaire: { answers: {}, completed: false, results: null },
  odysseyPlans: [],
  portfolio: { health: 50, work: 50, play: 50, love: 50 },
  prototypeChecklist: [],
  gravityProblems: [],
  savedCourses: [],
  applications: [],
  okrs: [],
  mentors: [],
  decideFilters: { activeTab: 'courses', cluster: 'all', grade: null, budgetMax: null, mode: 'any', county: 'all', level: 'all', query: '', eligibleOnly: false, savedOnly: false, sortBy: 'match', visibleCount: null },
  // View-only UI state for Track and Design — kept separate from
  // decideFilters (Decide-module-scoped) so clearDecideFilters() can't
  // accidentally drop or corrupt unrelated modules' selections. Also holds
  // each module's active sub-tab, so — like Decide's own activeTab — it
  // survives navigating away and back instead of resetting to the first tab.
  viewFilters: { okrStatus: 'all', okrSort: 'recent', appStatus: 'all', appSort: 'recent', prototypeCluster: null, designActiveTab: 'odyssey', trackActiveTab: 'okrs', helpTab: 'faq', sharedDeviceMode: false }
});

// Nested containers whose individual keys should survive a schema change —
// a plain Object.assign(defaults, parsed) replaces these wholesale, so a
// returning user's saved (older-shape) object silently drops any key added
// to defaultState() since they last saved, with no error and no obvious
// symptom beyond that one feature quietly misbehaving. Merge each one key-
// by-key instead, so `defaultState()` stays the single source of truth for
// backfilling new fields.
//
// Declared before the AppState = loadState() call below, on purpose: `const`
// bindings aren't initialized until execution reaches them, so referencing
// this from inside loadState() before this line had run would throw
// (loadState is a hoisted function declaration, but its call at module load
// happens top-to-bottom same as any other statement).
const MERGED_STATE_CONTAINERS = ['questionnaire', 'portfolio', 'decideFilters', 'viewFilters'];

let AppState = loadState();

function isPlainObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function restoreStateFromObject(parsed) {
  const defaults = defaultState();
  if (!isPlainObject(parsed)) return normalizeState(defaults);
  const merged = Object.assign(defaults, parsed);
  MERGED_STATE_CONTAINERS.forEach((key) => {
    merged[key] = isPlainObject(parsed[key])
      ? Object.assign(defaultState()[key], parsed[key])
      : defaultState()[key];
  });
  return normalizeState(merged);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return restoreStateFromObject(parsed);
  } catch (err) {
    console.warn('Njia: could not read saved state, starting fresh.', err);
    return defaultState();
  }
}

/* Repair the shape of a loaded state before any module renders from it.
 *
 * Njia is an installed PWA that updates itself in place, so a returning user
 * can arrive carrying state written by an older version whose collections had
 * a different shape — and a renderer that does `app.steps.every(...)` on an
 * entry saved before `steps` existed throws, leaving that module a blank page
 * with no way back except clearing site data (which silently destroys
 * everything else they saved). Persisted state is untrusted input; validate it
 * once, here, rather than guarding every read site forever.
 *
 * Repair beats discard: an entry missing a field gets the field back and keeps
 * the user's work. Only entries too malformed to identify are dropped.
 *
 * The three helpers below are function declarations, not `const` arrows, on purpose:
 * loadState() runs at module load (line ~45), which is *above* this point in
 * source order. `const` bindings sit in the temporal dead zone until execution
 * reaches them, so arrow versions would throw ReferenceError inside
 * normalizeState — and loadState's own catch would swallow it and hand back
 * defaultState(), silently wiping the user's saved work on every single load.
 */
function asArray(value) { return Array.isArray(value) ? value : []; }
function asObjects(value) { return asArray(value).filter((entry) => isPlainObject(entry)); }
function asStrings(value) { return asArray(value).filter((entry) => typeof entry === 'string'); }

function normalizeState(state) {
  if (!isPlainObject(state.questionnaire)) state.questionnaire = defaultState().questionnaire;
  if (!isPlainObject(state.questionnaire.answers)) state.questionnaire.answers = {};
  if (state.questionnaire.results) {
    const res = state.questionnaire.results;
    const validPrimary = isPlainObject(res)
      && typeof res.primary === 'string'
      && (typeof CLUSTERS === 'undefined' || Object.prototype.hasOwnProperty.call(CLUSTERS, res.primary));
    if (!validPrimary) {
      state.questionnaire.results = null;
      state.questionnaire.completed = false;
    }
  }

  state.savedCourses = asStrings(state.savedCourses);
  state.gravityProblems = asObjects(state.gravityProblems);
  state.prototypeChecklist = asObjects(state.prototypeChecklist);
  state.mentors = asObjects(state.mentors);

  state.applications = asObjects(state.applications).map((app) => ({
    ...app,
    steps: asObjects(app.steps).map((step) => ({ ...step, done: step.done === true }))
  }));

  state.okrs = asObjects(state.okrs).map((okr) => ({
    ...okr,
    keyResults: asObjects(okr.keyResults).map((kr) => ({ ...kr, done: kr.done === true }))
  }));

  // A plan is identified by its template id; an unrecognised one can't be
  // rendered meaningfully, so it goes. `years` is padded, never truncated —
  // shortening it would delete something the user typed.
  state.odysseyPlans = asObjects(state.odysseyPlans)
    .filter((plan) => typeof plan.id === 'string')
    .map((plan) => {
      const years = asArray(plan.years).map((year) => (typeof year === 'string' ? year : ''));
      while (years.length < 5) years.push('');
      return { ...plan, years };
    });

  return state;
}

/* COUNTING HOW MANY PEOPLE GET SOMEWHERE, WITHOUT LEARNING ANYTHING ABOUT THEM.
 *
 * Njia had no usage measurement at all, deliberately. That is a defensible
 * position right up until someone asks the question that decides whether this
 * project continues: how many young people actually finished the diagnostic?
 * With no answer, Njia cannot be funded, cannot be adopted by a school, and
 * goes stale — which serves a reader far worse than being counted does.
 *
 * So this is the smallest thing that answers it. A milestone requests a static
 * marker file from Njia's own origin. Netlify's server-side analytics then
 * reports how many times each path was requested. That is the whole mechanism.
 *
 * What it CANNOT collect, by construction rather than by promise:
 *
 *   - No identifier of any kind. No session id, no device id, no cookie, no
 *     localStorage key, nothing derived from the state. Two milestones from
 *     one person are indistinguishable from one each from two people, which
 *     means no funnel can ever be traced back to an individual.
 *   - No content. Not the answers, not the cluster result, not which course
 *     was saved. The event name is fixed at the call site and is the entire
 *     payload — hence no query string, no body, and a guard in
 *     tests/analytics.test.js that fails the build if either appears.
 *   - Nothing a web server was not already recording. Netlify has logged every
 *     request for index.html since day one. This adds paths, not surveillance.
 *
 * Do Not Track and Global Privacy Control are honoured, and the failure mode is
 * silence: offline readers are simply not counted. That undercounts exactly the
 * audience Njia cares most about, so treat every figure this produces as a
 * floor. The alternative — queueing events in storage until the device
 * reconnects — would mean keeping a record of behaviour on the reader's phone,
 * which is a worse trade than an undercount.
 *
 * The privacy modal in index.html says all of this in the reader's words. If
 * you add a milestone, say so there too: an accurate promise that nobody
 * updated is how this project's other defects started. */
const MILESTONES = ['diagnostic-completed', 'course-saved', 'application-started', 'report-downloaded'];

function recordMilestone(name) {
  /* An unknown name would request a path that does not exist, so the event
   * would be invisible in analytics AND log a 404 — failing silently in the
   * one direction that looks like "nobody got there". Better to be loud in
   * the console during development and do nothing in production. */
  if (!MILESTONES.includes(name)) {
    console.warn(`recordMilestone: '${name}' is not in MILESTONES — add it there and create m/${name}.txt`);
    return;
  }
  try {
    const dnt = navigator.doNotTrack === '1' || window.doNotTrack === '1'
      || navigator.msDoNotTrack === '1' || navigator.globalPrivacyControl === true;
    if (dnt) return;
    /* keepalive so the request survives the page being closed on the same
     * tick; no-store so neither the browser nor the service worker can serve
     * it from cache and hide the second visit. Errors are swallowed whole:
     * a counter must never be able to break the app it is counting. */
    fetch(`./m/${name}.txt`, { method: 'GET', cache: 'no-store', keepalive: true })
      .catch(() => {});
  } catch (err) {
    /* Deliberately empty. */
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(AppState));
  } catch (err) {
    console.error('Njia: could not persist state (storage full or unavailable).', err);
    showToast('Could not save — device storage may be full.', 'error');
  }
  // Fired regardless of persistence success — in-memory state still changed,
  // so any future reactive view should still be able to re-render off it.
  document.dispatchEvent(new CustomEvent('njia-state-changed', { detail: { state: AppState } }));
}

function resetState() {
  AppState = defaultState();
  saveState();
}

/* ---------- Routing ---------- */
const PAGES = ['home', 'discover', 'design', 'decide', 'connect', 'track', 'help', 'counsellor'];

function navigateTo(pageId, opts = {}) {
  if (!PAGES.includes(pageId)) return;
  if (AppState.currentPage === 'discover' && pageId !== 'discover' && typeof cleanupDiscoverActive === 'function') {
    cleanupDiscoverActive();
  }
  AppState.currentPage = pageId;
  saveState();
  if (!opts.fromHistory && typeof history !== 'undefined' && typeof history.pushState === 'function') {
    const currentHash = window.location.hash.replace('#', '').split('?')[0];
    const targetHash = pageId === 'home' ? '' : pageId;
    if (currentHash !== targetHash) {
      try {
        const nextUrl = targetHash ? `#${targetHash}` : `${window.location.pathname}${window.location.search}`;
        history.pushState({ page: pageId }, '', nextUrl);
      } catch (_) { /* opaque/file origins may restrict pushState */ }
    }
  }
  // focusHeading: true only for user-triggered navigation, not the initial
  // render — stealing focus on first load would be surprising, not helpful.
  const runRender = () => renderRoute({ focusHeading: true });
  const reduceMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!opts.instant && typeof document.startViewTransition === 'function' && !reduceMotion) {
    document.startViewTransition(runRender);
  } else {
    runRender();
  }
}

const PAGE_LABELS = { home: '', discover: 'Discover', design: 'Design', decide: 'Decide', connect: 'Connect', track: 'Track', help: 'Help', counsellor: 'Counsellor' };

// Nudge toward Track when there's saved-but-unstarted work — a subtle
// signal, not a notification count. Reactive to njia-state-changed too,
// so saving a course updates the badge without needing a page change.
function updateTrackBadge() {
  const needsAttention = AppState.savedCourses.length > 0 && AppState.applications.length === 0;
  document.querySelector('.nav-item[data-page="track"]')?.classList.toggle('has-badge', needsAttention);
  const n = AppState.savedCourses.length;
  const mobileSaved = document.getElementById('mobile-saved-link');
  if (mobileSaved) mobileSaved.textContent = n > 0 ? `Saved courses (${n})` : 'Saved courses';
  const desktopSaved = document.getElementById('desktop-saved-link');
  if (desktopSaved) desktopSaved.textContent = n > 0 ? `Saved (${n})` : 'Saved';
}

// The header CTA mirrors the hero CTA's state wording — it lives outside
// renderHomePage's innerHTML, so it needs its own sync point.
function updateHeaderCta() {
  const answeredCount = Object.keys(AppState.questionnaire?.answers || {}).length;
  const text = AppState.questionnaire.completed
    ? 'Revisit Discovery'
    : answeredCount > 0 ? 'Resume Discovery' : 'Start Discovery';
  const headerBtn = document.getElementById('header-cta-btn');
  if (headerBtn) headerBtn.textContent = text;
}

/* Shared WAI-ARIA tablist keyboard navigation (ArrowLeft/Right/Home/End). */
function handleTablistKeydown(event) {
  const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
  if (!keys.includes(event.key)) return;
  const list = event.currentTarget;
  const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
  const idx = tabs.indexOf(document.activeElement);
  if (idx === -1 || !tabs.length) return;
  event.preventDefault();
  let next = idx;
  if (event.key === 'ArrowRight') next = (idx + 1) % tabs.length;
  else if (event.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = tabs.length - 1;
  tabs[next].focus();
  tabs[next].click();
}

/* ---------- Header: grouped nav dropdowns + mobile menu ---------- */
function closeNavDropdowns(restoreFocus = false) {
  const openBtn = restoreFocus ? document.querySelector('.landing-nav-dropdown-btn[aria-expanded="true"]') : null;
  document.querySelectorAll('.landing-nav-dropdown-menu.open').forEach((m) => m.classList.remove('open'));
  document.querySelectorAll('.landing-nav-dropdown-btn[aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  if (openBtn) openBtn.focus();
}

function toggleNavDropdown(btn) {
  const menu = btn.parentElement?.querySelector('.landing-nav-dropdown-menu');
  if (!menu) return;
  const wasOpen = menu.classList.contains('open');
  closeNavDropdowns();
  if (!wasOpen) {
    menu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

// Kept as an alias — navigateTo() and the document click handler call it.
function closeModulesDropdown(restoreFocus = false) { closeNavDropdowns(restoreFocus); }

/* Learn-menu links target landing sections; from a module page, go home
 * first and scroll once the landing has rendered. */
function goHomeAndScroll(id) {
  if (AppState.currentPage !== 'home') navigateTo('home');
  requestAnimationFrame(() => scrollToLanding(id));
}

/* The Application Clock CTA and funding links land directly on the
 * Decide module's Funding tab. */
function goToFundingTab() {
  AppState.decideFilters.activeTab = 'funding';
  navigateTo('decide');
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const toggle = document.getElementById('nav-toggle');
  if (!menu || !toggle) return;
  const isOpen = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  /* Open directly under the header's real bottom edge. The identity bar above
     the header moved it down, and a sticky header sits at the top once the
     page is scrolled, so a fixed offset either covered the close button or
     opened off-screen. */
  if (isOpen) {
    const header = document.querySelector('.app-header');
    const top = header ? Math.max(0, Math.round(header.getBoundingClientRect().bottom)) : 0;
    menu.style.top = top + 'px';
    menu.style.maxHeight = 'calc(100vh - ' + top + 'px)';
  }
}

function closeMobileMenu(restoreFocus = false) {
  const menu = document.getElementById('mobile-menu');
  const toggle = document.getElementById('nav-toggle');
  if (!menu || !menu.classList.contains('open')) return;
  menu.classList.remove('open');
  if (toggle) {
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  }
}

function navigateAndCloseMenu(page) {
  closeMobileMenu();
  navigateTo(page);
}

function scrollAndCloseMenu(id) {
  const wasOpen = document.getElementById('mobile-menu')?.classList.contains('open');
  closeMobileMenu();
  if (AppState.currentPage !== 'home') navigateTo('home');
  // Let the drawer's close transition (and the overflow:hidden release)
  // settle before scrolling, so the anchor lands where expected instead
  // of the mid-close layout shift throwing scrollIntoView off.
  if (wasOpen) setTimeout(() => scrollToLanding(id), 150);
  else requestAnimationFrame(() => scrollToLanding(id));
}

/* ---------- Page modules, loaded on demand ----------
 *
 * These were <script defer> in index.html, so every visit paid for all of them
 * before the page finished loading — including the large majority of visits
 * that never leave the landing page. Measured on a throttled connection
 * matching this audience's hardware (400kbps, 400ms RTT, 4x CPU, gzip on as in
 * production):
 *
 *                    before      after
 *   DOMContentLoaded  6,917ms    5,192ms    -1,725ms  (-25%)
 *   load              7,202ms    5,211ms    -1,991ms  (-28%)
 *   transfer            268KB      187KB      -81KB
 *
 * First contentful paint did not move — 2,088ms against 2,068ms — because
 * `defer` already kept these off the paint path. What they were blocking was
 * the point at which the page is finished and quiet, which on a cheap phone is
 * also the point at which it stops feeling busy.
 *
 * A first measurement said the saving was five seconds. That was taken against
 * python's http.server, which does not gzip, so it was measuring a download
 * Netlify never serves. Re-measured with compression it is two. Serve the way
 * production serves before believing a number.
 *
 * WHY THIS IS NOT A BUILD STEP. No bundler, no import(), no module graph — one
 * injected <script> per page, which is the same mechanism index.html used, just
 * later. The service worker still precaches all six, so an installed app is
 * unaffected and offline still works.
 *
 * DECIDE IS NOT IN THIS LIST. app.js calls feeBasis() and clearDecideFilters()
 * from decide.js to build the landing page's provenance numbers, so deferring
 * it threw "feeBasis is not defined" on every load — through a green unit
 * suite, caught by the functional probe. Freeing it means lifting feeBasis into
 * a shared file, and tools/build-open-data.mjs, tools/build-provision-analysis.mjs
 * and two test files all read it out of js/decide.js by name. That is a
 * worthwhile follow-up and a separate change.
 *
 * TWO PATHS, AND THE SECOND ONE IS THE RARE ONE. After `load` fires, the five
 * fetch during idle time, so by the time a human has read the hero and clicked
 * anything they are already there. If a navigation does arrive first —
 * a deep link, a fast clicker, an automated probe — renderRoute loads the one
 * it needs and calls itself back. renderRoute already looked its renderers up
 * on `window` at call time and already no-opped when one was missing, so the
 * retry needed no new state, only somewhere to hang the wait. */
/* Each page names the scripts it needs, IN LOAD ORDER, ending with its own
 * module. The data files come first because the modules evaluate them at load
 * rather than at call: decide.js builds its county list at module scope, so
 * arriving before data/institutions.js is a ReferenceError, not a late render.
 *
 * DECIDE IS IN THIS LIST NOW, which it could not be before. It was eager
 * because app.js called feeBasis() from it to build the landing page's
 * provenance numbers; those are precomputed into data/landing-stats.js by
 * tools/build-landing-stats.mjs, so the shell no longer needs decide.js, the
 * catalogue or the institution register to render.
 *
 * Two of those files were the largest things on the critical path.
 * data/courses.js is 57.6KB gzipped and js/decide.js 28.7KB — with
 * data/institutions.js, 86.3KB of the 215KB that blocked DOMContentLoaded, for
 * a page that displays eight integers and no course. Measured over a gzipping
 * server on throttled 3G, median of three: DCL 5,635ms to 3,693ms, a 34% cut,
 * and the render-blocking request count from 9 to 6.
 *
 * FIRST PAINT IS UNCHANGED at ~2,000ms, because it never waited on these — it
 * waits on the stylesheet. The gain is entirely in when the page starts
 * answering taps. Worth stating plainly rather than rounding up into "loads
 * two seconds faster", which is the claim the numbers do not support.
 *
 * The ordering only works because injected scripts carry async=false below,
 * which preserves insertion order the way a parser-inserted script does. */
const PAGE_MODULE = {
  /* Discover carries js/decide.js as well, and that is a real dependency rather
     than caution: the report's course suggestions sort by GRADE_ORDER and filter
     by meetsGradeRequirement(), both defined in decide.js. Listing only the data
     files threw "GRADE_ORDER is not defined" on the results screen — through a
     green 267-test suite, caught by the functional probe, which is the second
     time this exact shape of mistake has been made and caught the same way.
     Lifting those two into a shared file would be tidier and would touch four
     other readers that address decide.js by name; not worth folding into this
     change. */
  discover: ['data/institutions.js', 'data/courses.js', 'data/labour-market.js', 'data/funding.js', 'data/regulators.js', 'data/subject-rules.js', 'js/readiness.js', 'js/decide.js', 'js/discover.js'],
  design: ['data/institutions.js', 'data/courses.js', 'js/design.js'],
  decide: ['data/institutions.js', 'data/courses.js', 'data/labour-market.js', 'data/funding.js', 'data/regulators.js', 'data/subject-rules.js', 'js/readiness.js', 'js/decide.js'],
  connect: ['data/labour-market.js', 'js/connect.js'],
  track: ['js/track.js'],
  help: ['data/labour-market.js', 'js/tools-guides.js', 'js/help.js'],
  counsellor: ['data/institutions.js', 'data/courses.js', 'data/labour-market.js', 'data/funding.js', 'data/regulators.js', 'data/subject-rules.js', 'js/readiness.js', 'js/decide.js', 'js/counsellor.js']
};
/* SETTLED IS NOT LOADED, AND THAT DISTINCTION IS THE WHOLE OF THIS BLOCK.
 *
 * The first version of this resolved on failure as well as success so that a
 * module which would not load left "an empty page rather than a promise nobody
 * settles and a UI frozen mid-navigation". It cached the promise, and
 * renderRoute retried by awaiting it and calling itself. Those two facts
 * together produced the exact freeze the comment promised to avoid: the cached
 * promise was already resolved, so the retry re-entered on the next microtask,
 * found the renderer still missing, and asked again. Microtasks drain before
 * the event loop runs, so the loop never yielded — the tab stopped dead rather
 * than rendering an empty page. Measured with one module aborted: the main
 * thread did not answer in 6s and a click on the nav timed out.
 *
 * Two things make that impossible now.
 *
 * ATTEMPTS ARE COUNTED, so the retry terminates. renderRoute only re-enters
 * while attempts remain; when they run out it renders a failure the reader can
 * act on, which is what the original comment was reaching for.
 *
 * THE RENDERER IS THE PROOF, not the event. A script with a syntax error fires
 * onload, not onerror, so "settled" says nothing about whether the module
 * defined anything. Only the renderer's own presence does. On failure the
 * cached promise is discarded so a later navigation makes a genuinely new
 * request rather than replaying a stale resolution.
 *
 * The second attempt is not padding. The idle prefetch below requests all five
 * modules on every load, unprompted, so the likeliest failure by far is one
 * dropped request on a mobile connection that is fine again seconds later when
 * the reader actually taps the page. Measured: without a retry the app made
 * exactly one request for that module and never made another for the rest of
 * the session. */
const MODULE_MAX_ATTEMPTS = 2;
const scriptLoads = {};
const moduleAttempts = {};
const rendererName = (page) => `render${page[0].toUpperCase()}${page.slice(1)}Page`;

/* Keyed by src, not by page, so data/courses.js is fetched once and shared by
   Discover, Design and Decide rather than three times. */
function loadScript(src) {
  if (!scriptLoads[src]) {
    scriptLoads[src] = new Promise((resolve) => {
      const el = document.createElement('script');
      el.src = `./${src}`;
      /* async=false keeps injected scripts in insertion order, which is what
         lets a module rely on the data file listed before it. */
      el.async = false;
      el.onload = () => resolve(true);
      el.onerror = () => { delete scriptLoads[src]; resolve(false); };
      document.head.appendChild(el);
    });
  }
  return scriptLoads[src];
}

function ensurePageModule(page) {
  const scripts = PAGE_MODULE[page];
  if (!scripts) return Promise.resolve();
  moduleAttempts[page] = (moduleAttempts[page] || 0) + 1;
  /* Injected together in one tick rather than chained: async=false already
     guarantees execution order, so serialising the requests would only add a
     round trip per file on the connection least able to afford one. */
  return Promise.all(scripts.map(loadScript)).then(() => {
    /* The renderer is the proof, not the load event — a script with a syntax
       error fires onload. If it is missing, drop every cached promise for this
       page so a later navigation makes genuinely new requests rather than
       replaying stale resolutions. */
    if (typeof window[rendererName(page)] !== 'function') {
      scripts.forEach((src) => { delete scriptLoads[src]; });
    }
  });
}

/* Reachable from the failure state's button. Clears the attempt count as well
   as the cached promise, because a reader pressing "Try again" has usually
   just done something about the connection. */
function retryPageModule(page) {
  const scripts = PAGE_MODULE[page];
  if (!scripts) return;
  scripts.forEach((src) => { delete scriptLoads[src]; });
  delete moduleAttempts[page];
  renderRoute({ focusHeading: true });
}

function renderPageModuleFailure(page) {
  const el = document.getElementById(`page-${page}`);
  if (!el) return;
  /* Says which section, says the likeliest cause, and says the reader's own
     work is safe — that last line matters because everything Njia holds lives
     in this browser, so "something failed to load" is a frightening sentence
     if you have just spent twenty minutes on a questionnaire. */
  el.innerHTML = `
    <div class="empty-state" role="alert">
      <div class="icon-disc">${icon('alert')}</div>
      <h1>${escapeHtml(PAGE_LABELS[page] || page)} didn't load</h1>
      <p>This section needs one more file and it didn't arrive — usually a dropped
         connection. Your saved courses and answers are safe on this device.</p>
      <button type="button" class="btn btn-primary" onclick="retryPageModule('${page}')">Try again</button>
    </div>`;
}

function syncBottomNavActive() {
  const activeKey = AppState.currentPage === 'decide' && AppState.decideFilters?.activeTab === 'funding'
    ? 'funding'
    : AppState.currentPage;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    const isActive = btn.dataset.page === activeKey;
    btn.classList.toggle('active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
}

function renderRoute({ focusHeading = false } = {}) {
  PAGES.forEach((id) => {
    const el = document.getElementById(`page-${id}`);
    if (!el) return;
    el.classList.toggle('active', id === AppState.currentPage);
  });
  syncBottomNavActive();
  updateTrackBadge();
  updateHeaderCta();
  if (typeof syncSharedDeviceBanner === 'function') syncSharedDeviceBanner();
  document.body.dataset.page = AppState.currentPage;
  closeMobileMenu();
  closeModulesDropdown();
  const label = document.getElementById('header-page-label');
  if (label) label.textContent = PAGE_LABELS[AppState.currentPage] ? `· ${PAGE_LABELS[AppState.currentPage]}` : '';
  window.scrollTo(0, 0);

  const renderers = {
    home: renderHomePage,
    discover: window.renderDiscoverPage,
    design: window.renderDesignPage,
    decide: window.renderDecidePage,
    connect: window.renderConnectPage,
    track: window.renderTrackPage,
    help: window.renderHelpPage,
    counsellor: window.renderCounsellorPage
  };
  const renderFn = renderers[AppState.currentPage];
  if (typeof renderFn === 'function') {
    renderFn();
  } else if (PAGE_MODULE[AppState.currentPage]
      && (moduleAttempts[AppState.currentPage] || 0) < MODULE_MAX_ATTEMPTS) {
    /* The module has not arrived yet. Fetch it and come back — the shell above
       has already switched pages, so the reader sees the right page frame while
       its contents are on the way. focusHeading is passed on rather than
       dropped, so the heading takes focus once there is a heading to take it.

       The attempt guard is what stops this being a loop: without it the retry
       re-enters on an already-resolved promise and never yields. */
    ensurePageModule(AppState.currentPage).then(() => renderRoute({ focusHeading }));
    return;
  } else if (PAGE_MODULE[AppState.currentPage]) {
    /* Attempts exhausted and still no renderer. Fall through to focusHeading so
       the message takes focus rather than leaving it on whatever was there. */
    renderPageModuleFailure(AppState.currentPage);
  }

  if (focusHeading) {
    const heading = document.getElementById(`page-${AppState.currentPage}`)?.querySelector('h1, h2');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }
}

/* ---------- Toast ---------- */
function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const icons = { success: 'check-circle', error: 'alert', info: 'info' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `${icon(icons[type] || icons.info)}<span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}

/* ---------- Modal ---------- */
let modalPreviouslyFocused = null;

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter((el) => el.offsetParent !== null);
}

function openModal(contentHtml) {
  const overlay = document.getElementById('modal-overlay');
  const sheet = document.getElementById('modal-sheet-content');
  const dialog = document.querySelector('.modal-sheet');
  if (!overlay || !sheet || !dialog) return;
  sheet.innerHTML = contentHtml;

  // Modal content is not consistently h3 — the comparison sheet leads with an
  // h2 — so looking for h3 alone silently dropped aria-labelledby and left the
  // dialog unnamed for screen readers. Take whichever heading comes first.
  const heading = sheet.querySelector('h1, h2, h3, h4');
  if (heading) {
    if (!heading.id) heading.id = uid('modal-h');
    dialog.setAttribute('aria-labelledby', heading.id);
  } else {
    dialog.removeAttribute('aria-labelledby');
  }

  if (!overlay.classList.contains('open')) {
    modalPreviouslyFocused = document.activeElement;
  }
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  const appRoot = document.getElementById('app');
  if (appRoot) appRoot.inert = true;
  // Without this the page behind the sheet scrolls under the user's finger on
  // a phone, which reads as the modal having lost its place.
  document.body.classList.add('modal-open');

  const focusables = getFocusableElements(dialog);
  (focusables[0] || dialog).focus({ preventScroll: true });
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  const appRoot = document.getElementById('app');
  if (appRoot) appRoot.inert = false;
  document.body.classList.remove('modal-open');
  if (modalPreviouslyFocused && modalPreviouslyFocused.isConnected && modalPreviouslyFocused.offsetParent !== null && typeof modalPreviouslyFocused.focus === 'function') {
    modalPreviouslyFocused.focus({ preventScroll: true });
  } else {
    const toggle = document.getElementById('nav-toggle');
    const fallback = (toggle && toggle.offsetParent !== null) ? toggle : document.getElementById('main-content');
    fallback?.focus({ preventScroll: true });
  }
  modalPreviouslyFocused = null;
}

/* ---------- Shared utilities ---------- */
/* The questionnaire's two free-text answers, read back by name.
 *
 * They were stored and never read anywhere: the only access was
 * js/discover.js re-filling the textarea when a reader navigated back. So the
 * app asked a young person to write something reflective and then discarded
 * it — and in one case had told them what it would do with it, which is the
 * part that made this a broken promise rather than an unused field.
 *
 * Lives here rather than in js/discover.js because js/design.js needs it too
 * and does not load discover.js; putting it there would have thrown on the
 * Odyssey tab, which is the shape of failure this repo has shipped twice and
 * the PROVIDERS guard in tests/landing-stats.test.js now exists to catch. */
function questionnaireText(id) {
  const answer = AppState.questionnaire?.answers?.[id];
  return answer && typeof answer.value === 'string' ? answer.value.trim() : '';
}

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatArticle(noun) {
  const word = String(noun || '').trim().split(/\s+/)[0] || '';
  if (!word) return 'a';
  if (/^[A-Z]{2,}$/.test(word)) return /^[AEFHILMNORSX]/.test(word) ? 'an' : 'a';
  if (/^(uni|use|usu|eur|one|once)/i.test(word)) return 'a';
  if (/^(hour|honest|honour|honor|heir)/i.test(word)) return 'an';
  return /^[aeiou]/i.test(word) ? 'an' : 'a';
}

function copyTextWithFallback(text, successMsg = 'Copied to clipboard.', fallbackEl = null) {
  const fallbackCopy = () => {
    try {
      const target = fallbackEl || document.createElement('textarea');
      if (!fallbackEl) {
        target.value = text;
        target.setAttribute('readonly', '');
        target.style.position = 'fixed';
        target.style.top = '-9999px';
        target.style.left = '-9999px';
        document.body.appendChild(target);
      }
      target.focus();
      target.select();
      const ok = typeof document.execCommand === 'function' && document.execCommand('copy');
      if (!fallbackEl) target.remove();
      if (ok) {
        showToast(successMsg, 'success');
      } else {
        showToast('Could not copy automatically — please select and copy the text manually.', 'info');
      }
    } catch (_) {
      showToast('Could not copy automatically — please select and copy the text manually.', 'info');
    }
  };
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg, 'success');
    }).catch(fallbackCopy);
    return;
  }
  fallbackCopy();
}

function openHelpSection(sectionId) {
  AppState.viewFilters.helpTab = 'faq';
  saveState();
  navigateTo('help');
  const openTarget = () => {
    const target = document.getElementById(sectionId);
    if (!target) return false;
    if (target.tagName === 'DETAILS') target.open = true;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const summary = target.querySelector('summary');
    if (summary) summary.focus({ preventScroll: true });
    return true;
  };
  if (!openTarget()) {
    ensurePageModule('help').then(() => {
      requestAnimationFrame(() => {
        if (!openTarget()) setTimeout(openTarget, 60);
      });
    });
  }
}

function formatKes(amount) {
  if (amount == null) return 'N/A';
  return `Ksh ${Number(amount).toLocaleString('en-KE')}`;
}

function formatPercent(fraction) {
  if (fraction == null) return 'N/A';
  return `${Math.round(fraction * 100)}%`;
}

function uid(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function replayFadeIn(el) {
  if (!el) return;
  el.classList.remove('fade-in');
  void el.offsetWidth; // force reflow so the animation restarts on re-render
  el.classList.add('fade-in');
}

/* ---------- Theme ----------
 * data-theme is stamped pre-paint by the inline script in index.html;
 * this manager keeps the toggle button, meta theme-color and system-
 * preference changes in sync with it. */
const THEME_COLORS = { light: '#FAF9F5', dark: '#17120D' };

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  const btn = document.getElementById('theme-btn');
  if (btn) {
    btn.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('njia-theme', next); } catch (e) { /* private mode */ }
  applyTheme(next);
}

function initTheme() {
  applyTheme(document.documentElement.dataset.theme || 'light');
  // Follow system changes only while the user hasn't made an explicit choice.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let stored = null;
    try { stored = localStorage.getItem('njia-theme'); } catch (err) { /* ignore */ }
    if (stored !== 'light' && stored !== 'dark') applyTheme(e.matches ? 'dark' : 'light');
  });
}

/* Chrome icon from the sprite in index.html — see DESIGN.md: app chrome
 * uses stroke SVGs, emoji is reserved for content voice. */
function icon(name, cls = '') {
  return `<svg class="icon${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}

function emptyState(iconName, title, description, ctaLabel, ctaOnClick) {
  return `
    <div class="empty-state">
      <div class="icon-disc" aria-hidden="true">${icon(iconName)}</div>
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(description)}</p>
      ${ctaLabel ? `<button type="button" class="btn btn-primary" style="width:auto;display:inline-flex" onclick="${ctaOnClick}">${escapeHtml(ctaLabel)}</button>` : ''}
    </div>`;
}

/* ---------- Home page — the landing page. This does the selling; the
 * footer at the bottom carries secondary info (legal, sources, contact).
 * See css/styles.css "LANDING PAGE" block for the scoped light theme. */

const LANDING_EVIDENCE = [
  {
    num: '993,226', label: 'KCSE candidates, 2025',
    body: 'Nearly a million Kenyan youth face the exact same fork in the road every single year — most without a data-driven way to choose.',
    source: 'Source: KUCCPS / Ministry of Education, reported July 2026.'
  },
  {
    // The single most important number on this page. Middle-level colleges hold
    // capacity for 1,132,531 students; 293,869 were placed. The places are not
    // the scarce thing, which is the whole reason this platform exists — and
    // until this cycle's figures were sourced, Njia asserted that rather than
    // showing it.
    num: '1,132,531', label: 'middle-level places available · 293,869 filled',
    body: 'Middle-level colleges — diploma, certificate and artisan — have capacity for over 1.1 million students. Across every institution type, 293,869 candidates were placed. Roughly four in five places go unfilled while young people conclude there is nothing for them. The shortage is not of places. It is of a way to find them, price them, and pay for them.',
    source: 'Sources: KUCCPS 2025/26 placement reporting; middle-level capacity per KUCCPS, cross-reported August 2026.'
  },
  {
    // Deliberately shows the range, not one number. Kenyan youth unemployment
    // is reported anywhere from ~12% to ~67% purely on definition — age band,
    // and whether "unemployed" means the strict ILO test or the far broader
    // "not in adequate employment". A platform that picks the scariest figure
    // to make its own case is doing the thing Njia exists to correct.
    num: '15%–67%', label: 'youth unemployment, depending on what you count',
    body: 'The strict measure (ages 15–24, actively job-hunting) is about 15%. The fresh-graduate band, 20–29, runs near 32%. The broadest measure — ages 15–34 without adequate employment, including underemployment and informal work below skill level — reaches around 67%. All three are real; they answer different questions. Njia shows you which is which rather than picking the one that makes the strongest headline.',
    source: 'Sources: modelled ILO estimate, 2025; Kenyan labour force analysis; broad-measure reporting of KNBS data.'
  },
  {
    num: '8,915', label: 'degree-qualifiers who chose TVET instead',
    body: 'Of the candidates who qualified for a degree, only a small fraction chose a shorter, often cheaper TVET pathway. The assumption is that a degree pays better. Kenya has roughly 5,000 engineers and architects and fewer than 2,000 trained plumbers, painters and masons — and certified artisan day rates have tripled since 2012, to Ksh 2,500–3,000. Those are day rates for certified work, not salaries, and the work is often irregular. But the prestige ranking is not tracking the money.',
    source: 'Sources: KUCCPS 2025 placement announcement, Ministry of Education; KNBS construction labour index and construction-sector reporting, cross-reported August 2026.'
  }
];

// Computed live from the bundled data files, not hardcoded — so this
// can't drift out of sync as courses/institutions/funding sources are
// added or removed. Mirrors the same verified-count logic Decide shows.
function renderNjiaNumbersCard() {
  const clusterCount = Object.keys(CLUSTERS).length;
  /* READ FROM data/landing-stats.js, NOT COMPUTED HERE.
   *
   * Every figure below used to be counted live off COURSES and INSTITUTIONS,
   * with the fee groups classified by feeBasis() from decide.js. That was the
   * right instinct — a hardcoded 469 goes stale silently on the most-read page
   * on the domain — and it cost 86.3KB gzipped on the critical path to render
   * eight integers on a page that shows no course. Measured over a gzipping
   * server on throttled 3G: DOMContentLoaded 5,635ms to 3,693ms once the
   * catalogue came off the critical path, a 34% cut.
   *
   * The live-computation property is kept rather than traded away.
   * tools/build-landing-stats.mjs does the same counting at build time, reading
   * the SAME feeBasis() out of js/decide.js by brace extraction rather than
   * reimplementing it, and tests/landing-stats.test.js recomputes every field
   * from the catalogue and fails if this file has drifted. So the numbers still
   * cannot go stale — they just are not counted on a reader's phone.
   *
   * Two notes preserved from what stood here, because both are still true and
   * both are why the fields are named as they are:
   *
   * `institutions` counts institutions that actually carry a course, never
   * INSTITUTIONS.length — two register entries have no course attached, and
   * quoting the register size told readers Njia covered places it could not
   * send them to.
   *
   * `published` is feeBasis() === 'published'. It used to count
   * fees_confidence === 'verified' and call the result "cross-checked against a
   * named source": 274 of 391, where the true figure was 22. Two screens made
   * the same overstatement in the same words, which is what happens when a
   * claim is computed twice instead of once. */
  const listedInstitutions = LANDING_STATS.institutions;
  const countyCount = LANDING_STATS.counties;
  const publishedCount = LANDING_STATS.published;
  const derivedCount = LANDING_STATS.derived;
  /* LEAD WITH THE REPRESENTATIVE FIGURE, NOT THE NARROWEST ONE.
   *
   * This tile used to read "14/1279" in the largest type on the page, with the
   * 315 derived fees buried in prose after an em-dash. Every number in it was
   * true and the card still misinformed: a reader sees 14 of 1,279 and concludes
   * the catalogue holds fourteen fees, when in fact a third of it carries a fee
   * traceable to something published.
   *
   * That is this project's own "not published reads as nothing to know" failure,
   * arriving on the landing page instead of a course card. The fix is the same
   * one the fee-guidance work already applied: report what is actually known,
   * and keep the strict tier named rather than leading with it.
   *
   * `published` is still shown, because it is the honest ceiling on what this
   * build can earn - fee_observed means someone read a total off the
   * institution's own schedule, and every host is egress-blocked, so it is
   * capped by the environment rather than by effort. It is a sub-clause now,
   * not the headline. */
  const sourcedFeeCount = publishedCount + derivedCount;
  /* Courses, not courses + funding sources. The old denominator added the 12
   * funding records to a numerator counted over course fees, so the ratio
   * compared two different populations — and the same mixed denominator on the
   * Decide page left 51 of 412 records in no stated group at all. A fee basis
   * is a claim about a course; funding provenance is a separate claim about a
   * separate record, and it now gets its own line rather than being folded in
   * to make a ratio look better. */
  const totalRecords = LANDING_STATS.courses;
  /* THE COMPLETENESS FIGURE, AND WHY IT IS NOT "ALL FIELDS POPULATED".
   *
   * The obvious reading of a 100% data-integrity target is every column full.
   * This catalogue cannot honestly reach that and should not try: Kenya
   * publishes no per-course graduate outcomes, so employment_rate and
   * median_salary_kes are null on all 680 records by decision, and half of
   * Kenyan TVET publishes no fee at all. Filling those to make a dashboard read
   * 100% is precisely how Ksh 420,000 came to sit on twelve unrelated degrees.
   *
   * The completeness that IS real, and is this project's whole claim: every
   * record accounts for itself. All 680 carry a verification note, all 680 land
   * in exactly one of the five fee bases, and all 348 with no fee say which kind
   * of absence it is rather than leaving a blank a reader could read as free.
   * Both figures come from LANDING_STATS, computed from the catalogue at build
   * time, so the card falls to 679/680 the moment a record stops accounting for
   * itself instead of continuing to advertise a number someone once typed. */

  return `
    <section class="landing-numbers-card" aria-labelledby="landing-numbers-title">
      <h2 class="landing-numbers-title" id="landing-numbers-title">What Njia holds today</h2>
      <div class="landing-numbers-grid">
        <div class="landing-numbers-item">
          <span class="landing-numbers-figure">${LANDING_STATS.distinctProgrammes}</span>
          <span class="landing-numbers-label">programmes in ${clusterCount} career clusters, at ${LANDING_STATS.courses} places you could apply</span>
        </div>
        <div class="landing-numbers-item">
          <span class="landing-numbers-figure">${listedInstitutions}</span>
          <span class="landing-numbers-label">institutions across ${countyCount} counties</span>
        </div>
        <div class="landing-numbers-item">
          <span class="landing-numbers-figure">${LANDING_STATS.fundingSources}</span>
          <span class="landing-numbers-label">funding sources tracked</span>
        </div>
        <div class="landing-numbers-item">
          <span class="landing-numbers-figure">${sourcedFeeCount}/${totalRecords}</span>
          <span class="landing-numbers-label">courses with a fee traceable to a published source</span>
        </div>
        <div class="landing-numbers-item">
          <span class="landing-numbers-figure">${LANDING_STATS.withNote}/${totalRecords}</span>
          <span class="landing-numbers-label">records that say where their fee came from, or why there is none</span>
        </div>
      </div>
      <details class="landing-numbers-note">
        <summary>How these are counted</summary>
        <p>Of the ${sourcedFeeCount} fees, ${publishedCount} were read off the institution’s own schedule for that exact course and ${derivedCount} were worked out by applying a rate the institution publishes. Records with no fee that say which kind of absence it is: ${LANDING_STATS.feeAbsentStated}/${LANDING_STATS.feeAbsent}. Not every number is filled in, but every number is accounted for. Computed from the dataset this app ships; Decide names all five fee groups. <a href="./counties/">Browse courses by county</a>.</p>
      </details>
    </section>
  `;
}

/* THE ECONOMY YOU'RE CHOOSING INTO.
 *
 * Njia's whole argument is that a course is a position in an economy, and until
 * now the app never showed the economy. The KNBS sector research existed and
 * sat in a test fixture marked "NOT SHIPPED"; a reader could learn a course
 * costs Ksh 67,189 and needs a C- and nothing at all about the industry on the
 * far end of it.
 *
 * Sorted by growth and computed from the shipped register — a sister tool's
 * landing page derives every figure from the same JSON its calculators read,
 * precisely so the marketing cannot drift from the product, and that discipline
 * is worth more here than a prettier hand-written number. Sectors with no
 * sourced figure are listed by name at the end rather than dropped: an omission
 * a reader can see is research, an omission they cannot is an accident.
 *
 * The catalogue count sits beside the growth rate deliberately, and is labelled
 * as what it is. Njia lists 113 health records because KMTC runs forty campuses,
 * not because health is 28% of the economy — and putting our own supply skew on
 * the landing page next to the national figures is the only honest way to show
 * either. */
function renderEconomySection() {
  if (typeof SECTORS === 'undefined' || typeof ECONOMY === 'undefined') return '';

  /* `routes`, not `courses`. These are catalogue records — places you could
   * apply — and KMTC teaches one national programme set at forty-odd campuses,
   * so calling them courses overstates breadth twofold. The table header and
   * caption say "routes" for the same reason. */
  const counted = SECTORS.map((s) => ({
    sector: s,
    pace: sectorPace(s),
    /* Precomputed per sector for the same reason as the figures above: matching
       469 course names against 19 sector regexes is 8,911 regex tests to render
       a table of 19 rows, and doing it on the reader's phone meant shipping the
       catalogue to a page that lists no course. sectorForCourse() still owns
       the rule — tools/build-landing-stats.mjs calls it, rather than a second
       copy of the matching. */
    routes: LANDING_STATS.sectorRoutes[s.id] || 0
  }));
  /* Sourced first, fastest at the top; unsourced sectors follow, in the table
     rather than in a footnote.

     They were relegated to a closing sentence in the first cut, and that hid
     the single most useful row on the page: health has no KNBS figure here, and
     it is 27% of Njia's catalogue. A reader comparing national growth against
     our coverage cannot see the biggest distortion in the comparison if the
     sector carrying it has been filtered out for lacking one of the two
     columns. The growth cell says "not sourced" and the route count stands. */
  const paced = counted.filter((r) => r.pace).sort((a, b) => b.pace.growth - a.pace.growth);
  const unpaced = counted.filter((r) => !r.pace).sort((a, b) => b.routes - a.routes);
  if (!paced.length) return '';

  const catalogueSize = LANDING_STATS.courses;
  const routeCell = (routes) => `<td class="num">${routes >= MIN_SECTOR_SAMPLE
    ? `${routes} <span class="econ-share">(${Math.round((routes / catalogueSize) * 100)}%)</span>`
    : `${routes} <span class="econ-share">· too few to read as coverage</span>`}</td>`;

  const nameCell = (sector, flag) => `<th scope="row">${escapeHtml(sector.name)}${flag}</th>`;
  const componentFlag = ' <span class="econ-flag" title="This training sector is one part of a broader KNBS series, so the figure describes the neighbourhood rather than the sector itself.">part of a wider series</span>';

  const pacedRows = paced.map(({ sector, pace, routes }) => `
    <tr>
      ${nameCell(sector, sector.knbs.mapping === 'component' ? componentFlag : '')}
      <td class="num econ-growth econ-${pace.level}">${pace.growth > 0 ? '+' : ''}${pace.growth}%</td>
      ${/* MIN_SECTOR_SAMPLE, borrowed from a sister tool's auction analytics,
           which will not publish a median from a handful of prints on the
           grounds that a median of two numbers is an anecdote. Mining has one
           record here, and "0.3% of the catalogue" invites a reader to
           conclude something about mining when the only thing it describes is
           our sourcing. Below the floor the count stands bare and says so. */''}
      ${routeCell(routes)}
    </tr>`).join('');
  const unpacedItems = unpaced.map(({ sector, routes }) => `
    <li title="KNBS publishes a ${escapeHtml(sector.knbs.series)} series; Njia has not sourced its ${ECONOMY.year} figure, so none is shown rather than an estimate.">
      <span>${escapeHtml(sector.name)}</span>
      <span class="num">${routes >= MIN_SECTOR_SAMPLE
        ? `${routes} <span class="econ-share">(${Math.round((routes / catalogueSize) * 100)}%)</span>`
        : `${routes} <span class="econ-share">· too few to read as coverage</span>`}</span>
    </li>`).join('');

  return `
      <section class="landing-block" id="landing-economy">
        <div class="landing-block-head">
          <h2 class="landing-h2">A course is a position in an economy</h2>
          <p class="landing-h2-sub">Kenya grew ${ECONOMY.gdpGrowth}% in ${ECONOMY.year}, down from ${ECONOMY.prevGdpGrowth}% the year before.</p>
          <p class="landing-h2-sub econ-latest"><strong>Since then:</strong> ${ECONOMY.latestQuarter.period} growth <strong class="num">${ECONOMY.latestQuarter.gdpGrowth}%</strong>, led by ${ECONOMY.latestQuarter.leaders[0].label} (${ECONOMY.latestQuarter.leaders[0].growth}%). Inflation <strong class="num">${ECONOMY.inflation.rate}%</strong> to ${ECONOMY.inflation.month} (food ${ECONOMY.inflation.food}%, transport ${ECONOMY.inflation.transport}%): last year's fees buy less. <span class="econ-src">KNBS quarterly GDP and CPI, cross-reported.</span></p>
        </div>

        <div class="econ-figures">
          <div class="econ-figure">
            <span class="econ-figure-num num">${ECONOMY.newJobs.toLocaleString('en-KE')}</span>
            <span class="econ-figure-label">new jobs in ${ECONOMY.year} — of which <strong>${ECONOMY.informalSharePct}%</strong> were informal</span>
            <details class="econ-why"><summary>Why this figure</summary><p>Two headlines circulated from this one survey: "822,100 new jobs" and "717,000 new jobs". They are the same number read two ways — ${ECONOMY.informalSharePct}% of ${ECONOMY.newJobs.toLocaleString('en-KE')} is roughly 717,000. Around <strong class="num">${formalNewJobs().toLocaleString('en-KE')}</strong> of the year's new posts were formal wage jobs. Plan for the economy you are entering, not the one in the headline.</p></details>
          </div>
          <div class="econ-figure">
            <span class="econ-figure-num num">${ECONOMY.broadShares.find((b) => b.id === 'agriculture').share}%</span>
            <span class="econ-figure-label">of GDP is agriculture — services are ${ECONOMY.broadShares.find((b) => b.id === 'services').share}%, industry ${ECONOMY.broadShares.find((b) => b.id === 'industry').share}%</span>
            <details class="econ-why"><summary>Why this figure</summary><p>Agriculture is close to a quarter of the economy and the country's largest employer, and it grew more slowly than the economy as a whole. Most of that work is on smallholdings rather than a payroll — which is an argument for agribusiness and processing, not an argument against the land.</p></details>
          </div>
          <div class="econ-figure">
            <span class="econ-figure-num num">${ECONOMY.wageEmployment.toLocaleString('en-KE')}</span>
            <span class="econ-figure-label">formal wage jobs in the whole country</span>
            <details class="econ-why"><summary>Why this figure</summary><p>Up from ${ECONOMY.prevWageEmployment.toLocaleString('en-KE')}, across a workforce of ${(ECONOMY.totalEmployment / 1e6).toFixed(1)} million. ${ECONOMY.largestFormalEmployers.map((e) => `${e.label} is the largest single formal employer at ${e.workers.toLocaleString('en-KE')}`).slice(0, 1)}. A formal salaried post is the exception in Kenya's labour market, not the default — which is why Njia costs a course against day rates and self-employment too.</p></details>
          </div>
        </div>

        <details class="econ-more">
          <summary>Sector growth against Njia's routes</summary>
        ${/* tabindex and a name on the scroll container, not just overflow-x.
             A region that scrolls but cannot be focused is unreachable to
             anyone driving the page from the keyboard — they can see a table
             cut off at the viewport edge and have no way to move it. axe flags
             it as scrollable-region-focusable, and it flagged this one. */''}
        <div class="econ-table-wrap" tabindex="0" role="region" aria-label="Sectors with a sourced KNBS growth figure, scrollable table">
          <table class="econ-table">
            <caption>Sector growth in ${ECONOMY.year} against ${ECONOMY.gdpGrowth}% for the whole economy, and how many of Njia's ${LANDING_STATS.courses} training routes lead into each.</caption>
            <thead>
              <tr><th scope="col">Sector</th><th scope="col">Growth</th><th scope="col">Routes in Njia</th></tr>
            </thead>
            <tbody>${pacedRows}</tbody>
          </table>
        </div>
        <h3 class="econ-unsourced-title">No sourced growth figure, so none is shown</h3>
        <p class="econ-unsourced-sub">KNBS publishes a relevant series for each of these; Njia has not sourced its ${ECONOMY.year} figure. The number is how many of Njia's routes lead into the sector.</p>
        <ul class="econ-unsourced-list">${unpacedItems}</ul>

        <p class="econ-note"><strong>Read this carefully, because a true number can still mislead.</strong> Growth is not vacancies. Mining leads the table on a rebound from a contraction, on a small base, and most quarrying work is informal and unwaged. And the route count is a fact about Njia's sourcing, not about demand — health is over-represented because KMTC runs some forty campuses and we list every one. ${unpaced.length ? `The ${unpaced.length} sectors under &ldquo;No sourced growth figure&rdquo; are ones where KNBS publishes a relevant series that Njia has not obtained; they carry no figure here rather than a borrowed one.` : ''} Source: ${escapeHtml(ECONOMY.source)}</p>
        </details>
      </section>`;
}

/* The Application Clock — Kanda's "Regulatory Clock" pattern powered by
 * Njia's verified funding records: real deadlines, sourced and dated. */
const LANDING_TOOLS = {
  find: [
    { page: 'discover', icon: 'compass', title: 'Discover', body: 'A 20-minute adaptive diagnostic across the Four Elements — with a signal-strength readout, not just a label.' },
    { page: 'design', icon: 'pen', title: 'Design', body: 'Sketch three five-year futures side by side, then name the constraints you can and cannot design around.' }
  ],
  make: [
    { page: 'decide', icon: 'chart', title: 'Decide', body: 'Courses and funding matched to your grades and budget — every match score explains itself.' },
    { page: 'connect', icon: 'users', title: 'Connect', body: 'Respectful outreach messages and a safety checklist for talking to people already doing the work.' },
    { page: 'track', icon: 'trend', title: 'Track', body: 'Quarterly OKRs and an application tracker, so the plan survives contact with the term calendar.' }
  ]
};

/* Placement windows that are actually open today, computed from dates rather
 * than written as prose — a hardcoded "applications close in May" quietly
 * becomes a lie in June. Sorted by urgency so the thing about to close leads.
 * Falls back to funding deadlines when no placement window is open. */
/* FILTER ON THE MILLISECONDS, NOT ON daysLeft.
 *
 * This filtered on `daysLeft >= 0`, and daysLeft came out of Math.ceil(). For a
 * window that closed within the last 24 hours the division is a small negative
 * number, Math.ceil() of which is NEGATIVE ZERO — and `-0 >= 0` is true in
 * JavaScript, as is `-0 === 0`. So a closed window survived the filter and then
 * matched the daysLeft === 0 branch below, and the hero rendered:
 *
 *     Inter-institutional transfer
 *     Closes today · closes 2026-08-14
 *
 * on 15 August. The row contradicted itself on screen, and the half that a
 * reader acts on is the urgent one. It was live in production, on the landing
 * page, above the fold, for exactly one day per expiring window — which is the
 * one day the error does the most damage, because it is the day after the
 * deadline that someone still thinks they can make it.
 *
 * Filtering on the raw difference means daysLeft is only ever computed for
 * windows that are genuinely still open, so it cannot be -0. */
function openPlacementWindows(now = new Date()) {
  if (typeof PLACEMENT_CALENDAR === 'undefined') return [];
  const day = 24 * 60 * 60 * 1000;
  return PLACEMENT_CALENDAR
    .map((w) => ({ ...w, msLeft: new Date(w.closes + 'T23:59:59+03:00') - now }))
    .filter((w) => new Date(w.opens + 'T00:00:00+03:00') <= now && w.msLeft >= 0)
    .map((w) => ({ ...w, daysLeft: Math.ceil(w.msLeft / day) }))
    .sort((a, b) => a.daysLeft - b.daysLeft);
}

/* WHAT THE CLOCK SAYS WHEN IT HAS NOTHING TO SAY.
 *
 * openPlacementWindows() returning [] has two completely different meanings —
 * "no intake is open this week", which is true and useful, and "Njia's dates
 * ran out", which is a data failure. Rendered identically they were
 * indistinguishable, and the second one reads as the first: a reader sees a
 * calm panel of funding rows and concludes there is nothing to apply for.
 *
 * tests/placement-clock.test.js already fails the build 90 days before the
 * calendar expires, so this should never be what a reader meets. It is the
 * second line, for the case where a deploy outlives the refresh — and it names
 * the last date Njia holds, so the reader can see for themselves how old the
 * answer is rather than trusting an empty panel. */
/* A CONTINUOUS ROW HAS NO DEADLINE, SO IT GETS NO COUNTDOWN.
 *
 * The TVET row's `closes` is the end of the calendar year, not a published
 * deadline, and its own source says so. Counting down to it invented a date:
 * "19 days left · closes 2026-12-31" rushes a reader towards a door that is
 * not closing. Rows flagged `continuous` say so in words instead. */
function placementWhenLabel(w) {
  if (w.continuous) return 'Applications taken year-round \u2014 confirm with the college';
  const count = w.daysLeft === 0 ? 'Closes today' : w.daysLeft === 1 ? 'Closes tomorrow' : `${w.daysLeft} days left`;
  return `${count} \u00b7 closes ${w.closes}`;
}

function lastPlacementClose() {
  if (typeof PLACEMENT_CALENDAR === 'undefined' || !PLACEMENT_CALENDAR.length) return 'no published date';
  return PLACEMENT_CALENDAR.map((w) => w.closes).sort().pop();
}

/* A funding record may carry `valid_until`, the last day its stated call is known
 * to be open. After it the record is a closed call, and a closed call must never
 * be announced as live: the clock drops it and the funding card says it closed.
 * ISO dates compare correctly as strings, which is why this is not a Date
 * comparison and cannot be thrown by a timezone. A record with no valid_until is
 * never expired by this rule; it simply has no stated end. */
function fundingIsExpired(record, todayIso) {
  return !!(record && record.valid_until && record.valid_until < todayIso);
}

function renderApplicationClock() {
  const open = openPlacementWindows().slice(0, 3);
  /* Precomputed in data/landing-stats.js rather than filtered from
     FUNDING_SOURCES here, which is what took data/funding.js (10.1KB gzipped)
     off the critical path. The filter itself — verified, and carrying a
     deadline — now lives in the generator and is recomputed by
     tests/landing-stats.test.js, so a record losing its verification still
     drops out of this panel rather than being announced on a stale artefact. */
  const today = new Date().toISOString().slice(0, 10);
  const rows = LANDING_STATS.fundingDeadlines.filter((f) => !fundingIsExpired(f, today)).slice(0, open.length ? 1 : 4);
  return `
    <div class="landing-clock-card">
      <p class="landing-clock-title">The Application Clock</p>
      ${open.map((w) => `
        <div class="landing-clock-row">
          ${icon('calendar')}
          <div>
            <div class="landing-clock-name">${escapeHtml(w.name)}</div>
            <div class="landing-clock-when">${escapeHtml(placementWhenLabel(w))}</div>
          </div>
        </div>
      `).join('')}
      ${rows.map((f) => `
        <div class="landing-clock-row">
          ${icon('calendar')}
          <div>
            <div class="landing-clock-name">${escapeHtml(f.name)}</div>
            <div class="landing-clock-when">${escapeHtml(f.application_deadline)}</div>
          </div>
        </div>
      `).join('')}
      ${open.length ? '' : `
        <p class="landing-clock-note">Njia&rsquo;s placement dates run to ${escapeHtml(lastPlacementClose())} and no window is open today. The rows above are funding, not placement. For the next cycle&rsquo;s KUCCPS, KMTC and TVET dates, check <strong>kuccps.net</strong> directly &mdash; do not read this panel&rsquo;s silence as &ldquo;nothing is open&rdquo;.</p>
      `}
      ${typeof PLACEMENT_MECHANICS !== 'undefined' && PLACEMENT_MECHANICS.tvetEligibility ? `
        <p class="landing-clock-note">Counting down does not mean counting you out. <strong>TVET placement is continuous</strong> — any KCSE grade from A to E, from anyone who sat the exam from 2000 onward — so these dates gate the degree track, not the trades.</p>
      ` : ''}
      <button type="button" class="landing-clock-btn" onclick="goToFundingTab()">Open all funding deadlines →</button>
    </div>
  `;
}

/* A draw is a draw on every surface. computeClusterScores() still names a
 * `primary` because something has to render, but when two clusters score the
 * same the one named first is not the winner. Every place that names the
 * result goes through these two, so none can present a draw as a single match. */
function resultTie() {
  const r = AppState.questionnaire.results;
  const t = r && Array.isArray(r.tiedWithPrimary) ? r.tiedWithPrimary : [];
  return t.length > 1 ? t : [];
}
function resultNames() {
  const r = AppState.questionnaire.results;
  if (!r) return '';
  const t = resultTie();
  return t.length ? t.map((id) => CLUSTERS[id].name).join(' and ') : CLUSTERS[r.primary].name;
}

function submitHeroFinder(event) {
  event.preventDefault();
  const grade = document.getElementById('hero-finder-grade')?.value || '';
  const query = (document.getElementById('hero-finder-query')?.value || '').trim();
  AppState.decideFilters.activeTab = 'courses';
  AppState.decideFilters.grade = grade || null;
  AppState.decideFilters.eligibleOnly = Boolean(grade);
  AppState.decideFilters.query = query;
  AppState.decideFilters.savedOnly = false;
  AppState.decideFilters.visibleCount = null;
  saveState();
  navigateTo('decide');
}

function renderPersonalHubCard() {
  const completed = AppState.questionnaire.completed;
  const saved = AppState.savedCourses.length;
  const apps = AppState.applications.length;
  const grade = AppState.decideFilters?.grade || AppState.questionnaire?.answers?.q15_kcse_grade || null;
  if (!completed && saved === 0 && apps === 0 && !grade) return '';
  const totalSteps = AppState.applications.reduce((n, a) => n + (Array.isArray(a.steps) ? a.steps.length : 0), 0);
  const doneSteps = AppState.applications.reduce((n, a) => n + (Array.isArray(a.steps) ? a.steps.filter((s) => s.done).length : 0), 0);
  return `
    <div class="personal-hub-card" aria-label="Your saved pathway hub">
      <p class="landing-clock-title">Your Pathway Hub</p>
      <div class="personal-hub-grid">
        <div><span class="personal-hub-k">Cluster</span><strong class="personal-hub-v">${completed ? escapeHtml(resultNames()) : 'Not taken'}</strong></div>
        <div><span class="personal-hub-k">KCSE Grade</span><strong class="personal-hub-v num">${grade ? escapeHtml(grade) : 'Not set'}</strong></div>
        <div><span class="personal-hub-k">Shortlisted</span><strong class="personal-hub-v num">${saved} course${saved === 1 ? '' : 's'}</strong></div>
        <div><span class="personal-hub-k">Applications</span><strong class="personal-hub-v num">${apps ? `${apps} (${doneSteps}/${totalSteps} steps)` : 'None yet'}</strong></div>
      </div>
      <div class="personal-hub-actions">
        ${saved > 0 ? '<button type="button" class="btn btn-primary btn-sm" onclick="goToSavedCourses()">Resume shortlist →</button>' : ''}
        ${apps > 0 ? '<button type="button" class="btn btn-secondary btn-sm" onclick="AppState.viewFilters.trackActiveTab=\'applications\';navigateTo(\'track\')">Open checklist →</button>' : ''}
      </div>
    </div>
  `;
}

function renderHomePage() {
  const el = document.getElementById('page-home');
  if (!el) return;
  const completed = AppState.questionnaire.completed;
  const answeredCount = Object.keys(AppState.questionnaire?.answers || {}).length;
  const inProgress = !completed && answeredCount > 0;
  const ctaLabel = completed ? 'Revisit Discovery' : inProgress ? 'Resume Discovery' : 'Start Discovery';
  const ctaNote = inProgress ? `${answeredCount} answered so far` : 'about 20 minutes';
  const currentGrade = AppState.decideFilters?.grade || '';
  const currentQuery = AppState.decideFilters?.query || '';
  const heroGrades = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'E'];

  el.innerHTML = `
    <div class="landing">

      <section class="landing-hero">
        <div class="landing-hero-main">
          <p class="landing-hero-eyebrow">For Kenyan school-leavers</p>
          <h1 class="landing-h1">What to study after KCSE, what it costs, <span class="hl-gold">and who helps pay.</span></h1>
          <p class="landing-sub">Find the courses your grade opens, the fees each institution publishes, and the funding you can apply for. Free, no sign-up, and your answers stay on this device.</p>

          <form class="hero-finder" onsubmit="submitHeroFinder(event)" aria-label="Quick course finder">
            <div class="hero-finder-field">
              <label for="hero-finder-grade">KCSE Grade</label>
              <select id="hero-finder-grade" class="form-control">
                <option value="">Any grade</option>
                ${heroGrades.map((g) => `<option value="${g}" ${currentGrade === g ? 'selected' : ''}>${g}</option>`).join('')}
              </select>
            </div>
            <div class="hero-finder-field hero-finder-search">
              <label for="hero-finder-query">Course, trade or county</label>
              <input id="hero-finder-query" type="search" class="form-control" value="${escapeHtml(currentQuery)}" placeholder="e.g. Nursing, Electrical, Kisumu, Plumbing…">
            </div>
            <button type="submit" class="btn btn-primary hero-finder-btn">Search courses →</button>
          </form>

          <div class="landing-hero-ctas">
            <button type="button" class="btn btn-gold landing-cta" onclick="navigateTo('discover')">${ctaLabel} <span class="landing-cta-note">${ctaNote}</span> →</button>
            <ul class="landing-secondary" aria-label="Other ways in">
              <li><a href="./#decide" onclick="navigateTo('decide');return false">Browse all courses and fees</a></li>
            </ul>
          </div>
          ${completed ? `<p class="landing-result">${resultTie().length ? 'Your top result is a draw between' : "You're matched as"} <strong>${escapeHtml(resultNames())}</strong> · <a href="./#decide" onclick="navigateTo('decide');return false">See matched courses →</a></p>` : ''}
        </div>
        <div class="landing-hero-aside">
          ${renderPersonalHubCard()}
          ${renderApplicationClock()}
          <nav class="landing-paths" aria-label="Start where you are">
            <p class="landing-paths-title">Start where you are</p>
            <a href="./after-kcse/">After KCSE results <span>First steps, dates and scams to avoid</span></a>
            <a href="./grades/">By your KCSE grade <span>Every course your grade opens</span></a>
            <a href="./counties/">By county <span>What is taught near home</span></a>
            <a href="./careers/">By career <span>Where each course leads</span></a>
            <a href="./pathways/">The pathways explained <span>KCSE, CBE, TVET and university</span></a>
          </nav>
        </div>
      </section>

      ${AppState.savedCourses.length > 0 ? (() => {
        const savedCount = AppState.savedCourses.length;
        const hasApplication = AppState.applications.length > 0;
        const onclick = hasApplication ? "AppState.viewFilters.trackActiveTab='applications';navigateTo('track');return false" : "goToSavedCourses();return false";
        const cta = hasApplication ? 'View your applications →' : 'Compare and start →';
        return `
        <section class="landing-block-tight">
          <div class="landing-teaser-box">
            <span aria-hidden="true">${icon('pin')}</span>
            <span>You have <strong>${savedCount}</strong> saved course${savedCount === 1 ? '' : 's'} waiting. <a href="#" onclick="${onclick}">${cta}</a></span>
          </div>
        </section>`;
      })() : ''}

      <div class="landing-band">${renderNjiaNumbersCard()}</div>

      <section class="landing-block" id="landing-process">
        <div class="landing-block-head">
          <h2 class="landing-h2">How Njia works</h2>
          <p class="landing-h2-sub">Five tools, all free, all working offline on your device. Start wherever your question is.</p>
        </div>
        <div class="landing-tool-grid">
          <p class="landing-tool-group">Find your path</p>
          ${LANDING_TOOLS.find.map((t) => `
              <button type="button" class="landing-tool-card" onclick="navigateTo('${t.page}')">
                <span class="icon-disc" aria-hidden="true">${icon(t.icon)}</span>
                <span><h3>${escapeHtml(t.title)}</h3><p>${escapeHtml(t.body)}</p></span>
              </button>
            `).join('')}
          <p class="landing-tool-group">Make it happen</p>
          ${LANDING_TOOLS.make.map((t) => `
              <button type="button" class="landing-tool-card" onclick="navigateTo('${t.page}')">
                <span class="icon-disc" aria-hidden="true">${icon(t.icon)}</span>
                <span><h3>${escapeHtml(t.title)}</h3><p>${escapeHtml(t.body)}</p></span>
              </button>
            `).join('')}
        </div>
        <details class="landing-example">
          <summary>A worked example: what a complete pathway looks like</summary>
          <p class="landing-example-tag">Hypothetical &middot; not a real user or testimonial</p>
          <ol>
            <li>"Shakinah" completes the diagnostic in 20 minutes on her phone; her strongest results are <strong>People Leader</strong> and <strong>Carer</strong>.</li>
            <li>The Odyssey Plan sketches three futures: a Counselling Psychology diploma, a Community Health certificate that ladders into nursing, and, if money were no object, a psychology degree abroad.</li>
            <li>The Course Matcher shows diplomas she qualifies for within her budget, each with its fee and grade requirement, and says where a fee is not published.</li>
            <li>The Funding Finder shows HELB and county bursary options that match her eligibility.</li>
            <li>She writes two informational-interview messages and tracks her application as quarterly goals.</li>
          </ol>
        </details>
      </section>

      <section class="landing-block" id="landing-evidence">
        <div class="landing-block-head">
          <h2 class="landing-h2">Why Njia exists</h2>
          <p class="landing-h2-sub">The places are not the scarce thing. A way to find them, price them and pay for them is. Every figure is cited.</p>
        </div>
        <div class="landing-evidence-grid">
          ${LANDING_EVIDENCE.map((s) => `
            <div class="landing-evidence-card">
              <div class="landing-evidence-num">${s.num}</div>
              <h3>${escapeHtml(s.label)}</h3>
              <details><summary>What this means</summary><p>${escapeHtml(s.body)}</p></details>
              <div class="landing-source">${escapeHtml(s.source)}</div>
            </div>
          `).join('')}
        </div>
      </section>

      ${renderEconomySection()}

      <section class="landing-block" id="landing-privacy">
        <div class="landing-block-head">
          <h2 class="landing-h2">We cannot see your answers</h2>
        </div>
        <div>
          <p class="landing-privacy-text">No accounts, cookies, or third-party trackers: your answers, plans and saved courses stay in this browser&rsquo;s local storage. Only anonymous step counts (with no identifier attached) and any Feedback or Partner form you choose to submit ever leave this device. On a shared phone, use the header lock to clear your data any time.</p>
          <div class="landing-privacy-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="openPrivacyModal()">Backup &amp; clear data</button>
            <a class="btn btn-secondary btn-sm" href="./privacy/">Full privacy policy</a>
            <a class="btn btn-secondary btn-sm" href="./methodology/">Method &amp; sources</a>
          </div>
        </div>
      </section>

      <div class="brand-rule" aria-hidden="true"></div>
      <footer class="landing-footer">
        <div class="landing-footer-grid">
          <div class="landing-footer-brand">
            <div class="flex items-center gap-1"><svg class="logo-mark" viewBox="0 0 64 96" width="19" height="28" aria-hidden="true"><use href="#i-njia"/></svg><strong style="color:#F5E9D4">Njia</strong></div>
            <p>Not affiliated with KUCCPS, HELB or any institution. <button type="button" class="footer-inline-link" onclick="openAboutModal()">Read more about Njia</button></p>
          </div>
          <div class="landing-footer-col">
            <p class="footer-col-label">Explore</p>
            <a href="./after-kcse/">After KCSE results</a>
            <a href="./grades/">Courses by grade</a>
            <a href="./counties/">Courses by county</a>
            <a href="./careers/">Careers by direction</a>
            <a href="./pathways/">Education pathways</a>
          </div>
          <div class="landing-footer-col">
            <p class="footer-col-label">Evidence</p>
            <a href="./research/">Catalogue evidence</a>
            <a href="./methodology/">Methodology</a>
            <a href="./research/sources/">Official sources</a>
            <a href="./open-data/">Open data</a>
            <a href="./analysis/">County analysis</a>
            <a href="./insights/">Insights</a>
          </div>
          <div class="landing-footer-col">
            <p class="footer-col-label">Counsellors</p>
            <a href="./counsellors/">Counsellor kit</a>
            <a href="./help/">Questions and answers</a>
            <a href="./diagnostic/">About the questionnaire</a>
            <a href="./docs/">Partnership proposal</a>
          </div>
          <div class="landing-footer-col">
            <p class="footer-col-label">About</p>
            <a href="./privacy/">Privacy</a>
            <a href="./accessibility/">Accessibility</a>
            <a href="./terms/">Terms of use</a>
            <a href="https://wa.me/message/GPPIKMENXJVWO1" rel="noopener">Message us on WhatsApp</a>
            <button type="button" onclick="openFeedbackModal()">Give feedback</button>
          </div>
        </div>
        <div class="landing-footer-legal">
          <p class="landing-footer-sources">Sources: KUCCPS 2025/26 placement · Ministry of Education, July 2026 · World Bank modelled ILO youth unemployment, 2025 · KNBS Economic Survey 2026. <strong>No course here carries an employment rate or a salary</strong>: Kenya publishes no graduate outcomes per course, so Njia prints nothing rather than an estimate. The <a href="./methodology/">methodology page</a> names all five fee groups.</p>
          <div class="landing-footer-bottom">
            <span>© 2026 Njia</span>
            <span class="landing-footer-credit-line">
              <a class="landing-footer-credit" href="./terms/#operator"><img src="./icons/danico-ventures-mark.png" alt="" width="24" height="24" loading="lazy" decoding="async"><span>Published by Danico Ventures Ltd</span></a>
            <span class="built-ke">&middot; Built in Kenya <svg viewBox="0 0 30 20" width="18" height="12" role="img" aria-label="Flag of Kenya" focusable="false"><rect width="30" height="20" fill="#006600"/><rect width="30" height="6.67" fill="#000"/><rect y="6" width="30" height="8" fill="#fff"/><rect y="7.33" width="30" height="5.34" fill="#BB0000"/><path d="M9.5 3.5 20.5 16.5M20.5 3.5 9.5 16.5" stroke="#fff" stroke-width="1"/><ellipse cx="15" cy="10" rx="3.2" ry="6" fill="#000"/><ellipse cx="15" cy="10" rx="2.1" ry="5" fill="#BB0000"/><ellipse cx="15" cy="10" rx=".7" ry="1.8" fill="#fff"/></svg></span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  `;
}

function scrollToLanding(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Home's saved-courses teaser jumps straight to the Saved Only view in
// Decide, instead of dropping the user back into the full unfiltered
// Course Matcher they'd have to re-search to find what they already saved.
function goToSavedCourses() {
  AppState.decideFilters.activeTab = 'courses';
  AppState.decideFilters.savedOnly = true;
  saveState();
  navigateTo('decide');
}

/* ---------- Init ---------- */
/* Warm all six once the page is finished, so the on-demand path above is the
   exception rather than the rule. requestIdleCallback where it exists; Safari
   and older WebViews get a timeout, which is this audience's hardware. */
window.addEventListener('load', () => {
  const whenIdle = window.requestIdleCallback || ((fn) => setTimeout(fn, 300));
  whenIdle(() => Object.keys(PAGE_MODULE).forEach(ensurePageModule));
});

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  document.querySelector('.bottom-nav')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-item');
    if (!btn) return;
    if (btn.dataset.page === 'funding') {
      goToFundingTab();
    } else if (btn.dataset.page === 'decide') {
      AppState.decideFilters.activeTab = 'courses';
      navigateTo('decide');
    } else {
      navigateTo(btn.dataset.page);
    }
  });
  document.addEventListener('njia-state-changed', syncBottomNavActive);
  document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });
  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);

  document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobile-menu');
    const toggle = document.getElementById('nav-toggle');
    if (menu && menu.classList.contains('open') && !menu.contains(e.target) && !toggle?.contains(e.target)) {
      closeMobileMenu();
    }
    if (!e.target.closest('.landing-nav-dropdown')) closeModulesDropdown();
  });
  document.querySelectorAll('.landing-nav-dropdown').forEach((dd) => {
    dd.addEventListener('focusout', (e) => {
      if (!dd.contains(e.relatedTarget)) closeModulesDropdown();
    });
  });
  document.addEventListener('keydown', (e) => {
    const openMenu = document.querySelector('.landing-nav-dropdown-menu.open');
    if (openMenu && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      const items = Array.from(openMenu.querySelectorAll('[role="menuitem"]'));
      if (items.length) {
        e.preventDefault();
        const idx = items.indexOf(document.activeElement);
        const next = e.key === 'ArrowDown'
          ? (idx < 0 ? 0 : (idx + 1) % items.length)
          : (idx <= 0 ? items.length - 1 : idx - 1);
        items[next].focus();
      }
      return;
    }
    if (!openMenu && e.key === 'ArrowDown' && document.activeElement?.classList?.contains('landing-nav-dropdown-btn')) {
      e.preventDefault();
      toggleNavDropdown(document.activeElement);
      document.querySelector('.landing-nav-dropdown-menu.open [role="menuitem"]')?.focus();
      return;
    }
    if (e.key !== 'Escape') return;
    closeMobileMenu(true);
    closeModulesDropdown(true);
  });

  document.addEventListener('keydown', (e) => {
    const overlay = document.getElementById('modal-overlay');
    if (!overlay || !overlay.classList.contains('open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }

    if (e.key !== 'Tab') return;
    const dialog = document.querySelector('.modal-sheet');
    const focusables = getFocusableElements(dialog);
    if (focusables.length === 0) { e.preventDefault(); return; }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const outsideOrDialog = document.activeElement === dialog || !dialog.contains(document.activeElement);
    if (e.shiftKey && (document.activeElement === first || outsideOrDialog)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || outsideOrDialog)) {
      e.preventDefault();
      first.focus();
    }
  });

  // Respect a deep-link hash (e.g. #decide?county=Nairobi&grade=C- or manifest.json shortcuts)
  // on first load and keep hashchange / browser Back-Forward navigation in sync.
  const applyLocationHash = (isInitial) => {
    const parsed = parseHashRoute(window.location.hash);
    if (parsed.params && Object.keys(parsed.params).length) {
      applyDeepLinkParams(parsed.params);
    }
    if (PAGES.includes(parsed.page)) {
      if (isInitial) AppState.currentPage = parsed.page;
      else if (parsed.page !== AppState.currentPage || Object.keys(parsed.params).length) navigateTo(parsed.page, { fromHistory: true });
    } else if (isInitial && !window.location.hash && AppState.currentPage && AppState.currentPage !== 'home' && typeof history !== 'undefined' && typeof history.replaceState === 'function') {
      try {
        history.replaceState({ page: AppState.currentPage }, '', `#${AppState.currentPage}`);
      } catch (_) { /* opaque/file origins may restrict replaceState */ }
    } else if (!isInitial && !window.location.hash && AppState.currentPage !== 'home') {
      navigateTo('home', { fromHistory: true });
    }
  };
  applyLocationHash(true);
  const syncFromLocation = () => applyLocationHash(false);
  window.addEventListener('hashchange', syncFromLocation);
  window.addEventListener('popstate', syncFromLocation);

  syncSharedDeviceBanner();
  renderRoute();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then((registration) => {
      if (registration.waiting && navigator.serviceWorker.controller) {
        showUpdateAvailableToast(registration);
      }
      registration.addEventListener('updatefound', () => {
        const installing = registration.installing;
        if (!installing) return;
        installing.addEventListener('statechange', () => {
          if (installing.state === 'installed' && navigator.serviceWorker.controller) {
            showUpdateAvailableToast(registration);
          }
        });
      });
    }).catch((err) => {
      console.warn('Njia: Service Worker registration failed.', err);
    });

    // A page loaded with no existing controller (first-ever visit, or after
    // clearing site data) gets its *first* controllerchange the moment the
    // new service worker takes control — that's not an update, just normal
    // startup, and reloading here would silently refresh first-time visitors
    // for no reason. Only treat it as "an update is ready" when a controller
    // already existed before this event fired.
    const hadControllerAtLoad = !!navigator.serviceWorker.controller;
    let reloadedForUpdate = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadControllerAtLoad) return;
      if (reloadedForUpdate) return;
      reloadedForUpdate = true;
      window.location.reload();
    });
  }
});

/* ---------- PWA install prompt ---------- */
const INSTALL_DISMISSED_KEY = 'njia_install_dismissed';
const INSTALL_ENGAGEMENT_DELAY_MS = 2 * 60 * 1000;
const sessionStartedAt = Date.now();
let deferredInstallPrompt = null;
let installBannerShown = false;

function isRunningStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

// Show the install banner only once the visitor has actually engaged —
// finished Discovery, or stuck around 2+ minutes — rather than the moment
// the browser makes beforeinstallprompt available, before they've seen
// any value from the app.
function maybeShowInstallBanner() {
  if (installBannerShown || !deferredInstallPrompt || isRunningStandalone()) return;
  let dismissed = false;
  try { dismissed = localStorage.getItem(INSTALL_DISMISSED_KEY) === '1'; } catch (err) { /* localStorage unavailable — proceed as not dismissed */ }
  if (dismissed) return;
  const engaged = AppState.questionnaire.completed || (Date.now() - sessionStartedAt) >= INSTALL_ENGAGEMENT_DELAY_MS;
  if (!engaged) return;
  installBannerShown = true;
  showInstallBanner();
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  maybeShowInstallBanner();
  setTimeout(maybeShowInstallBanner, INSTALL_ENGAGEMENT_DELAY_MS + 500);
});

document.addEventListener('njia-state-changed', maybeShowInstallBanner);
document.addEventListener('njia-state-changed', updateTrackBadge);
document.addEventListener('njia-state-changed', updateHeaderCta);

window.addEventListener('appinstalled', () => {
  hideInstallBanner();
  deferredInstallPrompt = null;
  showToast('Njia installed — find it on your home screen.', 'success');
});

function showInstallBanner() {
  document.getElementById('install-banner')?.classList.remove('hidden');
}

function hideInstallBanner() {
  document.getElementById('install-banner')?.classList.add('hidden');
}

function triggerInstallPrompt() {
  if (!deferredInstallPrompt) {
    hideInstallBanner();
    return;
  }
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.finally(() => {
    deferredInstallPrompt = null;
    hideInstallBanner();
  });
}

function dismissInstallBanner() {
  hideInstallBanner();
  try { localStorage.setItem(INSTALL_DISMISSED_KEY, '1'); } catch (err) { /* best effort — banner still hides for this session */ }
}

/* ---------- Offline / online indicator ---------- */
window.addEventListener('offline', () => {
  showToast('You are offline — Njia still works, your data is safe.', 'info', 5000);
});
window.addEventListener('online', () => {
  showToast('Back online.', 'success', 2000);
});

function showUpdateAvailableToast(registration) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  // Only ever one update banner.
  //
  // A single deploy produces a single toast — that path was measured and is
  // fine. The case this guards is TWO deploys while a tab stays open, which
  // fires `updatefound` once per deploy and, unguarded, appends a second
  // identical banner. Measured against a real installed build: two
  // CACHE_VERSION bumps with no reload gave two toasts without this line and
  // one with it.
  //
  // Guarded here rather than on the listener so every path into this function
  // is covered, whatever future code calls it.
  if (container.querySelector('[data-update-toast]')) return;
  const toast = document.createElement('div');
  toast.className = 'toast info';
  toast.setAttribute('role', 'status');
  toast.setAttribute('data-update-toast', '');
  toast.innerHTML = `
    <span aria-hidden="true">${icon('download')}</span>
    <span>A new version of Njia is ready.</span>
    <button type="button" class="btn btn-ghost btn-sm" data-update-reload style="width:auto;padding:0.3rem 0.7rem">Reload</button>
    <button type="button" class="btn btn-ghost btn-sm" data-update-dismiss aria-label="Dismiss update notification" style="width:auto;padding:0.25rem 0.55rem">×</button>
  `;
  const reloadBtn = toast.querySelector('[data-update-reload]');
  reloadBtn.onclick = () => registration.waiting?.postMessage('skipWaiting');
  const dismissBtn = toast.querySelector('[data-update-dismiss]');
  dismissBtn.onclick = () => toast.remove();
  container.appendChild(toast);
}

/* ---------- Deep-link query parsing (#decide?county=...&grade=...) ---------- */
function parseHashRoute(rawHash) {
  const cleaned = String(rawHash || '').replace(/^#/, '');
  if (!cleaned) return { page: '', params: {} };
  const qIdx = cleaned.indexOf('?');
  const page = (qIdx === -1 ? cleaned : cleaned.slice(0, qIdx)).trim();
  const params = {};
  if (qIdx !== -1) {
    const search = new URLSearchParams(cleaned.slice(qIdx + 1));
    search.forEach((v, k) => { params[k] = v; });
  }
  return { page, params };
}

function applyDeepLinkParams(params) {
  if (!params || typeof params !== 'object') return;
  const f = AppState.decideFilters;
  const validGrades = ['E', 'D-', 'D', 'D+', 'C-', 'C', 'C+', 'B-', 'B', 'B+', 'A-', 'A'];
  if (params.county) f.county = params.county;
  if (params.grade && validGrades.includes(params.grade)) f.grade = params.grade;
  if (params.cluster && (params.cluster === 'all' || (typeof CLUSTERS !== 'undefined' && Object.prototype.hasOwnProperty.call(CLUSTERS, params.cluster)))) {
    f.cluster = params.cluster;
  }
  if (params.level) f.level = params.level;
  if (params.ownership && ['all', 'public', 'private'].includes(params.ownership)) f.ownership = params.ownership;
  if (params.mode && ['any', 'full_time', 'evening', 'weekend', 'online'].includes(params.mode)) f.mode = params.mode;
  if (typeof params.q === 'string') f.query = params.q.slice(0, 120);
  if (params.eligible === '1' || params.eligible === 'true') f.eligibleOnly = true;
  if (params.tab && ['courses', 'funding'].includes(params.tab)) f.activeTab = params.tab;
  if (params.helpTab && ['faq', 'guides', 'tutorials', 'glossary'].includes(params.helpTab)) {
    AppState.viewFilters.helpTab = params.helpTab;
  }
  saveState();
}

/* ---------- Shared / Lab Device Mode ---------- */
function syncSharedDeviceBanner() {
  const banner = document.getElementById('shared-device-banner');
  if (!banner) return;
  const active = !!AppState.viewFilters?.sharedDeviceMode;
  banner.classList.toggle('hidden', !active);
}

function toggleSharedDeviceMode() {
  AppState.viewFilters.sharedDeviceMode = !AppState.viewFilters.sharedDeviceMode;
  saveState();
  syncSharedDeviceBanner();
  showToast(
    AppState.viewFilters.sharedDeviceMode
      ? 'Shared / Lab Device Mode active — tap Wipe & Next Student between learners.'
      : 'Shared / Lab Device Mode turned off.',
    'info'
  );
  if (AppState.currentPage === 'counsellor' && typeof window.renderCounsellorPage === 'function') {
    window.renderCounsellorPage();
  }
}

function wipeForNextStudent() {
  const keepShared = !!AppState.viewFilters?.sharedDeviceMode;
  resetState();
  AppState.viewFilters.sharedDeviceMode = keepShared;
  saveState();
  syncSharedDeviceBanner();
  showToast('Previous student data wiped. Ready for the next learner.', 'success');
  navigateTo('discover');
}

/* ---------- Calendar (.ics) deadline export ---------- */
function escapeIcsText(str) {
  return String(str || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

function formatIcsDate(isoDate) {
  return String(isoDate || '').replace(/-/g, '').slice(0, 8);
}

function buildDeadlinesIcs(now = new Date()) {
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const events = [];
  const openWindows = typeof openPlacementWindows === 'function' ? openPlacementWindows(now) : [];
  openWindows.forEach((w, idx) => {
    const dt = formatIcsDate(w.closes);
    if (dt.length !== 8) return;
    events.push([
      'BEGIN:VEVENT',
      `UID:njia-window-${idx}-${dt}@njiacareerpathways.work`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${dt}`,
      `SUMMARY:${escapeIcsText(`Njia Reminder: ${w.name} closes`)}`,
      `DESCRIPTION:${escapeIcsText(`${w.note || 'Confirm exact closing hour on the official Kenyan portal.'} ${w.url || 'https://njiacareerpathways.work/'}`)}`,
      'END:VEVENT'
    ].join('\r\n'));
  });
  (AppState.applications || []).forEach((app) => {
    const dt = formatIcsDate(app.targetDate);
    if (dt.length !== 8) return;
    events.push([
      'BEGIN:VEVENT',
      `UID:njia-app-${app.id}@njiacareerpathways.work`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${dt}`,
      `SUMMARY:${escapeIcsText(`Application target: ${app.courseName || 'Course'}`)}`,
      `DESCRIPTION:${escapeIcsText(`${app.institutionName ? `${app.institutionName}${app.county ? ` (${app.county})` : ''}. ` : ''}Tracked in Njia (https://njiacareerpathways.work/#track)`)}`,
      'END:VEVENT'
    ].join('\r\n'));
  });
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Njia Career Pathways//Kenya Deadlines//EN',
    'CALSCALE:GREGORIAN',
    ...events,
    'END:VCALENDAR',
    ''
  ].join('\r\n');
}

function exportDeadlinesIcs() {
  const ics = buildDeadlinesIcs();
  if (!ics.includes('BEGIN:VEVENT')) {
    showToast('No open national windows or personal target dates to export yet.', 'info');
    return;
  }
  if (!('download' in HTMLAnchorElement.prototype)) {
    showToast('This browser cannot download calendar files directly — open Njia in Chrome or Safari to save .ics reminders.', 'info', 8000);
    return;
  }
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `njia-deadlines-${new Date().toISOString().slice(0, 10)}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  showToast('Calendar file (.ics) saved — tap it to add Kenyan deadlines to your phone calendar.', 'success', 6000);
}

