function computeGithubSignalFromProfile(repos, followers) {
  const repoPoints = Math.min(6, (Number(repos || 0) / 40) * 6);
  const followerPoints = Math.min(4, (Math.log10(Number(followers || 0) + 1) / 3) * 4);
  return Math.round(Math.min(10, Math.max(2, repoPoints + followerPoints)) * 10) / 10;
}

async function fetchGithubSignal(username, fallbackCandidate = {}) {
  const cleanUser = String(username || '').trim();
  if (!cleanUser) {
    return {
      source: 'fallback',
      github_username: '',
      github_repos: Number(fallbackCandidate.github_repos || 0),
      github_followers: Number(fallbackCandidate.github_followers || 0),
      github_signal: Number(fallbackCandidate.github_signal || 5.0)
    };
  }

  try {
    const headers = {
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'VouchRank-Talent-Engine'
    };
    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`, {
      headers,
      signal: controller.signal
    });
    clearTimeout(timer);

    if (!res.ok) {
      throw new Error(`GitHub HTTP ${res.status}`);
    }

    const data = await res.json();
    const repos = Number(data.public_repos || 0);
    const followers = Number(data.followers || 0);
    const signal = computeGithubSignalFromProfile(repos, followers);

    return {
      source: 'live',
      github_username: data.login || cleanUser,
      github_repos: repos,
      github_followers: followers,
      github_signal: signal,
      avatar_url: data.avatar_url || null,
      profile_url: data.html_url || `https://github.com/${cleanUser}`
    };
  } catch {
    const repos = Number(fallbackCandidate.github_repos || 12);
    const followers = Number(fallbackCandidate.github_followers || 45);
    const signal = fallbackCandidate.github_signal
      ? Number(fallbackCandidate.github_signal)
      : computeGithubSignalFromProfile(repos, followers);

    return {
      source: 'fallback',
      github_username: cleanUser,
      github_repos: repos,
      github_followers: followers,
      github_signal: signal,
      profile_url: `https://github.com/${cleanUser}`
    };
  }
}

module.exports = {
  fetchGithubSignal,
  computeGithubSignalFromProfile
};
