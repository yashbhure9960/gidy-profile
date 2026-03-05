// components/StatsBar.jsx
import styles from './StatsBar.module.css';

export default function StatsBar({ profile }) {
  const totalEndorsements = profile.skills?.reduce((sum, s) => sum + s.endorsements, 0) || 0;
  const topSkill = profile.skills?.sort((a, b) => b.endorsements - a.endorsements)[0];
  const experience = profile.work_timeline?.length || 0;

  const stats = [
    { label: 'Skills', value: profile.skills?.length || 0, accent: false },
    { label: 'Endorsements', value: totalEndorsements, accent: true },
    { label: 'Companies', value: experience, accent: false },
    { label: 'Top Skill', value: topSkill?.name || '—', accent: false, isText: true },
  ];

  return (
    <div className={styles.statsBar}>
      {stats.map(s => (
        <div key={s.label} className={`${styles.statItem} ${s.accent ? styles.accent : ''}`}>
          <span className={styles.statValue}>{s.value}</span>
          <span className={styles.statLabel}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
