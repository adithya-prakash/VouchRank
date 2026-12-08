CREATE TABLE IF NOT EXISTS roles (
  id SERIAL PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  department VARCHAR(100) NOT NULL DEFAULT 'Engineering',
  must_have_skills TEXT[] NOT NULL DEFAULT '{}',
  nice_to_have_skills TEXT[] NOT NULL DEFAULT '{}',
  min_experience NUMERIC(4, 1) NOT NULL DEFAULT 0,
  location VARCHAR(120) NOT NULL DEFAULT 'Remote / Hybrid',
  compensation VARCHAR(120) NOT NULL DEFAULT 'Competitive + Equity',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS candidates (
  id SERIAL PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  headline VARCHAR(200) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  phone VARCHAR(40) NOT NULL DEFAULT '',
  github_username VARCHAR(100) NOT NULL DEFAULT '',
  location VARCHAR(120) NOT NULL DEFAULT 'Remote',
  years_experience NUMERIC(4, 1) NOT NULL DEFAULT 0,
  skills TEXT[] NOT NULL DEFAULT '{}',
  stage VARCHAR(40) NOT NULL DEFAULT 'Sourced' CHECK (stage IN ('Sourced', 'Vouched', 'Contacted', 'Shortlisted')),
  github_repos INTEGER NOT NULL DEFAULT 0,
  github_followers INTEGER NOT NULL DEFAULT 0,
  github_signal NUMERIC(4, 1) NOT NULL DEFAULT 5.0,
  github_synced_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS vouches (
  id SERIAL PRIMARY KEY,
  candidate_id INTEGER NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
  voucher_name VARCHAR(140) NOT NULL,
  voucher_role VARCHAR(140) NOT NULL DEFAULT 'Senior Engineer',
  relationship VARCHAR(80) NOT NULL CHECK (relationship IN ('Worked Together', 'Hackathon Teammate', 'Open-Source Maintainer', 'Tech Lead')),
  trust_weight NUMERIC(3, 1) NOT NULL CHECK (trust_weight IN (1.0, 1.5)),
  note TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_candidates_stage ON candidates(stage);
CREATE INDEX IF NOT EXISTS idx_vouches_candidate_id ON vouches(candidate_id);
