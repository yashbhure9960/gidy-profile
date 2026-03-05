// utils/api.js
import axios from 'axios';

// On Render, frontend is served by the same backend server
// So we use relative URLs in production, and localhost in dev
const BASE_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const profileAPI = {
  getProfile: () => api.get('/profile'),
  updateProfile: (data) => api.put('/profile', data),
  updateSocials: (social_links) => api.put('/profile/socials', { social_links }),
  updateSkills: (skills) => api.put('/profile/skills', { skills }),
  updateTimeline: (timeline) => api.put('/profile/timeline', { timeline }),
  endorseSkill: (skillId, endorser_name) => api.post(`/skills/${skillId}/endorse`, { endorser_name }),
};

export default api;
