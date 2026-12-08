<div align="center">

# VouchRank

**AI-Assisted Candidate Sourcing, Referral-Weighted Talent Matching & Multi-Channel Outreach Engine**

[![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)

*Turn peer referrals and proof-of-work into ranked shortlists in seconds.*

</div>

---

## Screenshots & Usage

### 1. Overview — Hero, Dual Readiness Cards & Explainable Ranking Table
Switch between hiring roles, inspect **Active Shortlist Readiness** and the interactive **Role-to-Candidate Rubric Matcher**, filter by pipeline stage (`Sourced`, `Vouched`, `Contacted`, `Shortlisted`), and compare **Skill Score vs. Vouch Signal** inline.

![VouchRank Overview](docs/screenshots/overview.png)

### 2. Candidate Copilot & 2-Step Multi-Channel Outreach Generator
Click any candidate row to open the slide-over **Candidate Copilot** drawer featuring an exact 100-point score breakdown, live GitHub proof-of-work sync, verified peer vouchers, pipeline stage selector, and one-click copy **Email** and **WhatsApp** outreach sequences.

![VouchRank Candidate Copilot](docs/screenshots/copilot.png)

### 3. Vouch Graph — Back-Channel Trust Network
View verified peer endorsements, relationship types (`Worked Together`, `Hackathon Teammate`, `Open-Source Maintainer`, `Tech Lead`), and trust multipliers (`1.0x Peer` or `1.5x Verified Lead`).

![VouchRank Vouch Graph](docs/screenshots/vouch-graph.png)

---

## How VouchRank Works (Deterministic Scoring Engine)

Every candidate is dynamically scored from **0 to 100** against the active role's rubric:

| Signal Component | Max Points | Formula |
| --- | --- | --- |
| **Must-Have Skill Match** | `50 pts` | `(matched_must_haves / total_must_haves) * 50` |
| **Experience & Nice-to-Have Fit** | `20 pts` | `MIN(10, (years_experience / min_experience) * 10)` + `(matched_nice / total_nice) * 10` |
| **Proof-of-Work Signal** | `10 pts` | Derived from live GitHub public repos & followers (`api.github.com/users/{username}`) with graceful fallback |
| **Network Vouch Multiplier** | `20 pts` | `MIN(20, SUM(voucher_trust_weight * 6))` |

Adding a peer vouch immediately recalculates the candidate's rank and auto-promotes `Sourced` candidates to `Vouched`.

---

## Tech Stack

- **Frontend:** Vanilla JavaScript (ES6+), Tailwind CSS (CDN), Custom Glassmorphism CSS (`Plus Jakarta Sans` & `Inter`, tabular numerals, cosmic canvas).
- **Backend:** Node.js + Express (`cors`, `dotenv`, `pg`).
- **Database:** PostgreSQL 16 (`db/schema.sql` + `db/seed.sql` with 3 roles, 15 candidates, and 12 vouches).
- **Resilience / Zero-Friction Fallback:**
  - **Backend Fallback:** Automatically boots an in-memory seeded store if `DATABASE_URL` is absent or PostgreSQL is unreachable.
  - **Frontend Fallback:** Automatically falls back to `localStorage` with identical deterministic scoring if the API server is offline.
- **Infrastructure:** Multi-container Docker Compose (`vouchrank-app` + `vouchrank-postgres` with healthchecks).

---

## System Architecture

```mermaid
flowchart LR
    UI["Glassmorphic SPA<br/>(public/index.html, app.js)"] -->|"REST JSON /api/*"| API["Express API Server<br/>(src/server.js)"]
    UI -.->|"Offline Fallback"| LS["Browser localStorage<br/>(Client-Side Scorer)"]

    API --> ROUTES["Routes<br/>roles · candidates · vouches"]
    ROUTES --> RANK["Deterministic Ranking Engine<br/>(src/ranking.js)"]
    ROUTES --> GH["GitHub Signal Fetcher<br/>(src/github.js)"]
    GH -->|"HTTPS GET"| GHAPI["GitHub REST API<br/>api.github.com/users/:user"]

    ROUTES --> DB["Data Access Layer<br/>(src/db.js)"]
    DB -->|"DATABASE_URL reachable"| PG[("PostgreSQL 16<br/>roles, candidates, vouches")]
    DB -.->|"Graceful Fallback"| MEM["In-Memory Seeded Store"]
```

---

## Quick Start & Usage

### Option 1: Docker Compose (Recommended)

```bash
git clone https://github.com/adithya-prakash/VouchRank.git
cd VouchRank
docker compose up --build -d
```

- **Web App:** `http://localhost:3000`
- **PostgreSQL:** `localhost:5432` (`vouchrank` / `vouchrank` / `vouchrank`)

### Option 2: Local Node.js

```bash
git clone https://github.com/adithya-prakash/VouchRank.git
cd VouchRank
npm install
npm start
```

Open `http://localhost:3000`. To connect a local PostgreSQL database, copy `.env.example` to `.env` and set `DATABASE_URL`; the server automatically applies `db/schema.sql` and `db/seed.sql` on startup.

---

## API Reference

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns server status and active storage mode (`postgres` or `memory`) |
| `GET` | `/api/roles` | Lists all hiring roles and skill rubrics |
| `POST` | `/api/roles` | Creates a new role (`title`, `must_have_skills`, `nice_to_have_skills`, `min_experience`) |
| `GET` | `/api/candidates?roleId=1&stage=All&search=` | Returns candidates ranked `0–100` for the specified role |
| `POST` | `/api/candidates` | Adds a new candidate and fetches GitHub proof-of-work signal |
| `PATCH` | `/api/candidates/:id/stage` | Updates pipeline stage (`Sourced`, `Vouched`, `Contacted`, `Shortlisted`) |
| `POST` | `/api/candidates/:id/github-sync` | Refreshes live GitHub repository & follower signal |
| `GET` | `/api/vouches` | Lists all peer vouches |
| `POST` | `/api/vouches` | Adds a peer vouch and promotes `Sourced` candidates to `Vouched` |

---

## Project Structure

```text
vouchrank/
├── db/
│   ├── schema.sql          # PostgreSQL DDL for roles, candidates, vouches
│   └── seed.sql            # 3 seeded roles, 15 candidates, 12 peer vouches
├── docs/
│   └── screenshots/        # UI screenshots for Overview, Copilot, Vouch Graph
├── public/
│   ├── index.html          # Single-page app shell & modals
│   ├── styles.css          # Cosmic obsidian canvas & glassmorphism design system
│   └── app.js              # Frontend state, API client, localStorage fallback
├── src/
│   ├── routes/
│   │   ├── roles.js        # Role CRUD endpoints
│   │   ├── candidates.js   # Ranked candidates, stage updates, GitHub sync
│   │   └── vouches.js      # Peer vouch creation & auto-promotion
│   ├── db.js               # PostgreSQL pool + in-memory fallback adapter
│   ├── github.js           # Live GitHub signal fetcher
│   ├── ranking.js          # 100-point deterministic scoring engine
│   └── server.js           # Express app entrypoint
├── Dockerfile
├── docker-compose.yml
└── package.json
```
