#  Gidy Profile Project

**Built by Yash Bhure** — 
Full-Stack Technical Challenge Submission

A full-stack profile application replicating and extending the Gidy.ai profile page, featuring a clean dark-mode UI, RESTful API, SQLite database, and two innovative features.

---


###  Frontend — React 18 + Vite
React 18 functional components with hooks power all interactivity. Vite provides lightning-fast HMR in development and optimized production builds. CSS Modules scope styles per component, while CSS Custom Properties drive the full design system including dark/light theme switching.

### Backend — Node.js + Express.js
Express.js handles all RESTful API routes with proper HTTP verbs. In production on Render, the backend also serves the compiled React frontend as static files — meaning one single service handles everything. CORS, JSON parsing, and UUID generation are included.

###  Database — SQLite (better-sqlite3)
SQLite chosen for zero-config setup. On Render, the database file is stored on a persistent disk at `/opt/render/project/src` so data survives redeploys. WAL mode enabled for performance. Auto-seeded with Yash Bhure's full profile on first run.

###  AI Feature — Anthropic Claude API
The AI Bio Generator calls the Anthropic `/v1/messages` endpoint from the frontend in Edit Mode. It uses live profile data (name, title, skills) to generate a personalized bio. Model: `claude-sonnet-4-20250514`.

### Bonus — Dark / Light Mode
Persistent theme via CSS Custom Properties + localStorage. Single `data-theme` attribute on `<html>` cascades all variable changes with smooth transitions.

---

## ⚡ Local Setup

### Prerequisites
- Node.js 18+
- npm 8+

### 1. Clone / Download & Extract
```bash
cd gidy-profile
```

### 2. Install all dependencies
```bash
npm run setup
```

### 3. Run both servers (local dev)
```bash
npm run dev
# Backend: http://localhost:5000
# Frontend: http://localhost:3000
```



## 🌐 Deploying to Render (Step by Step)

This app deploys as **ONE single Render Web Service** — the backend builds the frontend and serves it. No separate services needed.

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Gidy Profile by Yash Bhure - Render Ready"
git remote add origin https://github.com/YOUR_USERNAME/gidy-profile.git
git branch -M main
git push -u origin main
```

### Step 2 — Create Render Account
Go to **render.com** → Sign up with GitHub

### Step 3 — New Web Service
- Click **New +** → **Web Service**
- Connect your GitHub repo `gidy-profile`
-
### Step 4 — Add Environment Variables
In the Render dashboard under **Environment**:

| Key         | Value        |
|-------------|--------------|
| `NODE_ENV`  | `production` |
| `RENDER`    | `true`       |

### Step 6 — Deploy
Click **Create Web Service** → Render builds and deploys automatically.

Wait 3-5 minutes. Your live link will be:


### Step 7 — Verify
Open the live URL and check:
- ✅ Profile page loads with Yash Bhure's data
- ✅ Edit mode saves changes
- ✅ Skill endorsement works
- ✅ Dark/Light mode toggles
- ✅ `/api/health` returns `{ status: 'OK' }`

---

##  Innovation Features

Skill Endorsement System
What it is:
A public skill endorsement system that lets anyone visiting your profile endorse your skills by simply entering their name and clicking the thumbs up 👍 button on any skill card. Each skill shows a live endorsement count that updates instantly.
Why I chose this:
LinkedIn has a skill endorsement feature but it is locked behind authentication — only logged-in users can endorse. For a portfolio profile that is shared publicly with recruiters, hiring managers, or collaborators, this is a friction point. My innovation removes that barrier completely. Anyone who visits the profile — a recruiter, a colleague, a client — can endorse a skill in one click without creating any account. This makes social proof open, immediate, and accessible.
The feature also adds a layer of credibility to the profile. When a recruiter sees that "React" has 12 endorsements and "Node.js" has 9, it signals real-world validation from actual people, not just self-reported skill levels.

---

*Submission for Gidy.ai Full-Stack Technical Challenge — March 2026*
