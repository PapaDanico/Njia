/* Njia — counsellor.js — Lazy-loaded Interactive Counsellor & Shared-Lab Workspace
 *
 * Companion to the script-free printable kit at /counsellors/.
 * Provides:
 *  1. Shared / Lab Device Mode (persistent top banner + one-tap Wipe & Next Student)
 *  2. County × KCSE Grade Classroom Handout Builder (filter live catalogue & print)
 *  3. Interactive 45-Minute Class Session Checklist
 *
 * Depends on: data/institutions.js, data/courses.js, js/decide.js, js/app.js
 */

const COUNSELLOR_SESSION_STEPS = [
  'Explain upfront: Njia is an exploration aid (not a validated psychometric test) and keeps all student data on the device.',
  'If using school lab PCs or shared phones, turn on Shared / Lab Device Mode above so each learner clears data before the next student sits down.',
  'Run the 20-minute Discovery diagnostic (or Handout A on paper if offline without devices) and discuss the top two clusters rather than treating one as destiny.',
  'Open Decide with each learner\'s county and KCSE grade — highlight that TVET, KMTC and artisan pathways ladder upward and count equally.',
  'Send every learner home with Handout C (parent conversation questions + scam warning: no genuine scholarship asks for an application fee).'
];

function renderCounsellorPage() {
  const el = document.getElementById('page-counsellor');
  if (!el) return;

  const sharedOn = !!AppState.viewFilters?.sharedDeviceMode;
  const county = AppState.viewFilters?.counsellorCounty || 'Nairobi';
  const grade = AppState.viewFilters?.counsellorGrade || 'D';
  const level = AppState.viewFilters?.counsellorLevel || 'all';
  const checked = AppState.viewFilters?.counsellorChecklist || {};

  const instMap = new Map(INSTITUTIONS.map((i) => [i.id, i]));
  const counties = [...new Set(INSTITUTIONS.map((i) => i.county).filter(Boolean))].sort();
  const matching = COURSES.filter((c) => {
    const inst = instMap.get(c.institution_id);
    if (!inst) return false;
    if (county !== 'all' && inst.county !== county) return false;
    if (level !== 'all' && c.level !== level) return false;
    if (grade && !meetsGradeRequirement(grade, c.min_grade)) return false;
    return true;
  }).sort((a, b) => {
    const la = LEVEL_ORDER.indexOf(a.level);
    const lb = LEVEL_ORDER.indexOf(b.level);
    if (la !== lb) return la - lb;
    return a.name.localeCompare(b.name);
  });

  const shown = matching.slice(0, 40);

  el.innerHTML = `
    <div class="module-hero">
      <p class="page-eyebrow">Counsellor &amp; School Lab Workspace</p>
      <h1 class="mb-1">Run Njia with a class or shared computer lab</h1>
      <p class="text-secondary mb-2">Interactive companion to the <a href="./counsellors/">printable Counsellor Kit</a>. Everything stays in this browser — no accounts, no student tracking.</p>
    </div>

    <section class="card mb-2" aria-labelledby="lab-mode-heading">
      <div class="flex justify-between items-center" style="gap:1rem;flex-wrap:wrap">
        <div>
          <span class="caption">Privacy for School Labs &amp; Cyber Cafés</span>
          <h2 id="lab-mode-heading" class="mt-1">Shared / Lab Device Mode</h2>
          <p class="text-secondary text-sm">Shows a persistent top bar with a one-tap <strong>Wipe &amp; Next Student</strong> button so one learner's questionnaire answers never bleed into the next student's session.</p>
        </div>
        <button type="button" id="shared-mode-toggle" class="btn ${sharedOn ? 'btn-primary' : 'btn-secondary'} btn-sm" aria-pressed="${sharedOn}" onclick="toggleSharedDeviceMode()">
          ${sharedOn ? '✓ Shared Mode Active' : 'Enable Shared Device Mode'}
        </button>
      </div>
    </section>

    <section class="card mb-2" aria-labelledby="cohort-handout-heading">
      <span class="caption">Live Catalogue · Printable Classroom Sheet</span>
      <h2 id="cohort-handout-heading" class="mt-1">Build a County × Grade Classroom Handout</h2>
      <p class="text-secondary text-sm mb-2">Filter all ${COURSES.length.toLocaleString('en-KE')} listed courses for a specific county and KCSE grade, then print or save as PDF for your noticeboard or parents' meeting.</p>

      <div class="readiness-inputs-grid mb-2">
        <div class="readiness-field">
          <label class="caption" for="counsellor-county">County</label>
          <select id="counsellor-county" class="form-control" onchange="setCounsellorFilter('counsellorCounty', this.value)">
            <option value="all" ${county === 'all' ? 'selected' : ''}>All 47 Counties</option>
            ${counties.map((c) => `<option value="${escapeHtml(c)}" ${county === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
          </select>
        </div>
        <div class="readiness-field">
          <label class="caption" for="counsellor-grade">KCSE Mean Grade</label>
          <select id="counsellor-grade" class="form-control" onchange="setCounsellorFilter('counsellorGrade', this.value)">
            <option value="" ${!grade ? 'selected' : ''}>Any grade</option>
            ${GRADE_ORDER.slice().reverse().map((g) => `<option value="${g}" ${grade === g ? 'selected' : ''}>${g}</option>`).join('')}
          </select>
        </div>
        <div class="readiness-field">
          <label class="caption" for="counsellor-level">Level</label>
          <select id="counsellor-level" class="form-control" onchange="setCounsellorFilter('counsellorLevel', this.value)">
            <option value="all" ${level === 'all' ? 'selected' : ''}>All Levels</option>
            ${CATALOGUE_LEVELS.map((l) => `<option value="${l}" ${level === l ? 'selected' : ''}>${escapeHtml(LEVEL_LABELS[l] || l)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="flex justify-between items-center mb-2" style="gap:0.75rem;flex-wrap:wrap">
        <p class="text-sm"><strong class="num">${matching.length}</strong> courses open${grade ? ` at grade <strong>${escapeHtml(grade)}</strong>` : ''}${county !== 'all' ? ` in <strong>${escapeHtml(county)}</strong>` : ' nationally'}${matching.length > shown.length ? ` (showing first ${shown.length} for crisp printing)` : ''}.</p>
        <div class="btn-row">
          <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">${icon('file')} Print Handout</button>
          <a class="btn btn-secondary btn-sm" href="./#decide?${county !== 'all' ? `county=${encodeURIComponent(county)}&` : ''}${grade ? `grade=${encodeURIComponent(grade)}&` : ''}${level !== 'all' ? `level=${encodeURIComponent(level)}` : ''}" onclick="applyDeepLinkParams({county:'${escapeHtml(county)}',grade:'${escapeHtml(grade)}',level:'${escapeHtml(level)}'});navigateTo('decide');return false">Open in Decide →</a>
        </div>
      </div>

      ${shown.length ? `
      <div class="comparison-scroll" tabindex="0" role="region" aria-label="Classroom handout course table">
        <table class="comparison-table">
          <thead>
            <tr>
              <th scope="col">Course</th>
              <th scope="col">Institution</th>
              <th scope="col">Level</th>
              <th scope="col">Min Grade</th>
              <th scope="col">Tuition</th>
            </tr>
          </thead>
          <tbody>
            ${shown.map((c) => {
              const inst = instMap.get(c.institution_id);
              const fee = c.total_fees_kes == null ? 'Not published' : formatKes(c.total_fees_kes);
              return `
                <tr>
                  <td class="wrap">${escapeHtml(c.name)}</td>
                  <td class="wrap">${escapeHtml(inst?.name || '')}${county === 'all' && inst?.county ? ` (${escapeHtml(inst.county)})` : ''}</td>
                  <td>${escapeHtml(LEVEL_LABELS[c.level] || c.level)}</td>
                  <td class="num">${escapeHtml(c.min_grade || 'Open')}</td>
                  <td class="num">${escapeHtml(fee)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>` : `<p class="text-muted text-sm">No listed courses match that exact combination yet. Try "All Levels" or "All 47 Counties", and confirm local public TVET options on tveta.go.ke.</p>`}
    </section>

    <section class="card" aria-labelledby="session-checklist-heading">
      <span class="caption">45-Minute Classroom Guide</span>
      <h2 id="session-checklist-heading" class="mt-1">Facilitator Session Checklist</h2>
      <div class="guide-checklist mt-2">
        ${COUNSELLOR_SESSION_STEPS.map((step, i) => `
          <div class="check-item ${checked[i] ? 'done' : ''}">
            <input type="checkbox" id="counsellor-step-${i}" ${checked[i] ? 'checked' : ''} onchange="toggleCounsellorStep(${i})">
            <label for="counsellor-step-${i}">${escapeHtml(step)}</label>
          </div>
        `).join('')}
      </div>
      <div class="btn-row mt-2">
        <a href="./counsellors/" class="btn btn-secondary btn-sm">Open printable 3-handout Counsellor Kit ↗</a>
        <button type="button" class="btn btn-ghost btn-sm" onclick="exportDeadlinesIcs()">${icon('calendar')} Export national deadlines (.ics)</button>
      </div>
    </section>
  `;
}

function setCounsellorFilter(key, value) {
  AppState.viewFilters[key] = value;
  saveState();
  renderCounsellorPage();
  const idMap = { counsellorCounty: 'counsellor-county', counsellorGrade: 'counsellor-grade', counsellorLevel: 'counsellor-level' };
  document.getElementById(idMap[key])?.focus({ preventScroll: true });
}

function toggleCounsellorStep(idx) {
  if (!AppState.viewFilters.counsellorChecklist || typeof AppState.viewFilters.counsellorChecklist !== 'object') {
    AppState.viewFilters.counsellorChecklist = {};
  }
  AppState.viewFilters.counsellorChecklist[idx] = !AppState.viewFilters.counsellorChecklist[idx];
  saveState();
  renderCounsellorPage();
  document.getElementById(`counsellor-step-${idx}`)?.focus({ preventScroll: true });
}

window.renderCounsellorPage = renderCounsellorPage;
