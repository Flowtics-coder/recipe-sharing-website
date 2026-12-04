import { useEffect, useState } from 'react';
import useCollectionStore from '../store/collectionStore';

function Collections() {
  const {
    collections,
    loading,
    fetchCollections,
    addCollection,
    removeCollection
  } = useCollectionStore();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchCollections();
  }, [fetchCollections]);

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      await addCollection({ name, description });
      setName('');
      setDescription('');
    } catch (error) {
      alert('Không thể tạo bộ sưu tập');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn muốn xóa bộ sưu tập này?')) return;

    try {
      await removeCollection(id);
    } catch (error) {
      alert('Xóa thất bại');
    }
  };

  return (
    <div className="container">
      <h2>Bộ sưu tập của tôi</h2>

      <form onSubmit={handleAdd} className="form-card">
        <input
          className="form-control"
          placeholder="Tên bộ sưu tập"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          className="form-control"
          placeholder="Mô tả"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <button className="btn btn-primary">
          Tạo bộ sưu tập
        </button>
      </form>

      {loading && <p>Đang tải...</p>}

      <div className="row">
        {collections.map(item => (
          <div className="col-md-4" key={item._id}>
            <div className="form-card">
              <h4>{item.name}</h4>
              <p>{item.description}</p>
              <p>{item.recipes?.length || 0} công thức</p>

              <button
                className="btn btn-danger"
                onClick={() => handleDelete(item._id)}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Collections;