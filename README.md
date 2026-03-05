# 🚀 Gidy Profile Project

**Built by Yash Bhure** — Full-Stack Technical Challenge Submission

A full-stack profile application replicating and extending the Gidy.ai profile page, featuring a clean dark-mode UI, RESTful API, SQLite database, and two innovative features.

---

## 📁 Project Structure

```
gidy-profile/
├── backend/                  # Node.js + Express API
│   ├── server.js             # Main server — also serves frontend build on Render
│   ├── db.js                 # SQLite DB init + seed data (Render disk aware)
│   └── package.json
├── frontend/                 # React + Vite SPA
│   ├── src/
│   │   ├── components/       # Navbar, ProfileHero, SkillsSection, WorkTimeline, etc.
│   │   ├── hooks/            # useProfile custom hook
│   │   ├── pages/            # ProfilePage
│   │   ├── utils/            # Axios API utility
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css         # Global styles + CSS variables
│   ├── index.html
│   └── vite.config.js
├── render.yaml               # Render deployment config (ONE service for all)
├── package.json              # Root scripts
├── .env.example
└── README.md
```

---

## 🛠️ Tech Stack

### Overview Table

| Layer          | Technology                              | Version     |
|----------------|-----------------------------------------|-------------|
| Frontend       | React                                   | 18.x        |
| Build Tool     | Vite                                    | 5.x         |
| Styling        | CSS Modules + CSS Variables             | —           |
| Backend        | Node.js + Express.js                    | 18.x / 4.x  |
| Database       | SQLite (via better-sqlite3)             | 9.x         |
| HTTP Client    | Axios                                   | 1.x         |
| Icons          | Lucide React                            | 0.263       |
| Fonts          | Syne (display) + DM Sans (body)         | Google Fonts|
| AI Feature     | Anthropic Claude API                    | claude-sonnet|
| Deployment     | Render (Web Service + Disk)             | —           |

### 🎨 Frontend — React 18 + Vite
React 18 functional components with hooks power all interactivity. Vite provides lightning-fast HMR in development and optimized production builds. CSS Modules scope styles per component, while CSS Custom Properties drive the full design system including dark/light theme switching.

### ⚙️ Backend — Node.js + Express.js
Express.js handles all RESTful API routes with proper HTTP verbs. In production on Render, the backend also serves the compiled React frontend as static files — meaning one single service handles everything. CORS, JSON parsing, and UUID generation are included.

### 🗄️ Database — SQLite (better-sqlite3)
SQLite chosen for zero-config setup. On Render, the database file is stored on a persistent disk at `/opt/render/project/src` so data survives redeploys. WAL mode enabled for performance. Auto-seeded with Yash Bhure's full profile on first run.

### 🤖 AI Feature — Anthropic Claude API
The AI Bio Generator calls the Anthropic `/v1/messages` endpoint from the frontend in Edit Mode. It uses live profile data (name, title, skills) to generate a personalized bio. Model: `claude-sonnet-4-20250514`.

### 🌙 Bonus — Dark / Light Mode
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

---

## 🔌 API Endpoints

| Method | Endpoint                    | Description                        |
|--------|-----------------------------|------------------------------------|
| GET    | `/api/profile`              | Get full profile with all data     |
| PUT    | `/api/profile`              | Update basic profile info          |
| PUT    | `/api/profile/socials`      | Update social links                |
| PUT    | `/api/profile/skills`       | Update skills list                 |
| PUT    | `/api/profile/timeline`     | Update work timeline               |
| POST   | `/api/skills/:id/endorse`   | Endorse a skill (Innovation)       |
| GET    | `/api/health`               | Health check                       |

---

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
- Fill in settings:

| Setting          | Value                                                                 |
|------------------|-----------------------------------------------------------------------|
| Name             | `gidy-profile`                                                        |
| Region           | Oregon (US West)                                                      |
| Branch           | `main`                                                                |
| Root Directory   | *(leave blank)*                                                       |
| Runtime          | `Node`                                                                |
| Build Command    | `npm install --prefix backend && npm install --prefix frontend && npm run build --prefix frontend` |
| Start Command    | `node backend/server.js`                                              |
| Plan             | Free                                                                  |

### Step 4 — Add Environment Variables
In the Render dashboard under **Environment**:

| Key         | Value        |
|-------------|--------------|
| `NODE_ENV`  | `production` |
| `RENDER`    | `true`       |

### Step 5 — Add Persistent Disk (for SQLite)
- Go to your service → **Disks** tab → **Add Disk**

| Setting     | Value                        |
|-------------|------------------------------|
| Name        | `sqlite-data`                |
| Mount Path  | `/opt/render/project/src`    |
| Size        | 1 GB                         |

### Step 6 — Deploy
Click **Create Web Service** → Render builds and deploys automatically.

Wait 3-5 minutes. Your live link will be:
```
https://gidy-profile.onrender.com
```

### Step 7 — Verify
Open the live URL and check:
- ✅ Profile page loads with Yash Bhure's data
- ✅ Edit mode saves changes
- ✅ Skill endorsement works
- ✅ Dark/Light mode toggles
- ✅ `/api/health` returns `{ status: 'OK' }`

---

## ✨ Innovation Features

### 1. 🏆 Skill Endorsement System
Any visitor can endorse skills by entering their name and clicking 👍. Endorsements are stored in SQLite, deduplicated per endorser name, and update in real time via `POST /api/skills/:id/endorse`.

**Why:** LinkedIn endorsements require login. This makes social proof open and immediate — perfect for portfolio profiles shared with recruiters or peers.

### 2. 🤖 AI-Generated Bio (Claude API)
In Edit Mode, click "✨ AI Generate" next to the Bio field. Claude writes a personalized professional bio based on your live profile data. The result populates the textarea for you to review and save.

**Why:** Writing a compelling bio is the hardest part of any profile. AI generation with real context produces far better output than generic templates.

---

## 👤 Author

**Yash Bhure**
Full-Stack Developer | Pune, Maharashtra
📧 yash.bhure@email.com

---

*Submission for Gidy.ai Full-Stack Technical Challenge — March 2026*
