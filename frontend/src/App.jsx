
import { useEffect, useMemo, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminLayout from "./components/AdminLayout.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";
import NotFound from "./pages/NotFound.jsx";
import CreateRecipe from "./pages/CreateRecipe.jsx";
import RecipeDetail from "./pages/RecipeDetail.jsx";
import EditRecipe from "./pages/EditRecipe.jsx";

const SAMPLE_RECIPES = [
  {
    id: 1,
    title: "Gà xào sả ớt",
    category: "mon-xao",
    categoryLabel: "Món xào",
    cookTime: "25 phút",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80"
  },
  {
    id: 2,
    title: "Canh chua cá lóc",
    category: "mon-canh",
    categoryLabel: "Món canh",
    cookTime: "40 phút",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80"
  },
  {
    id: 3,
    title: "Thịt kho tàu trứng vịt",
    category: "mon-kho",
    categoryLabel: "Món kho",
    cookTime: "60 phút",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80"
  },
  {
    id: 4,
    title: "Bò lúc lắc khoai tây",
    category: "mon-xao",
    categoryLabel: "Món xào",
    cookTime: "30 phút",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80"
  }
];

const CATEGORIES = [
  { value: "all", label: "Tất cả" },
  { value: "mon-xao", label: "Món xào" },
  { value: "mon-canh", label: "Món canh" },
  { value: "mon-kho", label: "Món kho" }
];

function SearchCollection() {
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [collections, setCollections] = useState(() => {
    try {
      const saved = localStorage.getItem("recipeCollections");
      return saved
        ? JSON.parse(saved)
        : [{ id: 1, name: "Món ngon cuối tuần", recipeIds: [1] }];
    } catch {
      return [{ id: 1, name: "Món ngon cuối tuần", recipeIds: [1] }];
    }
  });

  const [selectedCollectionId, setSelectedCollectionId] = useState(1);
  const [newCollectionName, setNewCollectionName] = useState("");

  useEffect(() => {
    localStorage.setItem("recipeCollections", JSON.stringify(collections));
  }, [collections]);

  const filteredRecipes = useMemo(() => {
    return SAMPLE_RECIPES.filter((item) => {
      const matchName = item.title
        .toLowerCase()
        .includes(keyword.trim().toLowerCase());

      const matchCat =
        selectedCategory === "all" ||
        item.category === selectedCategory;

      return matchName && matchCat;
    });
  }, [keyword, selectedCategory]);

  const currentCollection =
    collections.find((c) => c.id === selectedCollectionId) ||
    collections[0] ||
    null;

  function handleAddCollection(e) {
    e.preventDefault();

    if (!newCollectionName.trim()) return;

    const created = {
      id: Date.now(),
      name: newCollectionName.trim(),
      recipeIds: []
    };

    setCollections((prev) => [...prev, created]);
    setSelectedCollectionId(created.id);
    setNewCollectionName("");
  }

  function handleToggleRecipeInCollection(recipeId) {
    if (!currentCollection) return;

    setCollections((prev) =>
      prev.map((col) => {
        if (col.id !== currentCollection.id) return col;

        const exists = col.recipeIds.includes(recipeId);

        return {
          ...col,
          recipeIds: exists
            ? col.recipeIds.filter((id) => id !== recipeId)
            : [...col.recipeIds, recipeId]
        };
      })
    );
  }

  return (
    <div
      style={{
        maxWidth: 1080,
        margin: "0 auto",
        padding: 24,
        fontFamily: "sans-serif"
      }}
    >
      <h1>Tìm kiếm & Bộ sưu tập món ăn</h1>

      <div
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          marginBottom: 20
        }}
      >
        <input
          type="text"
          placeholder="Nhập tên món ăn cần tìm..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ padding: 8, minWidth: 220 }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: 8 }}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <form
        onSubmit={handleAddCollection}
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 20
        }}
      >
        <input
          type="text"
          placeholder="Tên bộ sưu tập mới..."
          value={newCollectionName}
          onChange={(e) => setNewCollectionName(e.target.value)}
          style={{ padding: 8, minWidth: 220 }}
        />

        <button type="submit" style={{ padding: "8px 14px", cursor: "pointer" }}>
          + Tạo bộ sưu tập
        </button>

        {collections.length > 0 && (
          <select
            value={currentCollection?.id || ""}
            onChange={(e) =>
              setSelectedCollectionId(Number(e.target.value))
            }
            style={{ padding: 8 }}
          >
            {collections.map((col) => (
              <option key={col.id} value={col.id}>
                Bộ sưu tập: {col.name} ({col.recipeIds.length} món)
              </option>
            ))}
          </select>
        )}
      </form>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
          gap: 16
        }}
      >
        {filteredRecipes.map((recipe) => {
          const isSaved =
            currentCollection?.recipeIds.includes(recipe.id) || false;

          return (
            <div
              key={recipe.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 10,
                overflow: "hidden",
                paddingBottom: 12
              }}
            >
              <img
                src={recipe.image}
                alt={recipe.title}
                style={{
                  width: "100%",
                  height: 150,
                  objectFit: "cover",
                  display: "block"
                }}
              />

              <div style={{ padding: "10px 12px" }}>
                <div style={{ fontSize: 12, color: "#666" }}>
                  {recipe.categoryLabel} • {recipe.cookTime}
                </div>

                <h3 style={{ margin: "4px 0 10px" }}>
                  {recipe.title}
                </h3>

                <button
                  type="button"
                  onClick={() =>
                    handleToggleRecipeInCollection(recipe.id)
                  }
                  style={{
                    width: "100%",
                    padding: "7px 10px",
                    cursor: "pointer"
                  }}
                >
                  {isSaved
                    ? "✓ Đã lưu (bấm để gỡ)"
                    : "+ Lưu vào bộ sưu tập"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/search" element={<SearchCollection />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/recipes/create"
            element={
              <ProtectedRoute>
                <CreateRecipe />
              </ProtectedRoute>
            }
          />

          <Route
            path="/recipes/edit/:id"
            element={
              <ProtectedRoute>
                <EditRecipe />
              </ProtectedRoute>
            }
          />

          <Route path="/recipes/:id" element={<RecipeDetail />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="users" replace />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
