import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useCollectionStore from '../store/collectionStore';
import useTitle from '../useTitle.js';

export default function Collections() {
  useTitle('Bộ sưu tập');
  const {
    collections,
    loading,
    fetchCollections,
    addCollection,
    editCollection,
    removeCollection,
    toggleRecipe,
  } = useCollectionStore();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');

  useEffect(() => {
    fetchCollections();
  }, [fetchCollections]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await addCollection({ name: name.trim(), description: description.trim() });
      setName('');
      setDescription('');
    } catch {
      alert('Không thể tạo bộ sưu tập');
    }
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setEditName(item.name || '');
    setEditDesc(item.description || '');
  };

  const handleUpdate = async (id) => {
    if (!editName.trim()) return;
    try {
      await editCollection(id, { name: editName.trim(), description: editDesc.trim() });
      setEditingId(null);
    } catch {
      alert('Cập nhật thất bại');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn muốn xóa bộ sưu tập này?')) return;
    try {
      await removeCollection(id);
    } catch {
      alert('Xóa thất bại');
    }
  };

  const handleRemoveRecipe = async (collectionId, recipeId) => {
    try {
      await toggleRecipe(collectionId, recipeId);
    } catch {
      alert('Không thể gỡ công thức');
    }
  };

  return (
    <div style={{ maxWidth: 960, margin: '28px auto 64px', padding: '0 16px' }}>
      <h1 style={{ margin: '0 0 18px', color: '#0f2e24' }}>Bộ sưu tập của tôi</h1>

      <form
        onSubmit={handleAdd}
        style={{
          background: '#fff',
          border: '1px solid #e6e1d5',
          borderRadius: 16,
          padding: 20,
          marginBottom: 28,
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <input
          placeholder="Tên bộ sưu tập (VD: Món ngon cuối tuần)..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{
            flex: '1 1 220px',
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid #d5cfc2',
            font: 'inherit',
          }}
        />
        <input
          placeholder="Mô tả ngắn (tùy chọn)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            flex: '1 1 220px',
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid #d5cfc2',
            font: 'inherit',
          }}
        />
        <button type="submit" className="btn btn-primary btn-sm">
          + Tạo bộ sưu tập
        </button>
      </form>

      {loading && <p style={{ color: '#5b6d66' }}>Đang tải bộ sưu tập...</p>}

      {!loading && collections.length === 0 ? (
        <div
          style={{
            background: '#fff',
            border: '1px solid #e6e1d5',
            borderRadius: 16,
            padding: 36,
            textAlign: 'center',
            color: '#5b6d66',
          }}
        >
          Bạn chưa có bộ sưu tập nào. Hãy tạo một bộ sưu tập ở trên để lưu các món ăn yêu thích!
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {collections.map((item) => (
            <div
              key={item._id}
              style={{
                background: '#fff',
                border: '1px solid #e6e1d5',
                borderRadius: 16,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {editingId === item._id ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d5cfc2', font: 'inherit' }}
                  />
                  <input
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    placeholder="Mô tả..."
                    style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d5cfc2', font: 'inherit' }}
                  />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => handleUpdate(item._id)}>
                      Lưu
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditingId(null)}>
                      Hủy
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div>
                      <h3 style={{ margin: '0 0 4px', color: '#0f2e24' }}>{item.name}</h3>
                      {item.description && (
                        <p style={{ margin: 0, fontSize: '0.9rem', color: '#5b6d66' }}>{item.description}</p>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button type="button" className="link-btn" onClick={() => startEdit(item)}>
                        Sửa
                      </button>
                      <button type="button" className="link-btn danger" onClick={() => handleDelete(item._id)}>
                        Xóa
                      </button>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#92400e' }}>
                    {item.recipes?.length || 0} công thức đã lưu
                  </div>

                  {item.recipes?.length > 0 && (
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {item.recipes.map((recipe) => {
                        const rId = recipe?._id || recipe;
                        const rTitle = recipe?.title || 'Xem công thức';
                        return (
                          <li
                            key={rId}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              background: '#faf8f2',
                              border: '1px solid #ebe6d9',
                              borderRadius: 10,
                              padding: '8px 12px',
                              gap: 8,
                            }}
                          >
                            <Link to={`/recipes/${rId}`} style={{ color: '#1b4d3e', fontWeight: 500, textDecoration: 'none' }}>
                              🍲 {rTitle}
                            </Link>
                            <button
                              type="button"
                              className="link-btn danger"
                              onClick={() => handleRemoveRecipe(item._id, rId)}
                            >
                              Gỡ
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}