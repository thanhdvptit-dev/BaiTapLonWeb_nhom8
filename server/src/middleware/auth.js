const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const signToken = user => jwt.sign({ sub: user.id, role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

// Bắt buộc đăng nhập: đọc "Authorization: Bearer <token>", gắn req.user.
const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) throw new AppError(401, 'Bạn cần đăng nhập.');
  const payload = jwt.verify(token, env.jwtSecret); // lỗi JWT được errorHandler đổi thành 401
  const user = await User.findById(payload.sub);
  if (!user) throw new AppError(401, 'Tài khoản không còn tồn tại.');
  req.user = user;
  next();
});

// Phân quyền theo vai trò, dùng sau protect: restrictTo('admin').
const restrictTo = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user?.role)) return next(new AppError(403, 'Bạn không có quyền thực hiện thao tác này.'));
  next();
};

module.exports = { signToken, protect, restrictTo };
