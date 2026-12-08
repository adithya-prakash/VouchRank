const LOCAL_KEY = 'vouchrank_fallback_v1';

const FALLBACK_SEED = {
  roles: [
    { id: 1, title: 'Backend Founding Engineer', department: 'Core Platform', must_have_skills: ['Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker'], nice_to_have_skills: ['Kafka', 'Kubernetes', 'Go', 'GraphQL'], min_experience: 3.0, location: 'Bengaluru / Remote', compensation: '$140k - $185k + 1.2% Equity' },
    { id: 2, title: 'Full-Stack Product Intern', department: 'Product Engineering', must_have_skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'], nice_to_have_skills: ['Tailwind CSS', 'Next.js', 'Figma', 'Docker'], min_experience: 0.0, location: 'San Francisco / Remote', compensation: '$48/hr + Housing Stipend' },
    { id: 3, title: 'AI Systems Engineer', department: 'Inference & Agents', must_have_skills: ['Python', 'PyTorch', 'LLM Inference', 'CUDA', 'Distributed Systems'], nice_to_have_skills: ['vLLM', 'Rust', 'Kubernetes', 'TypeScript'], min_experience: 2.0, location: 'San Francisco / Hybrid', compensation: '$180k - $240k + 0.8% Equity' }
  ],
  candidates: [
    { id: 1, name: 'Aarav Mehta', headline: 'Staff Backend Architect · Ex-Razorpay', email: 'aarav.mehta@example.com', phone: '+91-98201-44120', github_username: 'torvalds', location: 'Bengaluru, IN', years_experience: 5.5, skills: ['Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker', 'Kafka', 'Go'], stage: 'Shortlisted', github_repos: 48, github_followers: 390, github_signal: 9.6 },
    { id: 2, name: 'Elena Rostova', headline: 'Distributed Systems Engineer · High-Throughput APIs', email: 'elena.rostova@example.com', phone: '+1-415-890-3321', github_username: 'gaearon', location: 'Berlin, DE', years_experience: 4.5, skills: ['Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker', 'Kubernetes', 'GraphQL'], stage: 'Vouched', github_repos: 62, github_followers: 510, github_signal: 9.8 },
    { id: 3, name: 'Marcus Vance', headline: 'Founding Infra Engineer · Realtime Pipelines', email: 'marcus.vance@example.com', phone: '+1-650-312-9084', github_username: 'sindresorhus', location: 'Austin, TX', years_experience: 4.0, skills: ['Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker', 'Kafka'], stage: 'Vouched', github_repos: 74, github_followers: 420, github_signal: 9.4 },
    { id: 4, name: 'Priya Nair', headline: 'Senior Backend Engineer · FinTech Ledger Systems', email: 'priya.nair@example.com', phone: '+91-99012-77410', github_username: 'tj', location: 'Mumbai, IN', years_experience: 3.5, skills: ['Node.js', 'PostgreSQL', 'TypeScript', 'Docker', 'Go'], stage: 'Contacted', github_repos: 31, github_followers: 185, github_signal: 8.7 },
    { id: 5, name: "Liam O'Connor", headline: 'Platform Engineer · Cloud-Native Databases', email: 'liam.oconnor@example.com', phone: '+44-7700-900412', github_username: 'kelseyhightower', location: 'London, UK', years_experience: 6.0, skills: ['PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'Go', 'Kafka'], stage: 'Vouched', github_repos: 39, github_followers: 260, github_signal: 9.0 },
    { id: 6, name: 'Maya Lin', headline: 'CS Senior @ UC Berkeley · OSS Contributor', email: 'maya.lin@example.com', phone: '+1-510-442-1983', github_username: 'yyx990803', location: 'Berkeley, CA', years_experience: 1.0, skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Next.js', 'Figma'], stage: 'Shortlisted', github_repos: 28, github_followers: 215, github_signal: 9.2 },
    { id: 7, name: 'Rohan Kulkarni', headline: 'Full-Stack Builder · 4x Hackathon Winner', email: 'rohan.kulkarni@example.com', phone: '+91-98450-11298', github_username: 'leerob', location: 'Pune, IN', years_experience: 1.5, skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'], stage: 'Vouched', github_repos: 34, github_followers: 140, github_signal: 8.8 },
    { id: 8, name: 'Chloe Bennett', headline: 'Product Engineer · Design Systems & WebGL', email: 'chloe.bennett@example.com', phone: '+1-212-664-7821', github_username: 'Rich-Harris', location: 'New York, NY', years_experience: 2.0, skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Next.js', 'Figma'], stage: 'Contacted', github_repos: 22, github_followers: 175, github_signal: 8.4 },
    { id: 9, name: 'Devon Brooks', headline: 'Junior Full-Stack Developer · SaaS Prototyping', email: 'devon.brooks@example.com', phone: '+1-312-559-0432', github_username: 'rauchg', location: 'Chicago, IL', years_experience: 0.5, skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Next.js'], stage: 'Sourced', github_repos: 14, github_followers: 62, github_signal: 7.1 },
    { id: 10, name: 'Nadia Al-Mansoor', headline: 'ML & Inference Systems Engineer · Ex-Cohere', email: 'nadia.almansoor@example.com', phone: '+1-416-772-9910', github_username: 'karpathy', location: 'Toronto, CA', years_experience: 4.0, skills: ['Python', 'PyTorch', 'LLM Inference', 'CUDA', 'Distributed Systems', 'vLLM', 'Rust'], stage: 'Shortlisted', github_repos: 41, github_followers: 480, github_signal: 9.9 },
    { id: 11, name: 'Vikramaditya Rao', headline: 'GPU Kernel & Serving Engineer · TensorRT', email: 'vikram.rao@example.com', phone: '+1-408-881-6520', github_username: 'ggerganov', location: 'San Jose, CA', years_experience: 3.5, skills: ['Python', 'PyTorch', 'LLM Inference', 'CUDA', 'Distributed Systems', 'Rust', 'Kubernetes'], stage: 'Vouched', github_repos: 29, github_followers: 310, github_signal: 9.5 },
    { id: 12, name: 'Sofia Alvarez', headline: 'Applied AI Systems · Agent Orchestration', email: 'sofia.alvarez@example.com', phone: '+1-415-709-2214', github_username: 'hwchase17', location: 'San Francisco, CA', years_experience: 2.5, skills: ['Python', 'PyTorch', 'LLM Inference', 'Distributed Systems', 'TypeScript', 'Kubernetes'], stage: 'Vouched', github_repos: 25, github_followers: 195, github_signal: 8.9 },
    { id: 13, name: 'Kenji Takahashi', headline: 'Systems & Compilers Engineer · Rust / CUDA', email: 'kenji.takahashi@example.com', phone: '+81-90-4412-8831', github_username: 'dtolnay', location: 'Tokyo, JP', years_experience: 5.0, skills: ['Python', 'CUDA', 'Distributed Systems', 'Rust', 'vLLM'], stage: 'Contacted', github_repos: 53, github_followers: 340, github_signal: 9.3 },
    { id: 14, name: 'Hannah Weber', headline: 'Backend & Data Pipeline Engineer', email: 'hannah.weber@example.com', phone: '+49-170-883-1120', github_username: 'tiangolo', location: 'Munich, DE', years_experience: 2.5, skills: ['Node.js', 'PostgreSQL', 'TypeScript', 'Python', 'Docker'], stage: 'Sourced', github_repos: 19, github_followers: 95, github_signal: 7.8 },
    { id: 15, name: 'Zane Mercer', headline: 'AI Prototyping & Full-Stack Hacker', email: 'zane.mercer@example.com', phone: '+1-206-441-9021', github_username: 'shadcn', location: 'Seattle, WA', years_experience: 1.5, skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Tailwind CSS', 'PostgreSQL'], stage: 'Sourced', github_repos: 26, github_followers: 130, github_signal: 8.2 }
  ],
  vouches: [
    { id: 1, candidate_id: 1, voucher_name: 'Siddharth Verma', voucher_role: 'VP Engineering, FinStack', relationship: 'Tech Lead', trust_weight: 1.5, note: 'Architected our idempotent payment gateway at 14k RPS with zero data loss during peak sales.' },
    { id: 2, candidate_id: 1, voucher_name: 'Ananya Deshmukh', voucher_role: 'Principal SRE', relationship: 'Worked Together', trust_weight: 1.0, note: 'First person I call when a Postgres cluster is locking under heavy write load.' },
    { id: 3, candidate_id: 2, voucher_name: 'Lukas Meyer', voucher_role: 'Staff Distributed Systems Lead', relationship: 'Tech Lead', trust_weight: 1.5, note: 'Elena rebuilt our Redis pub/sub fanout layer in 3 weeks and cut p99 latency by 64%.' },
    { id: 4, candidate_id: 3, voucher_name: 'Jordan Lee', voucher_role: 'CTO, StreamPulse', relationship: 'Worked Together', trust_weight: 1.5, note: 'Shipped our entire multi-tenant Docker/Postgres ingestion pipeline from scratch.' },
    { id: 5, candidate_id: 5, voucher_name: 'Owen Gallagher', voucher_role: 'Maintainer, pg-cluster', relationship: 'Open-Source Maintainer', trust_weight: 1.5, note: 'Deep mastery of Postgres internals, replication slots, and failover automation.' },
    { id: 6, candidate_id: 6, voucher_name: 'Kevin Zhang', voucher_role: 'Staff Frontend Engineer, Vercel', relationship: 'Open-Source Maintainer', trust_weight: 1.5, note: 'Maya landed 11 PRs to our TypeScript compiler tooling with impeccable test coverage.' },
    { id: 7, candidate_id: 6, voucher_name: 'Tara Patel', voucher_role: 'Product Lead', relationship: 'Hackathon Teammate', trust_weight: 1.0, note: 'Built a live collaborative canvas in 36 hours and carried both backend and UI.' },
    { id: 8, candidate_id: 7, voucher_name: 'Arjun Malhotra', voucher_role: 'Founding Engineer, DevFlow', relationship: 'Hackathon Teammate', trust_weight: 1.0, note: 'Fastest product builder I have paired with; ships clean React + Postgres features end-to-end.' },
    { id: 9, candidate_id: 10, voucher_name: 'Dr. Samuel Chen', voucher_role: 'Research Scientist, DeepScale', relationship: 'Tech Lead', trust_weight: 1.5, note: 'Nadia led our speculative decoding rollout on H100 clusters—2.7x throughput gain.' },
    { id: 10, candidate_id: 10, voucher_name: 'Rachel Kim', voucher_role: 'OSS Core Maintainer', relationship: 'Open-Source Maintainer', trust_weight: 1.5, note: 'Maintains critical KV-cache memory optimizations used in production by dozens of teams.' },
    { id: 11, candidate_id: 11, voucher_name: 'Mateo Silva', voucher_role: 'Director of AI Infra', relationship: 'Tech Lead', trust_weight: 1.5, note: 'Vikram wrote custom fused CUDA kernels that shaved 38% off our TTFT.' },
    { id: 12, candidate_id: 12, voucher_name: 'Claire Dubois', voucher_role: 'Staff ML Engineer', relationship: 'Worked Together', trust_weight: 1.0, note: 'Strong intuition for both distributed Python workers and clean TypeScript orchestration.' }
  ]
};

const state = {
  mode: 'api',
  view: 'overview',
  roles: [],
  activeRoleId: 1,
  candidates: [],
  vouches: [],
  stageFilter: 'All',
  searchQuery: '',
  matcherIndex: 0,
  selectedCandidateId: null
};

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 2800);
}

function getLocalStore() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  const copy = JSON.parse(JSON.stringify(FALLBACK_SEED));
  localStorage.setItem(LOCAL_KEY, JSON.stringify(copy));
  return copy;
}

function saveLocalStore(store) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(store));
}

function roundOne(n) {
  return Math.round(n * 10) / 10;
}

function scoreLocally(candidate, role, vouches) {
  const skillSet = new Set((candidate.skills || []).map((s) => s.trim().toLowerCase()));
  const mustHaves = role.must_have_skills || [];
  const niceToHaves = role.nice_to_have_skills || [];

  const matchedMust = mustHaves.filter((s) => skillSet.has(s.trim().toLowerCase()));
  const missingMust = mustHaves.filter((s) => !skillSet.has(s.trim().toLowerCase()));
  const matchedNice = niceToHaves.filter((s) => skillSet.has(s.trim().toLowerCase()));

  const mustScore = mustHaves.length > 0 ? (matchedMust.length / mustHaves.length) * 50 : 50;
  const minExp = Number(role.min_experience || 0);
  const expScore = minExp <= 0 ? 10 : Math.min(10, (Number(candidate.years_experience || 0) / minExp) * 10);
  const niceScore = niceToHaves.length > 0 ? (matchedNice.length / niceToHaves.length) * 10 : 10;
  const ghScore = Math.min(10, Math.max(0, Number(candidate.github_signal || 0)));
  const vouchScore = Math.min(20, vouches.reduce((sum, v) => sum + Number(v.trust_weight || 0) * 6, 0));

  const totalScore = roundOne(mustScore + expScore + niceScore + ghScore + vouchScore);
  return {
    total_score: totalScore,
    skill_only_score: roundOne(mustScore + expScore + niceScore + ghScore),
    breakdown: {
      must_have: roundOne(mustScore),
      experience: roundOne(expScore),
      nice_to_have: roundOne(niceScore),
      experience_and_nice: roundOne(expScore + niceScore),
      github: roundOne(ghScore),
      vouch: roundOne(vouchScore)
    },
    matched_must_haves: matchedMust,
    missing_must_haves: missingMust,
    matched_nice_to_haves: matchedNice,
    vouch_count: vouches.length
  };
}

function rankLocalCandidates(store, roleId) {
  const role = store.roles.find((r) => r.id === Number(roleId)) || store.roles[0];
  const byCand = new Map();
  for (const v of store.vouches) {
    if (!byCand.has(v.candidate_id)) byCand.set(v.candidate_id, []);
    byCand.get(v.candidate_id).push(v);
  }
  const list = store.candidates.map((c) => {
    const vouches = byCand.get(c.id) || [];
    return { ...c, vouches, ...scoreLocally(c, role, vouches) };
  });
  list.sort((a, b) => b.total_score - a.total_score || b.breakdown.vouch - a.breakdown.vouch);
  return { role, candidates: list.map((c, idx) => ({ rank: idx + 1, ...c })) };
}

async function apiRequest(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

async function loadData() {
  try {
    const [health, roles, rankedPayload, vouches] = await Promise.all([
      apiRequest('/api/health'),
      apiRequest('/api/roles'),
      apiRequest(`/api/candidates?roleId=${state.activeRoleId}`),
      apiRequest('/api/vouches')
    ]);
    state.mode = 'api';
    state.roles = roles;
    if (rankedPayload.role) state.activeRoleId = rankedPayload.role.id;
    state.candidates = rankedPayload.candidates;
    state.vouches = vouches;
    document.getElementById('storageBadgeText').textContent =
      health.database === 'postgres' ? 'PostgreSQL Live' : 'Express Memory';
  } catch {
    state.mode = 'local';
    const store = getLocalStore();
    state.roles = store.roles;
    const ranked = rankLocalCandidates(store, state.activeRoleId);
    state.activeRoleId = ranked.role.id;
    state.candidates = ranked.candidates;
    state.vouches = store.vouches;
    document.getElementById('storageBadgeText').textContent = 'LocalStorage Mode';
  }
  renderAll();
}

function getActiveRole() {
  return state.roles.find((r) => r.id === Number(state.activeRoleId)) || state.roles[0];
}

function getFilteredCandidates() {
  return state.candidates.filter((c) => {
    if (state.stageFilter !== 'All' && c.stage !== state.stageFilter) return false;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const hay = `${c.name} ${c.headline} ${c.location} ${(c.skills || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderSummaryCards() {
  const role = getActiveRole();
  if (!role) return;

  document.getElementById('readinessRoleChip').textContent = role.title;
  const top3 = state.candidates.slice(0, 3);
  const avgTopScore = top3.length
    ? top3.reduce((sum, c) => sum + c.total_score, 0) / top3.length
    : 0;
  const avgVouchLift = top3.length
    ? top3.reduce((sum, c) => sum + c.breakdown.vouch, 0) / top3.length
    : 0;

  const confidence = Math.min(99.4, Math.max(68, avgTopScore + 3.2)).toFixed(1);
  document.getElementById('matchConfidenceValue').textContent = `${confidence}%`;
  document.getElementById('vouchLiftBadge').textContent = `+${avgVouchLift.toFixed(1)}% vouch lift`;

  document.getElementById('matcherRoleTitle').textContent = role.title;
  document.getElementById('matcherRoleStack').textContent = (role.must_have_skills || []).join(' · ');

  const vouchedPool = state.candidates.filter((c) => c.vouch_count > 0);
  const pool = vouchedPool.length ? vouchedPool : state.candidates;
  if (pool.length) {
    const picked = pool[state.matcherIndex % pool.length];
    document.getElementById('matcherCandidateName').textContent = `${picked.name} · #${picked.rank}`;
    document.getElementById('matcherCandidateBreakdown').textContent =
      `Skills ${picked.breakdown.must_have} · Exp+Nice ${picked.breakdown.experience_and_nice} · GH ${picked.breakdown.github} · Vouch ${picked.breakdown.vouch}`;
    document.getElementById('matcherCandidateScore').textContent = picked.total_score.toFixed(1);
  }
}

function renderRoleBar() {
  const select = document.getElementById('roleSelector');
  select.innerHTML = state.roles
    .map((r) => `<option value="${r.id}" ${r.id === Number(state.activeRoleId) ? 'selected' : ''}>${escapeHtml(r.title)}</option>`)
    .join('');

  const role = getActiveRole();
  if (!role) return;
  document.getElementById('roleMetaInfo').textContent =
    `${role.department} · Min ${role.min_experience} yrs · ${role.location}`;

  const mustChips = (role.must_have_skills || [])
    .map((s) => `<span class="text-[11px] px-2.5 py-0.5 rounded-full bg-[#B8338A]/15 border border-[#B8338A]/35 text-pink-200">${escapeHtml(s)}</span>`)
    .join('');
  const niceChips = (role.nice_to_have_skills || [])
    .map((s) => `<span class="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">${escapeHtml(s)}</span>`)
    .join('');
  document.getElementById('roleSkillChips').innerHTML = mustChips + niceChips;
}

function renderRankingTable() {
  const tbody = document.getElementById('rankingTableBody');
  const rows = getFilteredCandidates();

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-10 text-center text-gray-400">No candidates match the current filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map((c) => {
    const skillPct = Math.min(100, Math.round((c.skill_only_score / 80) * 100));
    const vouchPct = Math.min(100, Math.round((c.breakdown.vouch / 20) * 100));
    return `
      <tr class="hover:bg-white/[0.03] transition-colors cursor-pointer group" data-candidate-id="${c.id}">
        <td class="py-3.5 pr-3 tabular-nums font-bold text-gray-300">#${c.rank}</td>
        <td class="py-3.5 px-3">
          <div class="font-semibold text-white group-hover:text-pink-200 transition-colors">${escapeHtml(c.name)}</div>
          <div class="text-xs text-[#9CA3AF]">${escapeHtml(c.headline)} · <span class="tabular-nums">${c.years_experience}y</span></div>
        </td>
        <td class="py-3.5 px-3">
          <span class="stage-pill stage-${escapeHtml(c.stage)}">${escapeHtml(c.stage)}</span>
        </td>
        <td class="py-3.5 px-3">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-[11px] tabular-nums text-gray-300">
              <span>Skill Fit: ${c.skill_only_score}/80</span>
              <span class="text-pink-300">Vouch: +${c.breakdown.vouch}/20 (${c.vouch_count})</span>
            </div>
            <div class="h-1.5 w-full rounded-full bg-white/10 overflow-hidden flex">
              <div class="h-full bg-gradient-to-r from-[#3B2667] to-[#D98A4E]" style="width: ${Math.round(skillPct * 0.8)}%"></div>
              <div class="h-full bg-[#B8338A]" style="width: ${Math.round(vouchPct * 0.2)}%"></div>
            </div>
          </div>
        </td>
        <td class="py-3.5 px-3 text-right tabular-nums text-xs text-gray-300">
          <div>${c.breakdown.github}/10</div>
          <div class="text-[11px] text-gray-500">@${escapeHtml(c.github_username || 'n/a')}</div>
        </td>
        <td class="py-3.5 px-3 text-right">
          <span class="text-base font-bold text-white tabular-nums">${c.total_score.toFixed(1)}</span>
        </td>
        <td class="py-3.5 pl-3 text-right">
          <div class="inline-flex items-center gap-1.5">
            <button type="button" class="pill-action-btn !py-1 !px-2.5 !text-[11px] open-vouch-btn" data-id="${c.id}">+ Vouch</button>
            <button type="button" class="pill-action-btn !py-1 !px-2.5 !text-[11px] open-copilot-btn" data-id="${c.id}">Copilot</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function renderTalentGrid() {
  const grid = document.getElementById('talentGrid');
  grid.innerHTML = state.candidates.map((c) => `
    <div class="glass-panel p-5 flex flex-col justify-between gap-4 hover:border-white/20 transition-colors">
      <div>
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-base font-bold text-white">${escapeHtml(c.name)}</div>
            <div class="text-xs text-[#9CA3AF] mt-0.5">${escapeHtml(c.headline)}</div>
          </div>
          <span class="text-lg font-bold text-emerald-300 tabular-nums">${c.total_score.toFixed(1)}</span>
        </div>
        <div class="mt-3 flex items-center gap-2 flex-wrap">
          <span class="stage-pill stage-${escapeHtml(c.stage)}">${escapeHtml(c.stage)}</span>
          <span class="text-xs text-gray-400 tabular-nums">${c.years_experience} yrs · ${escapeHtml(c.location)}</span>
        </div>
        <div class="mt-3 flex flex-wrap gap-1.5">
          ${(c.skills || []).slice(0, 6).map((s) => `<span class="text-[11px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">${escapeHtml(s)}</span>`).join('')}
        </div>
      </div>
      <div class="pt-3 border-t border-white/10 flex items-center justify-between">
        <span class="text-xs text-pink-300 tabular-nums">${c.vouch_count} peer vouch(es)</span>
        <div class="flex gap-1.5">
          <button type="button" class="pill-action-btn !py-1 !px-2.5 !text-[11px] open-vouch-btn" data-id="${c.id}">Vouch</button>
          <button type="button" class="pill-action-btn !py-1 !px-2.5 !text-[11px] open-copilot-btn" data-id="${c.id}">Inspect</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderVouchGraph() {
  const grid = document.getElementById('vouchGraphGrid');
  const byId = new Map(state.candidates.map((c) => [c.id, c]));

  if (!state.vouches.length) {
    grid.innerHTML = `<div class="glass-panel p-8 text-center text-gray-400 col-span-2">No peer vouches recorded yet.</div>`;
    return;
  }

  grid.innerHTML = state.vouches.map((v) => {
    const candidate = byId.get(v.candidate_id);
    const candName = candidate ? candidate.name : `Candidate #${v.candidate_id}`;
    return `
      <div class="glass-panel p-5 space-y-3">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-9 h-9 rounded-full bg-gradient-to-br from-[#B8338A] to-[#D98A4E] flex items-center justify-center text-xs font-bold text-white shrink-0">
              ${escapeHtml(v.voucher_name.slice(0, 2).toUpperCase())}
            </div>
            <div class="min-w-0">
              <div class="text-sm font-semibold text-white truncate">${escapeHtml(v.voucher_name)}</div>
              <div class="text-xs text-[#9CA3AF] truncate">${escapeHtml(v.voucher_role || v.relationship)}</div>
            </div>
          </div>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#B8338A]/20 border border-[#B8338A]/40 text-pink-200 tabular-nums shrink-0">
            ${Number(v.trust_weight).toFixed(1)}x Trust (+${(Number(v.trust_weight) * 6).toFixed(0)} pts)
          </span>
        </div>

        <div class="glass-panel-sm p-3 text-xs text-gray-300 leading-relaxed">
          "${escapeHtml(v.note)}"
        </div>

        <div class="flex items-center justify-between text-xs text-gray-400 pt-1">
          <span>Vouched for <strong class="text-white">${escapeHtml(candName)}</strong> · ${escapeHtml(v.relationship)}</span>
          ${candidate ? `<button type="button" class="text-pink-300 hover:text-white open-copilot-btn" data-id="${candidate.id}">Open Copilot →</button>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function buildOutreachTemplates(candidate, role) {
  const firstName = candidate.name.split(' ')[0];
  const topStack = candidate.matched_must_haves.slice(0, 3).join(', ') || role.must_have_skills.slice(0, 3).join(', ');
  const topVoucher = candidate.vouches && candidate.vouches[0];
  const vouchLine = topVoucher
    ? `${topVoucher.voucher_name} (${topVoucher.relationship}) vouched strongly for your work — "${topVoucher.note}"`
    : `Your open-source work on GitHub (@${candidate.github_username || 'profile'}) stood out immediately.`;

  const email = `Subject: ${role.title} — ${topVoucher ? `referred via ${topVoucher.voucher_name}` : 'your systems work'}

Hi ${firstName},

I'm reaching out about our ${role.title} role (${role.location}, ${role.compensation}).

${vouchLine}

Your experience across ${topStack} (${candidate.years_experience} yrs) is a ${candidate.total_score.toFixed(0)}/100 match for what we're building right now. Would you be open to a 20-minute founder chat this week?

Best,
Hiring Team · VouchRank`;

  const whatsapp = `Hey ${firstName}! Quick note — ${topVoucher ? `${topVoucher.voucher_name} spoke super highly of your work` : `saw your GitHub (@${candidate.github_username || 'projects'})`} and we're hiring a ${role.title} (${topStack}). Worth a quick 15-min chat this week?`;

  return { email, whatsapp };
}

function renderOutreachQueue() {
  const container = document.getElementById('outreachQueueList');
  const role = getActiveRole();
  const queue = state.candidates.filter((c) => ['Shortlisted', 'Vouched', 'Contacted'].includes(c.stage));

  if (!queue.length) {
    container.innerHTML = `<div class="glass-panel p-8 text-center text-gray-400">No candidates in Vouched, Shortlisted, or Contacted stages yet.</div>`;
    return;
  }

  container.innerHTML = queue.slice(0, 8).map((c) => {
    const { email, whatsapp } = buildOutreachTemplates(c, role);
    return `
      <div class="glass-panel p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2.5">
              <span class="text-base font-bold text-white">${escapeHtml(c.name)}</span>
              <span class="stage-pill stage-${escapeHtml(c.stage)}">${escapeHtml(c.stage)}</span>
              <span class="text-xs font-semibold text-emerald-300 tabular-nums">${c.total_score.toFixed(1)}/100</span>
            </div>
            <div class="text-xs text-[#9CA3AF] mt-0.5">${escapeHtml(c.email)} · ${escapeHtml(c.phone || 'No phone')}</div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="pill-action-btn copy-text-btn" data-copy="${escapeHtml(email)}">Copy Email</button>
            <button type="button" class="pill-action-btn copy-text-btn" data-copy="${escapeHtml(whatsapp)}">Copy WhatsApp</button>
            <button type="button" class="pill-action-btn open-copilot-btn" data-id="${c.id}">Open Drawer</button>
          </div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <pre class="glass-panel-sm p-3.5 text-xs text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">${escapeHtml(email)}</pre>
          <pre class="glass-panel-sm p-3.5 text-xs text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">${escapeHtml(whatsapp)}</pre>
        </div>
      </div>
    `;
  }).join('');
}

function renderCopilotDrawer() {
  const drawer = document.getElementById('copilotDrawer');
  const backdrop = document.getElementById('copilotBackdrop');
  if (!state.selectedCandidateId) {
    drawer.classList.add('hidden');
    backdrop.classList.add('hidden');
    return;
  }

  const candidate = state.candidates.find((c) => c.id === Number(state.selectedCandidateId));
  if (!candidate) {
    state.selectedCandidateId = null;
    drawer.classList.add('hidden');
    backdrop.classList.add('hidden');
    return;
  }

  const role = getActiveRole();
  const { email, whatsapp } = buildOutreachTemplates(candidate, role);
  const stages = ['Sourced', 'Vouched', 'Contacted', 'Shortlisted'];

  document.getElementById('copilotContent').innerHTML = `
    <div class="space-y-6">
      <div class="flex items-start justify-between gap-3">
        <div>
          <div class="text-xs uppercase tracking-wider text-pink-300 font-semibold">Candidate Copilot · Rank #${candidate.rank}</div>
          <h3 class="text-2xl font-bold text-white tracking-[-0.03em] mt-1">${escapeHtml(candidate.name)}</h3>
          <p class="text-xs text-[#9CA3AF] mt-0.5">${escapeHtml(candidate.headline)} · ${escapeHtml(candidate.location)}</p>
        </div>
        <button id="closeCopilotBtn" type="button" class="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
      </div>

      <div class="glass-panel-sm p-4 flex items-center justify-between gap-4">
        <div>
          <div class="text-xs text-gray-400">Composite Fit Score (${escapeHtml(role.title)})</div>
          <div class="text-3xl font-bold text-white tabular-nums mt-0.5">${candidate.total_score.toFixed(1)} <span class="text-sm font-normal text-gray-400">/ 100</span></div>
        </div>
        <div>
          <label class="block text-[11px] uppercase tracking-wider text-gray-400 mb-1">Pipeline Stage</label>
          <select id="copilotStageSelect" data-id="${candidate.id}" class="input-glass !py-1.5 !px-3 text-xs font-semibold">
            ${stages.map((s) => `<option value="${s}" ${s === candidate.stage ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
        <div class="glass-panel-sm p-3">
          <div class="text-[11px] text-gray-400">Must-Haves</div>
          <div class="text-base font-bold text-white tabular-nums mt-0.5">${candidate.breakdown.must_have}/50</div>
        </div>
        <div class="glass-panel-sm p-3">
          <div class="text-[11px] text-gray-400">Exp + Nice</div>
          <div class="text-base font-bold text-white tabular-nums mt-0.5">${candidate.breakdown.experience_and_nice}/20</div>
        </div>
        <div class="glass-panel-sm p-3">
          <div class="text-[11px] text-gray-400">GitHub PoW</div>
          <div class="text-base font-bold text-white tabular-nums mt-0.5">${candidate.breakdown.github}/10</div>
        </div>
        <div class="glass-panel-sm p-3 border-[#B8338A]/40">
          <div class="text-[11px] text-pink-300">Vouch Lift</div>
          <div class="text-base font-bold text-pink-200 tabular-nums mt-0.5">+${candidate.breakdown.vouch}/20</div>
        </div>
      </div>

      <div class="glass-panel-sm p-4 flex items-center justify-between gap-3">
        <div class="text-xs">
          <div class="font-semibold text-white">GitHub Signal (@${escapeHtml(candidate.github_username || 'n/a')})</div>
          <div class="text-gray-400 tabular-nums mt-0.5">${candidate.github_repos} public repos · ${candidate.github_followers} followers</div>
        </div>
        <button id="syncGithubBtn" type="button" data-id="${candidate.id}" class="pill-action-btn !text-xs">Sync Live GitHub</button>
      </div>

      <div class="space-y-2.5">
        <div class="flex items-center justify-between">
          <h4 class="text-xs uppercase tracking-wider font-semibold text-gray-300">Verified Vouchers (${candidate.vouches.length})</h4>
          <button type="button" class="text-xs text-pink-300 hover:text-white open-vouch-btn" data-id="${candidate.id}">+ Add Vouch</button>
        </div>
        ${candidate.vouches.length ? candidate.vouches.map((v) => `
          <div class="glass-panel-sm p-3.5 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-white">${escapeHtml(v.voucher_name)} · <span class="text-gray-400 font-normal">${escapeHtml(v.relationship)}</span></span>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-[#B8338A]/20 text-pink-200 tabular-nums">${Number(v.trust_weight).toFixed(1)}x</span>
            </div>
            <p class="text-xs text-gray-300 leading-relaxed">"${escapeHtml(v.note)}"</p>
          </div>
        `).join('') : `<div class="glass-panel-sm p-3.5 text-xs text-gray-400">No back-channel vouches yet. Add a peer vouch to boost rank.</div>`}
      </div>

      <div class="space-y-3">
        <h4 class="text-xs uppercase tracking-wider font-semibold text-gray-300">2-Step Outreach Sequence</h4>
        <div class="glass-panel-sm p-3.5 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-white">Step 1 · Personalized Email</span>
            <button type="button" class="pill-action-btn !py-1 !px-2.5 !text-[11px] copy-text-btn" data-copy="${escapeHtml(email)}">Copy Email</button>
          </div>
          <pre class="text-xs text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">${escapeHtml(email)}</pre>
        </div>

        <div class="glass-panel-sm p-3.5 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-white">Step 2 · WhatsApp Follow-Up</span>
            <button type="button" class="pill-action-btn !py-1 !px-2.5 !text-[11px] copy-text-btn" data-copy="${escapeHtml(whatsapp)}">Copy WhatsApp</button>
          </div>
          <pre class="text-xs text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">${escapeHtml(whatsapp)}</pre>
        </div>
      </div>
    </div>
  `;

  drawer.classList.remove('hidden');
  backdrop.classList.remove('hidden');
}

function renderAll() {
  renderSummaryCards();
  renderRoleBar();
  renderRankingTable();
  renderTalentGrid();
  renderVouchGraph();
  renderOutreachQueue();
  renderCopilotDrawer();
}

function switchView(viewName) {
  state.view = viewName;
  const views = ['overview', 'talent', 'graph', 'outreach', 'api'];
  for (const v of views) {
    const el = document.getElementById(`view-${v}`);
    if (el) el.classList.toggle('hidden', v !== viewName);
  }
  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
}

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function openVouchModalFor(candidateId) {
  const select = document.getElementById('vouchCandidateSelect');
  select.innerHTML = state.candidates
    .map((c) => `<option value="${c.id}" ${Number(candidateId) === c.id ? 'selected' : ''}>${escapeHtml(c.name)} (${escapeHtml(c.stage)})</option>`)
    .join('');
  openModal('vouchModal');
}

function exportCurrentCsv() {
  const role = getActiveRole();
  const rows = getFilteredCandidates();
  const headers = ['Rank', 'Name', 'Headline', 'Stage', 'Experience_Yrs', 'Must_Have_Score', 'Exp_Nice_Score', 'GitHub_Score', 'Vouch_Score', 'Total_Score', 'Email'];
  const lines = [headers.join(',')];
  for (const c of rows) {
    lines.push([
      c.rank,
      `"${c.name.replace(/"/g, '""')}"`,
      `"${c.headline.replace(/"/g, '""')}"`,
      c.stage,
      c.years_experience,
      c.breakdown.must_have,
      c.breakdown.experience_and_nice,
      c.breakdown.github,
      c.breakdown.vouch,
      c.total_score,
      c.email
    ].join(','));
  }
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vouchrank-${(role ? role.title : 'shortlist').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Exported ranked shortlist CSV');
}

function bindEvents() {
  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('brandBtn').addEventListener('click', () => switchView('overview'));

  document.getElementById('runLiveRankingBtn').addEventListener('click', async () => {
    await loadData();
    const tableCard = document.getElementById('rubricMatcherCard');
    tableCard.classList.remove('pulse-rank');
    void tableCard.offsetWidth;
    tableCard.classList.add('pulse-rank');
    showToast('Live deterministic ranking refreshed');
  });

  document.getElementById('swapMatcherBtn').addEventListener('click', () => {
    state.matcherIndex += 1;
    renderSummaryCards();
  });

  document.getElementById('roleSelector').addEventListener('change', async (e) => {
    state.activeRoleId = Number(e.target.value);
    state.matcherIndex = 0;
    await loadData();
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderRankingTable();
  });

  document.querySelectorAll('.stage-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.stageFilter = btn.dataset.stage;
      document.querySelectorAll('.stage-filter').forEach((b) => {
        b.classList.toggle('bg-white/15', b === btn);
        b.classList.toggle('border-white/25', b === btn);
      });
      renderRankingTable();
    });
  });

  document.getElementById('openNewRoleBtn').addEventListener('click', () => openModal('roleModal'));
  document.getElementById('openAddCandidateBtn').addEventListener('click', () => openModal('candidateModal'));
  document.getElementById('talentAddCandidateBtn').addEventListener('click', () => openModal('candidateModal'));
  document.getElementById('openQuickVouchBtn').addEventListener('click', () => openVouchModalFor(state.candidates[0]?.id));
  document.getElementById('graphAddVouchBtn').addEventListener('click', () => openVouchModalFor(state.candidates[0]?.id));
  document.getElementById('exportCsvBtn').addEventListener('click', exportCurrentCsv);
  document.getElementById('talentExportBtn').addEventListener('click', exportCurrentCsv);

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.getElementById('copilotBackdrop').addEventListener('click', () => {
    state.selectedCandidateId = null;
    renderCopilotDrawer();
  });

  document.body.addEventListener('click', async (e) => {
    const copyBtn = e.target.closest('.copy-text-btn');
    if (copyBtn) {
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(copyBtn.dataset.copy);
        showToast('Copied outreach message to clipboard');
      } catch {
        showToast('Copy failed — select text manually');
      }
      return;
    }

    const vouchBtn = e.target.closest('.open-vouch-btn');
    if (vouchBtn) {
      e.stopPropagation();
      openVouchModalFor(vouchBtn.dataset.id);
      return;
    }

    const copilotBtn = e.target.closest('.open-copilot-btn');
    if (copilotBtn) {
      e.stopPropagation();
      state.selectedCandidateId = Number(copilotBtn.dataset.id);
      renderCopilotDrawer();
      return;
    }

    if (e.target.id === 'closeCopilotBtn') {
      state.selectedCandidateId = null;
      renderCopilotDrawer();
      return;
    }

    if (e.target.id === 'syncGithubBtn') {
      const id = Number(e.target.dataset.id);
      e.target.textContent = 'Syncing...';
      if (state.mode === 'api') {
        try {
          const result = await apiRequest(`/api/candidates/${id}/github-sync`, { method: 'POST' });
          await loadData();
          showToast(`GitHub synced (${result.github.source}): ${result.github.github_repos} repos`);
        } catch (err) {
          showToast(err.message);
        }
      } else {
        showToast('GitHub sync uses cached profile in LocalStorage mode');
      }
      return;
    }

    const row = e.target.closest('tr[data-candidate-id]');
    if (row) {
      state.selectedCandidateId = Number(row.dataset.candidateId);
      renderCopilotDrawer();
    }
  });

  document.body.addEventListener('change', async (e) => {
    if (e.target.id === 'copilotStageSelect') {
      const id = Number(e.target.dataset.id);
      const stage = e.target.value;
      if (state.mode === 'api') {
        await apiRequest(`/api/candidates/${id}/stage`, {
          method: 'PATCH',
          body: JSON.stringify({ stage })
        });
      } else {
        const store = getLocalStore();
        const cand = store.candidates.find((c) => c.id === id);
        if (cand) cand.stage = stage;
        saveLocalStore(store);
      }
      await loadData();
      showToast(`Moved candidate to ${stage}`);
    }
  });

  document.getElementById('newRoleForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      title: document.getElementById('roleTitleInput').value.trim(),
      department: document.getElementById('roleDeptInput').value.trim(),
      min_experience: Number(document.getElementById('roleExpInput').value || 0),
      must_have_skills: document.getElementById('roleMustInput').value.split(',').map((s) => s.trim()).filter(Boolean),
      nice_to_have_skills: document.getElementById('roleNiceInput').value.split(',').map((s) => s.trim()).filter(Boolean)
    };

    if (state.mode === 'api') {
      const created = await apiRequest('/api/roles', { method: 'POST', body: JSON.stringify(payload) });
      state.activeRoleId = created.id;
    } else {
      const store = getLocalStore();
      const nextId = Math.max(0, ...store.roles.map((r) => r.id)) + 1;
      store.roles.push({ id: nextId, location: 'Remote / Hybrid', compensation: 'Competitive + Equity', ...payload });
      saveLocalStore(store);
      state.activeRoleId = nextId;
    }

    closeModal('roleModal');
    e.target.reset();
    await loadData();
    showToast(`Created role "${payload.title}" & ranked talent`);
  });

  document.getElementById('newVouchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      candidate_id: Number(document.getElementById('vouchCandidateSelect').value),
      voucher_name: document.getElementById('voucherNameInput').value.trim(),
      voucher_role: document.getElementById('voucherRoleInput').value.trim() || 'Peer Builder',
      relationship: document.getElementById('vouchRelationSelect').value,
      trust_weight: Number(document.getElementById('vouchWeightSelect').value),
      note: document.getElementById('vouchNoteInput').value.trim()
    };

    if (state.mode === 'api') {
      await apiRequest('/api/vouches', { method: 'POST', body: JSON.stringify(payload) });
    } else {
      const store = getLocalStore();
      const nextId = Math.max(0, ...store.vouches.map((v) => v.id)) + 1;
      store.vouches.unshift({ id: nextId, ...payload });
      const cand = store.candidates.find((c) => c.id === payload.candidate_id);
      if (cand && cand.stage === 'Sourced') cand.stage = 'Vouched';
      saveLocalStore(store);
    }

    closeModal('vouchModal');
    e.target.reset();
    await loadData();
    showToast('Peer vouch added — candidate rank updated');
  });

  document.getElementById('newCandidateForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      name: document.getElementById('candNameInput').value.trim(),
      email: document.getElementById('candEmailInput').value.trim(),
      headline: document.getElementById('candHeadlineInput').value.trim(),
      github_username: document.getElementById('candGithubInput').value.trim(),
      years_experience: Number(document.getElementById('candExpInput').value || 0),
      location: document.getElementById('candLocationInput').value.trim() || 'Remote',
      skills: document.getElementById('candSkillsInput').value.split(',').map((s) => s.trim()).filter(Boolean)
    };

    if (state.mode === 'api') {
      await apiRequest('/api/candidates', { method: 'POST', body: JSON.stringify(payload) });
    } else {
      const store = getLocalStore();
      const nextId = Math.max(0, ...store.candidates.map((c) => c.id)) + 1;
      store.candidates.push({
        id: nextId,
        phone: '',
        stage: 'Sourced',
        github_repos: 18,
        github_followers: 60,
        github_signal: 7.4,
        ...payload
      });
      saveLocalStore(store);
    }

    closeModal('candidateModal');
    e.target.reset();
    await loadData();
    showToast(`Added ${payload.name} to Talent Pool`);
  });

  document.getElementById('testHealthBtn').addEventListener('click', async () => {
    const out = document.getElementById('healthOutput');
    out.classList.remove('hidden');
    try {
      const data = await apiRequest('/api/health');
      out.textContent = JSON.stringify(data, null, 2);
    } catch {
      out.textContent = JSON.stringify({ status: 'offline', fallback: 'localStorage' }, null, 2);
    }
  });
}

bindEvents();
loadData();
