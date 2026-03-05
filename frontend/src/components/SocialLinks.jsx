// components/SocialLinks.jsx
import { useState } from 'react';
import { Github, Linkedin, Twitter, Globe, Instagram, Youtube, Plus, Trash2, Save } from 'lucide-react';
import styles from './SocialLinks.module.css';

const PLATFORM_ICONS = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
  website: Globe,
};

const PLATFORM_COLORS = {
  github: '#e0e0e0',
  linkedin: '#0a66c2',
  twitter: '#1d9bf0',
  instagram: '#e1306c',
  youtube: '#ff0000',
  website: '#f5a623',
};

export default function SocialLinks({ links = [], isEditing, onSave, saving }) {
  const [editLinks, setEditLinks] = useState(links.map(l => ({ ...l })));

  const addLink = () => {
    setEditLinks(prev => [...prev, { platform: 'github', url: '' }]);
  };

  const removeLink = (idx) => {
    setEditLinks(prev => prev.filter((_, i) => i !== idx));
  };

  const updateLink = (idx, field, value) => {
    setEditLinks(prev => prev.map((l, i) => i === idx ? { ...l, [field]: value } : l));
  };

  const handleSave = () => {
    onSave(editLinks.filter(l => l.url.trim()));
  };

  if (isEditing) {
    return (
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Social Links</h3>
          <button className={styles.addBtn} onClick={addLink}><Plus size={14} /> Add</button>
        </div>
        <div className={styles.editLinks}>
          {editLinks.map((link, idx) => (
            <div key={idx} className={styles.editLinkRow}>
              <select
                value={link.platform}
                onChange={e => updateLink(idx, 'platform', e.target.value)}
                className={styles.platformSelect}
              >
                {Object.keys(PLATFORM_ICONS).map(p => (
                  <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                ))}
              </select>
              <input
                value={link.url}
                onChange={e => updateLink(idx, 'url', e.target.value)}
                placeholder="https://..."
                className={styles.urlInput}
              />
              <button className={styles.removeBtn} onClick={() => removeLink(idx)}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
        <button className={styles.saveBtn} onClick={handleSave} disabled={saving}>
          <Save size={14} /> {saving ? 'Saving...' : 'Save Links'}
        </button>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>Connect</h3>
      <div className={styles.links}>
        {links.map(link => {
          const Icon = PLATFORM_ICONS[link.platform] || Globe;
          const color = PLATFORM_COLORS[link.platform] || '#f5a623';
          return (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkItem}
              style={{ '--link-color': color }}
            >
              <span className={styles.linkIcon}><Icon size={18} /></span>
              <span className={styles.linkPlatform}>
                {link.platform.charAt(0).toUpperCase() + link.platform.slice(1)}
              </span>
            </a>
          );
        })}
        {links.length === 0 && (
          <p className={styles.empty}>No social links yet.</p>
        )}
      </div>
    </div>
  );
}
