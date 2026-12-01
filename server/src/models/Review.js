const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  // Quan hệ: đánh giá thuộc về một sản phẩm và một người dùng.
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, required: [true, 'Vui lòng chọn số sao'], min: [1, 'Tối thiểu 1 sao'], max: [5, 'Tối đa 5 sao'] },
  comment: { type: String, trim: true, maxlength: [500, 'Bình luận tối đa 500 ký tự'], default: '' },
}, { timestamps: true });

// Mỗi người chỉ đánh giá một sản phẩm một lần.
reviewSchema.index({ product: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
