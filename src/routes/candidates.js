const express = require('express');
const db = require('../db');
const { rankCandidatesForRole } = require('../ranking');
const { fetchGithubSignal } = require('../github');

const router = express.Router();
const VALID_STAGES = new Set(['Sourced', 'Vouched', 'Contacted', 'Shortlisted']);

router.get('/', async (req, res) => {
  try {
    const roles = await db.listRoles();
    const roleId = req.query.roleId ? Number(req.query.roleId) : (roles[0] ? roles[0].id : null);
    const activeRole = roles.find((r) => r.id === roleId) || roles[0];

    if (!activeRole) {
      return res.json({ role: null, candidates: [] });
    }

    const [candidates, vouches] = await Promise.all([db.listCandidates(), db.listVouches()]);
    const vouchesByCandidate = new Map();
    for (const v of vouches) {
      if (!vouchesByCandidate.has(v.candidate_id)) {
        vouchesByCandidate.set(v.candidate_id, []);
      }
      vouchesByCandidate.get(v.candidate_id).push(v);
    }

    let ranked = rankCandidatesForRole(candidates, activeRole, vouchesByCandidate);

    if (req.query.stage && req.query.stage !== 'All') {
      ranked = ranked.filter((c) => c.stage === req.query.stage);
    }
    if (req.query.search) {
      const q = String(req.query.search).trim().toLowerCase();
      ranked = ranked.filter((c) =>
        c.name.toLowerCase().includes(q) ||
        c.headline.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q))
      );
    }

    res.json({ role: activeRole, candidates: ranked });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, headline, email, phone, github_username, location, years_experience, skills, stage } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const cleanStage = VALID_STAGES.has(stage) ? stage : 'Sourced';
    const ghData = await fetchGithubSignal(github_username, { github_repos: 10, github_followers: 30, github_signal: 6.2 });

    const created = await db.createCandidate({
      name: String(name).trim(),
      headline: headline ? String(headline).trim() : 'Software Engineer',
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : '',
      github_username: ghData.github_username,
      location: location ? String(location).trim() : 'Remote',
      years_experience: Number(years_experience || 0),
      skills: Array.isArray(skills) ? skills.map((s) => String(s).trim()).filter(Boolean) : [],
      stage: cleanStage,
      github_repos: ghData.github_repos,
      github_followers: ghData.github_followers,
      github_signal: ghData.github_signal
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id/stage', async (req, res) => {
  try {
    const { stage } = req.body;
    if (!VALID_STAGES.has(stage)) {
      return res.status(400).json({ error: 'Invalid pipeline stage' });
    }
    const updated = await db.updateCandidateStage(req.params.id, stage);
    if (!updated) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/github-sync', async (req, res) => {
  try {
    const candidate = await db.getCandidateById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    const ghData = await fetchGithubSignal(candidate.github_username, candidate);
    const updated = await db.updateCandidateGithub(candidate.id, ghData);
    res.json({ candidate: updated, github: ghData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
