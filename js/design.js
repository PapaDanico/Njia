/* Njia — design.js — MODULE 2: The Life & Career Studio
 * Odyssey Plan Builder, Life Portfolio Visualiser, Prototype Planner,
 * Gravity Problem Reframer. Depends on: js/app.js, data/questions.js
 * (CLUSTERS), data/courses.js + data/institutions.js (Odyssey anchor-course
 * dropdowns pull from the same catalogue Decide matches against).
 */

const ODYSSEY_TEMPLATE = [
  { id: 'life1', label: 'Life One', subtitle: "The path you're already on or considering", color: 'var(--plan-life1)' },
  { id: 'life2', label: 'Life Two', subtitle: "What you'd do if Life One disappeared", color: 'var(--plan-life2)' },
  { id: 'life3', label: 'Life Three', subtitle: 'What you\'d do if money or image were no object', color: 'var(--plan-life3)' }
];

const PROTOTYPE_SUGGESTIONS = {
  carer: {
    conversations: ['Speak to a practicing counsellor or nurse about a typical week', 'Ask a social worker what they wish they knew before training'],
    experiences: ['Shadow a community health worker for a day', 'Volunteer at a clinic, school or NGO for a weekend']
  },
  creator: {
    conversations: ['Message a working designer or journalist about their portfolio', 'Ask a filmmaker how they got their first paid gig'],
    experiences: ['Complete one short online design or writing course', 'Build one small personal project this month']
  },
  business: {
    conversations: ['Interview a small business owner about their first year', 'Ask a salesperson what makes them exceed targets'],
    experiences: ['Run a one-week micro-hustle (selling, reselling, a service)', 'Attend a local business/entrepreneurship meetup']
  },
  tech: {
    conversations: ['Talk to a junior developer about their learning path', 'Ask an IT support technician what certifications actually mattered'],
    experiences: ['Complete one free coding or IT fundamentals course', 'Fix or set up a small tech project for someone you know']
  },
  people: {
    conversations: ['Ask an HR officer what skills they look for in juniors', 'Talk to a project coordinator about a typical project lifecycle'],
    experiences: ['Lead or co-organise one event, however small', 'Volunteer to coordinate a group project or church/community activity']
  },
  numbers: {
    conversations: ['Ask an accountant about the KASNEB/CPA pathway', 'Talk to a bank officer about entry-level requirements'],
    experiences: ['Build a simple personal budget or business ledger', 'Complete a free intro course in bookkeeping or Excel']
  },
  maker: {
    conversations: ['Talk to a certified electrician, plumber, or mechanic about how they got licensed', 'Ask a workshop or site supervisor what practical skills they test first'],
    experiences: ['Visit a local TVET or vocational training centre workshop on an open day', 'Shadow a certified tradesperson or technician for half a day']
  },
  general: {
    conversations: ['Talk to two people in careers you\'re considering', 'Ask someone doing what you might want: "What surprised you?"'],
    experiences: ['Attend one open day at an institution you\'re considering', 'Shadow someone at work for half a day']
  }
};

function renderDesignPage() {
  const el = document.getElementById('page-design');
  if (!el) return;
  const activeTab = AppState.viewFilters.designActiveTab || 'odyssey';

  el.innerHTML = `
    <div class="module-rail">
      <div class="module-hero"><p class="page-eyebrow">Module 02 · Design</p>
      <h1 class="mb-1">Design</h1>
      <p class="text-secondary mb-2">Design multiple viable futures, not just one — a life-design approach built for exploring options before committing.</p></div>
    </div>
    <div class="odyssey-tabs" role="tablist" aria-label="Design tools" onkeydown="handleTablistKeydown(event)">
      ${[['odyssey', 'map', 'Odyssey'], ['portfolio', 'scale', 'Portfolio'], ['prototype', 'check-circle', 'Prototype'], ['gravity', 'mountain', 'Gravity']].map(([key, ic, label]) => `
        <button type="button" id="design-tab-${key}" class="odyssey-tab ${activeTab === key ? 'active' : ''}" role="tab" aria-selected="${activeTab === key ? 'true' : 'false'}" tabindex="${activeTab === key ? '0' : '-1'}" onclick="setDesignTab('${key}')">${icon(ic)}${label}</button>
      `).join('')}
    </div>
    <div id="design-tab-content" role="tabpanel" aria-labelledby="design-tab-${activeTab}"></div>
  `;

  renderDesignTabContent();
}

function setDesignTab(tab) {
  AppState.viewFilters.designActiveTab = tab;
  saveState();
  const page = document.getElementById('page-design');
  const tabs = page?.querySelectorAll('.odyssey-tabs [role="tab"]');
  const panel = document.getElementById('design-tab-content');
  if (tabs && tabs.length && panel) {
    tabs.forEach((btn) => {
      const isSelected = btn.id === `design-tab-${tab}`;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
    });
    panel.setAttribute('aria-labelledby', `design-tab-${tab}`);
    renderDesignTabContent();
    return;
  }
  renderDesignPage();
}

function renderDesignTabContent() {
  const container = document.getElementById('design-tab-content');
  if (!container) return;
  const activeTab = AppState.viewFilters.designActiveTab;
  if (activeTab === 'odyssey') renderOdysseyTab(container);
  else if (activeTab === 'portfolio') renderPortfolioTab(container);
  else if (activeTab === 'prototype') renderPrototypeTab(container);
  else if (activeTab === 'gravity') renderGravityTab(container);
  replayFadeIn(container);
}

/* ---------- Odyssey Plan Builder ---------- */
function ensureOdysseyPlans() {
  if (AppState.odysseyPlans.length === 0) {
    AppState.odysseyPlans = ODYSSEY_TEMPLATE.map((t) => ({
      ...t, years: ['', '', '', '', ''], cluster: null, courseId: null, confidence: null
    }));
    saveState();
  }
  // Plans saved before the anchor fields existed just read as undefined,
  // which every render/update treats the same as null — no migration needed.
}

const ODYSSEY_CONFIDENCE_LABELS = { low: 'Low — still a sketch', medium: 'Medium — worth prototyping', high: 'High — I could commit to this' };

/* The per-plan anchor selects: cluster, course, confidence. Cluster and
 * course tie a sketched life to the same catalogue Decide matches against
 * (a plan anchored to a real course gets its fees/duration surfaced right
 * on the card); confidence is the life-design method's own plan-dashboard
 * gauge, so "which of my three lives do I actually believe in?" becomes a
 * recorded answer instead of a vibe. */
function renderOdysseyAnchors(plan) {
  const clusterOptions = Object.keys(CLUSTERS);
  const savedSet = new Set(AppState.savedCourses);
  // Filter courses to the plan's anchor cluster when one is chosen, but
  // never filter out the currently-selected course; saved courses sort
  // first (starred) since they're the likeliest anchors.
  const courseOptions = COURSES
    .filter((c) => !plan.cluster || c.cluster === plan.cluster || c.id === plan.courseId)
    .slice()
    .sort((a, b) => (savedSet.has(b.id) ? 1 : 0) - (savedSet.has(a.id) ? 1 : 0));

  // Course names are not unique across the catalogue: KMTC teaches the same
  // programmes at every campus, so "Diploma in KRCHN" is 44 separate records.
  // Labelling options by name alone rendered 44 identical lines and made the
  // choice blind — the institution is the only thing distinguishing them.
  const instById = new Map(INSTITUTIONS.map((i) => [i.id, i]));
  const optionLabel = (c) => {
    const home = instById.get(c.institution_id);
    return home ? `${c.name} — ${home.name}` : c.name;
  };

  const course = plan.courseId ? COURSES.find((c) => c.id === plan.courseId) : null;
  const inst = course ? INSTITUTIONS.find((i) => i.id === course.institution_id) : null;
  const feeSummary = course ? (
    course.total_fees_kes == null
      ? 'fee not shown (check Decide for funding bands or institution schedule)'
      : course.fee_observed === true
        ? `<span class="num">${formatKes(course.total_fees_kes)}</span> tuition (published schedule)`
        : course.fees_confidence === 'verified'
          ? `<span class="num">${formatKes(course.total_fees_kes)}</span> tuition (from sourced rate)`
          : `<span class="num">${formatKes(course.total_fees_kes)}</span> tuition (illustrative — confirm with institution)`
  ) : '';

  return `
    <div class="odyssey-anchor-row">
      <div>
        <label class="caption" for="odyssey-cluster-${plan.id}">Anchor cluster</label>
        <select id="odyssey-cluster-${plan.id}" class="form-control" style="width:100%;margin-top:0.3rem" onchange="updateOdysseyCluster('${plan.id}', this.value)">
          <option value="">Not set</option>
          ${clusterOptions.map((c) => `<option value="${c}" ${plan.cluster === c ? 'selected' : ''}>${CLUSTERS[c].short}</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="caption" for="odyssey-course-${plan.id}">Anchor course</label>
        <select id="odyssey-course-${plan.id}" class="form-control" style="width:100%;margin-top:0.3rem" onchange="updateOdysseyCourse('${plan.id}', this.value)">
          <option value="">Not set</option>
          ${courseOptions.map((c) => `<option value="${c.id}" ${plan.courseId === c.id ? 'selected' : ''}>${savedSet.has(c.id) ? '★ ' : ''}${escapeHtml(optionLabel(c))}</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="caption" for="odyssey-confidence-${plan.id}">Your confidence in this life</label>
        <select id="odyssey-confidence-${plan.id}" class="form-control" style="width:100%;margin-top:0.3rem" onchange="updateOdysseyConfidence('${plan.id}', this.value)">
          <option value="">Not set</option>
          ${Object.entries(ODYSSEY_CONFIDENCE_LABELS).map(([key, label]) => `<option value="${key}" ${plan.confidence === key ? 'selected' : ''}>${label}</option>`).join('')}
        </select>
      </div>
    </div>
    ${course ? `<p class="text-muted text-sm mb-2">${icon('pin')} ${escapeHtml(inst ? inst.name : 'Unknown institution')} · <span class="num">${course.duration_months == null ? 'Duration not published' : course.duration_months + ' mo'}</span> · ${feeSummary} · min grade <span class="num">${escapeHtml(course.min_grade || 'None')}</span>.</p>` : ''}
  `;
}


/* ---------- Suggestion menus ----------
 * Odyssey is a life-DESIGN exercise, so the year fields stay free text —
 * picking three futures off a fixed menu would not be designing one.
 * What the menus do is kill the blank page: they offer a concrete
 * starting phrase, drawn from the plan's own anchor course and cluster
 * where it has them, which lands in the field still fully editable.
 * Fast on a phone, and the words remain the user's own. */

/* "a" or "an", decided by how the word is *said* rather than how it starts.
 * The roles these wrap are real job titles from the catalogue, and several
 * are initialisms: "an HR Assistant" and "an ICT Support Technician" are
 * correct because the letters are pronounced aitch and eye, while "a KMTC
 * placement" is correct because that one is said as letters beginning with
 * a consonant sound. Getting this wrong is small, but it lands in a plan
 * the learner is meant to read back as their own words. */
function articleFor(noun) {
  const first = String(noun).trim().split(/\s+/)[0] || '';
  const isInitialism = /^[A-Z&]{2,}$/.test(first);
  return (isInitialism ? 'AEFHILMNORSX'.includes(first[0]) : 'aeiou'.includes(first.toLowerCase()[0]))
    ? 'an'
    : 'a';
}

function odysseySuggestions(plan, yearIndex) {
  const course = plan.courseId ? COURSES.find((c) => c.id === plan.courseId) : null;
  const inst = course ? INSTITUTIONS.find((i) => i.id === course.institution_id) : null;
  /* The role comes from CATALOGUE_ROLES, not CLUSTERS[x].paths. The paths
   * are field names a learner cannot be shadowed by or employed as — this
   * line used to produce "working as a Accounting" — and worse, they are
   * aspirational, so a numbers learner planned five years around accounting
   * when the catalogue's accounting supply is two courses. These are the
   * job titles the catalogue can actually lead to, most-available first. */
  const roles = (plan.cluster && CATALOGUE_ROLES[plan.cluster]) || [];
  /* 'the field' is the fallback before a cluster is chosen, which is the state
   * every learner opens this module in. It reads correctly after a preposition
   * — "related to the field", "an attachment in the field" — and breaks the
   * moment an article is put in front of it: the year-4 and year-5 suggestions
   * rendered "Working my first job as a the field" and "Established as a the
   * field" on first open, for everyone.
   *
   * asRole() keeps the article for a real job title and switches to a
   * preposition for the generic case, so both readings are English. */
  const GENERIC_ROLE = 'the field';
  const roles_ = roles;
  const role = roles_[0]?.role || GENERIC_ROLE;
  const role2 = roles_[1]?.role || role;
  const asRole = (r) => (r === GENERIC_ROLE ? 'in the field' : `as ${articleFor(r)} ${r}`);
  /* Two more sites needed the same treatment and did not get it the first time.
   * asRole() was written for the year-4 and year-5 lines, where the break was
   * loudest, and the year-1 and year-2 lines went on calling articleFor(role)
   * directly — so "Volunteer or shadow a the field to test the fit" and "Talk to
   * two people already working as a the field" were still rendering, to every
   * learner who opens Design before picking a course, which is all of them.
   *
   * aRole() is the noun-phrase form: something you can shadow. */
  const aRole = (r) => (r === GENERIC_ROLE ? 'someone working in the field' : `${articleFor(r)} ${r}`);
  const courseName = course ? course.name : 'the course I choose';
  const where = inst ? inst.name.replace(/\s*\(.*\)\s*/, '') : 'my chosen institution';

  const byYear = [
    [
      `Start ${courseName}${inst ? ' at ' + where : ''}`,
      'Work and save toward first-year fees',
      'Apply for HEF funding and a county bursary',
      `Volunteer or shadow ${aRole(role)} to test the fit`,
      'Retake or improve the subjects holding me back'
    ],
    [
      `Complete year one of ${courseName} and keep my grades up`,
      'Take part-time work related to the field',
      'Secure funding for the next year of fees',
      `Talk to two people already working ${asRole(role)}`
    ],
    [
      `Finish ${courseName}`,
      'Do an attachment or internship in the field',
      'Build a portfolio or record of real work',
      'Decide whether to ladder into the next qualification'
    ],
    [
      `Working my first job ${asRole(role)}`,
      'Ladder up to the next qualification',
      'Save toward further study or equipment',
      `Move toward work ${asRole(role2)}`
    ],
    [
      `Established ${asRole(role)}`,
      'Specialise or take on supervision',
      'Start something of my own in this field',
      'Mentor someone starting where I started'
    ]
  ];
  return byYear[yearIndex] || byYear[byYear.length - 1];
}

function applyOdysseySuggestion(planId, yearIndex, value, selectEl) {
  if (!value) return;
  const plan = AppState.odysseyPlans.find((p) => p.id === planId);
  if (!plan) return;
  plan.years[yearIndex] = value;
  saveState();
  const input = document.getElementById(`odyssey-year-${planId}-${yearIndex}`);
  if (input) { input.value = value; input.focus(); }
  if (selectEl) selectEl.selectedIndex = 0;   // menu is a filler, not a state
}

const GRAVITY_REFRAMES = [
  'Take the certificate route first, then ladder into the diploma once I am earning',
  'Study part-time or online so I can keep working while I qualify',
  'Start at a public TVET where the fees are subsidised, and transfer later',
  'Apply for HEF, a constituency bursary and a county bursary in the same cycle',
  'Pick an institution close to home so there is no rent or relocation cost',
  'Work for a year, save deliberately, and start the course with fees in hand',
  'Find an employer or sponsor who will support the training in exchange for service'
];

function applyGravityReframe(value, selectEl) {
  if (!value) return;
  const box = document.getElementById('gravity-reframe');
  if (box) { box.value = value; box.focus(); }
  if (selectEl) selectEl.selectedIndex = 0;
}

/* THE EMPTY STATE NAMES THE STEP BEFORE THIS ONE.
 * With no Discover results and nothing written, the tab used to open on three
 * blank plans of "Not set" selects and an anchor list of every course in the
 * catalogue - a form with no reason to fill it. Until there is something to
 * build on, it says what to do first and offers one button. A reader who wants
 * to sketch anyway can, and once any plan holds a word the plans always show. */
let odysseySketchAnyway = false;
function odysseyHasContent() {
  return (AppState.odysseyPlans || []).some((p) => p.cluster || p.courseId || p.confidence
    || (Array.isArray(p.years) && p.years.some((y) => String(y || '').trim())));
}

function renderOdysseyTab(container) {
  if (!AppState.questionnaire.results && !odysseyHasContent() && !odysseySketchAnyway) {
    container.innerHTML = `
      <div class="empty-state odyssey-empty">
        <div class="icon-disc" aria-hidden="true">${icon('map')}</div>
        <h2>Start with Discover</h2>
        <p>Your three plans build on what Discover finds about you, so do that first — it takes about 20 minutes.</p>
        <button type="button" class="btn btn-primary" onclick="navigateTo('discover')">Start Discover</button>
        <p class="text-muted text-sm mt-2"><button type="button" class="link-btn" onclick="odysseySketchAnyway = true; renderDesignTabContent()">Or sketch your plans now</button></p>
      </div>`;
    return;
  }
  ensureOdysseyPlans();
  // Colour resolves from the template, not the persisted plan — plans saved
  // before a palette change would otherwise keep stale colours forever.
  container.innerHTML = `<div class="odyssey-plan-grid">` + AppState.odysseyPlans.map((plan) => `
    <div class="card">
      <span class="caption" style="color:${(ODYSSEY_TEMPLATE.find((t) => t.id === plan.id) || plan).color}">${plan.label}</span>
      <h2 class="mb-1">${escapeHtml(plan.subtitle)}</h2>
      ${/* KEEPING A PROMISE THE QUESTIONNAIRE ALREADY MADE.
            ho_2 asks "If money and image were not a factor at all, what would
            you do?" and its placeholder tells the reader, in those words, that
            it "feeds your Life Three Odyssey Plan". It fed nothing: the answer
            was stored and never read, and this plan — same question, same
            subtitle — opened blank, so the reader retyped what they had just
            written. That is the "Backup downloaded." defect in a different
            place: a claim the interface makes and does not keep.

            Echoed rather than written into the year fields. Those are a design
            exercise the reader authors; putting their questionnaire sentence
            into one as though they had typed it there is presumptuous, and it
            would make a five-year plan out of an offhand answer. Showing it
            where they are writing is what "feeds" honestly means. */''}
      ${plan.id === 'life3' && questionnaireText('ho_2') ? `
        <div class="odyssey-echo">
          <span class="caption">In Discovery you wrote</span>
          <p class="text-secondary">&ldquo;${escapeHtml(questionnaireText('ho_2'))}&rdquo;</p>
        </div>` : ''}
      ${renderOdysseyAnchors(plan)}
      ${plan.years.map((val, i) => `
        <div class="odyssey-year-row">
          <div class="odyssey-year-badge">Y${i + 1}</div>
          <div class="odyssey-year-field">
          <input type="text" id="odyssey-year-${plan.id}-${i}" maxlength="200" value="${escapeHtml(val)}" placeholder="What happens in year ${i + 1}?"
            oninput="updateOdysseyYear('${plan.id}', ${i}, this.value)" aria-label="${plan.label} year ${i + 1}">
            <select class="odyssey-suggest form-control" aria-label="Insert a suggestion for ${plan.label} year ${i + 1}"
              onchange="applyOdysseySuggestion('${plan.id}', ${i}, this.value, this)">
              <option value="">Stuck? Insert a starting point…</option>
              ${odysseySuggestions(plan, i).map((sug) => `<option value="${escapeHtml(sug)}">${escapeHtml(sug)}</option>`).join('')}
            </select>
          </div>
        </div>
      `).join('')}
    </div>
  `).join('') + `</div><p class="text-muted text-sm">Changes save automatically as you type.</p>`;
}

function updateOdysseyYear(planId, yearIndex, value) {
  const plan = AppState.odysseyPlans.find((p) => p.id === planId);
  if (!plan) return;
  plan.years[yearIndex] = value;
  saveState();
}

function updateOdysseyCluster(planId, value) {
  const plan = AppState.odysseyPlans.find((p) => p.id === planId);
  if (!plan) return;
  plan.cluster = value || null;
  // A course anchored under the old cluster no longer matches the new
  // one — clear it rather than leaving a contradictory pairing.
  if (plan.courseId) {
    const course = COURSES.find((c) => c.id === plan.courseId);
    if (plan.cluster && course && course.cluster !== plan.cluster) plan.courseId = null;
  }
  saveState();
  renderOdysseyTab(document.getElementById('design-tab-content'));
}

function updateOdysseyCourse(planId, value) {
  const plan = AppState.odysseyPlans.find((p) => p.id === planId);
  if (!plan) return;
  plan.courseId = value || null;
  saveState();
  renderOdysseyTab(document.getElementById('design-tab-content'));
}

function updateOdysseyConfidence(planId, value) {
  const plan = AppState.odysseyPlans.find((p) => p.id === planId);
  if (!plan) return;
  plan.confidence = value || null;
  saveState();
  renderOdysseyTab(document.getElementById('design-tab-content'));
}

/* ---------- Life Portfolio Visualiser ---------- */
const PORTFOLIO_GAUGES = [
  { key: 'health', label: 'Health', icon: 'check-circle', color: 'var(--secondary)' },
  { key: 'work', label: 'Work', icon: 'target', color: 'var(--primary)' },
  { key: 'play', label: 'Play', icon: 'compass', color: 'var(--accent-ink)' },
  { key: 'love', label: 'Love', icon: 'users', color: 'var(--primary-dark)' }
];

function renderPortfolioTab(container) {
  container.innerHTML = `
    <div class="card">
      <p class="text-secondary text-sm mb-2">Drag each slider to reflect how much time and energy that area of your life gets <em>right now</em> — not how you wish it were.</p>
      ${PORTFOLIO_GAUGES.map((g) => `
        <div class="portfolio-gauge">
          <div class="gauge-label"><span>${icon(g.icon)} ${g.label}</span><span id="gauge-val-${g.key}" class="num">${AppState.portfolio[g.key]}%</span></div>
          <input type="range" min="0" max="100" value="${AppState.portfolio[g.key]}" style="accent-color:${g.color}"
            oninput="updatePortfolioGauge('${g.key}', this.value)" aria-label="${g.label} level">
        </div>
      `).join('')}
    </div>
    <div class="card">
      <h2 class="mb-1">Reading your portfolio</h2>
      <p id="portfolio-insight" class="text-secondary text-sm">${portfolioInsight()}</p>
    </div>
  `;
}

function updatePortfolioGauge(key, value) {
  AppState.portfolio[key] = Number(value);
  const label = document.getElementById(`gauge-val-${key}`);
  if (label) label.textContent = `${value}%`;
  const insight = document.getElementById('portfolio-insight');
  if (insight) insight.textContent = portfolioInsight();
  saveState();
}

function portfolioInsight() {
  const { health, work, play, love } = AppState.portfolio;
  const entries = [['Health', health], ['Work', work], ['Play', play], ['Love', love]];
  const lowest = entries.reduce((a, b) => (b[1] < a[1] ? b : a));
  const highest = entries.reduce((a, b) => (b[1] > a[1] ? b : a));
  if (highest[1] - lowest[1] < 15) return 'Your portfolio looks fairly balanced right now.';
  return `${highest[0]} is currently dominating your time (${highest[1]}%), while ${lowest[0]} is getting the least (${lowest[1]}%). As you explore paths in Discover and Decide, consider what a healthier balance would look like in your Odyssey Plans.`;
}

/* ---------- Prototype Planner ---------- */
function getSuggestedCluster() {
  const results = AppState.questionnaire.results;
  return results ? results.primary : 'general';
}

function ensurePrototypeChecklist(cluster) {
  const suggestions = PROTOTYPE_SUGGESTIONS[cluster] || PROTOTYPE_SUGGESTIONS.general;
  // Legacy items saved before cluster-tagging existed belong to the
  // originally-suggested cluster, so they still show up under it.
  const legacyCluster = getSuggestedCluster();
  let touched = false;
  AppState.prototypeChecklist.forEach((item) => {
    if (!item.cluster) { item.cluster = legacyCluster; touched = true; }
  });
  const existingTexts = new Set(AppState.prototypeChecklist.filter((i) => i.cluster === cluster).map((i) => i.text));
  const toAdd = [];
  suggestions.conversations.forEach((text) => {
    if (!existingTexts.has(text)) toAdd.push({ id: uid('proto'), type: 'conversation', text, done: false, cluster });
  });
  suggestions.experiences.forEach((text) => {
    if (!existingTexts.has(text)) toAdd.push({ id: uid('proto'), type: 'experience', text, done: false, cluster });
  });
  if (toAdd.length || touched) {
    AppState.prototypeChecklist = [...AppState.prototypeChecklist, ...toAdd];
    saveState();
  }
}

function renderPrototypeTab(container) {
  const activeCluster = AppState.viewFilters.prototypeCluster || getSuggestedCluster();
  ensurePrototypeChecklist(activeCluster);
  const clusterItems = AppState.prototypeChecklist.filter((i) => i.cluster === activeCluster);
  const conversations = clusterItems.filter((i) => i.type === 'conversation');
  const experiences = clusterItems.filter((i) => i.type === 'experience');

  const renderList = (items) => items.map((item) => `
    <div class="check-item ${item.done ? 'done' : ''}">
      <input type="checkbox" id="chk-${item.id}" ${item.done ? 'checked' : ''} onchange="togglePrototypeItem('${item.id}')">
      <label for="chk-${item.id}">${escapeHtml(item.text)}</label>
    </div>
  `).join('');

  const clusterOptions = Object.keys(CLUSTERS);

  container.innerHTML = `
    <div class="card">
      <label class="caption" for="prototype-cluster-select">Explore suggestions for</label>
      <select id="prototype-cluster-select" class="form-control" onchange="setPrototypeCluster(this.value)" style="width:100%;max-width:260px;margin-top:0.4rem">
        <option value="general" ${activeCluster === 'general' ? 'selected' : ''}>General (before Discovery)</option>
        ${clusterOptions.map((c) => `<option value="${c}" ${activeCluster === c ? 'selected' : ''}>${CLUSTERS[c].name}</option>`).join('')}
      </select>
    </div>
    <div class="card">
      <h2 class="mb-1">${icon('mail')} Prototype Conversations</h2>
      <p class="text-muted text-sm mb-2">Before committing years and money, talk to people already doing it.</p>
      ${renderList(conversations)}
    </div>
    <div class="card">
      <h2 class="mb-1">${icon('compass')} Prototype Experiences</h2>
      <p class="text-muted text-sm mb-2">Short, low-risk tastes of the work itself.</p>
      ${renderList(experiences)}
    </div>
  `;
}

function setPrototypeCluster(cluster) {
  AppState.viewFilters.prototypeCluster = cluster;
  saveState();
  renderPrototypeTab(document.getElementById('design-tab-content'));
}

function togglePrototypeItem(id) {
  const item = AppState.prototypeChecklist.find((i) => i.id === id);
  if (!item) return;
  item.done = !item.done;
  saveState();
  renderPrototypeTab(document.getElementById('design-tab-content'));
}

/* ---------- Gravity Problem Reframer ---------- */
const GRAVITY_CATEGORIES = {
  financial: 'Money & fees',
  family: 'Family obligations',
  academic: 'Grades & qualifications',
  location: 'Location & distance',
  health: 'Health',
  other: 'Other'
};

function renderGravityTab(container) {
  container.innerHTML = `
    <div class="card">
      <h2 class="mb-1">${icon('mountain')} Name a Gravity Problem</h2>
      <p class="text-muted text-sm mb-2">A gravity problem is a real constraint you can't solve directly (e.g. "I can't afford a 4-year degree right now"). Name it, then reframe your energy toward what you <em>can</em> design around.</p>
      <label class="caption" for="gravity-category">What kind of constraint is it?</label>
      <select id="gravity-category" class="form-control" style="width:100%;max-width:280px;display:block;margin-top:0.3rem">
        <option value="">Pick a category (optional)</option>
        ${Object.entries(GRAVITY_CATEGORIES).map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}
      </select>
      <label class="caption mt-2" for="gravity-problem" style="display:block">The constraint</label>
      <textarea class="q-input mt-1" id="gravity-problem" maxlength="600" placeholder="e.g. I cannot afford a 4-year degree right now"></textarea>
      <label class="caption mt-2" for="gravity-reframe" style="display:block">Your reframe (a certificate-to-diploma ladder? evening classes? work-study?)</label>
      <textarea class="q-input mt-1" id="gravity-reframe" maxlength="600" placeholder="e.g. Start with a KMTC certificate, work part-time, upgrade to the diploma in year 2"></textarea>
      <select class="odyssey-suggest form-control mt-1" aria-label="Insert a common reframe"
        onchange="applyGravityReframe(this.value, this)">
        <option value="">Stuck? Insert a common reframe…</option>
        ${GRAVITY_REFRAMES.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join('')}
      </select>
      <button type="button" class="btn btn-primary mt-2" onclick="addGravityProblem()">Save Reframe</button>
    </div>
    <div id="gravity-list">
      ${AppState.gravityProblems.length === 0
        ? emptyState('mountain', 'No gravity problems yet', 'Once you name a constraint and its reframe, it will appear here.', null, null)
        : AppState.gravityProblems.map((g) => `
          <div class="card">
            ${g.category && GRAVITY_CATEGORIES[g.category] ? `<span class="type-badge">${GRAVITY_CATEGORIES[g.category]}</span>` : ''}
            <span class="caption">Constraint</span>
            <p class="mb-2">${escapeHtml(g.problem)}</p>
            <span class="caption">Reframe</span>
            <p class="text-secondary">${escapeHtml(g.reframe)}</p>
            <button type="button" class="btn btn-ghost btn-sm mt-2" onclick="deleteGravityProblem('${g.id}')">Remove</button>
          </div>
        `).join('')
      }
    </div>
  `;
}

function addGravityProblem() {
  const problem = document.getElementById('gravity-problem')?.value.trim();
  const reframe = document.getElementById('gravity-reframe')?.value.trim();
  const category = document.getElementById('gravity-category')?.value || null;
  if (!problem || !reframe) {
    showToast('Fill in both the constraint and your reframe.', 'error');
    return;
  }
  AppState.gravityProblems.push({ id: uid('gravity'), problem, reframe, category, createdAt: new Date().toISOString() });
  saveState();
  showToast('Reframe saved.', 'success');
  renderGravityTab(document.getElementById('design-tab-content'));
}

function deleteGravityProblem(id) {
  AppState.gravityProblems = AppState.gravityProblems.filter((g) => g.id !== id);
  saveState();
  renderGravityTab(document.getElementById('design-tab-content'));
}
