const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const roles = await db.listRoles();
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, department, must_have_skills, nice_to_have_skills, min_experience, location, compensation } = req.body;
    if (!title || !Array.isArray(must_have_skills) || must_have_skills.length === 0) {
      return res.status(400).json({ error: 'Title and at least one must-have skill are required' });
    }
    const role = await db.createRole({
      title: String(title).trim(),
      department: department ? String(department).trim() : 'Engineering',
      must_have_skills: must_have_skills.map((s) => String(s).trim()).filter(Boolean),
      nice_to_have_skills: Array.isArray(nice_to_have_skills)
        ? nice_to_have_skills.map((s) => String(s).trim()).filter(Boolean)
        : [],
      min_experience: Number(min_experience || 0),
      location: location ? String(location).trim() : 'Remote / Hybrid',
      compensation: compensation ? String(compensation).trim() : 'Competitive + Equity'
    });
    res.status(201).json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
