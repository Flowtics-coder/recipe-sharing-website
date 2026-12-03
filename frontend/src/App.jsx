import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import CreateRecipe from './pages/CreateRecipe';
import RecipeDetail from './pages/RecipeDetail';
import EditRecipe from './pages/EditRecipe';

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '12px 16px', borderBottom: '1px solid #ddd', display: 'flex', gap: '16px' }}>
        <Link to="/">Trang chủ</Link>
        <Link to="/recipes/create">+ Đăng công thức</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h2 style={{ textAlign: 'center', marginTop: '32px' }}>Trang chủ (Quân sẽ ghép vào đây)</h2>} />
        <Route path="/recipes/create" element={<CreateRecipe />} />
        <Route path="/recipes/edit/:id" element={<EditRecipe />} />
        <Route path="/recipes/:id" element={<RecipeDetail />} />
      </Routes>
    </BrowserRouter>
  );
}