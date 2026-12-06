import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const API_URL = `${API_BASE_URL}/recipes`;
const JWT_REGEX = /^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

const decodeJwtPayload = (token) => {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
};

export const getAuthInfo = () => {
  let token = '';
  let userId = '';
  let role = '';

  const storages = [window.localStorage, window.sessionStorage];

  for (const storage of storages) {
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      const raw = storage.getItem(key);
      if (!raw) continue;

      if (!token && JWT_REGEX.test(raw.trim())) {
        token = raw.trim();
        continue;
      }

      if (raw.startsWith('{')) {
        try {
          const parsed = JSON.parse(raw);
          const candidateToken = parsed?.token || parsed?.accessToken;
          if (!token && typeof candidateToken === 'string' && JWT_REGEX.test(candidateToken)) {
            token = candidateToken;
          }

          const userObj = parsed?.user && typeof parsed.user === 'object' ? parsed.user : parsed;
          const candidateId = userObj?._id || userObj?.id;
          if (!userId && typeof candidateId === 'string' && candidateId.length >= 12) {
            userId = candidateId;
          }
          if (!role && typeof userObj?.role === 'string') {
            role = userObj.role;
          }
        } catch {
          // bỏ qua key không phải JSON
        }
      }
    }
  }

  if (token) {
    const payload = decodeJwtPayload(token);
    if (!userId) {
      userId = payload?._id || payload?.id || payload?.userId || payload?.sub || '';
    }
    if (!role && typeof payload?.role === 'string') {
      role = payload.role;
    }
  }

  return { token, userId, role };
};

export const isValidImageUrl = (url) => /^https?:\/\//i.test((url || '').trim());

export const fetchRecipes = () => axios.get(API_URL);
export const fetchRecipeById = (id) => axios.get(`${API_URL}/${id}`);
export const createRecipe = (data, token) =>
  axios.post(API_URL, data, token ? { headers: { Authorization: `Bearer ${token}` } } : {});
export const updateRecipe = (id, data, token) =>
  axios.put(`${API_URL}/${id}`, data, token ? { headers: { Authorization: `Bearer ${token}` } } : {});
export const deleteRecipe = (id, token) =>
  axios.delete(`${API_URL}/${id}`, token ? { headers: { Authorization: `Bearer ${token}` } } : {});