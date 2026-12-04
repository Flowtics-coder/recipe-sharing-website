import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useCollectionStore from '../store/collectionStore';

export default function SaveToCollectionButton({ recipeId }) {
  const { user } = useAuth();
  const { collections, fetchCollections, toggleRecipe } = useCollectionStore();
  const [selected, setSelected] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      fetchCollections();
    }
  }, [user, fetchCollections]);

  if (!user) return null;

  if (collections.length === 0) {
    return (
      <div style={{ margin: '12px 0' }}>
        <Link to="/collections" className="btn-outline" style={{ fontSize: '0.88rem', padding: '7px 14px' }}>
          + Tạo bộ sưu tập để lưu món
        </Link>
      </div>
    );
  }

  const activeId = selected || collections[0]?._id || '';
  const currentCol = collections.find((c) => c._id === activeId);
  const isSaved = currentCol?.recipes?.some((r) => (r?._id || r)?.toString() === recipeId?.toString());

  const handleSave = async () => {
    if (!activeId || saving) return;
    try {
      setSaving(true);
      await toggleRecipe(activeId, recipeId);
    } catch {
      alert('Không thể cập nhật bộ sưu tập');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', margin: '12px 0' }}>
      <select
        value={activeId}
        onChange={(e) => setSelected(e.target.value)}
        style={{
          width: 'auto',
          minWidth: 190,
          padding: '8px 12px',
          borderRadius: 10,
          border: '1px solid #d5cfc2',
          background: '#fff',
          font: 'inherit',
        }}
      >
        {collections.map((item) => (
          <option key={item._id} value={item._id}>
            {item.name}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        className={isSaved ? 'btn-outline' : 'btn-primary'}
        style={{ padding: '8px 16px', fontSize: '0.9rem' }}
      >
        {saving ? 'Đang lưu...' : isSaved ? '✓ Đã lưu (bấm để gỡ)' : '+ Lưu vào bộ sưu tập'}
      </button>
    </div>
  );
}