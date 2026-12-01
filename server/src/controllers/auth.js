const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { validateBody, rules } = require('../utils/validate');
const { signToken } = require('../middleware/auth');

const session = user => ({ token: signToken(user), user });

// POST /api/auth/register -> 201
exports.register = asyncHandler(async (req, res) => {
  validateBody(req.body, { name: rules.text('Tên', { max: 80 }), email: rules.email, password: rules.password });
  const { name, email, password } = req.body;
  if (await User.exists({ email: email.toLowerCase() })) throw new AppError(409, 'Email này đã được đăng ký.');
  // Không nhận "role" từ client: tài khoản tự đăng ký luôn là user.
  const user = await User.create({ name, email, password });
  res.status(201).json(session(user));
});

// POST /api/auth/login -> 200 | 401
exports.login = asyncHandler(async (req, res) => {
  validateBody(req.body, { email: rules.email, password: v => (typeof v === 'string' && v ? undefined : 'Vui lòng nhập mật khẩu') });
  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) throw new AppError(401, 'Email hoặc mật khẩu không đúng.');
  res.json(session(user));
});

// GET /api/auth/me (cần token)
exports.me = (req, res) => res.json({ user: req.user });

// PATCH /api/auth/me (cần token): đổi tên
exports.updateMe = asyncHandler(async (req, res) => {
  validateBody(req.body, { name: rules.text('Tên', { max: 80 }) });
  req.user.name = req.body.name;
  await req.user.save();
  res.json({ user: req.user });
});
