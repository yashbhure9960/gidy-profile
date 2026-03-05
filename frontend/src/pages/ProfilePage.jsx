// pages/ProfilePage.jsx
import { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import ProfileHero from '../components/ProfileHero.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import SkillsSection from '../components/SkillsSection.jsx';
import WorkTimeline from '../components/WorkTimeline.jsx';
import StatsBar from '../components/StatsBar.jsx';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';
import { useProfile } from '../hooks/useProfile.js';
import styles from './ProfilePage.module.css';

export default function ProfilePage({ theme, toggleTheme }) {
  const [isEditing, setIsEditing] = useState(false);
  const {
    profile, loading, error, saving,
    saveProfile, saveSocials, saveSkills, saveTimeline, endorseSkill
  } = useProfile();

  if (loading) return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} isEditing={false} setIsEditing={() => {}} />
      <LoadingSkeleton />
    </>
  );

  if (error) return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} isEditing={false} setIsEditing={() => {}} />
      <div className={styles.errorState}>
        <span>⚠️</span>
        <h2>Failed to load profile</h2>
        <p>{error}</p>
        <p className={styles.errorHint}>Make sure the backend server is running at <code>http://localhost:5000</code></p>
      </div>
    </>
  );

  return (
    <div className={styles.pageWrap}>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
      />
      <main className={styles.main}>
        <ProfileHero
          profile={profile}
          isEditing={isEditing}
          onSave={saveProfile}
          saving={saving}
        />

        <StatsBar profile={profile} />

        <div className={styles.grid}>
          {/* Left column */}
          <div className={styles.sidebar}>
            <SocialLinks
              links={profile.social_links}
              isEditing={isEditing}
              onSave={saveSocials}
              saving={saving}
            />
          </div>

          {/* Main content */}
          <div className={styles.content}>
            <SkillsSection
              skills={profile.skills}
              isEditing={isEditing}
              onSave={saveSkills}
              onEndorse={endorseSkill}
              saving={saving}
            />
            <div className={styles.spacer} />
            <WorkTimeline
              timeline={profile.work_timeline}
              isEditing={isEditing}
              onSave={saveTimeline}
              saving={saving}
            />
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>Built with ❤️ by Yash Bhure</span>
        <span className={styles.footerBrand}>Powered by <strong>Gidy</strong></span>
      </footer>
    </div>
  );
}
