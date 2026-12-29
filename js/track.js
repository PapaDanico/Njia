/* Njia — track.js — MODULE 5: The Accountability System
 * Personal OKRs, Application Tracker, Progress Analytics.
 * Alumni Network outcomes require a shared backend — deferred (see README).
 */

/* Objective templates — the same fill-then-edit pattern as Odyssey.
 * Each carries its own key results, because "write two or three
 * measurable key results" is the step people actually stall on. */
const OKR_TEMPLATES = [
  { objective: 'Get accepted into a course I have chosen',
    krs: 'Shortlist 5 institutions\nConfirm fees and intake dates with each\nSubmit 3 applications' },
  { objective: 'Secure funding for my first year',
    krs: 'Submit the HEF application\nApply to my constituency NG-CDF bursary\nApply to one private scholarship' },
  { objective: 'Test whether this field is really for me',
    krs: 'Speak to 3 people doing the work\nSpend a day shadowing one of them\nWrite down what surprised me' },
  { objective: 'Improve the grade that is blocking my first choice',
    krs: 'Register for the retake\nStudy 5 hours a week\nSit the exam' },
  { objective: 'Save toward fees while I wait for the next intake',
    krs: 'Open a separate savings account\nSave a fixed amount monthly\nReach my target before the intake' }
];

function applyOkrTemplate(value, selectEl) {
  if (!value) return;
  const t = OKR_TEMPLATES.find((x) => x.objective === value);
  const obj = document.getElementById('okr-title');
  const krs = document.getElementById('okr-key-results');
  if (obj) { obj.value = value; obj.focus(); }
  if (krs && t && !krs.value.trim()) krs.value = t.krs;
  if (selectEl) selectEl.selectedIndex = 0;
}

function renderTrackPage() {
  const el = document.getElementById('page-track');
  if (!el) return;

  const doneApplications = AppState.applications.filter((a) => applicationStatus(a) === 'complete').length;
  const doneOkrs = AppState.okrs.filter((o) => okrStatus(o) === 'done').length;
  const heroHtml = `<div class="module-hero"><p class="page-eyebrow">Module 05 · Track</p><h1 class="mb-1">Track</h1><p class="text-secondary mb-2">Plans mean nothing without follow-through.</p></div>`;

  /* Nothing to track yet: say so in plain words and point at the one action
   * that creates something here, instead of an empty stats row, two tabs and
   * the word "OKRs". Setting a goal stays one tap away. */
  if (AppState.okrs.length === 0 && AppState.applications.length === 0) {
    el.innerHTML = `
      <div class="module-rail">${heroHtml}</div>
      <div class="empty-state track-empty">
        <div class="icon-disc" aria-hidden="true">${icon('clipboard')}</div>
        <h2>Nothing tracked yet</h2>
        <p>Save a course in Decide to start an application checklist.</p>
        <button type="button" class="btn btn-primary" onclick="navigateTo('decide')">Find a course in Decide</button>
        <p class="text-muted text-sm mt-2"><button type="button" class="link-btn" onclick="openOkrModal()">Or set yourself a goal with steps to tick off</button></p>
      </div>`;
    return;
  }

  const activeTab = AppState.viewFilters.trackActiveTab || 'okrs';

  el.innerHTML = `
    <div class="module-rail">
    ${heroHtml}

    <div class="stats-row">
      <div class="stat"><div class="value" data-stat="okrs-done">${doneOkrs}/${AppState.okrs.length}</div><div class="label">OKRs Done</div></div>
      <div class="stat"><div class="value" data-stat="apps-done">${doneApplications}/${AppState.applications.length}</div><div class="label">Apps Done</div></div>
    </div>
    </div>

    <div class="odyssey-tabs" role="tablist" aria-label="Track sections" onkeydown="handleTablistKeydown(event)">
      <button type="button" id="track-tab-okrs" class="odyssey-tab ${activeTab === 'okrs' ? 'active' : ''}" role="tab" aria-selected="${activeTab === 'okrs' ? 'true' : 'false'}" tabindex="${activeTab === 'okrs' ? '0' : '-1'}" onclick="setTrackTab('okrs')">${icon('target')}OKRs</button>
      <button type="button" id="track-tab-applications" class="odyssey-tab ${activeTab === 'applications' ? 'active' : ''}" role="tab" aria-selected="${activeTab === 'applications' ? 'true' : 'false'}" tabindex="${activeTab === 'applications' ? '0' : '-1'}" onclick="setTrackTab('applications')">${icon('clipboard')}Applications</button>
    </div>
    <div id="track-tab-content" role="tabpanel" aria-labelledby="track-tab-${activeTab}"></div>
  `;

  renderTrackTabContent();
}

function syncTrackStats() {
  if (AppState.okrs.length === 0 && AppState.applications.length === 0) {
    renderTrackPage();
    return false;
  }
  const doneOkrs = AppState.okrs.filter((o) => okrStatus(o) === 'done').length;
  const doneApps = AppState.applications.filter((a) => applicationStatus(a) === 'complete').length;
  const setVal = (key, text) => {
    const node = document.querySelector(`#page-track [data-stat="${key}"]`);
    if (node) node.textContent = text;
  };
  setVal('okrs-done', `${doneOkrs}/${AppState.okrs.length}`);
  setVal('apps-done', `${doneApps}/${AppState.applications.length}`);
  return true;
}

function setTrackTab(tab) {
  AppState.viewFilters.trackActiveTab = tab;
  saveState();
  const page = document.getElementById('page-track');
  const tabs = page?.querySelectorAll('.odyssey-tabs [role="tab"]');
  const panel = document.getElementById('track-tab-content');
  if (tabs && tabs.length && panel) {
    tabs.forEach((btn) => {
      const isSelected = btn.id === `track-tab-${tab}`;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
    });
    panel.setAttribute('aria-labelledby', `track-tab-${tab}`);
    renderTrackTabContent();
    return;
  }
  renderTrackPage();
}

function renderTrackTabContent() {
  const container = document.getElementById('track-tab-content');
  if (!container) return;
  if (AppState.viewFilters.trackActiveTab === 'okrs') renderOkrsTab(container);
  else renderApplicationsTab(container);
  replayFadeIn(container);
}

/* ---------- OKRs ---------- */
function okrStatus(okr) {
  const keyResults = Array.isArray(okr.keyResults) ? okr.keyResults : [];
  if (keyResults.length === 0) return 'needs-key-results';
  const done = keyResults.filter((k) => k.done).length;
  if (done === keyResults.length) return 'done';
  if (done / keyResults.length < 0.34 && daysSince(okr.createdAt) > 30) return 'at-risk';
  return 'on-track';
}

function daysSince(iso) {
  return (Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24);
}

function renderOkrsTab(container) {
  const statusFilter = AppState.viewFilters.okrStatus;
  const sortBy = AppState.viewFilters.okrSort;

  let filtered = AppState.okrs.slice();
  if (statusFilter !== 'all') {
    filtered = filtered.filter((okr) => okrStatus(okr) === statusFilter);
  }

  if (sortBy === 'recent') {
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortBy === 'progress') {
    filtered.sort((a, b) => {
      const aProgress = a.keyResults.filter((k) => k.done).length / (a.keyResults.length || 1);
      const bProgress = b.keyResults.filter((k) => k.done).length / (b.keyResults.length || 1);
      return bProgress - aProgress;
    });
  }

  container.innerHTML = `
    ${AppState.okrs.length > 0 ? `
    <div class="filter-row" style="margin-bottom:1rem;display:flex;gap:0.8rem;flex-wrap:wrap;align-items:center">
      <label class="caption" style="margin:0;font-weight:500" for="okr-status-filter">Filter:</label>
      <select id="okr-status-filter" class="form-control" onchange="setOkrStatusFilter(this.value)">
        <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>All OKRs</option>
        <option value="on-track" ${statusFilter === 'on-track' ? 'selected' : ''}>On Track</option>
        <option value="at-risk" ${statusFilter === 'at-risk' ? 'selected' : ''}>At Risk</option>
        <option value="done" ${statusFilter === 'done' ? 'selected' : ''}>Done</option>
        <option value="needs-key-results" ${statusFilter === 'needs-key-results' ? 'selected' : ''}>Needs key results</option>
      </select>
      <label class="caption" style="margin:0;font-weight:500" for="okr-sort-filter">Sort:</label>
      <select id="okr-sort-filter" class="form-control" onchange="setOkrSortBy(this.value)">
        <option value="recent" ${sortBy === 'recent' ? 'selected' : ''}>Most Recent</option>
        <option value="progress" ${sortBy === 'progress' ? 'selected' : ''}>Progress (High to Low)</option>
      </select>
    </div>` : ''}
    ${filtered.length === 0 ? '' : '<button type="button" class="btn btn-primary mb-2" onclick="openOkrModal()">+ New OKR</button>'}
    ${AppState.okrs.length === 0
      ? emptyState('target', 'No goals set yet', 'An OKR is a goal for the next few months plus two or three steps that show you are getting there — for example, “Get into a diploma course” with “Shortlist 5 colleges”.', '+ New OKR', 'openOkrModal()')
      : filtered.length === 0
        ? emptyState('search', 'No OKRs match this filter', 'Try switching the status filter back to All OKRs.', 'Show All OKRs', "setOkrStatusFilter('all')")
        : filtered.map((okr) => renderOkrItem(okr)).join('')
    }
  `;
}

function renderOkrItem(okr) {
  const status = okrStatus(okr);
  const done = okr.keyResults.filter((k) => k.done).length;
  const pct = Math.round((done / (okr.keyResults.length || 1)) * 100);
  const statusLabels = { 'on-track': 'On Track', 'at-risk': 'At Risk', done: 'Done', 'needs-key-results': 'Add key results' };

  return `
    <div class="card okr-item">
      <div class="okr-header">
        <h2>${escapeHtml(okr.title)}</h2>
        <span class="status-badge ${status}">${statusLabels[status]}</span>
      </div>
      ${/* THE ONE BAR IN THIS APP THAT CARRIES A FIGURE NOTHING ELSE STATES.
            Measured against the accessibility tree rather than assumed: an
            empty styled div exposes no node at all, so a reader heard the
            objective, the status badge and each key result, and never how far
            along the OKR was. The other three bars in the app (questionnaire
            progress, and the two Element score bars) each sit beside their own
            number as text, so giving THEM a role would announce the same figure
            twice — which is why this is the only one that changed.

            aria-valuetext carries the count rather than leaving the reader with
            "33 percent", because "1 of 3 key results done" is the sentence the
            bar is actually drawing. */''}
      <div class="progress-track" role="progressbar"
           aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"
           aria-valuetext="${okr.keyResults.length ? `${done} of ${okr.keyResults.length} key results done` : 'No key results yet'}"
           aria-label="Progress on ${escapeHtml(okr.title)}"><div class="progress-fill" style="width:${pct}%"></div></div>
      ${okr.keyResults.map((kr, i) => `
        <div class="check-item ${kr.done ? 'done' : ''}">
          <input type="checkbox" id="kr-${okr.id}-${i}" ${kr.done ? 'checked' : ''} onchange="toggleKeyResult('${okr.id}', ${i})">
          <label for="kr-${okr.id}-${i}">${escapeHtml(kr.text)}</label>
        </div>
      `).join('')}
      <div class="btn-row mt-2">
        <button type="button" class="btn btn-secondary btn-sm" onclick="openAddKeyResultModal('${okr.id}')">+ Add Key Result</button>
        <button type="button" class="btn btn-ghost btn-sm" onclick="deleteOkr('${okr.id}')">Delete OKR</button>
      </div>
    </div>
  `;
}

function openAddKeyResultModal(okrId) {
  const okr = AppState.okrs.find((o) => o.id === okrId);
  if (!okr) return;
  openModal(`
    <h2 class="mb-2">Add Key Results</h2>
    <p class="text-secondary text-sm mb-2">Adding steps to <strong>${escapeHtml(okr.title)}</strong></p>
    <label class="caption" for="add-kr-input">Key Results (one per line)</label>
    <textarea class="q-input mt-1" id="add-kr-input" maxlength="800" placeholder="Shortlist 3 colleges&#10;Submit HEF application"></textarea>
    <button type="button" class="btn btn-primary mt-2" onclick="addKeyResultToOkr('${okr.id}')">Save Key Results</button>
  `);
}

function addKeyResultToOkr(okrId) {
  const okr = AppState.okrs.find((o) => o.id === okrId);
  const raw = document.getElementById('add-kr-input')?.value.trim();
  if (!okr || !raw) {
    showToast('Enter at least one key result.', 'error');
    return;
  }
  const additions = raw.split('\n').map((t) => t.trim()).filter(Boolean).map((text) => ({ text, done: false }));
  if (!additions.length) {
    showToast('Enter at least one key result.', 'error');
    return;
  }
  okr.keyResults.push(...additions);
  saveState();
  closeModal();
  showToast('Key result added.', 'success');
  if (syncTrackStats()) renderOkrsTab(document.getElementById('track-tab-content'));
}

function openOkrModal() {
  openModal(`
    <h2 class="mb-2">New Quarterly OKR</h2>
    <label class="caption" for="okr-title">Objective</label>
    <input type="text" id="okr-title" maxlength="150" class="form-control" placeholder="e.g. Get accepted into a Counselling Diploma programme" style="width:100%;margin:0.4rem 0 0.8rem">
      <select class="odyssey-suggest form-control mt-1" aria-label="Insert an objective template"
        onchange="applyOkrTemplate(this.value, this)">
        <option value="">Stuck? Insert an objective…</option>
        ${OKR_TEMPLATES.map((t) => `<option value="${escapeHtml(t.objective)}">${escapeHtml(t.objective)}</option>`).join('')}
      </select>
    <label class="caption" for="okr-key-results">Key Results (one per line, 2–3 recommended)</label>
    <textarea class="q-input mt-1" id="okr-key-results" maxlength="800" placeholder="Shortlist 5 institutions&#10;Sit and pass entrance requirements&#10;Submit HELB application"></textarea>
    <button type="button" class="btn btn-primary mt-2" onclick="createOkr()">Create OKR</button>
  `);
}

function createOkr() {
  const title = document.getElementById('okr-title')?.value.trim();
  const krText = document.getElementById('okr-key-results')?.value.trim();
  if (!title || !krText) {
    showToast('Add an objective and at least one key result.', 'error');
    return;
  }
  const keyResults = krText.split('\n').map((t) => t.trim()).filter(Boolean).map((text) => ({ text, done: false }));
  AppState.okrs.push({ id: uid('okr'), title, keyResults, createdAt: new Date().toISOString() });
  saveState();
  closeModal();
  showToast('OKR created.', 'success');
  renderTrackPage();
}

function toggleKeyResult(okrId, index) {
  const okr = AppState.okrs.find((o) => o.id === okrId);
  if (!okr || !okr.keyResults[index]) return;
  okr.keyResults[index].done = !okr.keyResults[index].done;
  saveState();
  if (syncTrackStats()) {
    renderOkrsTab(document.getElementById('track-tab-content'));
    document.getElementById(`kr-${okrId}-${index}`)?.focus();
  }
}

/* CONFIRM FIRST. Deleting an OKR took one tap, removed it immediately and
 * offered no undo — while "Clear My Data", which destroys strictly more, has
 * always been behind a confirmation. The lesser action was the unguarded one.
 *
 * There is no recovery path either: state lives only in this browser, and the
 * backup a reader would restore from is one most of them have never made.
 *
 * Confirmation rather than an undo toast, because this app already has a
 * confirmation pattern (confirmClearAllData, confirmRetakeQuestionnaire) and a
 * second mechanism for the same job is a thing to maintain twice. The dialog
 * names what is about to go, so the reader is deciding about THIS objective
 * rather than agreeing to a generic warning. */
function deleteOkr(okrId) {
  const okr = AppState.okrs.find((o) => o.id === okrId);
  if (!okr) return;
  const n = okr.keyResults.length;
  openModal(`
    <h3 class="mb-2">Delete this OKR?</h3>
    <p class="text-secondary mb-3">&ldquo;${escapeHtml(okr.title)}&rdquo;${n ? ` and its ${n} key result${n === 1 ? '' : 's'}` : ''} will be removed from this device. This cannot be undone.</p>
    <div class="btn-row">
      <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn btn-danger" onclick="deleteOkrConfirmed('${okr.id}')">Delete OKR</button>
    </div>
  `);
}

function deleteOkrConfirmed(okrId) {
  AppState.okrs = AppState.okrs.filter((o) => o.id !== okrId);
  saveState();
  closeModal();
  showToast('OKR deleted.', 'success');
  if (syncTrackStats()) renderOkrsTab(document.getElementById('track-tab-content'));
}

/* ---------- Applications ---------- */
/* [].every() is true, so an application carrying no steps would report
 * "complete" — a tracker congratulating someone for work they have not
 * started. This is reachable in practice, not just in theory:
 * normalizeState() gives an application saved before `steps` existed an
 * empty steps array, which is the right repair but lands straight here. */
function applicationStatus(app) {
  const steps = Array.isArray(app.steps) ? app.steps : [];
  if (steps.length === 0) return 'in-progress';
  return steps.every((s) => s.done) ? 'complete' : 'in-progress';
}

function renderApplicationsTab(container) {
  const statusFilter = AppState.viewFilters.appStatus;
  const sortBy = AppState.viewFilters.appSort || 'recent';
  let filtered = AppState.applications.slice();
  if (statusFilter !== 'all') {
    filtered = filtered.filter((app) => applicationStatus(app) === statusFilter);
  }
  if (sortBy === 'recent') {
    filtered.sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
  } else if (sortBy === 'name') {
    filtered.sort((a, b) => String(a.courseName || '').localeCompare(String(b.courseName || '')));
  } else if (sortBy === 'progress') {
    filtered.sort((a, b) => {
      const pctOf = (app) => app.steps.filter((s) => s.done).length / (app.steps.length || 1);
      return pctOf(b) - pctOf(a);
    });
  }

  const filterControls = AppState.applications.length > 0 ? `
    <div class="filter-row" style="margin-bottom:1rem;display:flex;gap:0.8rem;flex-wrap:wrap;align-items:center">
      <label class="caption" style="margin:0;font-weight:500" for="app-status-filter">Filter:</label>
      <select id="app-status-filter" class="form-control" onchange="setApplicationStatusFilter(this.value)">
        <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>All Applications</option>
        <option value="in-progress" ${statusFilter === 'in-progress' ? 'selected' : ''}>In Progress</option>
        <option value="complete" ${statusFilter === 'complete' ? 'selected' : ''}>Complete</option>
      </select>
      <label class="caption" style="margin:0;font-weight:500" for="app-sort-filter">Sort:</label>
      <select id="app-sort-filter" class="form-control" onchange="setApplicationSortBy(this.value)">
        <option value="recent" ${sortBy === 'recent' ? 'selected' : ''}>Most Recent</option>
        <option value="progress" ${sortBy === 'progress' ? 'selected' : ''}>Progress (High to Low)</option>
        <option value="name" ${sortBy === 'name' ? 'selected' : ''}>Course Name (A-Z)</option>
      </select>
      <button type="button" class="btn btn-secondary btn-sm" style="margin-left:auto" onclick="exportDeadlinesIcs()">${icon('calendar')} Export Deadlines (.ics)</button>
    </div>
  ` : '';

  container.innerHTML = filterControls + (AppState.applications.length === 0
    ? emptyState('clipboard', 'No applications tracked', "You haven't started an application yet. Pick a saved course and take the first step.", 'Browse Courses', "navigateTo('decide')")
    : filtered.length === 0
      ? emptyState('clipboard', 'No matching applications', 'Try clearing the status filter.', 'Clear Filter', "setApplicationStatusFilter('all')")
      : filtered.map((app) => renderApplicationTimeline(app)).join('')
  );
}

function setApplicationStatusFilter(status) {
  AppState.viewFilters.appStatus = status;
  saveState();
  renderApplicationsTab(document.getElementById('track-tab-content'));
  document.getElementById('app-status-filter')?.focus();
}

function setApplicationSortBy(sortBy) {
  AppState.viewFilters.appSort = sortBy;
  saveState();
  renderApplicationsTab(document.getElementById('track-tab-content'));
  document.getElementById('app-sort-filter')?.focus();
}

function setApplicationTargetDate(appId, value) {
  const app = AppState.applications.find((a) => a.id === appId);
  if (!app) return;
  app.targetDate = value || '';
  saveState();
  showToast(value ? `Target deadline set to ${value}.` : 'Target deadline cleared.', 'info');
}

function renderApplicationTimeline(app) {
  const doneCount = app.steps.filter((s) => s.done).length;
  const instName = app.institutionName || '';
  const county = app.county || '';
  return `
    <div class="card">
      <div class="flex justify-between items-center mb-1">
        <div>
          <h2>${escapeHtml(app.courseName || 'Untitled application')}</h2>
          ${instName ? `<p class="text-muted text-sm">${escapeHtml(instName)}${county ? ` · ${escapeHtml(county)}` : ''}</p>` : ''}
        </div>
        <span class="text-muted text-sm">${doneCount}/${app.steps.length}</span>
      </div>
      <div class="flex items-center gap-1 mt-1 mb-1" style="flex-wrap:wrap">
        <label class="caption" for="app-deadline-${escapeHtml(app.id)}" style="margin:0">Target deadline:</label>
        <input type="date" id="app-deadline-${escapeHtml(app.id)}" class="form-control" style="width:auto;padding:0.25rem 0.5rem;font-size:0.85rem" value="${escapeHtml(app.targetDate || '')}" onchange="setApplicationTargetDate('${app.id}', this.value)">
      </div>
      <div class="timeline mt-2">
        ${app.steps.map((step, i) => `
          <div class="timeline-item ${step.done ? 'complete' : ''}">
            <div class="timeline-dot"></div>
            <div class="flex justify-between items-center">
              <span>${escapeHtml(step.title)}</span>
              <button type="button" data-app-step="${escapeHtml(app.id)}-${i}" class="btn btn-ghost btn-sm" onclick="toggleApplicationStep('${app.id}', ${i})">${step.done ? 'Undo' : 'Mark Done'}</button>
            </div>
          </div>
        `).join('')}
      </div>
      <button type="button" class="btn btn-ghost btn-sm mt-2" onclick="deleteApplication('${app.id}')">Remove Application</button>
    </div>
  `;
}

function toggleApplicationStep(appId, stepIndex) {
  const app = AppState.applications.find((a) => a.id === appId);
  if (!app || !app.steps[stepIndex]) return;
  app.steps[stepIndex].done = !app.steps[stepIndex].done;
  saveState();
  if (syncTrackStats()) {
    renderApplicationsTab(document.getElementById('track-tab-content'));
    document.querySelector(`[data-app-step="${appId}-${stepIndex}"]`)?.focus();
  }
}

/* Same rule as deleteOkr above, and the loss here is larger: an application
 * carries the steps a reader has worked through, so removing it discards
 * progress rather than a plan. The dialog says how much is being discarded,
 * and says that the course itself stays saved in Decide — the fear that
 * removing the tracker also loses the course is the reason someone would
 * hesitate, and it is unfounded. */
function deleteApplication(appId) {
  const app = AppState.applications.find((a) => a.id === appId);
  if (!app) return;
  const done = app.steps.filter((s) => s.done).length;
  openModal(`
    <h3 class="mb-2">Remove this application?</h3>
    <p class="text-secondary mb-3">Your tracker for &ldquo;${escapeHtml(app.courseName)}&rdquo; will be removed from this device, including the ${done} of ${app.steps.length} step${app.steps.length === 1 ? '' : 's'} you have marked done. The course stays saved in Decide. This cannot be undone.</p>
    <div class="btn-row">
      <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn btn-danger" onclick="deleteApplicationConfirmed('${app.id}')">Remove Application</button>
    </div>
  `);
}

function deleteApplicationConfirmed(appId) {
  AppState.applications = AppState.applications.filter((a) => a.id !== appId);
  saveState();
  closeModal();
  showToast('Application removed.', 'success');
  if (syncTrackStats()) renderApplicationsTab(document.getElementById('track-tab-content'));
}

function setOkrStatusFilter(status) {
  AppState.viewFilters.okrStatus = status;
  saveState();
  renderOkrsTab(document.getElementById('track-tab-content'));
  document.getElementById('okr-status-filter')?.focus();
}

function setOkrSortBy(sortBy) {
  AppState.viewFilters.okrSort = sortBy;
  saveState();
  renderOkrsTab(document.getElementById('track-tab-content'));
  document.getElementById('okr-sort-filter')?.focus();
}
