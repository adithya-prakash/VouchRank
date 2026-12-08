function normalizeSkill(value) {
  return String(value || '').trim().toLowerCase();
}

function roundOne(num) {
  return Math.round(num * 10) / 10;
}

function computeCandidateScore(candidate, role, vouches) {
  const candidateSkills = (candidate.skills || []).map(normalizeSkill);
  const candidateSkillSet = new Set(candidateSkills);

  const mustHaves = role.must_have_skills || [];
  const niceToHaves = role.nice_to_have_skills || [];

  const matchedMustHaves = mustHaves.filter((s) => candidateSkillSet.has(normalizeSkill(s)));
  const missingMustHaves = mustHaves.filter((s) => !candidateSkillSet.has(normalizeSkill(s)));
  const matchedNiceToHaves = niceToHaves.filter((s) => candidateSkillSet.has(normalizeSkill(s)));

  const mustHaveScore = mustHaves.length > 0
    ? (matchedMustHaves.length / mustHaves.length) * 50
    : 50;

  const minExp = Number(role.min_experience || 0);
  const yearsExp = Number(candidate.years_experience || 0);
  const expScore = minExp <= 0
    ? 10
    : Math.min(10, (yearsExp / minExp) * 10);

  const niceScore = niceToHaves.length > 0
    ? (matchedNiceToHaves.length / niceToHaves.length) * 10
    : 10;

  const experienceAndNiceScore = expScore + niceScore;

  const githubScore = Math.min(10, Math.max(0, Number(candidate.github_signal || 0)));

  const candidateVouches = Array.isArray(vouches) ? vouches : [];
  const rawVouchSum = candidateVouches.reduce((sum, v) => sum + Number(v.trust_weight || 0) * 6, 0);
  const vouchScore = Math.min(20, rawVouchSum);

  const totalScore = mustHaveScore + experienceAndNiceScore + githubScore + vouchScore;
  const skillOnlyTotal = mustHaveScore + experienceAndNiceScore + githubScore;

  return {
    total_score: roundOne(totalScore),
    skill_only_score: roundOne(skillOnlyTotal),
    breakdown: {
      must_have: roundOne(mustHaveScore),
      experience: roundOne(expScore),
      nice_to_have: roundOne(niceScore),
      experience_and_nice: roundOne(experienceAndNiceScore),
      github: roundOne(githubScore),
      vouch: roundOne(vouchScore)
    },
    matched_must_haves: matchedMustHaves,
    missing_must_haves: missingMustHaves,
    matched_nice_to_haves: matchedNiceToHaves,
    vouch_count: candidateVouches.length
  };
}

function rankCandidatesForRole(candidates, role, vouchesByCandidate) {
  const scored = candidates.map((candidate) => {
    const vouches = vouchesByCandidate.get(candidate.id) || [];
    const score = computeCandidateScore(candidate, role, vouches);
    return {
      ...candidate,
      years_experience: Number(candidate.years_experience || 0),
      github_signal: Number(candidate.github_signal || 0),
      vouches,
      ...score
    };
  });

  scored.sort((a, b) => {
    if (b.total_score !== a.total_score) return b.total_score - a.total_score;
    if (b.breakdown.vouch !== a.breakdown.vouch) return b.breakdown.vouch - a.breakdown.vouch;
    return b.years_experience - a.years_experience;
  });

  return scored.map((item, idx) => ({
    rank: idx + 1,
    ...item
  }));
}

module.exports = {
  computeCandidateScore,
  rankCandidatesForRole
};
