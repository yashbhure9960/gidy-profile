// components/WorkTimeline.jsx
import { useState } from 'react';
import { Briefcase, Plus, Trash2, Save, Calendar } from 'lucide-react';
import styles from './WorkTimeline.module.css';

export default function WorkTimeline({ timeline = [], isEditing, onSave, saving }) {
  const [editTimeline, setEditTimeline] = useState(timeline.map(t => ({ ...t })));
  const [expandedId, setExpandedId] = useState(null);

  const addEntry = () => {
    setEditTimeline(prev => [...prev, {
      company: '', role: '', start_date: '', end_date: '',
      description: '', is_current: false
    }]);
  };

  const removeEntry = (idx) => setEditTimeline(prev => prev.filter((_, i) => i !== idx));
  const updateEntry = (idx, field, value) => {
    setEditTimeline(prev => prev.map((t, i) => i === idx ? { ...t, [field]: value } : t));
  };

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const [year, month] = dateStr.split('-');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${months[parseInt(month) - 1]} ${year}`;
  }

  function calcDuration(start, end) {
    const s = new Date(start + '-01');
    const e = end ? new Date(end + '-01') : new Date();
    const months = (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth());
    const years = Math.floor(months / 12);
    const rem = months % 12;
    if (years && rem) return `${years}y ${rem}m`;
    if (years) return `${years} yr${years > 1 ? 's' : ''}`;
    return `${months} mo`;
  }

  if (isEditing) {
    return (
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Work Timeline</h3>
          <button className={styles.addBtn} onClick={addEntry}><Plus size={14} /> Add Entry</button>
        </div>
        <div className={styles.editList}>
          {editTimeline.map((entry, idx) => (
            <div key={idx} className={styles.editEntry}>
              <div className={styles.editRow}>
                <input value={entry.company} onChange={e => updateEntry(idx, 'company', e.target.value)} placeholder="Company" className={styles.editInput} />
                <input value={entry.role} onChange={e => updateEntry(idx, 'role', e.target.value)} placeholder="Role / Title" className={styles.editInput} />
              </div>
              <div className={styles.editRow}>
                <div className={styles.editField}>
                  <label>Start Date</label>
                  <input type="month" value={entry.start_date} onChange={e => updateEntry(idx, 'start_date', e.target.value)} className={styles.editInput} />
                </div>
                <div className={styles.editField}>
                  <label>End Date</label>
                  <input type="month" value={entry.end_date || ''} onChange={e => updateEntry(idx, 'end_date', e.target.value)} className={styles.editInput} disabled={entry.is_current} />
                </div>
                <label className={styles.currentCheck}>
                  <input type="checkbox" checked={!!entry.is_current} onChange={e => updateEntry(idx, 'is_current', e.target.checked)} />
                  Current
                </label>
              </div>
              <textarea
                value={entry.description}
                onChange={e => updateEntry(idx, 'description', e.target.value)}
                placeholder="Brief description..."
                rows={2}
                className={styles.editTextarea}
              />
              <button className={styles.removeBtn} onClick={() => removeEntry(idx)}>
                <Trash2 size={13} /> Remove
              </button>
            </div>
          ))}
        </div>
        <button className={styles.saveBtn} onClick={() => onSave(editTimeline)} disabled={saving}>
          <Save size={14} /> {saving ? 'Saving...' : 'Save Timeline'}
        </button>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>Work Timeline</h3>
      <div className={styles.timeline}>
        {timeline.map((entry, idx) => (
          <div
            key={entry.id}
            className={`${styles.timelineItem} ${idx === 0 ? styles.first : ''}`}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className={styles.timelineDot}>
              <Briefcase size={12} />
            </div>
            <div
              className={`${styles.timelineContent} ${expandedId === entry.id ? styles.expanded : ''}`}
              onClick={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
            >
              <div className={styles.timelineTop}>
                <div>
                  <span className={styles.timelineRole}>{entry.role}</span>
                  {entry.is_current && <span className={styles.currentBadge}>Current</span>}
                  <span className={styles.timelineCompany}>{entry.company}</span>
                </div>
                <div className={styles.timelineDateGroup}>
                  <span className={styles.timelineDate}>
                    <Calendar size={12} />
                    {formatDate(entry.start_date)} — {entry.is_current ? 'Present' : formatDate(entry.end_date)}
                  </span>
                  <span className={styles.duration}>{calcDuration(entry.start_date, entry.end_date)}</span>
                </div>
              </div>
              {(expandedId === entry.id || idx === 0) && entry.description && (
                <p className={styles.timelineDesc}>{entry.description}</p>
              )}
            </div>
          </div>
        ))}
        {timeline.length === 0 && <p className={styles.empty}>No work history yet.</p>}
      </div>
    </div>
  );
}
