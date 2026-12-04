const Comment = require('../models/Comment');
const Recipe = require('../models/Recipe');

// Hàm phụ: Tính lại điểm đánh giá trung bình cho công thức
const updateRecipeRating = async (recipeId) => {
  const comments = await Comment.find({ recipe: recipeId });
  const numReviews = comments.length;
  const averageRating =
    numReviews === 0
      ? 0
      : comments.reduce((acc, item) => acc + item.rating, 0) / numReviews;

  await Recipe.findByIdAndUpdate(recipeId, {
    numReviews,
    averageRating: Number(averageRating.toFixed(1)),
  });
};

// [GET] /api/recipes/:recipeId/comments - Lấy danh sách bình luận theo công thức
exports.getCommentsByRecipe = async (req, res, next) => {
  try {
    const comments = await Comment.find({ recipe: req.params.recipeId })
      .populate('user', 'name avatar email') // Lấy thông tin người bình luận
      .sort({ createdAt: -1 }); // Mới nhất lên đầu

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

// [POST] /api/recipes/:recipeId/comments - Tạo bình luận mới (Yêu cầu đăng nhập)
exports.createComment = async (req, res, next) => {
  try {
    const { content, rating } = req.body;
    const { recipeId } = req.params;

    const recipe = await Recipe.findById(recipeId);
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy công thức' });
    }

    const newComment = await Comment.create({
      recipe: recipeId,
      user: req.user._id, // Lấy từ middleware xác thực JWT của phần A
      content,
      rating: rating || 5,
    });

    await updateRecipeRating(recipeId);

    const populatedComment = await newComment.populate('user', 'name avatar email');

    res.status(201).json({
      success: true,
      data: populatedComment,
    });
  } catch (error) {
    next(error);
  }
};

// [PUT] /api/comments/:id - Sửa bình luận của chính mình
exports.updateComment = async (req, res, next) => {
  try {
    const { content, rating } = req.body;
    let comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bình luận' });
    }

    // Kiểm tra quyền sở hữu
    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền sửa bình luận này' });
    }

    comment.content = content ?? comment.content;
    comment.rating = rating ?? comment.rating;
    await comment.save();

    await updateRecipeRating(comment.recipe);

    const updatedComment = await comment.populate('user', 'name avatar email');

    res.status(200).json({
      success: true,
      data: updatedComment,
    });
  } catch (error) {
    next(error);
  }
};

// [DELETE] /api/comments/:id - Xóa bình luận (Chính chủ hoặc Admin)
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bình luận' });
    }

    if (comment.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền xóa bình luận này' });
    }

    const recipeId = comment.recipe;
    await comment.deleteOne();

    await updateRecipeRating(recipeId);

    res.status(200).json({
      success: true,
      message: 'Đã xóa bình luận',
    });
  } catch (error) {
    next(error);
  }
};

// [POST] /api/recipes/:recipeId/like - Thích / Bỏ thích công thức
exports.toggleLikeRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.recipeId);
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy công thức' });
    }

    const userId = req.user._id;
    const isLiked = recipe.likes.includes(userId);

    if (isLiked) {
      // Đã like -> Unlike
      recipe.likes = recipe.likes.filter((id) => id.toString() !== userId.toString());
    } else {
      // Chưa like -> Like
      recipe.likes.push(userId);
    }

    await recipe.save();

    res.status(200).json({
      success: true,
      isLiked: !isLiked,
      likesCount: recipe.likes.length,
      likes: recipe.likes,
    });
  } catch (error) {
    next(error);
  }
};// API binh luan va luot thich 
