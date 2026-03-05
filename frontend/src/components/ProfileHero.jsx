// components/ProfileHero.jsx
import { useState } from 'react';
import { MapPin, Mail, Globe, Check, X, Sparkles } from 'lucide-react';
import styles from './ProfileHero.module.css';

const AVATAR_SEEDS = ['YashBhure','YashB','Bhure123','DevYash','FullStack'];

export default function ProfileHero({ profile, isEditing, onSave, saving }) {
  const [form, setForm] = useState({ ...profile });
  const [avatarIdx, setAvatarIdx] = useState(0);
  const [generating, setGenerating] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = () => onSave(form);
  const handleCancel = () => setForm({ ...profile });

  // AI Bio Generation - Innovation Feature
  const generateBio = async () => {
    setGenerating(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 200,
          messages: [{
            role: 'user',
            content: `Write a short, punchy 2-sentence professional bio for a developer named ${form.name || 'Yash Bhure'} with title "${form.title || 'Full-Stack Developer'}". Skills: ${profile.skills?.map(s => s.name).join(', ')}. Make it energetic and first-person. No hashtags.`
          }]
        })
      });
      const data = await res.json();
      const bio = data.content?.[0]?.text || '';
      if (bio) setForm(f => ({ ...f, bio }));
    } catch {
      // fallback
    } finally {
      setGenerating(false);
    }
  };

  const cycleAvatar = () => {
    const next = (avatarIdx + 1) % AVATAR_SEEDS.length;
    setAvatarIdx(next);
    setForm(f => ({
      ...f,
      avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${AVATAR_SEEDS[next]}&backgroundColor=b6e3f4,c0aede,d1f4e0`
    }));
  };

  if (isEditing) {
    return (
      <div className={styles.hero}>
        <div className={styles.coverEdit}>
          <div className={styles.coverGradient} />
        </div>
        <div className={styles.editContainer}>
          <div className={styles.avatarEditWrap}>
            <img
              src={form.avatar_url}
              alt="avatar"
              className={styles.avatarEdit}
              onError={e => e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=YB`}
            />
            <button className={styles.avatarCycleBtn} onClick={cycleAvatar} title="Change avatar">↻</button>
          </div>
          <div className={styles.editForm}>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} />
              </div>
              <div className={styles.field}>
                <label>Title / Role</label>
                <input name="title" value={form.title} onChange={handleChange} />
              </div>
            </div>
            <div className={styles.field}>
              <div className={styles.bioLabel}>
                <label>Bio</label>
                <button className={styles.aiBtn} onClick={generateBio} disabled={generating}>
                  <Sparkles size={13} />
                  {generating ? 'Generating...' : 'AI Generate'}
                </button>
              </div>
              <textarea name="bio" value={form.bio} onChange={handleChange} rows={3} />
            </div>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Location</label>
                <input name="location" value={form.location} onChange={handleChange} />
              </div>
              <div className={styles.field}>
                <label>Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} />
              </div>
            </div>
            <div className={styles.field}>
              <label>Website</label>
              <input name="website" value={form.website} onChange={handleChange} />
            </div>
            <div className={styles.editActions}>
              <button className={styles.cancelBtn} onClick={handleCancel}><X size={15}/> Cancel</button>
              <button className={styles.saveBtn} onClick={handleSave} disabled={saving}>
                <Check size={15}/> {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.hero}>
      <div className={styles.cover}>
        <div className={styles.coverGradient} />
        <div className={styles.coverNoise} />
      </div>
      <div className={styles.heroContent}>
        <div className={styles.avatarWrap}>
          <img
            src={profile.avatar_url}
            alt={profile.name}
            className={styles.avatar}
            onError={e => e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=YB&backgroundColor=f5a623`}
          />
          <span className={styles.onlineDot} title="Active" />
        </div>
        <div className={styles.info}>
          <h1 className={styles.name}>{profile.name}</h1>
          <p className={styles.title}>{profile.title}</p>
          <p className={styles.bio}>{profile.bio}</p>
          <div className={styles.meta}>
            {profile.location && (
              <span className={styles.metaItem}><MapPin size={14} />{profile.location}</span>
            )}
            {profile.email && (
              <a href={`mailto:${profile.email}`} className={styles.metaItem}>
                <Mail size={14} />{profile.email}
              </a>
            )}
            {profile.website && (
              <a href={profile.website} target="_blank" rel="noopener noreferrer" className={styles.metaItem}>
                <Globe size={14} />{profile.website.replace(/^https?:\/\//, '')}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
