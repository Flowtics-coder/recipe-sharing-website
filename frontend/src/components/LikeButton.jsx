import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const LikeButton = ({ recipeId, initialLikes = [] }) => {
  const { user } = useAuth();
  const [likes, setLikes] = useState(initialLikes);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLikes(initialLikes);
  }, [initialLikes]);

  const userId = user?._id || user?.id;
  const isLiked = userId
    ? likes.some((item) => (item?._id || item)?.toString() === userId.toString())
    : false;

  const handleToggleLike = async () => {
    if (!user) {
      alert('Vui lòng đăng nhập để thích công thức này!');
      return;
    }
    if (loading) return;

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${API_BASE_URL}/recipes/${recipeId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLikes(res.data.likes || res.data.data?.likes || []);
    } catch (error) {
      console.error('Lỗi khi like:', error);
      alert(error.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggleLike}
      disabled={loading}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 18px',
        borderRadius: '999px',
        border: isLiked ? '1.5px solid #d9482b' : '1.5px solid #e6e2d3',
        background: isLiked ? '#fdecea' : '#fff',
        color: isLiked ? '#d9482b' : '#26302b',
        fontWeight: 600,
        cursor: loading ? 'not-allowed' : 'pointer',
      }}
    >
      <span>{isLiked ? '❤️' : '🤍'}</span>
      <span>{isLiked ? 'Đã thích' : 'Thích'}</span>
      <span>({likes.length})</span>
    </button>
  );
};

export default LikeButton;