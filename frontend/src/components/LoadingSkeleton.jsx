// components/LoadingSkeleton.jsx
import styles from './LoadingSkeleton.module.css';

export default function LoadingSkeleton() {
  return (
    <div className={styles.container}>
      <div className={styles.cover} />
      <div className={styles.heroRow}>
        <div className={`${styles.avatar} skeleton`} />
        <div className={styles.heroInfo}>
          <div className={`${styles.line} ${styles.wide} skeleton`} />
          <div className={`${styles.line} ${styles.mid} skeleton`} />
          <div className={`${styles.line} ${styles.narrow} skeleton`} />
        </div>
      </div>
      <div className={styles.grid}>
        {[...Array(3)].map((_, i) => (
          <div key={i} className={`${styles.card} skeleton`} />
        ))}
      </div>
    </div>
  );
}
