import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api';

const CommentSection = ({ recipeId }) => {
  const { user, token } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);

  // State phục vụ việc sửa bình luận
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [editRating, setEditRating] = useState(5);

  // 1. Lấy danh sách bình luận
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await axios.get(`${API_URL}/recipes/${recipeId}/comments`);
        setComments(res.data.data);
      } catch (error) {
        console.error('Lỗi tải bình luận:', error);
      }
    };
    if (recipeId) fetchComments();
  }, [recipeId]);

  // 2. Đăng bình luận mới
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setLoading(true);
      const res = await axios.post(
        `${API_URL}/recipes/${recipeId}/comments`,
        { content, rating },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComments([res.data.data, ...comments]);
      setContent('');
      setRating(5);
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể gửi bình luận');
    } finally {
      setLoading(false);
    }
  };

  // 3. Bắt đầu sửa bình luận
  const startEdit = (comment) => {
    setEditingId(comment._id);
    setEditContent(comment.content);
    setEditRating(comment.rating);
  };

  // 4. Lưu bình luận đã sửa
  const handleUpdate = async (commentId) => {
    if (!editContent.trim()) return;
    try {
      const res = await axios.put(
        `${API_URL}/comments/${commentId}`,
        { content: editContent, rating: editRating },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComments(
        comments.map((c) => (c._id === commentId ? res.data.data : c))
      );
      setEditingId(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Lỗi khi cập nhật bình luận');
    }
  };

  // 5. Xóa bình luận
  const handleDelete = async (commentId) => {
    if (!window.confirm('Bạn chắc chắn muốn xóa bình luận này?')) return;
    try {
      await axios.delete(`${API_URL}/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (error) {
      alert(error.response?.data?.message || 'Lỗi khi xóa bình luận');
    }
  };

  return (
    <div className="mt-8 border-t pt-6">
      <h3 className="text-xl font-bold mb-4">
        Đánh giá & Bình luận ({comments.length})
      </h3>

      {/* Form thêm bình luận */}
      {user ? (
        <form onSubmit={handleCreate} className="mb-6 bg-gray-50 p-4 rounded-lg">
          <div className="mb-3 flex items-center gap-3">
            <label className="font-medium">Đánh giá của bạn:</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="border rounded px-2 py-1 bg-white"
            >
              {[5, 4, 3, 2, 1].map((num) => (
                <option key={num} value={num}>
                  {num} ⭐
                </option>
              ))}
            </select>
          </div>

          <textarea
            rows="3"
            placeholder="Chia sẻ cảm nhận hoặc mẹo nấu món này..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-orange-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-orange-600 disabled:opacity-50"
          >
            {loading ? 'Đang gửi...' : 'Gửi bình luận'}
          </button>
        </form>
      ) : (
        <p className="mb-6 p-4 bg-yellow-50 text-yellow-800 rounded-lg">
          Vui lòng đăng nhập để bình luận và đánh giá công thức.
        </p>
      )}

      {/* Danh sách bình luận */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
        ) : (
          comments.map((comment) => {
            const isOwner = user && comment.user?._id === user._id;
            const isAdmin = user && user.role === 'admin';

            return (
              <div key={comment._id} className="border rounded-lg p-4 bg-white shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-semibold text-gray-800">
                      {comment.user?.name || 'Người dùng'}
                    </span>
                    <span className="ml-2 text-yellow-500 text-sm">
                      {'⭐'.repeat(comment.rating)}
                    </span>
                    <p className="text-xs text-gray-400">
                      {new Date(comment.createdAt).toLocaleString('vi-VN')}
                    </p>
                  </div>

                  {/* Nút Sửa / Xóa */}
                  {(isOwner || isAdmin) && editingId !== comment._id && (
                    <div className="flex gap-2 text-sm">
                      {isOwner && (
                        <button
                          onClick={() => startEdit(comment)}
                          className="text-blue-600 hover:underline"
                        >
                          Sửa
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(comment._id)}
                        className="text-red-600 hover:underline"
                      >
                        Xóa
                      </button>
                    </div>
                  )}
                </div>

                {/* Chế độ Sửa hoặc Hiển thị nội dung */}
                {editingId === comment._id ? (
                  <div className="mt-3">
                    <select
                      value={editRating}
                      onChange={(e) => setEditRating(Number(e.target.value))}
                      className="border rounded px-2 py-1 mb-2"
                    >
                      {[5, 4, 3, 2, 1].map((num) => (
                        <option key={num} value={num}>
                          {num} ⭐
                        </option>
                      ))}
                    </select>
                    <textarea
                      rows="2"
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full border rounded p-2"
                    />
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => handleUpdate(comment._id)}
                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Lưu
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="bg-gray-300 px-3 py-1 rounded text-sm"
                      >
                        Hủy
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-gray-700 whitespace-pre-line">
                    {comment.content}
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default CommentSection;// Giao dien binh luan cong thuc 
