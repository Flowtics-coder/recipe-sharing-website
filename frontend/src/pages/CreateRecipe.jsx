import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRecipe, getAuthInfo, isValidImageUrl } from '../api/recipeApi';
import './Recipe.css';

const TEST_AUTHOR_ID = '65f000000000000000000001';

export default function CreateRecipe() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [cookingTime, setCookingTime] = useState(30);
  const [category, setCategory] = useState('Món chính');
  const [ingredients, setIngredients] = useState(['']);
  const [steps, setSteps] = useState(['']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleListChange = (setter, list, index, value) => {
    const updated = [...list];
    updated[index] = value;
    setter(updated);
  };

  const handleAddField = (setter, list) => setter([...list, '']);

  const handleRemoveField = (setter, list, index) => {
    if (list.length === 1) return;
    setter(list.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const cleanIngredients = ingredients.map((i) => i.trim()).filter(Boolean);
    const cleanSteps = steps.map((s) => s.trim()).filter(Boolean);

    if (!title.trim() || !description.trim() || !cleanIngredients.length || !cleanSteps.length) {
      setError('Vui lòng nhập đầy đủ tên món, mô tả, ít nhất 1 nguyên liệu và 1 bước làm.');
      return;
    }

    const { token, userId } = getAuthInfo();
    const authorId = userId || TEST_AUTHOR_ID;

    try {
      setLoading(true);
      const res = await createRecipe(
        {
          title: title.trim(),
          description: description.trim(),
          image: isValidImageUrl(image) ? image.trim() : '',
          cookingTime: Number(cookingTime) || 30,
          category,
          ingredients: cleanIngredients,
          steps: cleanSteps,
          author: authorId,
        },
        token
      );
      navigate(`/recipes/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Có lỗi xảy ra khi đăng công thức.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recipe-page">
      <div className="recipe-card">
        <div className="recipe-header">
          <h2 className="recipe-title">Đăng công thức mới</h2>
          <p className="recipe-subtitle">Chia sẻ bí quyết nấu ăn của bạn với cộng đồng Góc Bếp.</p>
        </div>

        {error && <div className="recipe-alert">{error}</div>}

        <form onSubmit={handleSubmit} className="recipe-form">
          <div className="form-group">
            <label className="form-label">Tên món ăn *</label>
            <input
              type="text"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: Phở bò tái chín"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mô tả ngắn *</label>
            <textarea
              rows={3}
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Giới thiệu hương vị hoặc mẹo nhỏ cho món ăn..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Thời gian nấu (phút)</label>
              <input
                type="number"
                min={1}
                className="form-input"
                value={cookingTime}
                onChange={(e) => setCookingTime(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Danh mục</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Món chính">Món chính</option>
                <option value="Món phụ">Món phụ</option>
                <option value="Món chay">Món chay</option>
                <option value="Tráng miệng">Tráng miệng</option>
                <option value="Đồ uống">Đồ uống</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Link ảnh món ăn (URL - tùy chọn)</label>
            <input
              type="text"
              className="form-input"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://... (bỏ trống nếu chưa có ảnh)"
            />
            {isValidImageUrl(image) && (
              <img
                key={image.trim()}
                src={image.trim()}
                alt="Xem trước món ăn"
                className="image-preview"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Nguyên liệu *</label>
            <div className="dynamic-list">
              {ingredients.map((item, index) => (
                <div key={index} className="dynamic-row">
                  <input
                    type="text"
                    className="form-input"
                    value={item}
                    onChange={(e) => handleListChange(setIngredients, ingredients, index, e.target.value)}
                    placeholder={`Nguyên liệu ${index + 1} (VD: 500g thịt bò)`}
                  />
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => handleRemoveField(setIngredients, ingredients, index)}
                    disabled={ingredients.length === 1}
                  >
                    Xóa
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="btn-add"
                onClick={() => handleAddField(setIngredients, ingredients)}
              >
                + Thêm nguyên liệu
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Các bước thực hiện *</label>
            <div className="dynamic-list">
              {steps.map((step, index) => (
                <div key={index} className="dynamic-row">
                  <span className="step-badge">{index + 1}</span>
                  <textarea
                    rows={2}
                    className="form-textarea"
                    value={step}
                    onChange={(e) => handleListChange(setSteps, steps, index, e.target.value)}
                    placeholder={`Mô tả bước ${index + 1}...`}
                  />
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => handleRemoveField(setSteps, steps, index)}
                    disabled={steps.length === 1}
                  >
                    Xóa
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="btn-add"
                onClick={() => handleAddField(setSteps, steps)}
              >
                + Thêm bước làm
              </button>
            </div>
          </div>

          <div className="btn-row">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Đang lưu...' : 'Đăng công thức'}
            </button>
            <button type="button" className="btn-outline" onClick={() => navigate('/')}>
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}