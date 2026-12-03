import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteRecipe, fetchRecipeById } from '../api/recipeApi';

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const res = await fetchRecipeById(id);
        setRecipe(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Không tải được công thức.');
      } finally {
        setLoading(false);
      }
    };
    loadRecipe();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Bạn có chắc muốn xóa công thức này không?')) return;

    try {
      const token = localStorage.getItem('token');
      await deleteRecipe(id, token);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Xóa công thức thất bại.');
    }
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '32px' }}>Đang tải công thức...</p>;
  if (error) return <p style={{ color: 'red', textAlign: 'center', marginTop: '32px' }}>{error}</p>;
  if (!recipe) return null;

  // Kiểm tra quyền chủ bài viết (tạm mở nút Sửa/Xóa khi chưa có user để bạn tự test)
  let currentUser = null;
  try {
    currentUser = JSON.parse(localStorage.getItem('user'));
  } catch {
    currentUser = null;
  }
  const currentUserId = currentUser?._id || currentUser?.id;
  const authorId = recipe.author?._id || recipe.author;
  const canEdit = !currentUserId || currentUserId === authorId;

  return (
    <div style={{ maxWidth: '800px', margin: '32px auto', padding: '0 16px' }}>
      <h1>{recipe.title}</h1>
      <p style={{ color: '#555' }}>
        Danh mục: <strong>{recipe.category}</strong> | Thời gian: <strong>{recipe.cookingTime} phút</strong> | Tác giả:{' '}
        <strong>{recipe.author?.name || 'Thành viên'}</strong>
      </p>

      {canEdit && (
        <div style={{ display: 'flex', gap: '12px', margin: '16px 0' }}>
          <Link to={`/recipes/edit/${recipe._id}`}>
            <button type="button">Chỉnh sửa</button>
          </Link>
          <button type="button" onClick={handleDelete} style={{ color: 'red' }}>
            Xóa công thức
          </button>
        </div>
      )}

      {recipe.image && (
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', borderRadius: '8px', marginBottom: '16px' }}
        />
      )}

      <p>{recipe.description}</p>

      <h3>Nguyên liệu</h3>
      <ul>
        {recipe.ingredients?.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>

      <h3>Các bước thực hiện</h3>
      <ol>
        {recipe.steps?.map((step, idx) => (
          <li key={idx} style={{ marginBottom: '8px' }}>
            {step}
          </li>
        ))}
      </ol>

      <hr style={{ margin: '32px 0' }} />

      {/* Khu vực dành sẵn cho Dũng (Module C) nhúng nút Like & Bình luận */}
      <div id="interaction-section">
        <p style={{ color: '#888' }}>Khu vực Thả tim & Bình luận (Module C)</p>
      </div>
    </div>
  );
}