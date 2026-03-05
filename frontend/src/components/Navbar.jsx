// components/Navbar.jsx
import { Sun, Moon, Edit3, Eye } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar({ theme, toggleTheme, isEditing, setIsEditing }) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <span className={styles.logoMark}>G</span>
        <span className={styles.logoText}>idy</span>
        <span className={styles.logoTag}>Profile</span>
      </div>
      <div className={styles.actions}>
        <button className={styles.iconBtn} onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          className={`${styles.editBtn} ${isEditing ? styles.editBtnActive : ''}`}
          onClick={() => setIsEditing(e => !e)}
        >
          {isEditing ? (
            <><Eye size={16} /> View Mode</>
          ) : (
            <><Edit3 size={16} /> Edit Profile</>
          )}
        </button>
      </div>
    </nav>
  );
}
