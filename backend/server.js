const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Middleware cơ bản
app.use(cors());
app.use(express.json());

// Kết nối MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Ket noi MongoDB thanh cong!'))
  .catch((err) => console.error('Loi ket noi MongoDB:', err));

// Route test server
app.get('/', (req, res) => {
  res.json({ message: 'API Recipe Sharing dang hoat dong!' });
});

// ==========================================
// KHU VỰC GẮN ROUTES CỦA 4 THÀNH VIÊN
// (Ai làm xong thì bỏ dấu // ở phần của mình)
// ==========================================

// 1. Đỗ (Auth & User)
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// 2. Phong (Recipe)
// app.use('/api/recipes', require('./routes/recipeRoutes'));

// 3. Dũng (Comment & Like)
// app.use('/api/comments', require('./routes/commentRoutes'));
app.use('/api', require('./routes/interactionRoutes'));
// 4. Quân (Search & Collection)
// app.use('/api/collections', require('./routes/collectionRoutes'));
// app.use('/api/search', require('./routes/searchRoutes'));

// Middleware xử lý lỗi tập trung
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server dang chay tai cong ${PORT}`));