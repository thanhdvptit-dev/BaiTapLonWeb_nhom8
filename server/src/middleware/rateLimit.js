const rateLimit = require('express-rate-limit');

// Giới hạn số lần thử đăng nhập/đăng ký để chống dò mật khẩu.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Thử quá nhiều lần, vui lòng quay lại sau 15 phút.' },
});

module.exports = { authLimiter };
