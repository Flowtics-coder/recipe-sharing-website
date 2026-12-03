// Bọc hàm async để lỗi tự chuyển sang errorHandler của nhóm
module.exports = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
