/* Njia — readiness.js — Lazy-loaded Decide decision tools:
 *  1. KCSE Subject-Requirement & Official KUCCPS Readiness Checker
 *  2. Interactive HEF 5-Band Funding-Gap & Total-Cost Estimator
 *
 * Depends on: data/subject-rules.js, data/funding.js, js/app.js
 * NOTE: Never computes unofficial KUCCPS weighted cluster points.
 */

const HEF_ESTIMATOR_DEFAULTS = {
  programmeType: 'public_uni',
  annualTuitionKes: 204000,
  band: 2,
  accommodation: 'hostel',
  extraBursaryKes: 15000
};

function getHefEstimatorState() {
  const saved = AppState.decideFilters?.hefEstimator;
  return {
    ...HEF_ESTIMATOR_DEFAULTS,
    ...(saved && typeof saved === 'object' ? saved : {})
  };
}

function computeHefGapEstimate(input) {
  const cfg = { ...HEF_ESTIMATOR_DEFAULTS, ...(input || {}) };
  const bands = typeof HEF_BANDS !== 'undefined' ? HEF_BANDS : [];
  const bandObj = bands.find((b) => b.band === Number(cfg.band)) || bands[1] || {
    band: 2, label: 'Band 2', scholarshipPct: 60, loanPct: 30, householdPct: 10, upkeepKes: 55000
  };
  const extraBursary = Math.max(0, Number(cfg.extraBursaryKes) || 0);
  const accomMonthly = cfg.accommodation === 'home' ? 0
    : cfg.accommodation === 'hostel' ? 6000
      : 10000;
  // Standard Kenyan academic year ~9 months on campus
  const annualLivingKes = accomMonthly * 9;

  let annualTuition = Math.max(0, Number(cfg.annualTuitionKes) || 0);
  let scholarshipKes = 0;
  let tuitionLoanKes = 0;
  let upkeepLoanKes = 0;
  let capitationKes = 0;
  let policyNote = '';

  if (cfg.programmeType === 'public_tvet') {
    const cap = typeof PUBLIC_TVET_CAPITATION !== 'undefined' ? PUBLIC_TVET_CAPITATION : null;
    annualTuition = cap ? cap.consolidatedAnnualFeeKes : 67189;
    capitationKes = cap ? cap.governmentCapitationKes : 30000;
    const studentBalance = Math.max(0, annualTuition - capitationKes);
    // Ministry of Education TVETs: up to Ksh 40,000 HELB loan (Ksh 26,420 tuition + balance upkeep)
    tuitionLoanKes = Math.min(studentBalance, 26420);
    upkeepLoanKes = 40000 - tuitionLoanKes;
    policyNote = 'Public Ministry of Education TVETs receive Ksh 30,000 annual government capitation against the Ksh 67,189 consolidated fee. HELB TVET loans are competitive (~2 in 5 applicants funded in 2025/26) — line up a county or NG-CDF bursary as backup.';
  } else if (cfg.programmeType === 'kmtc') {
    annualTuition = 82200;
    // KMTC is under Ministry of Health — HELB loan only, no government scholarship
    tuitionLoanKes = 40000;
    upkeepLoanKes = 0;
    policyNote = 'KMTC sits under the Ministry of Health and is eligible for the HELB loan only (no government scholarship). Apply through the KMTC Student Financing Scheme on helb.co.ke and stack county/NG-CDF bursaries.';
  } else if (cfg.programmeType === 'private_uni') {
    // Chartered private universities: HELB loan only, NO government scholarship
    scholarshipKes = 0;
    tuitionLoanKes = Math.round(annualTuition * (bandObj.loanPct / 100));
    upkeepLoanKes = bandObj.upkeepKes || 0;
    policyNote = `At a private university you qualify for the HELB loan only (${bandObj.loanPct}% tuition loan + up to ${formatKes(upkeepLoanKes)}/yr upkeep in Band ${bandObj.band}) — the ${bandObj.scholarshipPct}% government scholarship is reserved for public universities and the Open University of Kenya, so your household covers the remaining ${100 - bandObj.loanPct}% of tuition.`;
  } else {
    // Public university SCFM / TEFA 5-Band model
    scholarshipKes = Math.round(annualTuition * (bandObj.scholarshipPct / 100));
    tuitionLoanKes = Math.round(annualTuition * (bandObj.loanPct / 100));
    upkeepLoanKes = bandObj.upkeepKes || 0;
    policyNote = `Band ${bandObj.band} splits annual tuition into ${bandObj.scholarshipPct}% government scholarship, ${bandObj.loanPct}% HELB tuition loan, and ${bandObj.householdPct}% household share, plus up to ${formatKes(upkeepLoanKes)}/yr HELB upkeep loan. Actual band is set by HELB's Means Testing Instrument and can be appealed at portal.hef.co.ke.`;
  }

  const tuitionAfterAid = Math.max(0, annualTuition - capitationKes - scholarshipKes - tuitionLoanKes);
  const livingAfterUpkeep = Math.max(0, annualLivingKes - upkeepLoanKes);
  const grossHouseholdAnnual = tuitionAfterAid + livingAfterUpkeep;
  const netHouseholdAnnual = Math.max(0, grossHouseholdAnnual - extraBursary);
  const monthlyHouseholdKes = Math.round(netHouseholdAnnual / 12);

  return {
    cfg,
    bandObj,
    annualTuition,
    annualLivingKes,
    capitationKes,
    scholarshipKes,
    tuitionLoanKes,
    upkeepLoanKes,
    extraBursary,
    tuitionAfterAid,
    livingAfterUpkeep,
    grossHouseholdAnnual,
    netHouseholdAnnual,
    monthlyHouseholdKes,
    policyNote
  };
}

/* ---------- 1. Subject-Requirement & KUCCPS Readiness Checker UI ---------- */
function renderSubjectReadinessPanel() {
  if (typeof KCSE_SUBJECTS === 'undefined' || typeof evaluateSubjectReadiness !== 'function') return '';
  const grades = (AppState.decideFilters && AppState.decideFilters.subjectGrades) || {};
  const meanGrade = typeof getEffectiveGrade === 'function' ? getEffectiveGrade() : '';
  const gradeOpts = ['E', 'D-', 'D', 'D+', 'C-', 'C', 'C+', 'B-', 'B', 'B+', 'A-', 'A'].reverse();
  const isOpen = !!AppState.decideFilters?.subjectCheckerOpen;
  const results = evaluateSubjectReadiness(meanGrade, grades);
  const metCount = results.filter((r) => r.status === 'met').length;
  const enteredCount = Object.values(grades).filter(Boolean).length;

  return `
    <details class="inline-detail mb-2 readiness-panel" id="subject-readiness-panel" ${isOpen ? 'open' : ''} ontoggle="setSubjectCheckerOpen(this.open)">
      <summary><strong>KCSE Subject-Requirement &amp; KUCCPS Readiness Checker</strong>${enteredCount ? ` · <span class="num">${metCount}/${results.length}</span> families met` : ''}</summary>
      <div class="readiness-body">
        <p class="text-secondary text-sm mb-2">Enter your KCSE subject grades below to check minimum subject gates across 12 Kenyan degree &amp; diploma families. <strong>Njia does not offer a cluster calculator</strong> and never guesses weighted cluster points — confirm your official cluster points on <a href="https://students.kuccps.net" target="_blank" rel="noopener noreferrer">students.kuccps.net ↗</a>.</p>
        <div class="readiness-inputs-grid">
          ${KCSE_SUBJECTS.map((sub) => `
            <div class="readiness-field">
              <label class="caption" for="subj-${sub.id}">${escapeHtml(sub.label)}</label>
              <select id="subj-${sub.id}" class="form-control" onchange="setSubjectGrade('${sub.id}', this.value)">
                <option value="">Not set</option>
                ${gradeOpts.map((g) => `<option value="${g}" ${grades[sub.id] === g ? 'selected' : ''}>${g}</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>
        <div class="btn-row mt-2 mb-2">
          <button type="button" class="btn btn-ghost btn-sm" onclick="clearSubjectGrades()">Clear subjects</button>
          <a href="https://students.kuccps.net" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Official KUCCPS Portal ↗</a>
        </div>
        <div class="readiness-results" aria-live="polite">
          ${results.map((r) => {
            const badge = r.status === 'met' ? '✓ Subjects met'
              : r.status === 'missed' ? '✕ Missing requirement'
                : '○ Enter more subjects';
            const cls = r.status === 'met' ? 'readiness-met'
              : r.status === 'missed' ? 'readiness-missed'
                : 'readiness-check';
            return `
              <div class="readiness-row ${cls}">
                <div class="readiness-row-head">
                  <strong>${escapeHtml(r.rule.name)}</strong>
                  <span class="readiness-badge">${badge}</span>
                </div>
                ${r.missedLabels.length ? `<p class="text-sm mt-1"><strong>Short of:</strong> ${escapeHtml(r.missedLabels.join(' · '))}</p>` : ''}
                ${!r.missedLabels.length && r.unknownLabels.length ? `<p class="text-muted text-sm mt-1"><strong>Still needed to check:</strong> ${escapeHtml(r.unknownLabels.join(' · '))}</p>` : ''}
                <p class="text-muted text-sm mt-1">${escapeHtml(r.rule.note)} <em>(${escapeHtml(r.rule.source)})</em></p>
                <div class="mt-1">
                  <button type="button" class="link-btn text-sm" onclick="filterDecideFromReadiness('${r.rule.cluster}', '${r.rule.level}')">Show matching courses in Decide →</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </details>
  `;
}

function setSubjectCheckerOpen(isOpen) {
  if (!AppState.decideFilters) return;
  AppState.decideFilters.subjectCheckerOpen = !!isOpen;
  saveState();
}

function setSubjectGrade(subjectId, grade) {
  if (!AppState.decideFilters.subjectGrades || typeof AppState.decideFilters.subjectGrades !== 'object') {
    AppState.decideFilters.subjectGrades = {};
  }
  AppState.decideFilters.subjectGrades[subjectId] = grade || '';
  AppState.decideFilters.subjectCheckerOpen = true;
  saveState();
  const host = document.getElementById('subject-readiness-host');
  if (host) {
    host.innerHTML = renderSubjectReadinessPanel();
    document.getElementById(`subj-${subjectId}`)?.focus({ preventScroll: true });
  }
}

function clearSubjectGrades() {
  AppState.decideFilters.subjectGrades = {};
  saveState();
  const host = document.getElementById('subject-readiness-host');
  if (host) host.innerHTML = renderSubjectReadinessPanel();
}

function filterDecideFromReadiness(cluster, level) {
  AppState.decideFilters.cluster = cluster;
  AppState.decideFilters.level = level;
  AppState.decideFilters.visibleCount = typeof DECIDE_PAGE_SIZE === 'number' ? DECIDE_PAGE_SIZE : 24;
  saveState();
  if (typeof updateDecideResults === 'function') updateDecideResults(true);
  document.getElementById('decide-results-region')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- 2. Interactive HEF 5-Band Funding-Gap & Total-Cost Estimator UI ---------- */
function renderHefFundingEstimator() {
  if (typeof HEF_BANDS === 'undefined') return '';
  const est = computeHefGapEstimate(getHefEstimatorState());
  const cfg = est.cfg;
  const isOpen = AppState.decideFilters?.hefEstimatorOpen !== false;
  const jipangeUrl = `https://jipangefinance.org/planners/education?fee=${encodeURIComponent(est.netHouseholdAnnual)}`;

  return `
    <details class="card mb-2 hef-estimator" id="hef-estimator-panel" ${isOpen ? 'open' : ''} ontoggle="setHefEstimatorOpen(this.open)">
      <summary class="hef-estimator-summary"><strong>HEF 5-Band &amp; Total-Cost Funding Gap Estimator</strong> · <span class="num">${formatKes(est.netHouseholdAnnual)}/yr</span> estimated household gap</summary>
      <div class="hef-estimator-body mt-2">
        <p class="text-secondary text-sm mb-2">Model how Kenya's Student-Centred Funding Model (Bands 1–5), public TVET capitation, or KMTC HELB loans split annual fees and living costs — and see the real household balance left to raise.</p>
        <div class="readiness-inputs-grid">
          <div class="readiness-field">
            <label class="caption" for="hef-prog-type">Institution &amp; regime</label>
            <select id="hef-prog-type" class="form-control" onchange="updateHefEstimator('programmeType', this.value)">
              <option value="public_uni" ${cfg.programmeType === 'public_uni' ? 'selected' : ''}>Public University Degree (SCFM 5-Band)</option>
              <option value="private_uni" ${cfg.programmeType === 'private_uni' ? 'selected' : ''}>Private University Degree (HELB Loan Only)</option>
              <option value="public_tvet" ${cfg.programmeType === 'public_tvet' ? 'selected' : ''}>Public TVET (Ksh 67,189 consolidated)</option>
              <option value="kmtc" ${cfg.programmeType === 'kmtc' ? 'selected' : ''}>KMTC Campus (Ksh 82,200 Yr 1 · Loan only)</option>
            </select>
          </div>
          ${cfg.programmeType === 'public_uni' || cfg.programmeType === 'private_uni' ? `
          <div class="readiness-field">
            <label class="caption" for="hef-band-select">Assessed HEF Band</label>
            <select id="hef-band-select" class="form-control" onchange="updateHefEstimator('band', Number(this.value))">
              ${HEF_BANDS.map((b) => `<option value="${b.band}" ${Number(cfg.band) === b.band ? 'selected' : ''}>Band ${b.band} (${cfg.programmeType === 'private_uni' ? `0% schol / ${b.loanPct}% loan / ${100 - b.loanPct}% family` : `${b.scholarshipPct}% schol / ${b.loanPct}% loan / ${b.householdPct}% family`})</option>`).join('')}
            </select>
          </div>
          <div class="readiness-field">
            <label class="caption" for="hef-annual-fee">Annual programme fee (Ksh)</label>
            <input id="hef-annual-fee" type="number" min="50000" max="750000" step="5000" class="form-control" value="${cfg.annualTuitionKes}" onchange="updateHefEstimator('annualTuitionKes', Number(this.value))">
          </div>
          ` : ''}
          <div class="readiness-field">
            <label class="caption" for="hef-accom-select">Living arrangement (9 mo/yr)</label>
            <select id="hef-accom-select" class="form-control" onchange="updateHefEstimator('accommodation', this.value)">
              <option value="home" ${cfg.accommodation === 'home' ? 'selected' : ''}>Commuting from home (Ksh 0 rent)</option>
              <option value="hostel" ${cfg.accommodation === 'hostel' ? 'selected' : ''}>On-campus hostel (~Ksh 6,000/mo)</option>
              <option value="offcampus" ${cfg.accommodation === 'offcampus' ? 'selected' : ''}>Off-campus rent &amp; food (~Ksh 10,000/mo)</option>
            </select>
          </div>
          <div class="readiness-field">
            <label class="caption" for="hef-extra-bursary">NG-CDF / County bursary (Ksh/yr)</label>
            <input id="hef-extra-bursary" type="number" min="0" max="300000" step="5000" class="form-control" value="${cfg.extraBursaryKes}" onchange="updateHefEstimator('extraBursaryKes', Number(this.value))">
          </div>
        </div>

        <div class="meta-grid mt-2">
          <div class="meta-item"><div class="meta-label">Annual tuition</div><div class="meta-value num">${formatKes(est.annualTuition)}</div></div>
          <div class="meta-item"><div class="meta-label">${est.capitationKes ? 'Govt capitation' : 'Govt scholarship'}</div><div class="meta-value num">${formatKes(est.capitationKes || est.scholarshipKes)}</div></div>
          <div class="meta-item"><div class="meta-label">HELB tuition + upkeep loan</div><div class="meta-value num">${formatKes(est.tuitionLoanKes + est.upkeepLoanKes)}</div></div>
          <div class="meta-item"><div class="meta-label">Est. household gap</div><div class="meta-value num"><strong>${formatKes(est.netHouseholdAnnual)}/yr</strong> (${formatKes(est.monthlyHouseholdKes)}/mo)</div></div>
        </div>
        <p class="text-muted text-sm mt-2">${escapeHtml(est.policyNote)}</p>
        <div class="btn-row mt-2">
          <a href="https://portal.hef.co.ke" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">HEF Portal ↗</a>
          <a href="${escapeHtml(jipangeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Plan this gap in JiPange ↗</a>
        </div>
      </div>
    </details>
  `;
}

function setHefEstimatorOpen(isOpen) {
  if (!AppState.decideFilters) return;
  AppState.decideFilters.hefEstimatorOpen = !!isOpen;
  saveState();
}

function updateHefEstimator(field, value) {
  const next = getHefEstimatorState();
  next[field] = value;
  AppState.decideFilters.hefEstimator = next;
  AppState.decideFilters.hefEstimatorOpen = true;
  saveState();
  const host = document.getElementById('hef-estimator-host');
  if (host) {
    host.innerHTML = renderHefFundingEstimator();
    const idMap = {
      programmeType: 'hef-prog-type',
      band: 'hef-band-select',
      annualTuitionKes: 'hef-annual-fee',
      accommodation: 'hef-accom-select',
      extraBursaryKes: 'hef-extra-bursary'
    };
    document.getElementById(idMap[field])?.focus({ preventScroll: true });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { computeHefGapEstimate };
}
