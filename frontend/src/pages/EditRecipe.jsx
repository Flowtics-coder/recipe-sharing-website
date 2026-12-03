import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchRecipeById, updateRecipe } from '../api/recipeApi';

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
      const token = localStorage.getItem('token');
      await updateRecipe(
        id,
        {
          title: title.trim(),
          description: description.trim(),
          image: image.trim(),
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

  if (loading) return <p style={{ textAlign: 'center', marginTop: '32px' }}>Đang tải dữ liệu...</p>;

  return (
    <div style={{ maxWidth: '720px', margin: '32px auto', padding: '0 16px' }}>
      <h2>Chỉnh sửa công thức</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label>Tên món ăn *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>

        <div>
          <label>Mô tả ngắn *</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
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
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>

        <div>
          <label>Nguyên liệu *</label>
          {ingredients.map((item, index) => (
            <div key={index} style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <input
                type="text"
                value={item}
                onChange={(e) => handleListChange(setIngredients, ingredients, index, e.target.value)}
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

        <div>
          <label>Các bước thực hiện *</label>
          {steps.map((step, index) => (
            <div key={index} style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <textarea
                rows={2}
                value={step}
                onChange={(e) => handleListChange(setSteps, steps, index, e.target.value)}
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

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" disabled={saving} style={{ padding: '10px 16px', cursor: 'pointer' }}>
            {saving ? 'Đang cập nhật...' : 'Lưu thay đổi'}
          </button>
          <button type="button" onClick={() => navigate(`/recipes/${id}`)}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}