// server.js - Main Express server (Render-ready)
const express = require('express');
const cors = require('cors');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { initDB } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Serve Frontend Static Build ───────────────────────────────────────────────
const FRONTEND_BUILD = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(FRONTEND_BUILD));

// ─── Init DB ──────────────────────────────────────────────────────────────────
const db = initDB();
const PROFILE_ID = 'yash-bhure-001';

// ─── Helper ───────────────────────────────────────────────────────────────────
function getFullProfile() {
  const profile = db.prepare('SELECT * FROM profile WHERE id = ?').get(PROFILE_ID);
  if (!profile) return null;
  profile.social_links = db.prepare('SELECT * FROM social_links WHERE profile_id = ?').all(PROFILE_ID);
  profile.skills = db.prepare('SELECT * FROM skills WHERE profile_id = ? ORDER BY endorsements DESC').all(PROFILE_ID);
  profile.work_timeline = db.prepare('SELECT * FROM work_timeline WHERE profile_id = ? ORDER BY start_date DESC').all(PROFILE_ID);
  return profile;
}

// ─── API Routes ───────────────────────────────────────────────────────────────

app.get('/api/profile', (req, res) => {
  try {
    const profile = getFullProfile();
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json({ success: true, data: profile });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/profile', (req, res) => {
  try {
    const { name, title, bio, location, email, website, avatar_url } = req.body;
    db.prepare(`
      UPDATE profile
      SET name = ?, title = ?, bio = ?, location = ?, email = ?, website = ?, avatar_url = ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(name, title, bio, location, email, website, avatar_url, PROFILE_ID);
    res.json({ success: true, data: getFullProfile() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/profile/socials', (req, res) => {
  try {
    const { social_links } = req.body;
    db.prepare('DELETE FROM social_links WHERE profile_id = ?').run(PROFILE_ID);
    const insertSocial = db.prepare('INSERT INTO social_links (id, profile_id, platform, url) VALUES (?, ?, ?, ?)');
    social_links.forEach(s => insertSocial.run(uuidv4(), PROFILE_ID, s.platform, s.url));
    res.json({ success: true, data: db.prepare('SELECT * FROM social_links WHERE profile_id = ?').all(PROFILE_ID) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/profile/skills', (req, res) => {
  try {
    const { skills } = req.body;
    db.prepare('DELETE FROM skills WHERE profile_id = ?').run(PROFILE_ID);
    const insertSkill = db.prepare('INSERT INTO skills (id, profile_id, name, category, level, endorsements) VALUES (?, ?, ?, ?, ?, ?)');
    skills.forEach(s => insertSkill.run(uuidv4(), PROFILE_ID, s.name, s.category, s.level || 50, s.endorsements || 0));
    res.json({ success: true, data: db.prepare('SELECT * FROM skills WHERE profile_id = ?').all(PROFILE_ID) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/skills/:id/endorse', (req, res) => {
  try {
    const { id } = req.params;
    const endorserId = req.body.endorser_name || 'Anonymous';
    const skill = db.prepare('SELECT * FROM skills WHERE id = ?').get(id);
    if (!skill) return res.status(404).json({ error: 'Skill not found' });
    const existing = db.prepare('SELECT * FROM endorsements WHERE skill_id = ? AND endorsed_by = ?').get(id, endorserId);
    if (existing) return res.status(400).json({ error: 'Already endorsed' });
    db.prepare('INSERT INTO endorsements (id, skill_id, endorsed_by) VALUES (?, ?, ?)').run(uuidv4(), id, endorserId);
    db.prepare('UPDATE skills SET endorsements = endorsements + 1 WHERE id = ?').run(id);
    const updatedSkill = db.prepare('SELECT * FROM skills WHERE id = ?').get(id);
    res.json({ success: true, data: updatedSkill });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/profile/timeline', (req, res) => {
  try {
    const { timeline } = req.body;
    db.prepare('DELETE FROM work_timeline WHERE profile_id = ?').run(PROFILE_ID);
    const insert = db.prepare('INSERT INTO work_timeline (id, profile_id, company, role, start_date, end_date, description, is_current) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    timeline.forEach(t => insert.run(uuidv4(), PROFILE_ID, t.company, t.role, t.start_date, t.end_date || null, t.description, t.is_current ? 1 : 0));
    res.json({ success: true, data: db.prepare('SELECT * FROM work_timeline WHERE profile_id = ? ORDER BY start_date DESC').all(PROFILE_ID) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Gidy Profile API running on Render!' });
});

// ─── Catch-all: serve React for all non-API routes ────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(FRONTEND_BUILD, 'index.html'));
});

// ─── Start Server (0.0.0.0 required for Render) ───────────────────────────────
app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 Gidy Profile running on port ' + PORT);
  console.log('📦 Frontend build path: ' + FRONTEND_BUILD);
});
