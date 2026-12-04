import { useState, useContext } from 'react';
import axios from 'axios';
// Giả sử nhóm dùng AuthContext theo yêu cầu đề bài
import { AuthContext } from '../context/AuthContext'; 

const LikeButton = ({ recipeId, initialLikes = [] }) => {
  const { user, token } = useContext(AuthContext);
  const [likes, setLikes] = useState(initialLikes);
  const [loading, setLoading] = useState(false);

  const isLiked = user ? likes.includes(user._id) : false;

  const handleToggleLike = async () => {
    if (!user) {
      alert('Vui lòng đăng nhập để thích công thức này!');
      return;
    }
    if (loading) return;

    try {
      setLoading(true);
      const res = await axios.post(
        `http://localhost:5000/api/recipes/${recipeId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLikes(res.data.likes);
    } catch (error) {
      console.error('Lỗi khi like:', error);
      alert(error.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggleLike}
      disabled={loading}
      className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition ${
        isLiked
          ? 'bg-red-500 text-white hover:bg-red-600'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      <span>{isLiked ? '❤️' : '🤍'}</span>
      <span>{isLiked ? 'Đã thích' : 'Thích'}</span>
      <span className="font-bold">({likes.length})</span>
    </button>
  );
};

export default LikeButton;