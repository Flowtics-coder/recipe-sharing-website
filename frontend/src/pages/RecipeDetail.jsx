import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteRecipe, fetchRecipeById, getAuthInfo, isValidImageUrl } from '../api/recipeApi';
import './Recipe.css';
import LikeButton from '../components/LikeButton';
import CommentSection from '../components/CommentSection';
import SaveToCollectionButton from '../components/SaveTocollectionButton';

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
      const { token } = getAuthInfo();
      await deleteRecipe(id, token);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Xóa công thức thất bại.');
    }
  };

  if (loading) return <p className="recipe-status">Đang tải công thức...</p>;
  if (error) return <div className="recipe-page"><div className="recipe-alert">{error}</div></div>;
  if (!recipe) return null;

  const { userId, role } = getAuthInfo();
  const authorId = recipe.author?._id || recipe.author;
  const canEdit = !userId || userId === authorId || role === 'admin';

  return (
    <div className="recipe-page">
      <div className="recipe-card">
        <h1 className="recipe-title">{recipe.title}</h1>
        <SaveToCollectionButton recipeId={recipe._id} />

        <div className="recipe-meta">
          <span className="meta-pill meta-pill--accent">{recipe.category}</span>
          <span className="meta-pill">⏱ {recipe.cookingTime} phút</span>
          <span className="meta-pill">👨‍🍳 {recipe.author?.name || 'Thành viên'}</span>
        </div>

        {canEdit && (
          <div className="btn-row" style={{ marginBottom: '24px' }}>
            <Link to={`/recipes/edit/${recipe._id}`} className="btn-outline">
              Chỉnh sửa
            </Link>
            <button type="button" onClick={handleDelete} className="btn-danger">
              Xóa công thức
            </button>
          </div>
        )}

        {isValidImageUrl(recipe.image) && (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="recipe-hero-img"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        )}

        <p className="recipe-desc">{recipe.description}</p>

        <section className="recipe-section">
          <h3 className="recipe-section-title">Nguyên liệu</h3>
          <ul className="ingredient-list">
            {recipe.ingredients?.map((item, idx) => (
              <li key={idx} className="ingredient-item">
                • {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="recipe-section">
          <h3 className="recipe-section-title">Các bước thực hiện</h3>
          <ol className="step-list">
            {recipe.steps?.map((step, idx) => (
              <li key={idx} className="step-item">
                <span className="step-badge">{idx + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #efeae0' }}>
          <div style={{ marginBottom: '20px' }}>
            <LikeButton recipeId={id} initialLikes={recipe.likes || []} />
          </div>
          <CommentSection recipeId={id} />
        </div>
      </div>
    </div>
  );
}