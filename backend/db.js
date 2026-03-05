// db.js - Database initialization (Render Free Tier compatible)
// Uses in-memory SQLite - data is seeded fresh on every server start
const Database = require('better-sqlite3');

function initDB() {
  // Use in-memory database - works on ALL platforms including Render free tier
  // Data is seeded automatically every time server starts
  const db = new Database(':memory:');

  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS profile (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      title TEXT,
      bio TEXT,
      location TEXT,
      email TEXT,
      website TEXT,
      avatar_url TEXT,
      cover_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS social_links (
      id TEXT PRIMARY KEY,
      profile_id TEXT NOT NULL,
      platform TEXT NOT NULL,
      url TEXT NOT NULL,
      FOREIGN KEY (profile_id) REFERENCES profile(id)
    );

    CREATE TABLE IF NOT EXISTS skills (
      id TEXT PRIMARY KEY,
      profile_id TEXT NOT NULL,
      name TEXT NOT NULL,
      category TEXT,
      level INTEGER DEFAULT 0,
      endorsements INTEGER DEFAULT 0,
      FOREIGN KEY (profile_id) REFERENCES profile(id)
    );

    CREATE TABLE IF NOT EXISTS endorsements (
      id TEXT PRIMARY KEY,
      skill_id TEXT NOT NULL,
      endorsed_by TEXT NOT NULL,
      endorsed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (skill_id) REFERENCES skills(id)
    );

    CREATE TABLE IF NOT EXISTS work_timeline (
      id TEXT PRIMARY KEY,
      profile_id TEXT NOT NULL,
      company TEXT NOT NULL,
      role TEXT NOT NULL,
      start_date TEXT NOT NULL,
      end_date TEXT,
      description TEXT,
      is_current INTEGER DEFAULT 0,
      FOREIGN KEY (profile_id) REFERENCES profile(id)
    );
  `);

  // Always seed fresh data on start
  const { v4: uuidv4 } = require('uuid');
  const profileId = 'yash-bhure-001';

  db.prepare(`
    INSERT INTO profile (id, name, title, bio, location, email, website, avatar_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    profileId,
    'Yash Bhure',
    'Full-Stack Developer & Software Engineer',
    'Passionate full-stack developer with a love for building clean, scalable web applications. I thrive at the intersection of elegant UI and robust backend architecture. Always learning, always shipping.',
    'Pune, Maharashtra, India',
    'yash.bhure@email.com',
    'https://yashbhure.dev',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=YashBhure&backgroundColor=b6e3f4'
  );

  const socials = [
    { id: uuidv4(), platform: 'github', url: 'https://github.com/yashbhure' },
    { id: uuidv4(), platform: 'linkedin', url: 'https://linkedin.com/in/yashbhure' },
    { id: uuidv4(), platform: 'twitter', url: 'https://twitter.com/yashbhure' },
  ];
  const insertSocial = db.prepare('INSERT INTO social_links (id, profile_id, platform, url) VALUES (?, ?, ?, ?)');
  socials.forEach(s => insertSocial.run(s.id, profileId, s.platform, s.url));

  const skills = [
    { id: uuidv4(), name: 'React', category: 'Frontend', level: 90, endorsements: 12 },
    { id: uuidv4(), name: 'Node.js', category: 'Backend', level: 85, endorsements: 9 },
    { id: uuidv4(), name: 'TypeScript', category: 'Language', level: 80, endorsements: 7 },
    { id: uuidv4(), name: 'PostgreSQL', category: 'Database', level: 75, endorsements: 5 },
    { id: uuidv4(), name: 'Python', category: 'Language', level: 70, endorsements: 6 },
    { id: uuidv4(), name: 'Docker', category: 'DevOps', level: 65, endorsements: 4 },
    { id: uuidv4(), name: 'AWS', category: 'Cloud', level: 60, endorsements: 3 },
    { id: uuidv4(), name: 'GraphQL', category: 'API', level: 72, endorsements: 5 },
  ];
  const insertSkill = db.prepare('INSERT INTO skills (id, profile_id, name, category, level, endorsements) VALUES (?, ?, ?, ?, ?, ?)');
  skills.forEach(s => insertSkill.run(s.id, profileId, s.name, s.category, s.level, s.endorsements));

  const timeline = [
    {
      id: uuidv4(),
      company: 'TechCorp Solutions',
      role: 'Senior Full-Stack Developer',
      start_date: '2022-06',
      end_date: null,
      description: 'Leading development of microservices architecture serving 1M+ users. Built React dashboards and Node.js APIs.',
      is_current: 1
    },
    {
      id: uuidv4(),
      company: 'StartupXYZ',
      role: 'Full-Stack Developer',
      start_date: '2020-03',
      end_date: '2022-05',
      description: 'Built the entire product from scratch — from database design to deployment. Scaled from 0 to 50k users.',
      is_current: 0
    },
    {
      id: uuidv4(),
      company: 'Freelance',
      role: 'Web Developer',
      start_date: '2018-09',
      end_date: '2020-02',
      description: 'Delivered 20+ client projects across e-commerce, portfolio, and SaaS domains.',
      is_current: 0
    }
  ];
  const insertTimeline = db.prepare('INSERT INTO work_timeline (id, profile_id, company, role, start_date, end_date, description, is_current) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
  timeline.forEach(t => insertTimeline.run(t.id, profileId, t.company, t.role, t.start_date, t.end_date, t.description, t.is_current));

  console.log('✅ In-memory database seeded with Yash Bhure profile data');
  return db;
}

module.exports = { initDB };
