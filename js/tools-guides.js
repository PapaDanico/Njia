/* Njia — tools-guides.js — Lazy-loaded Interactive Guides inside Help:
 *  1. Guided "Results Day / Next 30 Days" Action Planner (with Send-to-Track OKR)
 *  2. Interactive CBE Grade 9/10 Senior-School Pathway & Core-vs-Essential Maths Explorer
 *
 * Deliberately lives outside js/decide.js so Decide never filters or scores on
 * CBE pathways until KUCCPS publishes the 2029 CBE-to-cluster bridge
 * (guarded by tests/provenance.test.js).
 *
 * Depends on: data/labour-market.js (CBE_PATHWAYS), js/app.js
 */

const RESULTS_DAY_SCENARIOS = [
  {
    id: 'kcse_c_plus',
    label: 'KCSE C+ and above (Degree & Diploma options)',
    summary: 'You qualify to apply for university degrees as well as KMTC and TVET diplomas. Act in the first KUCCPS window — competitive degrees fill before the second revision.',
    steps: [
      'Verify your KCSE results slip and check official subject requirements (and official cluster points) on students.kuccps.net — never rely on unofficial calculators.',
      'Rank at least 2 realistic second/third choices alongside competitive courses like Medicine, Engineering or Nursing.',
      'Submit your KUCCPS application early in the first window and download/screenshot your submission receipt.',
      'Prepare documents for HEF (portal.hef.co.ke): National ID / waiting card, KCSE slip, parents\' IDs / death certificates if applicable, and M-Pesa/bank details.',
      'Apply for NG-CDF and County bursaries alongside HEF — never rely on a single funding stream.',
      'Register an early account on NITA ITAP (nita.go.ke) once enrolled so you are queued for mandatory industrial attachment.'
    ]
  },
  {
    id: 'kcse_c_to_d_minus',
    label: 'KCSE C plain to D- (Diplomas, KMTC, Craft & Artisan)',
    summary: 'You have hundreds of direct doors into KMTC diplomas (C/C-), National Polytechnic diplomas (C-), Craft Certificates (D), and Artisan trades (D- / E). All of them ladder upward.',
    steps: [
      'Filter Decide by your exact grade and county to shortlist 3–5 verified TVET or KMTC courses.',
      'Remember TVET placement is continuous — you do not have to wait for a single annual university deadline.',
      'Confirm whether the institution is under the Ministry of Education (eligible for Ksh 30,000 capitation + HEF) or another ministry like KMTC (HELB loan only).',
      'Check statutory licensing requirements (NCK, COC, KETRB, EPRA, NCA) before paying any admission deposit.',
      'Submit your HEF / HELB loan application early and attach county + NG-CDF bursary applications (most bursary rejections are missing documents, not grades).'
    ]
  },
  {
    id: 'kcse_e_open',
    label: 'KCSE E / Open Entry / Artisan & VTC routes',
    summary: 'Every single county in Kenya has formal vocational training open at E or with no mean-grade barrier. NITA Grade III/II/I and CDACC Level 4 certificates are recognised nationwide and ladder into Craft and Diploma.',
    steps: [
      'Open Decide, set your grade to E and choose your home county to see nearby VTCs and TVCs.',
      'Ring or visit the nearest County Vocational Training Centre (VTC) — they are usually the lowest-cost formal training available and often receive county capitation.',
      'Ask the VTC three concrete questions: fee per term, whether tools/materials are charged separately, and whether they examine via NITA Grade III or CDACC Level 4.',
      'Apply for county bursary and NG-CDF support using your admission letter and Chief\'s letter.',
      'Plan your ladder: Artisan (6–12 months) → Craft Certificate → Diploma → Higher Diploma or Degree.'
    ]
  },
  {
    id: 'rpl_worker',
    label: 'Already working in a trade (no formal certificate — RPL)',
    summary: 'Recognition of Prior Learning (RPL) certifies practical skills you already use at work so you can earn certified artisan rates without sitting through years of school.',
    steps: [
      'Gather practical evidence of your trade work: photos of completed jobs, employer/client reference letters, or trade logbooks.',
      'Contact TVETA (tveta.go.ke) or the nearest accredited National Polytechnic / RPL Assessment Centre to confirm whether your trade has an active assessment schedule.',
      'Ask for the exact assessment fee and competency standards (KNQA / CDACC occupational standards) before registering.',
      'Once assessed and certified, register with any relevant statutory body (e.g., EPRA for electrical wiremen, NCA for construction trades) to access formal contracts.'
    ]
  },
  {
    id: 'missed_window',
    label: 'Missed main KUCCPS window or cannot raise fees right now',
    summary: 'Missing one window or struggling to raise household fees is common and fixable — do not go silent on your institution.',
    steps: [
      'Check the Application Clock on Njia\'s Home page for currently open windows (continuous TVET placement, KMTC September/March intakes, inter-institutional transfer).',
      'If your HEF funding band is unaffordable, submit a formal Band Appeal on portal.hef.co.ke inside the published appeal window with supporting evidence.',
      'Contact the university/college registrar in writing BEFORE the reporting date to ask about staged fee payment or formal deferment — get confirmation in writing.',
      'Weigh a debt-free TVET diploma near home that ladders later against a university slot you would be forced to drop out of in Year 2.'
    ]
  }
];

function renderInteractiveGuidesTab() {
  const selectedScenarioId = AppState.viewFilters?.resultsScenario || RESULTS_DAY_SCENARIOS[0].id;
  const scenario = RESULTS_DAY_SCENARIOS.find((s) => s.id === selectedScenarioId) || RESULTS_DAY_SCENARIOS[0];
  const checkedMap = (AppState.viewFilters?.resultsChecklist && AppState.viewFilters.resultsChecklist[scenario.id]) || {};
  const doneCount = scenario.steps.filter((_, i) => checkedMap[i]).length;

  const cbe = typeof CBE_PATHWAYS !== 'undefined' ? CBE_PATHWAYS : null;
  const selectedCbeIdx = Number(AppState.viewFilters?.cbePathwayIndex || 0);
  const activeCbe = cbe && cbe.pathways[selectedCbeIdx] ? cbe.pathways[selectedCbeIdx] : (cbe ? cbe.pathways[0] : null);
  const selectedMaths = AppState.viewFilters?.cbeMathsChoice || 'core';

  return `
    <section class="card mb-2" aria-labelledby="results-day-heading">
      <span class="caption">Interactive Guide 1 · After Results</span>
      <h2 id="results-day-heading" class="mt-1">Results Day / Next 30 Days Action Planner</h2>
      <p class="text-secondary text-sm mb-2">Pick where you are right now to get an ordered Kenyan action checklist — progress saves on this device, and you can send it straight to Track as a quarterly OKR.</p>

      <div class="filter-row mb-2">
        <label class="caption" for="results-scenario-select">Your situation:</label>
        <select id="results-scenario-select" class="form-control" onchange="setResultsScenario(this.value)" style="max-width:460px;width:100%">
          ${RESULTS_DAY_SCENARIOS.map((sc) => `<option value="${sc.id}" ${sc.id === scenario.id ? 'selected' : ''}>${escapeHtml(sc.label)}</option>`).join('')}
        </select>
      </div>

      <p class="text-sm mb-2"><strong>What to focus on:</strong> ${escapeHtml(scenario.summary)}</p>
      <p class="caption mb-1"><span class="num">${doneCount} of ${scenario.steps.length}</span> steps checked</p>

      <div class="guide-checklist">
        ${scenario.steps.map((step, i) => `
          <div class="check-item ${checkedMap[i] ? 'done' : ''}">
            <input type="checkbox" id="guide-step-${scenario.id}-${i}" ${checkedMap[i] ? 'checked' : ''} onchange="toggleResultsGuideStep('${scenario.id}', ${i})">
            <label for="guide-step-${scenario.id}-${i}">${escapeHtml(step)}</label>
          </div>
        `).join('')}
      </div>

      <div class="btn-row mt-2">
        <button type="button" class="btn btn-primary btn-sm" onclick="sendResultsGuideToTrack('${scenario.id}')">Send checklist to Track as OKR →</button>
        <button type="button" class="btn btn-secondary btn-sm" onclick="navigateTo('decide')">Open Decide matcher</button>
      </div>
    </section>

    ${cbe && activeCbe ? `
    <section class="card mb-2" aria-labelledby="cbe-explorer-heading">
      <span class="caption">Interactive Guide 2 · Grade 9 &amp; 10 (CBE Senior School)</span>
      <h2 id="cbe-explorer-heading" class="mt-1">CBE Senior-School Pathway &amp; Maths Explorer</h2>
      <p class="text-secondary text-sm mb-2">${escapeHtml(cbe.liveFrom)} Explore the three national pathways, their tracks and subjects, and how the <strong>Core vs Essential Mathematics</strong> gate affects future degrees.</p>

      <div class="filter-row mb-2" role="group" aria-label="Choose a CBE senior-school pathway">
        ${cbe.pathways.map((pw, idx) => `
          <button type="button" class="filter-chip ${idx === selectedCbeIdx ? 'active' : ''}" onclick="setCbeExplorerPathway(${idx})">
            ${escapeHtml(pw.name)} (${escapeHtml(pw.designTarget || '')})
          </button>
        `).join('')}
      </div>

      <div class="cbe-detail-box">
        <h3>${escapeHtml(activeCbe.name)}</h3>
        <p class="text-secondary text-sm mb-2">${escapeHtml(activeCbe.summary || '')}</p>
        <div class="meta-grid mb-2">
          ${activeCbe.tracks.map((tr) => `
            <div class="meta-item">
              <div class="meta-label">${escapeHtml(tr.name)}</div>
              <div class="meta-value text-sm">${escapeHtml(tr.subjects.join(', '))}</div>
            </div>
          `).join('')}
        </div>
        <p class="text-muted text-sm mb-2"><strong>School-level reality:</strong> ${escapeHtml(cbe.choiceUnit)}</p>
      </div>

      <div class="cbe-maths-box mt-2">
        <h3 class="mb-1">Check the Core vs Essential Mathematics Gate</h3>
        <div class="filter-row mb-2" role="group" aria-label="Compare Senior School Mathematics tracks">
          <button type="button" class="filter-chip ${selectedMaths === 'core' ? 'active' : ''}" onclick="setCbeMathsChoice('core')">Core Mathematics</button>
          <button type="button" class="filter-chip ${selectedMaths === 'essential' ? 'active' : ''}" onclick="setCbeMathsChoice('essential')">Essential Mathematics</button>
        </div>
        ${selectedMaths === 'core' ? `
          <p class="text-sm mb-1"><strong>Core Mathematics</strong> is mandatory for STEM (and required for Pure Sciences). It keeps numerate degrees open — Engineering, Medicine, Computer Science, Architecture, Actuarial Science, Economics and Physical Sciences.</p>
          <p class="text-muted text-sm"><strong>Little-known exemption:</strong> A Social Sciences or Arts &amp; Sports Science learner may still request to take Core Mathematics if their Junior School (KJSEA) results show strong preparation — ask your school before your subject combination is registered.</p>
        ` : `
          <p class="text-sm mb-1"><strong>Essential Mathematics</strong> is the default for Social Sciences and Arts &amp; Sports Science. It covers financial maths (interest, tax, budgeting), practical measurement, and applied statistics — great preparation for Law, Journalism, Business Management, Social Work, Hospitality, Creative Arts and vocational trades.</p>
          <p class="text-muted text-sm"><strong>Watch the gate:</strong> If you think you might later want Accounting, Economics, Actuarial Science or Computing, ask early about the Core Mathematics exemption before Grade 10 registration locks.</p>
        `}
      </div>

      <div class="data-disclaimer mt-2">
        <span aria-hidden="true">i</span>
        <span><strong>Why Njia does not filter courses by CBE pathway:</strong> ${escapeHtml(cbe.whyNjiaDoesNotFilter)}</span>
      </div>
    </section>
    ` : ''}
  `;
}

function setResultsScenario(id) {
  AppState.viewFilters.resultsScenario = id;
  saveState();
  const panel = document.getElementById('help-tab-content');
  if (panel) {
    panel.innerHTML = renderInteractiveGuidesTab();
    document.getElementById('results-scenario-select')?.focus({ preventScroll: true });
  }
}

function toggleResultsGuideStep(scenarioId, idx) {
  if (!AppState.viewFilters.resultsChecklist || typeof AppState.viewFilters.resultsChecklist !== 'object') {
    AppState.viewFilters.resultsChecklist = {};
  }
  if (!AppState.viewFilters.resultsChecklist[scenarioId]) {
    AppState.viewFilters.resultsChecklist[scenarioId] = {};
  }
  AppState.viewFilters.resultsChecklist[scenarioId][idx] = !AppState.viewFilters.resultsChecklist[scenarioId][idx];
  saveState();
  const panel = document.getElementById('help-tab-content');
  if (panel) {
    panel.innerHTML = renderInteractiveGuidesTab();
    document.getElementById(`guide-step-${scenarioId}-${idx}`)?.focus({ preventScroll: true });
  }
}

function sendResultsGuideToTrack(scenarioId) {
  const sc = RESULTS_DAY_SCENARIOS.find((s) => s.id === scenarioId);
  if (!sc) return;
  const checkedMap = (AppState.viewFilters?.resultsChecklist && AppState.viewFilters.resultsChecklist[scenarioId]) || {};
  AppState.okrs.push({
    id: uid('okr'),
    title: `30-Day Plan: ${sc.label}`,
    createdAt: new Date().toISOString(),
    keyResults: sc.steps.map((text, i) => ({ text, done: !!checkedMap[i] }))
  });
  AppState.viewFilters.trackActiveTab = 'okrs';
  saveState();
  showToast('Action plan added to Track as a quarterly OKR.', 'success');
  navigateTo('track');
}

function setCbeExplorerPathway(idx) {
  AppState.viewFilters.cbePathwayIndex = Number(idx) || 0;
  saveState();
  const panel = document.getElementById('help-tab-content');
  if (panel) panel.innerHTML = renderInteractiveGuidesTab();
}

function setCbeMathsChoice(choice) {
  AppState.viewFilters.cbeMathsChoice = choice === 'essential' ? 'essential' : 'core';
  saveState();
  const panel = document.getElementById('help-tab-content');
  if (panel) panel.innerHTML = renderInteractiveGuidesTab();
}
