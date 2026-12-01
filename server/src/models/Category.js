const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true }, // phone, laptop...
  name: { type: String, required: true, trim: true },                                // Điện thoại...
  shortName: { type: String, trim: true },                                           // tên ngắn cho menu
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);
