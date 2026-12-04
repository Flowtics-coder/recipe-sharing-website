const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: '' },
  cookingTime: { type: Number, default: 30 }, // phút
  category: { type: String, default: 'Món chính' },
  ingredients: [{ type: String, required: true }],
  steps: [{ type: String, required: true }],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] // Dũng dùng mảng này để Like/Unlike
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);