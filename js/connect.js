/* Njia — connect.js — MODULE 4: The Human Layer
 *
 * SCOPE NOTE: Real mentor matching and peer cohorts require a live backend
 * and a vetted volunteer directory — out of scope for this client-only MVP
 * (see README roadmap, Phase 2). What ships now: an informational-interview
 * message generator (a life-design "prototyping" technique) that helps users
 * reach out to their own real-world contacts, plus role archetypes per
 * cluster so they know who to look for. No fabricated mentor profiles or
 * contact details are presented as real people.
 */

const MENTOR_ARCHETYPES = {
  carer: ['A school counsellor or KRCHN nurse a few years into their career', 'A social worker at a local NGO'],
  creator: ['A working graphic designer or video editor with a public portfolio', 'A journalist at a local paper or radio station'],
  business: ['A small business owner in your area', 'A sales or marketing professional at an SME'],
  tech: ['A junior software developer or IT support technician', 'Someone who completed a bootcamp or ALX-style programme'],
  people: ['An HR officer or project coordinator at a mid-size company', 'A county government administrative officer'],
  numbers: ['An accountant partway through their KASNEB/CPA path', 'A bank operations or finance officer'],
  maker: ['A licensed electrician, plumber, or certified artisan running their own workshop', 'A mechanical, civil, or building-construction technician at a contractor or county works office']
};

/* Short noun-phrase role labels for the outreach-message dropdown/template
 * (e.g. "...as a {role}"). Kept separate from MENTOR_ARCHETYPES, whose
 * entries are full descriptive sentences meant for the "Who to look for"
 * list, not for splicing into a sentence. */
const MENTOR_ROLES = {
  carer: ['school counsellor', 'KRCHN nurse', 'social worker'],
  creator: ['graphic designer', 'video editor', 'journalist'],
  business: ['small business owner', 'sales or marketing professional'],
  tech: ['junior software developer', 'IT support technician'],
  people: ['HR officer', 'project coordinator', 'county government officer'],
  numbers: ['accountant', 'bank operations officer'],
  maker: ['certified electrician or artisan', 'mechanical or civil technician', 'workshop supervisor']
};

let connectPreviewCluster = null;

function setConnectCluster(cluster) {
  connectPreviewCluster = cluster || null;
  renderConnectPage();
  document.getElementById('connect-cluster-select')?.focus();
}

function renderConnectPage() {
  const el = document.getElementById('page-connect');
  if (!el) return;

  const discovered = AppState.questionnaire.results?.primary || null;
  const cluster = connectPreviewCluster !== null ? connectPreviewCluster : discovered;
  const archetypes = (cluster && MENTOR_ARCHETYPES[cluster])
    ? MENTOR_ARCHETYPES[cluster]
    : MENTOR_ARCHETYPES.tech.concat(MENTOR_ARCHETYPES.carer);
  const roles = (cluster && MENTOR_ROLES[cluster])
    ? MENTOR_ROLES[cluster]
    : [...new Set(Object.values(MENTOR_ROLES).flat())];

  el.innerHTML = `
    <div class="module-rail">
      <div class="module-hero"><p class="page-eyebrow">Module 04 · Connect</p>
      <h1 class="mb-1">Connect</h1>
      <p class="text-secondary mb-2">No algorithm replaces a real conversation. This module helps you prototype your path by talking to real people.</p></div>
    </div>

    <div class="card">
      <span class="caption">Who to look for</span>
      <h2 class="mb-1">${discovered && cluster === discovered ? `Based on your ${resultTie().length ? 'joint ' : ''}${escapeHtml(resultNames())} result` : cluster && CLUSTERS[cluster] ? `${escapeHtml(CLUSTERS[cluster].name)} paths` : 'Pick a direction or finish Discover for personalised suggestions'}</h2>
      <label class="caption" for="connect-cluster-select">${discovered ? 'Switch direction to explore' : 'Preview suggestions for'}</label>
      <select id="connect-cluster-select" class="form-control" onchange="setConnectCluster(this.value)" style="width:100%;max-width:260px;margin:0.4rem 0 0.8rem">
        ${discovered ? '' : `<option value="" ${!cluster ? 'selected' : ''}>General sample</option>`}
        ${Object.keys(CLUSTERS).map((c) => `<option value="${c}" ${cluster === c ? 'selected' : ''}>${escapeHtml(CLUSTERS[c].name)}${c === discovered ? ' (your match)' : ''}</option>`).join('')}
      </select>
      <ul class="mt-1">
        ${archetypes.map((a) => `
          <li class="text-secondary text-sm mb-1">• ${escapeHtml(a)}</li>
        `).join('')}
      </ul>
      <p class="text-muted text-sm mt-2">Look for these people among family friends, church/mosque members, alumni of your school, or local community groups.</p>
    </div>

    <div class="card">
      <h2 class="mb-1">${icon('mail')} Informational Interview Message</h2>
      <p class="text-muted text-sm mb-2">Generate a short, respectful outreach message you can send by WhatsApp, SMS or email to someone you'd like to learn from.</p>
      <label class="caption" for="connect-name">Their name (optional)</label>
      <input type="text" id="connect-name" maxlength="80" class="form-control" placeholder="e.g. Auntie Wanjiru" style="width:100%;margin:0.4rem 0 0.8rem">
      <label class="caption" for="connect-role">Their role</label>
      <select id="connect-role" class="form-control" onchange="updateCustomRole()" style="width:100%;margin:0.4rem 0 0.8rem">
        <option value="">Select a role or type custom</option>
        ${roles.map((role) => `<option value="${escapeHtml(role)}">${escapeHtml(role.charAt(0).toUpperCase() + role.slice(1))}</option>`).join('')}
        <option value="__custom__">Type a custom role...</option>
      </select>
      <input type="text" id="connect-role-custom" maxlength="80" class="form-control" aria-label="Custom role" placeholder="e.g. community health nurse" style="width:100%;margin:0.4rem 0 0.8rem;display:none" onchange="updateCustomRole()">
      <button type="button" class="btn btn-primary" onclick="generateOutreachMessage()">Generate Message</button>
      <div id="outreach-output" class="mt-2"></div>
    </div>

    <div class="card">
      <h2 class="mb-1">${icon('shield')} Cold Outreach Safety Checklist</h2>
      <p class="text-muted text-sm mb-2">Before you reach out or meet up — a few rules that protect you.</p>
      <ul class="mt-1">
        <li class="text-secondary text-sm mb-1">• A real professional will never ask you to pay a "registration" or "connection" fee for career advice. That's a scam, however friendly it sounds.</li>
        <li class="text-secondary text-sm mb-1">• Prefer a phone or video call for a first conversation with someone you don't already know.</li>
        <li class="text-secondary text-sm mb-1">• If you do meet in person, choose a public place — a café, library, or office — never a private home.</li>
        <li class="text-secondary text-sm mb-1">• Tell a parent, guardian, or friend who you're meeting, where, and when — and check in with them after.</li>
        <li class="text-secondary text-sm mb-1">• Don't share your national ID number, M-Pesa PIN, passwords, or bank details with anyone contacting you this way — no legitimate mentor needs them.</li>
        <li class="text-secondary text-sm mb-1">• If something feels off, it's okay to stop responding. You don't owe anyone an explanation.</li>
      </ul>
    </div>

    <div class="card">
      <span class="caption">The hardest conversation</span>
      <h2 class="mb-1">${icon('users')} Talking it through with the person paying</h2>
      <p class="text-secondary text-sm mb-2">KUCCPS says parental expectation and peer pressure are the biggest single obstacle to young people choosing well — not grades, and not money. If someone who loves you is pushing a course that does not fit, check these sourced facts together rather than arguing.</p>

      <div class="data-disclaimer data-disclaimer-open mb-2">
        <span aria-hidden="true">↗</span>
        <span><strong>Start here, because it surprises everyone.</strong> ${typeof COMPETITION_REALITY !== 'undefined' ? escapeHtml(COMPETITION_REALITY.theSameFieldTwice) : ''}</span>
      </div>

      <p class="text-secondary text-sm mb-1"><strong>Three figures worth checking together</strong> (sourced in Discover &amp; Decide):</p>
      <ul class="mt-1 mb-2">
        ${typeof TEACHER_LABOUR_MARKET !== 'undefined' ? `
        <li class="text-secondary text-sm mb-1">• <strong class="num">${TEACHER_LABOUR_MARKET.registeredUnemployedTeachers.toLocaleString('en-KE')}</strong> trained teachers are TSC-registered and waiting for a funded post.</li>` : ''}
        ${typeof ENTRY_PAY !== 'undefined' ? (() => {
          const artisan = ENTRY_PAY.find((p) => /artisan.*day rate/i.test(p.role));
          const teacher = ENTRY_PAY.find((p) => /Teacher, TSC/i.test(p.role));
          if (!artisan || !teacher) return '';
          return `<li class="text-secondary text-sm mb-1">• A certified artisan on a full worked month earns <strong class="num">Ksh ${artisan.monthlyKes[0].toLocaleString('en-KE')}–${artisan.monthlyKes[1].toLocaleString('en-KE')}</strong> (irregular day rate), comparable to a diploma-entry TSC teacher at <strong class="num">Ksh ${teacher.monthlyKes[0].toLocaleString('en-KE')}–${teacher.monthlyKes[1].toLocaleString('en-KE')}</strong>.</li>`;
        })() : ''}
        ${typeof COMPETITION_REALITY !== 'undefined' ? `
        <li class="text-secondary text-sm mb-1">• ${escapeHtml(COMPETITION_REALITY.whereTheRoomIs)}</li>` : ''}
      </ul>

      <p class="text-secondary text-sm mb-1"><strong>Four questions to ask each other:</strong></p>
      <ul class="mt-1">
        <li class="text-secondary text-sm mb-1">• What is the worry underneath this course — is it money, respect, or that I will struggle? Each one has a different answer.</li>
        <li class="text-secondary text-sm mb-1">• If this course does not place me, what is the plan? A course that fills in the first window may not have a seat for me at all.</li>
        <li class="text-secondary text-sm mb-1">• Can we look up the entry grade, the fee and the intake together, today, on the KUCCPS portal — rather than deciding on what we each think is true?</li>
        <li class="text-secondary text-sm mb-1">• If I am wrong in two years, what does the ladder out look like? Njia shows certificate-to-diploma routes; a first choice is rarely a last one.</li>
      </ul>

      <p class="text-muted text-sm mt-2">Take the printable report from your Discover results into this conversation — it puts your result, sources and costs on one page.</p>
    </div>

    <div class="card mt-2" id="connect-outreach-log">
      <span class="caption">Keep Track of Real Conversations</span>
      <h2 class="mt-1 mb-1">Your Outreach Log</h2>
      <p class="text-secondary text-sm mb-2">Log the real people you reach out to (alumni, relatives, local technicians, clinic nurses) so you follow up and remember what you learnt. Stored only on this device.</p>
      <div class="readiness-inputs-grid mb-2">
        <div class="readiness-field">
          <label class="caption" for="mentor-name">Name or initials</label>
          <input type="text" id="mentor-name" maxlength="80" class="form-control" placeholder="e.g. Aunt Grace / J. Otieno">
        </div>
        <div class="readiness-field">
          <label class="caption" for="mentor-role">Role / field</label>
          <input type="text" id="mentor-role" maxlength="80" class="form-control" placeholder="e.g. KRCHN Nurse at county hospital">
        </div>
        <div class="readiness-field">
          <label class="caption" for="mentor-channel">Channel</label>
          <select id="mentor-channel" class="form-control">
            <option value="WhatsApp">WhatsApp</option>
            <option value="Phone / SMS">Phone / SMS</option>
            <option value="In person">In person</option>
            <option value="Email / LinkedIn">Email / LinkedIn</option>
          </select>
        </div>
      </div>
      <label class="caption" for="mentor-notes">Key question or takeaway (optional)</label>
      <input type="text" id="mentor-notes" maxlength="200" class="form-control mt-1 mb-2" placeholder="e.g. Ask about KMTC intake & hostel costs" style="width:100%">
      <button type="button" class="btn btn-primary btn-sm" onclick="addOutreachContact()">+ Add to Outreach Log</button>

      ${(AppState.mentors || []).length ? `
        <div class="outreach-log-list mt-2">
          ${AppState.mentors.map((m) => `
            <div class="outreach-log-item">
              <div class="flex justify-between items-center" style="gap:0.5rem;flex-wrap:wrap">
                <div>
                  <strong>${escapeHtml(m.name || 'Contact')}</strong>
                  ${m.role ? `<span class="text-muted text-sm"> · ${escapeHtml(m.role)}</span>` : ''}
                  <span class="tag" style="margin-left:0.35rem">${escapeHtml(m.channel || 'WhatsApp')}</span>
                </div>
                <div class="flex items-center gap-1">
                  <select class="form-control" aria-label="Status for ${escapeHtml(m.name || 'contact')}" onchange="updateOutreachStatus('${m.id}', this.value)" style="width:auto;padding:0.25rem 0.5rem;font-size:0.8rem">
                    ${['Planned', 'Sent', 'Replied', 'Met'].map((st) => `<option value="${st}" ${(m.status || 'Planned') === st ? 'selected' : ''}>${st}</option>`).join('')}
                  </select>
                  <button type="button" class="btn btn-ghost btn-sm" onclick="removeOutreachContact('${m.id}')" aria-label="Remove ${escapeHtml(m.name || 'contact')}">×</button>
                </div>
              </div>
              ${m.notes ? `<p class="text-secondary text-sm mt-1">${escapeHtml(m.notes)}</p>` : ''}
            </div>
          `).join('')}
        </div>
      ` : '<p class="text-muted text-sm mt-2">No contacts logged yet — start with one person two years ahead of you in a field you are curious about.</p>'}
    </div>
  `;
}

function addOutreachContact() {
  const name = document.getElementById('mentor-name')?.value.trim();
  const role = document.getElementById('mentor-role')?.value.trim() || '';
  const channel = document.getElementById('mentor-channel')?.value || 'WhatsApp';
  const notes = document.getElementById('mentor-notes')?.value.trim() || '';
  if (!name) {
    showToast('Enter a name or initials first.', 'error');
    return;
  }
  AppState.mentors.unshift({
    id: uid('mentor'),
    name,
    role,
    channel,
    notes,
    status: 'Planned',
    createdAt: new Date().toISOString()
  });
  saveState();
  showToast('Added to your outreach log.', 'success');
  renderConnectPage();
  document.getElementById('connect-outreach-log')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function updateOutreachStatus(id, status) {
  const m = AppState.mentors.find((item) => item.id === id);
  if (!m) return;
  m.status = status;
  saveState();
  showToast(`Marked ${m.name} as ${status}.`, 'info');
}

function removeOutreachContact(id) {
  AppState.mentors = AppState.mentors.filter((item) => item.id !== id);
  saveState();
  renderConnectPage();
}

function updateCustomRole() {
  const select = document.getElementById('connect-role');
  const custom = document.getElementById('connect-role-custom');
  if (select.value === '__custom__') {
    custom.style.display = 'block';
    custom.focus();
  } else {
    custom.style.display = 'none';
  }
}

function connectRolePhrase(role) {
  const clean = String(role || '').trim();
  if (!clean || /^someone\b/i.test(clean)) return 'working in this field';
  const art = typeof formatArticle === 'function' ? formatArticle(clean) : (/^[aeiou]/i.test(clean) ? 'an' : 'a');
  return `as ${art} ${clean}`;
}

function generateOutreachMessage() {
  const name = document.getElementById('connect-name')?.value.trim();
  const roleSelect = document.getElementById('connect-role');
  const roleCustom = document.getElementById('connect-role-custom');
  let role = roleSelect?.value?.trim();

  if (role === '__custom__') {
    role = roleCustom?.value?.trim() || '';
  }

  const greeting = name ? `Hi ${name},` : 'Hi,';
  const message = `${greeting}\n\nMy name is [your name]. I'm exploring a career path and would really value 15 minutes of your time to hear about your experience ${connectRolePhrase(role)}. Would you be open to a short call or chat this week, whenever is convenient for you?\n\nThank you so much,\n[your name]`;

  const output = document.getElementById('outreach-output');
  if (output) {
    output.innerHTML = `
      <textarea class="q-input" readonly aria-label="Generated informational interview message" style="min-height:140px">${escapeHtml(message)}</textarea>
      <button type="button" class="btn btn-secondary btn-sm mt-2" onclick="copyOutreachMessage(this)">Copy to Clipboard</button>
    `;
  }
}

function copyOutreachMessage(btn) {
  const textarea = btn.previousElementSibling;
  if (!textarea) return;
  if (typeof copyTextWithFallback === 'function') {
    copyTextWithFallback(textarea.value, 'Message copied.', textarea);
    return;
  }
  navigator.clipboard?.writeText(textarea.value).then(() => {
    showToast('Message copied.', 'success');
  }).catch(() => {
    textarea.select();
    showToast('Select the text above and copy manually.', 'info');
  });
}
