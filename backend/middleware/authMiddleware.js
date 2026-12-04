const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

// errorHandler của nhóm lấy mã lỗi từ res.statusCode,
// nên ở mọi nơi ta làm theo mẫu:  res.status(401); throw new Error('...');

// Bắt buộc đăng nhập: đọc token ở header "Authorization: Bearer <token>".
// Các thành viên khác dùng lại:  router.post('/', protect, ctrl.create)
// Sau khi qua protect, người đang đăng nhập nằm ở req.user
const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    res.status(401);
    throw new Error('Bạn cần đăng nhập');
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    res.status(401);
    throw new Error('Phiên đăng nhập không hợp lệ hoặc đã hết hạn');
  }

  const user = await User.findById(payload.id);
  if (!user) {
    res.status(401);
    throw new Error('Tài khoản không còn tồn tại');
  }
  req.user = user;
  next();
});

// Phân quyền theo vai trò, luôn đặt SAU protect:  router.delete('/:id', protect, requireRole('admin'), ctrl.remove)
const requireRole = (...roles) => (req, res, next) => {
  if (roles.includes(req.user.role)) return next();
  res.status(403);
  next(new Error('Bạn không có quyền thực hiện'));
};

module.exports = { protect, requireRole };
