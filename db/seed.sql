INSERT INTO roles (id, title, department, must_have_skills, nice_to_have_skills, min_experience, location, compensation)
VALUES
  (1, 'Backend Founding Engineer', 'Core Platform', ARRAY['Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker'], ARRAY['Kafka', 'Kubernetes', 'Go', 'GraphQL'], 3.0, 'Bengaluru / Remote', '$140k - $185k + 1.2% Equity'),
  (2, 'Full-Stack Product Intern', 'Product Engineering', ARRAY['React', 'TypeScript', 'Node.js', 'PostgreSQL'], ARRAY['Tailwind CSS', 'Next.js', 'Figma', 'Docker'], 0.0, 'San Francisco / Remote', '$48/hr + Housing Stipend'),
  (3, 'AI Systems Engineer', 'Inference & Agents', ARRAY['Python', 'PyTorch', 'LLM Inference', 'CUDA', 'Distributed Systems'], ARRAY['vLLM', 'Rust', 'Kubernetes', 'TypeScript'], 2.0, 'San Francisco / Hybrid', '$180k - $240k + 0.8% Equity')
ON CONFLICT (id) DO NOTHING;

SELECT setval('roles_id_seq', (SELECT COALESCE(MAX(id), 1) FROM roles));

INSERT INTO candidates (id, name, headline, email, phone, github_username, location, years_experience, skills, stage, github_repos, github_followers, github_signal)
VALUES
  (1, 'Aarav Mehta', 'Staff Backend Architect · Ex-Razorpay', 'aarav.mehta@example.com', '+91-98201-44120', 'torvalds', 'Bengaluru, IN', 5.5, ARRAY['Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker', 'Kafka', 'Go'], 'Shortlisted', 48, 390, 9.6),
  (2, 'Elena Rostova', 'Distributed Systems Engineer · High-Throughput APIs', 'elena.rostova@example.com', '+1-415-890-3321', 'gaearon', 'Berlin, DE', 4.5, ARRAY['Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker', 'Kubernetes', 'GraphQL'], 'Vouched', 62, 510, 9.8),
  (3, 'Marcus Vance', 'Founding Infra Engineer · Realtime Pipelines', 'marcus.vance@example.com', '+1-650-312-9084', 'sindresorhus', 'Austin, TX', 4.0, ARRAY['Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Docker', 'Kafka'], 'Vouched', 74, 420, 9.4),
  (4, 'Priya Nair', 'Senior Backend Engineer · FinTech Ledger Systems', 'priya.nair@example.com', '+91-99012-77410', 'tj', 'Mumbai, IN', 3.5, ARRAY['Node.js', 'PostgreSQL', 'TypeScript', 'Docker', 'Go'], 'Contacted', 31, 185, 8.7),
  (5, 'Liam O''Connor', 'Platform Engineer · Cloud-Native Databases', 'liam.oconnor@example.com', '+44-7700-900412', 'kelseyhightower', 'London, UK', 6.0, ARRAY['PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'Go', 'Kafka'], 'Vouched', 39, 260, 9.0),
  (6, 'Maya Lin', 'CS Senior @ UC Berkeley · OSS Contributor', 'maya.lin@example.com', '+1-510-442-1983', 'yyx990803', 'Berkeley, CA', 1.0, ARRAY['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Next.js', 'Figma'], 'Shortlisted', 28, 215, 9.2),
  (7, 'Rohan Kulkarni', 'Full-Stack Builder · 4x Hackathon Winner', 'rohan.kulkarni@example.com', '+91-98450-11298', 'leerob', 'Pune, IN', 1.5, ARRAY['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'], 'Vouched', 34, 140, 8.8),
  (8, 'Chloe Bennett', 'Product Engineer · Design Systems & WebGL', 'chloe.bennett@example.com', '+1-212-664-7821', 'Rich-Harris', 'New York, NY', 2.0, ARRAY['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Next.js', 'Figma'], 'Contacted', 22, 175, 8.4),
  (9, 'Devon Brooks', 'Junior Full-Stack Developer · SaaS Prototyping', 'devon.brooks@example.com', '+1-312-559-0432', 'rauchg', 'Chicago, IL', 0.5, ARRAY['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Next.js'], 'Sourced', 14, 62, 7.1),
  (10, 'Nadia Al-Mansoor', 'ML & Inference Systems Engineer · Ex-Cohere', 'nadia.almansoor@example.com', '+1-416-772-9910', 'karpathy', 'Toronto, CA', 4.0, ARRAY['Python', 'PyTorch', 'LLM Inference', 'CUDA', 'Distributed Systems', 'vLLM', 'Rust'], 'Shortlisted', 41, 480, 9.9),
  (11, 'Vikramaditya Rao', 'GPU Kernel & Serving Engineer · TensorRT', 'vikram.rao@example.com', '+1-408-881-6520', 'ggerganov', 'San Jose, CA', 3.5, ARRAY['Python', 'PyTorch', 'LLM Inference', 'CUDA', 'Distributed Systems', 'Rust', 'Kubernetes'], 'Vouched', 29, 310, 9.5),
  (12, 'Sofia Alvarez', 'Applied AI Systems · Agent Orchestration', 'sofia.alvarez@example.com', '+1-415-709-2214', 'hwchase17', 'San Francisco, CA', 2.5, ARRAY['Python', 'PyTorch', 'LLM Inference', 'Distributed Systems', 'TypeScript', 'Kubernetes'], 'Vouched', 25, 195, 8.9),
  (13, 'Kenji Takahashi', 'Systems & Compilers Engineer · Rust / CUDA', 'kenji.takahashi@example.com', '+81-90-4412-8831', 'dtolnay', 'Tokyo, JP', 5.0, ARRAY['Python', 'CUDA', 'Distributed Systems', 'Rust', 'vLLM'], 'Contacted', 53, 340, 9.3),
  (14, 'Hannah Weber', 'Backend & Data Pipeline Engineer', 'hannah.weber@example.com', '+49-170-883-1120', 'tiangolo', 'Munich, DE', 2.5, ARRAY['Node.js', 'PostgreSQL', 'TypeScript', 'Python', 'Docker'], 'Sourced', 19, 95, 7.8),
  (15, 'Zane Mercer', 'AI Prototyping & Full-Stack Hacker', 'zane.mercer@example.com', '+1-206-441-9021', 'shadcn', 'Seattle, WA', 1.5, ARRAY['React', 'TypeScript', 'Node.js', 'Python', 'Tailwind CSS', 'PostgreSQL'], 'Sourced', 26, 130, 8.2)
ON CONFLICT (id) DO NOTHING;

SELECT setval('candidates_id_seq', (SELECT COALESCE(MAX(id), 1) FROM candidates));

INSERT INTO vouches (id, candidate_id, voucher_name, voucher_role, relationship, trust_weight, note)
VALUES
  (1, 1, 'Siddharth Verma', 'VP Engineering, FinStack', 'Tech Lead', 1.5, 'Architected our idempotent payment gateway at 14k RPS with zero data loss during peak sales.'),
  (2, 1, 'Ananya Deshmukh', 'Principal SRE', 'Worked Together', 1.0, 'First person I call when a Postgres cluster is locking under heavy write load.'),
  (3, 2, 'Lukas Meyer', 'Staff Distributed Systems Lead', 'Tech Lead', 1.5, 'Elena rebuilt our Redis pub/sub fanout layer in 3 weeks and cut p99 latency by 64%.'),
  (4, 3, 'Jordan Lee', 'CTO, StreamPulse', 'Worked Together', 1.5, 'Shipped our entire multi-tenant Docker/Postgres ingestion pipeline from scratch.'),
  (5, 5, 'Owen Gallagher', 'Maintainer, pg-cluster', 'Open-Source Maintainer', 1.5, 'Deep mastery of Postgres internals, replication slots, and failover automation.'),
  (6, 6, 'Kevin Zhang', 'Staff Frontend Engineer, Vercel', 'Open-Source Maintainer', 1.5, 'Maya landed 11 PRs to our TypeScript compiler tooling with impeccable test coverage.'),
  (7, 6, 'Tara Patel', 'Product Lead', 'Hackathon Teammate', 1.0, 'Built a live collaborative canvas in 36 hours and carried both backend and UI.'),
  (8, 7, 'Arjun Malhotra', 'Founding Engineer, DevFlow', 'Hackathon Teammate', 1.0, 'Fastest product builder I have paired with; ships clean React + Postgres features end-to-end.'),
  (9, 10, 'Dr. Samuel Chen', 'Research Scientist, DeepScale', 'Tech Lead', 1.5, 'Nadia led our speculative decoding rollout on H100 clusters—2.7x throughput gain.'),
  (10, 10, 'Rachel Kim', 'OSS Core Maintainer', 'Open-Source Maintainer', 1.5, 'Maintains critical KV-cache memory optimizations used in production by dozens of teams.'),
  (11, 11, 'Mateo Silva', 'Director of AI Infra', 'Tech Lead', 1.5, 'Vikram wrote custom fused CUDA kernels that shaved 38% off our TTFT.'),
  (12, 12, 'Claire Dubois', 'Staff ML Engineer', 'Worked Together', 1.0, 'Strong intuition for both distributed Python workers and clean TypeScript orchestration.')
ON CONFLICT (id) DO NOTHING;

SELECT setval('vouches_id_seq', (SELECT COALESCE(MAX(id), 1) FROM vouches));
