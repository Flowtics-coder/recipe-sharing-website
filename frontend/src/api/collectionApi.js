
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const API = axios.create({ baseURL: API_BASE_URL });

// Tự động gửi token đăng nhập
API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Lấy danh sách bộ sưu tập
export const getCollections = () =>
  API.get('/collections');

// Tạo bộ sưu tập
export const createCollection = data =>
  API.post('/collections', data);

// Xem chi tiết bộ sưu tập
export const getCollection = id =>
  API.get(`/collections/${id}`);

// Cập nhật bộ sưu tập
export const updateCollection = (id, data) =>
  API.put(`/collections/${id}`, data);

// Xóa bộ sưu tập
export const deleteCollection = id =>
  API.delete(`/collections/${id}`);

// Thêm hoặc gỡ công thức
export const toggleRecipe = (id, recipeId) =>
  API.post(`/collections/${id}/recipes`, { recipeId });

// Tìm kiếm công thức
export const searchRecipes = params =>
  API.get('/search', { params });
