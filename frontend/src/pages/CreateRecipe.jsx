import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRecipe } from '../api/recipeApi';

// Tạm dùng để test độc lập khi chưa ghép phần Đăng nhập của Đỗ
// Thay bằng 1 _id có thật (24 ký tự hex) trong collection users trên MongoDB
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

  const handleAddField = (setter, list) => {
    setter([...list, '']);
  };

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

    // Lấy thông tin đăng nhập nếu Đỗ đã lưu trong localStorage
    let currentUser = null;
    try {
      currentUser = JSON.parse(localStorage.getItem('user'));
    } catch {
      currentUser = null;
    }
    const token = localStorage.getItem('token') || currentUser?.token;
    const authorId = currentUser?._id || currentUser?.id || TEST_AUTHOR_ID;

    try {
      setLoading(true);
      const res = await createRecipe(
        {
          title: title.trim(),
          description: description.trim(),
          image: image.trim(),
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
    <div style={{ maxWidth: '720px', margin: '32px auto', padding: '0 16px' }}>
      <h2>Đăng công thức mới</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label>Tên món ăn *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="VD: Phở bò tái chín"
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>

        <div>
          <label>Mô tả ngắn *</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Giới thiệu hương vị hoặc mẹo nhỏ cho món ăn..."
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <label>Thời gian nấu (phút)</label>
            <input
              type="number"
              min={1}
              value={cookingTime}
              onChange={(e) => setCookingTime(e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '4px' }}
            />
          </div>

          <div style={{ flex: 1 }}>
            <label>Danh mục</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '4px' }}
            >
              <option value="Món chính">Món chính</option>
              <option value="Món phụ">Món phụ</option>
              <option value="Món chay">Món chay</option>
              <option value="Tráng miệng">Tráng miệng</option>
              <option value="Đồ uống">Đồ uống</option>
            </select>
          </div>
        </div>

        <div>
          <label>Link ảnh món ăn (URL)</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://..."
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>

        {/* Input động: Nguyên liệu */}
        <div>
          <label>Nguyên liệu *</label>
          {ingredients.map((item, index) => (
            <div key={index} style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <input
                type="text"
                value={item}
                onChange={(e) => handleListChange(setIngredients, ingredients, index, e.target.value)}
                placeholder={`Nguyên liệu ${index + 1} (VD: 500g thịt bò)`}
                style={{ flex: 1, padding: '8px' }}
              />
              <button
                type="button"
                onClick={() => handleRemoveField(setIngredients, ingredients, index)}
                disabled={ingredients.length === 1}
              >
                Xóa
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => handleAddField(setIngredients, ingredients)}
            style={{ marginTop: '8px' }}
          >
            + Thêm nguyên liệu
          </button>
        </div>

        {/* Input động: Các bước làm */}
        <div>
          <label>Các bước thực hiện *</label>
          {steps.map((step, index) => (
            <div key={index} style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <textarea
                rows={2}
                value={step}
                onChange={(e) => handleListChange(setSteps, steps, index, e.target.value)}
                placeholder={`Bước ${index + 1}...`}
                style={{ flex: 1, padding: '8px' }}
              />
              <button
                type="button"
                onClick={() => handleRemoveField(setSteps, steps, index)}
                disabled={steps.length === 1}
              >
                Xóa
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => handleAddField(setSteps, steps)}
            style={{ marginTop: '8px' }}
          >
            + Thêm bước làm
          </button>
        </div>

        <button type="submit" disabled={loading} style={{ padding: '10px 16px', cursor: 'pointer' }}>
          {loading ? 'Đang lưu...' : 'Đăng công thức'}
        </button>
      </form>
    </div>
  );
}