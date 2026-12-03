const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const signToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

// Chỉ trả những thông tin cần thiết, không bao giờ trả mật khẩu
const publicUser = (u) => ({
  id: String(u._id),
  name: u.name,
  email: u.email,
  role: u.role,
  avatar: u.avatar,
});

const isText = (v) => typeof v === 'string' && v.trim() !== '';
const EMAIL_RE = /^\S+@\S+\.\S+$/;

// Báo lỗi theo mẫu của nhóm: đặt mã trạng thái rồi throw, errorHandler sẽ trả JSON { message }
const fail = (res, status, message) => {
  res.status(status);
  throw new Error(message);
};

// POST /api/auth/register  (201)
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!isText(name) || !isText(email) || !isText(password)) fail(res, 400, 'Vui lòng nhập đủ tên, email và mật khẩu');
  if (name.trim().length > 50) fail(res, 400, 'Tên tối đa 50 ký tự');
  if (!EMAIL_RE.test(email.trim())) fail(res, 400, 'Email không hợp lệ');
  if (password.length < 6) fail(res, 400, 'Mật khẩu tối thiểu 6 ký tự');
  if (await User.exists({ email: email.toLowerCase().trim() })) fail(res, 409, 'Email này đã được đăng ký');

  // Không nhận "role" từ client: người đăng ký luôn là user thường
  const user = await User.create({ name, email, password });
  res.status(201).json({ token: signToken(user), user: publicUser(user) });
});

// POST /api/auth/login  (200)
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (!isText(email) || !isText(password)) fail(res, 400, 'Vui lòng nhập email và mật khẩu');
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user || !(await user.comparePassword(password))) fail(res, 401, 'Email hoặc mật khẩu không đúng');
  res.json({ token: signToken(user), user: publicUser(user) });
});

// GET /api/auth/me : thông tin người đang đăng nhập (client dùng khi mở lại trang)
const me = (req, res) => res.json({ user: publicUser(req.user) });

module.exports = { register, login, me, publicUser, fail, isText, EMAIL_RE };
