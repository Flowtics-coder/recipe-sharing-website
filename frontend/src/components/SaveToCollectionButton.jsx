import { useEffect, useState } from 'react';
import {
  getCollections,
  toggleRecipe
} from '../api/collectionApi';

function SaveToCollectionButton({ recipeId }) {
  const [collections, setCollections] = useState([]);
  const [selected, setSelected] = useState('');

  useEffect(() => {
    getCollections()
      .then(res => setCollections(res.data))
      .catch(console.error);
  }, []);

  const handleSave = async () => {
    if (!selected) {
      alert('Hãy chọn bộ sưu tập');
      return;
    }

    try {
      await toggleRecipe(selected, recipeId);
      alert('Đã cập nhật bộ sưu tập!');
    } catch (error) {
      alert('Không thể lưu công thức');
    }
  };

  return (
    <div>
      <select
        className="form-control"
        value={selected}
        onChange={e => setSelected(e.target.value)}
      >
        <option value="">Chọn bộ sưu tập</option>

        {collections.map(item => (
          <option key={item._id} value={item._id}>
            {item.name}
          </option>
        ))}
      </select>

      <button className="btn btn-primary" onClick={handleSave}>
        Lưu vào bộ sưu tập
      </button>
    </div>
  );
}

export default SaveToCollectionButton;