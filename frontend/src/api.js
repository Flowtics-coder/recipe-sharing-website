// Hàm gọi API dùng chung cho cả nhóm (dựa trên axios có sẵn trong package.json).
// Tự gắn token đăng nhập và ném lỗi có message của server.
// Cách dùng:  const data = await api.get('/recipes');   await api.post('/comments', { content });
import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

async function request(config) {
  try {
    const res = await client(config);
    return res.data;
  } catch (e) {
    if (!e.response) throw new Error('Không kết nối được máy chủ. Hãy kiểm tra server đã chạy chưa.');
    const err = new Error(e.response.data?.message || 'Có lỗi xảy ra, vui lòng thử lại');
    err.status = e.response.status;
    throw err;
  }
}

export const api = {
  get: (path) => request({ url: path }),
  post: (path, data = {}) => request({ method: 'post', url: path, data }),
  put: (path, data) => request({ method: 'put', url: path, data }),
  del: (path) => request({ method: 'delete', url: path }),
};
