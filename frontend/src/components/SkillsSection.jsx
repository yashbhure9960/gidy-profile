// components/SkillsSection.jsx
import { useState } from 'react';
import { ThumbsUp, Plus, Trash2, Save } from 'lucide-react';
import styles from './SkillsSection.module.css';

const CATEGORIES = ['Frontend', 'Backend', 'Language', 'Database', 'DevOps', 'Cloud', 'API', 'Mobile', 'Other'];

const CATEGORY_COLORS = {
  Frontend: '#4f8ef7',
  Backend: '#34d399',
  Language: '#f5a623',
  Database: '#a78bfa',
  DevOps: '#fb923c',
  Cloud: '#38bdf8',
  API: '#f472b6',
  Mobile: '#facc15',
  Other: '#94a3b8',
};

export default function SkillsSection({ skills = [], isEditing, onSave, onEndorse, saving }) {
  const [editSkills, setEditSkills] = useState(skills.map(s => ({ ...s })));
  const [endorserName, setEndorserName] = useState('');
  const [endorsingId, setEndorsingId] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleEndorse = async (skill) => {
    const name = endorserName.trim() || 'Anonymous';
    setEndorsingId(skill.id);
    const result = await onEndorse(skill.id, name);
    setEndorsingId(null);
    if (result.success) {
      showToast(`✓ Endorsed "${skill.name}" as ${name}!`);
    } else {
      showToast(`⚠ ${result.error}`);
    }
  };

  const addSkill = () => setEditSkills(prev => [...prev, { name: '', category: 'Frontend', level: 50, endorsements: 0 }]);
  const removeSkill = (idx) => setEditSkills(prev => prev.filter((_, i) => i !== idx));
  const updateSkill = (idx, field, value) => {
    setEditSkills(prev => prev.map((s, i) => i === idx ? { ...s, [field]: value } : s));
  };

  if (isEditing) {
    return (
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Skills</h3>
          <button className={styles.addBtn} onClick={addSkill}><Plus size={14} /> Add Skill</button>
        </div>
        <div className={styles.editList}>
          {editSkills.map((skill, idx) => (
            <div key={idx} className={styles.editRow}>
              <input
                value={skill.name}
                onChange={e => updateSkill(idx, 'name', e.target.value)}
                placeholder="Skill name"
                className={styles.skillInput}
              />
              <select
                value={skill.category}
                onChange={e => updateSkill(idx, 'category', e.target.value)}
                className={styles.catSelect}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <div className={styles.levelWrap}>
                <input
                  type="range" min="0" max="100"
                  value={skill.level}
                  onChange={e => updateSkill(idx, 'level', parseInt(e.target.value))}
                  className={styles.slider}
                />
                <span className={styles.levelNum}>{skill.level}%</span>
              </div>
              <button className={styles.removeBtn} onClick={() => removeSkill(idx)}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
        <button className={styles.saveBtn} onClick={() => onSave(editSkills)} disabled={saving}>
          <Save size={14} /> {saving ? 'Saving...' : 'Save Skills'}
        </button>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      {toast && <div className={styles.toast}>{toast}</div>}
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Skills & Expertise</h3>
        <div className={styles.endorseInputWrap}>
          <input
            value={endorserName}
            onChange={e => setEndorserName(e.target.value)}
            placeholder="Your name to endorse..."
            className={styles.endorseInput}
            maxLength={40}
          />
        </div>
      </div>
      <div className={styles.skillsGrid}>
        {skills.map(skill => {
          const color = CATEGORY_COLORS[skill.category] || '#94a3b8';
          return (
            <div key={skill.id} className={styles.skillCard}>
              <div className={styles.skillTop}>
                <div>
                  <span className={styles.skillName}>{skill.name}</span>
                  <span className={styles.skillCat} style={{ '--cat-color': color }}>{skill.category}</span>
                </div>
                <button
                  className={styles.endorseBtn}
                  onClick={() => handleEndorse(skill)}
                  disabled={endorsingId === skill.id}
                  title={`Endorse ${skill.name}`}
                >
                  <ThumbsUp size={13} />
                  <span>{skill.endorsements}</span>
                </button>
              </div>
              <div className={styles.progressWrap}>
                <div
                  className={styles.progressBar}
                  style={{ '--progress': `${skill.level}%`, '--bar-color': color }}
                />
              </div>
              <span className={styles.levelLabel}>{skill.level}% proficiency</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
