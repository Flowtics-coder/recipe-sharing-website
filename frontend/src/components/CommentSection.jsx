import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const CommentSection = ({ recipeId }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [editRating, setEditRating] = useState(5);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await axios.get(`${API_URL}/recipes/${recipeId}/comments`);
        const list = res.data.data || res.data;
        setComments(Array.isArray(list) ? list : []);
      } catch (error) {
        console.error('Lỗi tải bình luận:', error);
      }
    };
    if (recipeId) fetchComments();
  }, [recipeId]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${API_URL}/recipes/${recipeId}/comments`,
        { content, rating },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const created = res.data.data || res.data;
      setComments([created, ...comments]);
      setContent('');
      setRating(5);
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể gửi bình luận');
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (comment) => {
    setEditingId(comment._id);
    setEditContent(comment.content);
    setEditRating(comment.rating || 5);
  };

  const handleUpdate = async (commentId) => {
    if (!editContent.trim()) return;
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(
        `${API_URL}/comments/${commentId}`,
        { content: editContent, rating: editRating },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const updated = res.data.data || res.data;
      setComments(comments.map((c) => (c._id === commentId ? updated : c)));
      setEditingId(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Lỗi khi cập nhật bình luận');
    }
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm('Bạn chắc chắn muốn xóa bình luận này?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (error) {
      alert(error.response?.data?.message || 'Lỗi khi xóa bình luận');
    }
  };
  const averageRating =
  comments.length === 0
    ? 0
    : (comments.reduce((acc, item) => acc + (item.rating || 0), 0) / comments.length).toFixed(1);
  console.log('current user:', user, 'comments:', comments);

  return (
    <div>
      <h3 style={{ margin: '0 0 16px', color: 'var(--herb-dark)', display: 'flex', alignItems: 'center', gap: '10px' }}>
  <span>Đánh giá & Bình luận ({comments.length})</span>
  {comments.length > 0 && (
    <span style={{ fontSize: '0.95rem', background: '#fff8e1', border: '1px solid #ffe082', padding: '2px 10px', borderRadius: '999px', color: '#b26a00' }}>
      ⭐ {averageRating} / 5
    </span>
  )}
     </h3>

      {user ? (
        <form
          onSubmit={handleCreate}
          style={{
            marginBottom: '24px',
            background: '#faf8f2',
            border: '1px solid var(--line)',
            padding: '16px',
            borderRadius: '12px',
          }}
        >
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontWeight: 600 }}>Đánh giá của bạn:</span>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              style={{ width: 'auto', padding: '6px 10px' }}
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
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: '10px',
              border: '1.5px solid #cfd1bf',
              font: 'inherit',
            }}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary btn-sm"
            style={{ marginTop: '10px' }}
          >
            {loading ? 'Đang gửi...' : 'Gửi bình luận'}
          </button>
        </form>
      ) : (
        <p className="alert" style={{ marginBottom: '20px' }}>
          Vui lòng đăng nhập để bình luận và đánh giá công thức.
        </p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {comments.length === 0 ? (
          <p className="muted">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
        ) : (
          comments.map((comment) => {
           const currentId = user?._id || user?.id;
           const commentUserId = comment.user?._id || comment.user;
           const isOwner = Boolean(currentId && commentUserId) && String(currentId) === String(commentUserId);
           const isAdmin = user && user.role === 'admin';
            return (
              <div
                key={comment._id}
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: '12px',
                  padding: '14px 16px',
                  background: '#fff',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <strong style={{ color: 'var(--herb-dark)' }}>
                      {comment.user?.name || 'Người dùng'}
                    </strong>
                    {comment.rating && (
                      <span style={{ marginLeft: '8px', fontSize: '0.9rem' }}>
                        {'⭐'.repeat(comment.rating)}
                      </span>
                    )}
                    <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                      {new Date(comment.createdAt).toLocaleString('vi-VN')}
                    </div>
                  </div>

                  {(isOwner || isAdmin) && editingId !== comment._id && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {isOwner && (
                        <button type="button" onClick={() => startEdit(comment)} className="link-btn">
                          Sửa
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(comment._id)}
                        className="link-btn danger"
                      >
                        Xóa
                      </button>
                    </div>
                  )}
                </div>

                {editingId === comment._id ? (
                  <div style={{ marginTop: '10px' }}>
                    <select
                      value={editRating}
                      onChange={(e) => setEditRating(Number(e.target.value))}
                      style={{ width: 'auto', padding: '4px 8px', marginBottom: '8px' }}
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
                      style={{
                        width: '100%',
                        padding: '8px 10px',
                        borderRadius: '8px',
                        border: '1.5px solid #cfd1bf',
                        font: 'inherit',
                      }}
                    />
                    <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={() => handleUpdate(comment._id)}
                        className="btn btn-primary btn-sm"
                      >
                        Lưu
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="btn btn-ghost btn-sm"
                      >
                        Hủy
                      </button>
                    </div>
                  </div>
                ) : (
                  <p style={{ margin: '10px 0 0', whiteSpace: 'pre-line' }}>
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

export default CommentSection;