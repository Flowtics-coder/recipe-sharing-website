const mongoose = require('mongoose');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { publicUser, fail, isText, EMAIL_RE } = require('./authController');

const ROLES = ['user', 'admin'];

const adminView = (u) => ({
  id: String(u._id),
  name: u.name,
  email: u.email,
  role: u.role,
  createdAt: u.createdAt,
});

// ---------- Người dùng tự quản lý hồ sơ của mình ----------

// PUT /api/users/me : sửa tên hiển thị
const updateMe = asyncHandler(async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  if (!name) fail(res, 400, 'Tên không được để trống');
  if (name.length > 50) fail(res, 400, 'Tên tối đa 50 ký tự');
  req.user.name = name;
  await req.user.save();
  res.json({ user: publicUser(req.user) });
});

// PUT /api/users/me/password : đổi mật khẩu (phải nhập đúng mật khẩu hiện tại)
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!isText(currentPassword) || !isText(newPassword)) fail(res, 400, 'Vui lòng nhập đủ mật khẩu hiện tại và mật khẩu mới');
  if (newPassword.length < 6) fail(res, 400, 'Mật khẩu mới tối thiểu 6 ký tự');
  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.comparePassword(currentPassword))) fail(res, 400, 'Mật khẩu hiện tại không đúng');
  user.password = newPassword; // pre('save') tự băm bcrypt
  await user.save();
  res.json({ message: 'Đã đổi mật khẩu' });
});

// ---------- Admin quản lý người dùng (các route này đã có protect + requireRole('admin')) ----------

// GET /api/users : danh sách người dùng, mới nhất trước
const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users.map(adminView));
});

// POST /api/users : admin tạo tài khoản mới, được chọn vai trò  (201)
const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role = 'user' } = req.body || {};
  if (!isText(name) || !isText(email) || !isText(password)) fail(res, 400, 'Vui lòng nhập đủ tên, email và mật khẩu');
  if (name.trim().length > 50) fail(res, 400, 'Tên tối đa 50 ký tự');
  if (!EMAIL_RE.test(email.trim())) fail(res, 400, 'Email không hợp lệ');
  if (password.length < 6) fail(res, 400, 'Mật khẩu tối thiểu 6 ký tự');
  if (!ROLES.includes(role)) fail(res, 400, 'Vai trò không hợp lệ');
  if (await User.exists({ email: email.toLowerCase().trim() })) fail(res, 409, 'Email này đã được đăng ký');
  const u = await User.create({ name, email, password, role });
  res.status(201).json(adminView(u));
});

// Tìm user theo :id, báo 400 nếu id sai dạng, 404 nếu không có
const findUserOr404 = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) fail(res, 400, 'ID không hợp lệ');
  const u = await User.findById(req.params.id);
  if (!u) fail(res, 404, 'Không tìm thấy người dùng');
  return u;
};

// PUT /api/users/:id : sửa tên, vai trò (và đặt lại mật khẩu nếu có gửi)
const updateUser = asyncHandler(async (req, res) => {
  const u = await findUserOr404(req, res);
  const { name, role, password } = req.body || {};
  if (name !== undefined) {
    if (!isText(name)) fail(res, 400, 'Tên không được để trống');
    if (name.trim().length > 50) fail(res, 400, 'Tên tối đa 50 ký tự');
    u.name = name;
  }
  if (role !== undefined) {
    if (!ROLES.includes(role)) fail(res, 400, 'Vai trò không hợp lệ');
    if (u._id.equals(req.user._id) && role !== u.role) fail(res, 400, 'Bạn không thể tự đổi vai trò của chính mình');
    u.role = role;
  }
  if (password) {
    if (password.length < 6) fail(res, 400, 'Mật khẩu tối thiểu 6 ký tự');
    u.password = password; // pre('save') tự băm bcrypt
  }
  await u.save();
  res.json(adminView(u));
});

// DELETE /api/users/:id : xóa người dùng
const deleteUser = asyncHandler(async (req, res) => {
  const u = await findUserOr404(req, res);
  if (u._id.equals(req.user._id)) fail(res, 400, 'Bạn không thể tự xóa tài khoản của mình');

  // KHI CẢ NHÓM ĐÃ GHÉP CODE: tại đây xóa thêm dữ liệu của user này ở các collection khác
  // (công thức, bình luận, bộ sưu tập) để không bị dữ liệu mồ côi.
  await u.deleteOne();
  res.json({ message: 'Đã xóa người dùng' });
});

module.exports = { updateMe, changePassword, listUsers, createUser, updateUser, deleteUser };
