const Recipe = require('../models/Recipe');

// @desc    Lấy danh sách tất cả công thức
// @route   GET /api/recipes
const getRecipes = async (req, res, next) => {
  try {
    const recipes = await Recipe.find()
      .populate('author', 'name avatar email')
      .sort({ createdAt: -1 });
    res.status(200).json(recipes);
  } catch (error) {
    next(error);
  }
};

// @desc    Lấy chi tiết 1 công thức theo ID
// @route   GET /api/recipes/:id
const getRecipeById = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate('author', 'name avatar email');

    if (!recipe) {
      res.status(404);
      throw new Error('Không tìm thấy công thức này');
    }
    res.status(200).json(recipe);
  } catch (error) {
    next(error);
  }
};

// @desc    Tạo công thức mới
// @route   POST /api/recipes
const createRecipe = async (req, res, next) => {
  try {
    const { title, description, image, cookingTime, category, ingredients, steps, author } = req.body;

    // Ưu tiên lấy ID từ middleware đăng nhập của Đỗ (req.user), nếu chưa có thì lấy từ req.body.author để test
    const authorId = req.user?._id || author;

    if (!title || !description || !ingredients?.length || !steps?.length || !authorId) {
      res.status(400);
      throw new Error('Vui lòng nhập đầy đủ tên món, mô tả, nguyên liệu, các bước và tác giả');
    }

    const newRecipe = await Recipe.create({
      title,
      description,
      image,
      cookingTime,
      category,
      ingredients,
      steps,
      author: authorId,
    });

    res.status(201).json(newRecipe);
  } catch (error) {
    next(error);
  }
};

// @desc    Cập nhật công thức
// @route   PUT /api/recipes/:id
const updateRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      res.status(404);
      throw new Error('Không tìm thấy công thức');
    }

    // Kiểm tra quyền chính chủ nếu đã tích hợp middleware Auth của Đỗ
    if (req.user && recipe.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Bạn không có quyền chỉnh sửa công thức của người khác');
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedRecipe);
  } catch (error) {
    next(error);
  }
};

// @desc    Xóa công thức
// @route   DELETE /api/recipes/:id
const deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      res.status(404);
      throw new Error('Không tìm thấy công thức');
    }

    if (req.user && recipe.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Bạn không có quyền xóa công thức của người khác');
    }

    await recipe.deleteOne();
    res.status(200).json({ message: 'Đã xóa công thức thành công', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};