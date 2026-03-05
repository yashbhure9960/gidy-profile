// hooks/useProfile.js
import { useState, useEffect, useCallback } from 'react';
import { profileAPI } from '../utils/api';

export function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      const res = await profileAPI.getProfile();
      setProfile(res.data.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const saveProfile = async (data) => {
    setSaving(true);
    try {
      const res = await profileAPI.updateProfile(data);
      setProfile(res.data.data);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setSaving(false);
    }
  };

  const saveSocials = async (social_links) => {
    setSaving(true);
    try {
      await profileAPI.updateSocials(social_links);
      await fetchProfile();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setSaving(false);
    }
  };

  const saveSkills = async (skills) => {
    setSaving(true);
    try {
      await profileAPI.updateSkills(skills);
      await fetchProfile();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setSaving(false);
    }
  };

  const saveTimeline = async (timeline) => {
    setSaving(true);
    try {
      await profileAPI.updateTimeline(timeline);
      await fetchProfile();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setSaving(false);
    }
  };

  const endorseSkill = async (skillId, name) => {
    try {
      const res = await profileAPI.endorseSkill(skillId, name);
      setProfile(prev => ({
        ...prev,
        skills: prev.skills.map(s => s.id === skillId ? res.data.data : s)
      }));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || err.message };
    }
  };

  return {
    profile, loading, error, saving,
    saveProfile, saveSocials, saveSkills, saveTimeline, endorseSkill,
    refetch: fetchProfile
  };
}
