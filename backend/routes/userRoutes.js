const router = require('express').Router();
const ctrl = require('../controllers/userController');
const { protect, requireRole } = require('../middleware/authMiddleware');

router.use(protect); // mọi route dưới đây đều cần đăng nhập

// Người dùng tự quản lý hồ sơ (đặt TRƯỚC các route có :id)
router.put('/me', ctrl.updateMe);
router.put('/me/password', ctrl.changePassword);

// Chỉ admin
router.get('/', requireRole('admin'), ctrl.listUsers);
router.post('/', requireRole('admin'), ctrl.createUser);
router.put('/:id', requireRole('admin'), ctrl.updateUser);
router.delete('/:id', requireRole('admin'), ctrl.deleteUser);

module.exports = router;
