const express = require('express');
const db = require('../db');

const router = express.Router();
const VALID_RELATIONSHIPS = new Set([
  'Worked Together',
  'Hackathon Teammate',
  'Open-Source Maintainer',
  'Tech Lead'
]);

router.get('/', async (_req, res) => {
  try {
    const vouches = await db.listVouches();
    res.json(vouches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { candidate_id, voucher_name, voucher_role, relationship, trust_weight, note } = req.body;
    if (!candidate_id || !voucher_name || !note) {
      return res.status(400).json({ error: 'candidate_id, voucher_name, and note are required' });
    }
    if (!VALID_RELATIONSHIPS.has(relationship)) {
      return res.status(400).json({ error: 'Invalid relationship type' });
    }
    const weight = Number(trust_weight) === 1.5 ? 1.5 : 1.0;

    const created = await db.createVouch({
      candidate_id: Number(candidate_id),
      voucher_name: String(voucher_name).trim(),
      voucher_role: voucher_role ? String(voucher_role).trim() : 'Peer Builder',
      relationship,
      trust_weight: weight,
      note: String(note).trim()
    });

    if (!created) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
