const express = require('express');
const router = express.Router();
const {
  getCommentsByRecipe,
  createComment,
  updateComment,
  deleteComment,
  toggleLikeRecipe,
} = require('../controllers/interactionController');
const { protect } = require('../middleware/authMiddleware');

// Routes gắn với Recipe
router.get('/recipes/:recipeId/comments', getCommentsByRecipe);
router.post('/recipes/:recipeId/comments', protect, createComment);
router.post('/recipes/:recipeId/like', protect, toggleLikeRecipe);

// Routes thao tác trực tiếp trên Comment
router.put('/comments/:id', protect, updateComment);
router.delete('/comments/:id', protect, deleteComment);

module.exports = router;