import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchRecipeById, getAuthInfo, isValidImageUrl, updateRecipe } from '../api/recipeApi';
import './Recipe.css';

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [cookingTime, setCookingTime] = useState(30);
  const [category, setCategory] = useState('Món chính');
  const [ingredients, setIngredients] = useState(['']);
  const [steps, setSteps] = useState(['']);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const res = await fetchRecipeById(id);
        const data = res.data;
        setTitle(data.title || '');
        setDescription(data.description || '');
        setImage(data.image || '');
        setCookingTime(data.cookingTime || 30);
        setCategory(data.category || 'Món chính');
        setIngredients(data.ingredients?.length ? data.ingredients : ['']);
        setSteps(data.steps?.length ? data.steps : ['']);
      } catch (err) {
        setError(err.response?.data?.message || 'Không tìm thấy công thức để chỉnh sửa.');
      } finally {
        setLoading(false);
      }
    };
    loadRecipe();
  }, [id]);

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
      setError('Vui lòng nhập đầy đủ thông tin bắt buộc.');
      return;
    }

    try {
      setSaving(true);
      const { token } = getAuthInfo();
      await updateRecipe(
        id,
        {
          title: title.trim(),
          description: description.trim(),
          image: isValidImageUrl(image) ? image.trim() : '',
          cookingTime: Number(cookingTime) || 30,
          category,
          ingredients: cleanIngredients,
          steps: cleanSteps,
        },
        token
      );
      navigate(`/recipes/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Cập nhật công thức thất bại.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="recipe-status">Đang tải dữ liệu...</p>;

  return (
    <div className="recipe-page">
      <div className="recipe-card">
        <div className="recipe-header">
          <h2 className="recipe-title">Chỉnh sửa công thức</h2>
          <p className="recipe-subtitle">Cập nhật lại thông tin, nguyên liệu hoặc các bước chế biến.</p>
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
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mô tả ngắn *</label>
            <textarea
              rows={3}
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Đang cập nhật...' : 'Lưu thay đổi'}
            </button>
            <button type="button" className="btn-outline" onClick={() => navigate(`/recipes/${id}`)}>
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}