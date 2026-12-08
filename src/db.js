const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

const SEED_DATA = {
  roles: [
    {
      id: 1,
      title: 'Backend Founding Engineer',
      department: 'Core Platform',
      must_have_skills: ['Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker'],
      nice_to_have_skills: ['Kafka', 'Kubernetes', 'Go', 'GraphQL'],
      min_experience: 3.0,
      location: 'Bengaluru / Remote',
      compensation: '$140k - $185k + 1.2% Equity'
    },
    {
      id: 2,
      title: 'Full-Stack Product Intern',
      department: 'Product Engineering',
      must_have_skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      nice_to_have_skills: ['Tailwind CSS', 'Next.js', 'Figma', 'Docker'],
      min_experience: 0.0,
      location: 'San Francisco / Remote',
      compensation: '$48/hr + Housing Stipend'
    },
    {
      id: 3,
      title: 'AI Systems Engineer',
      department: 'Inference & Agents',
      must_have_skills: ['Python', 'PyTorch', 'LLM Inference', 'CUDA', 'Distributed Systems'],
      nice_to_have_skills: ['vLLM', 'Rust', 'Kubernetes', 'TypeScript'],
      min_experience: 2.0,
      location: 'San Francisco / Hybrid',
      compensation: '$180k - $240k + 0.8% Equity'
    }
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

let pool = null;
let useMemory = true;
const memoryStore = {
  roles: SEED_DATA.roles.map((r) => ({ ...r })),
  candidates: SEED_DATA.candidates.map((c) => ({ ...c })),
  vouches: SEED_DATA.vouches.map((v) => ({ ...v })),
  nextRoleId: 4,
  nextCandidateId: 16,
  nextVouchId: 13
};

async function initDatabase() {
  if (!process.env.DATABASE_URL) {
    useMemory = true;
    return { mode: 'memory' };
  }

  try {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 3000
    });
    await pool.query('SELECT 1');

    const schemaSql = fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8');
    await pool.query(schemaSql);

    const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM roles');
    if (rows[0].count === 0) {
      const seedSql = fs.readFileSync(path.join(__dirname, '..', 'db', 'seed.sql'), 'utf8');
      await pool.query(seedSql);
    }

    useMemory = false;
    return { mode: 'postgres' };
  } catch {
    if (pool) {
      await pool.end().catch(() => {});
      pool = null;
    }
    useMemory = true;
    return { mode: 'memory' };
  }
}

function getMode() {
  return useMemory ? 'memory' : 'postgres';
}

async function listRoles() {
  if (useMemory) {
    return memoryStore.roles.map((r) => ({ ...r, min_experience: Number(r.min_experience) }));
  }
  const { rows } = await pool.query('SELECT * FROM roles ORDER BY id ASC');
  return rows.map((r) => ({ ...r, min_experience: Number(r.min_experience) }));
}

async function getRoleById(id) {
  if (useMemory) {
    const role = memoryStore.roles.find((r) => r.id === Number(id));
    return role ? { ...role, min_experience: Number(role.min_experience) } : null;
  }
  const { rows } = await pool.query('SELECT * FROM roles WHERE id = $1', [Number(id)]);
  return rows[0] ? { ...rows[0], min_experience: Number(rows[0].min_experience) } : null;
}

async function createRole(data) {
  if (useMemory) {
    const newRole = {
      id: memoryStore.nextRoleId++,
      title: data.title,
      department: data.department || 'Engineering',
      must_have_skills: data.must_have_skills || [],
      nice_to_have_skills: data.nice_to_have_skills || [],
      min_experience: Number(data.min_experience || 0),
      location: data.location || 'Remote / Hybrid',
      compensation: data.compensation || 'Competitive + Equity',
      created_at: new Date().toISOString()
    };
    memoryStore.roles.push(newRole);
    return newRole;
  }
  const { rows } = await pool.query(
    `INSERT INTO roles (title, department, must_have_skills, nice_to_have_skills, min_experience, location, compensation)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [
      data.title,
      data.department || 'Engineering',
      data.must_have_skills || [],
      data.nice_to_have_skills || [],
      Number(data.min_experience || 0),
      data.location || 'Remote / Hybrid',
      data.compensation || 'Competitive + Equity'
    ]
  );
  return { ...rows[0], min_experience: Number(rows[0].min_experience) };
}

async function listCandidates() {
  if (useMemory) {
    return memoryStore.candidates.map((c) => ({
      ...c,
      years_experience: Number(c.years_experience),
      github_signal: Number(c.github_signal)
    }));
  }
  const { rows } = await pool.query('SELECT * FROM candidates ORDER BY id ASC');
  return rows.map((c) => ({
    ...c,
    years_experience: Number(c.years_experience),
    github_signal: Number(c.github_signal)
  }));
}

async function getCandidateById(id) {
  if (useMemory) {
    const candidate = memoryStore.candidates.find((c) => c.id === Number(id));
    return candidate
      ? { ...candidate, years_experience: Number(candidate.years_experience), github_signal: Number(candidate.github_signal) }
      : null;
  }
  const { rows } = await pool.query('SELECT * FROM candidates WHERE id = $1', [Number(id)]);
  return rows[0]
    ? { ...rows[0], years_experience: Number(rows[0].years_experience), github_signal: Number(rows[0].github_signal) }
    : null;
}

async function createCandidate(data) {
  if (useMemory) {
    const newCandidate = {
      id: memoryStore.nextCandidateId++,
      name: data.name,
      headline: data.headline || 'Software Engineer',
      email: data.email,
      phone: data.phone || '',
      github_username: data.github_username || '',
      location: data.location || 'Remote',
      years_experience: Number(data.years_experience || 0),
      skills: data.skills || [],
      stage: data.stage || 'Sourced',
      github_repos: Number(data.github_repos || 0),
      github_followers: Number(data.github_followers || 0),
      github_signal: Number(data.github_signal || 5.0),
      created_at: new Date().toISOString()
    };
    memoryStore.candidates.push(newCandidate);
    return newCandidate;
  }
  const { rows } = await pool.query(
    `INSERT INTO candidates (name, headline, email, phone, github_username, location, years_experience, skills, stage, github_repos, github_followers, github_signal)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING *`,
    [
      data.name,
      data.headline || 'Software Engineer',
      data.email,
      data.phone || '',
      data.github_username || '',
      data.location || 'Remote',
      Number(data.years_experience || 0),
      data.skills || [],
      data.stage || 'Sourced',
      Number(data.github_repos || 0),
      Number(data.github_followers || 0),
      Number(data.github_signal || 5.0)
    ]
  );
  return {
    ...rows[0],
    years_experience: Number(rows[0].years_experience),
    github_signal: Number(rows[0].github_signal)
  };
}

async function updateCandidateStage(id, stage) {
  if (useMemory) {
    const candidate = memoryStore.candidates.find((c) => c.id === Number(id));
    if (!candidate) return null;
    candidate.stage = stage;
    return { ...candidate };
  }
  const { rows } = await pool.query(
    'UPDATE candidates SET stage = $1 WHERE id = $2 RETURNING *',
    [stage, Number(id)]
  );
  return rows[0]
    ? { ...rows[0], years_experience: Number(rows[0].years_experience), github_signal: Number(rows[0].github_signal) }
    : null;
}

async function updateCandidateGithub(id, githubData) {
  if (useMemory) {
    const candidate = memoryStore.candidates.find((c) => c.id === Number(id));
    if (!candidate) return null;
    candidate.github_repos = Number(githubData.github_repos || 0);
    candidate.github_followers = Number(githubData.github_followers || 0);
    candidate.github_signal = Number(githubData.github_signal || 5.0);
    candidate.github_synced_at = new Date().toISOString();
    return { ...candidate };
  }
  const { rows } = await pool.query(
    `UPDATE candidates
     SET github_repos = $1, github_followers = $2, github_signal = $3, github_synced_at = NOW()
     WHERE id = $4 RETURNING *`,
    [
      Number(githubData.github_repos || 0),
      Number(githubData.github_followers || 0),
      Number(githubData.github_signal || 5.0),
      Number(id)
    ]
  );
  return rows[0]
    ? { ...rows[0], years_experience: Number(rows[0].years_experience), github_signal: Number(rows[0].github_signal) }
    : null;
}

async function listVouches() {
  if (useMemory) {
    return memoryStore.vouches.map((v) => ({ ...v, trust_weight: Number(v.trust_weight) }));
  }
  const { rows } = await pool.query('SELECT * FROM vouches ORDER BY created_at DESC, id DESC');
  return rows.map((v) => ({ ...v, trust_weight: Number(v.trust_weight) }));
}

async function createVouch(data) {
  if (useMemory) {
    const candidate = memoryStore.candidates.find((c) => c.id === Number(data.candidate_id));
    if (!candidate) return null;
    const newVouch = {
      id: memoryStore.nextVouchId++,
      candidate_id: Number(data.candidate_id),
      voucher_name: data.voucher_name,
      voucher_role: data.voucher_role || 'Peer Builder',
      relationship: data.relationship,
      trust_weight: Number(data.trust_weight),
      note: data.note,
      created_at: new Date().toISOString()
    };
    memoryStore.vouches.unshift(newVouch);
    if (candidate.stage === 'Sourced') {
      candidate.stage = 'Vouched';
    }
    return newVouch;
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      `INSERT INTO vouches (candidate_id, voucher_name, voucher_role, relationship, trust_weight, note)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [
        Number(data.candidate_id),
        data.voucher_name,
        data.voucher_role || 'Peer Builder',
        data.relationship,
        Number(data.trust_weight),
        data.note
      ]
    );
    await client.query(
      `UPDATE candidates SET stage = 'Vouched' WHERE id = $1 AND stage = 'Sourced'`,
      [Number(data.candidate_id)]
    );
    await client.query('COMMIT');
    return { ...rows[0], trust_weight: Number(rows[0].trust_weight) };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

module.exports = {
  initDatabase,
  getMode,
  listRoles,
  getRoleById,
  createRole,
  listCandidates,
  getCandidateById,
  createCandidate,
  updateCandidateStage,
  updateCandidateGithub,
  listVouches,
  createVouch
};
