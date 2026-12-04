import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { searchRecipes } from '../api/collectionApi';
import { isValidImageUrl } from '../api/recipeApi';
import { useAuth } from '../context/AuthContext.jsx';
import useTitle from '../useTitle.js';

const CATEGORIES = ['Tất cả', 'Món chính', 'Món phụ', 'Món chay', 'Tráng miệng', 'Đồ uống'];

export default function Home() {
  useTitle('');
  const { user } = useAuth();

  const [recipes, setRecipes] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError('');
        const params = { sort };
        if (keyword.trim()) params.keyword = keyword.trim();
        if (category !== 'Tất cả') params.category = category;

        const res = await searchRecipes(params);
        setRecipes(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        setError(err.response?.data?.message || 'Không tải được danh sách công thức.');
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [keyword, category, sort]);

  return (
    <div style={{ maxWidth: 1080, margin: '24px auto 64px', padding: '0 16px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <h1 style={{ margin: '0 0 6px', color: '#0f2e24' }}>Khám phá công thức</h1>
          <p style={{ margin: 0, color: '#5b6d66' }}>
            {user
              ? `Xin chào ${user.name}, hôm nay bạn muốn nấu món gì?`
              : 'Tìm kiếm và chia sẻ những món ăn ngon mỗi ngày cùng Góc Bếp.'}
          </p>
        </div>

        {user ? (
          <Link to="/recipes/create" className="btn btn-primary">
            + Đăng công thức
          </Link>
        ) : (
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/login" className="btn btn-primary btn-sm">Đăng nhập</Link>
            <Link to="/register" className="btn btn-ghost btn-sm">Đăng ký</Link>
          </div>
        )}
      </div>

      {/* Thanh tìm kiếm & lọc */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          background: '#fff',
          border: '1px solid #e6e1d5',
          borderRadius: 14,
          padding: 16,
          marginBottom: 24,
        }}
      >
        <input
          type="text"
          placeholder="Tìm theo tên món hoặc nguyên liệu..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{
            flex: '1 1 240px',
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid #d5cfc2',
            font: 'inherit',
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            width: 'auto',
            minWidth: 150,
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid #d5cfc2',
            font: 'inherit',
            background: '#fff',
          }}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{
            width: 'auto',
            minWidth: 130,
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid #d5cfc2',
            font: 'inherit',
            background: '#fff',
          }}
        >
          <option value="newest">Mới nhất</option>
          <option value="oldest">Cũ nhất</option>
        </select>
      </div>

      {error && <div className="alert error" style={{ marginBottom: 20 }}>{error}</div>}

      {loading ? (
        <p style={{ textAlign: 'center', color: '#5b6d66', padding: 32 }}>Đang tải công thức...</p>
      ) : recipes.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: 40,
            background: '#fff',
            borderRadius: 16,
            border: '1px solid #e6e1d5',
            color: '#5b6d66',
          }}
        >
          Không tìm thấy công thức nào phù hợp.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: 20,
          }}
        >
          {recipes.map((recipe) => (
            <Link
              key={recipe._id}
              to={`/recipes/${recipe._id}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                background: '#fff',
                border: '1px solid #e6e1d5',
                borderRadius: 16,
                overflow: 'hidden',
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              {isValidImageUrl(recipe.image) ? (
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  style={{ width: '100%', height: 185, objectFit: 'cover', display: 'block' }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: 185,
                    background: 'linear-gradient(135deg, #f4efe3, #e6efe9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem',
                  }}
                >
                  🍲
                </div>
              )}

              <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <span
                  style={{
                    alignSelf: 'flex-start',
                    background: '#fef3c7',
                    color: '#92400e',
                    padding: '4px 12px',
                    borderRadius: 999,
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  {recipe.category || 'Món chính'}
                </span>

                <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#0f2e24' }}>{recipe.title}</h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: '0.92rem',
                    color: '#5b6d66',
                    lineHeight: 1.5,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {recipe.description}
                </p>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 12,
                    borderTop: '1px solid #f0ece2',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.85rem',
                    color: '#5b6d66',
                  }}
                >
                  <span>⏱ {recipe.cookingTime || 30} phút</span>
                  <span>👨‍🍳 {recipe.author?.name || 'Thành viên'}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}