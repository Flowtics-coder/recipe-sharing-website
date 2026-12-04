const mongoose = require('mongoose');
const Recipe = require('../models/Recipe');
require('../models/User');
const Comment = require('../models/Comment');
const Collection = require('../models/Collection');

// @desc    Lấy danh sách công thức (hỗ trợ tìm kiếm, lọc danh mục, sắp xếp)
// @route   GET /api/recipes
const getRecipes = async (req, res, next) => {
  try {
    const { search, category, sort } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { ingredients: regex }];
    }

    if (category && category !== 'all' && category !== 'Tất cả') {
      filter.category = category;
    }

    const sortOption = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };

    const recipes = await Recipe.find(filter)
      .populate('author', 'name email avatar')
      .sort(sortOption);

    res.status(200).json(recipes);
  } catch (error) {
    next(error);
  }
};

// @desc    Lấy chi tiết 1 công thức theo ID
// @route   GET /api/recipes/:id
const getRecipeById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(404);
      throw new Error('ID công thức không hợp lệ');
    }

    const recipe = await Recipe.findById(req.params.id).populate(
      'author',
      'name email avatar'
    );

    if (!recipe) {
      res.status(404);
      throw new Error('Không tìm thấy công thức');
    }

    res.status(200).json(recipe);
  } catch (error) {
    next(error);
  }
};

// @desc    Tạo công thức mới (Bắt buộc đăng nhập)
// @route   POST /api/recipes
const createRecipe = async (req, res, next) => {
  try {
    const authorId = req.user?._id || req.user?.id;
    if (!authorId) {
      res.status(401);
      throw new Error('Vui lòng đăng nhập để đăng công thức');
    }

    const {
      title,
      description,
      image,
      cookingTime,
      category,
      ingredients,
      steps,
    } = req.body;

    const cleanIngredients = Array.isArray(ingredients)
      ? ingredients.map((item) => String(item).trim()).filter(Boolean)
      : [];
    const cleanSteps = Array.isArray(steps)
      ? steps.map((step) => String(step).trim()).filter(Boolean)
      : [];

    if (!title?.trim() || !description?.trim()) {
      res.status(400);
      throw new Error('Vui lòng nhập đầy đủ tên món và mô tả');
    }

    if (cleanIngredients.length === 0 || cleanSteps.length === 0) {
      res.status(400);
      throw new Error('Cần có ít nhất 1 nguyên liệu và 1 bước thực hiện');
    }

    const recipe = await Recipe.create({
      title: title.trim(),
      description: description.trim(),
      image: image ? String(image).trim() : '',
      cookingTime: Number(cookingTime) > 0 ? Number(cookingTime) : 30,
      category: category || 'Món chính',
      ingredients: cleanIngredients,
      steps: cleanSteps,
      author: authorId,
    });

    const populatedRecipe = await Recipe.findById(recipe._id).populate(
      'author',
      'name email avatar'
    );

    res.status(201).json(populatedRecipe);
  } catch (error) {
    next(error);
  }
};

// @desc    Cập nhật công thức (Chỉ tác giả mới được sửa)
// @route   PUT /api/recipes/:id
const updateRecipe = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(404);
      throw new Error('ID công thức không hợp lệ');
    }

    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      res.status(404);
      throw new Error('Không tìm thấy công thức');
    }

    const currentUserId = req.user?._id || req.user?.id;
    if (!currentUserId) {
      res.status(401);
      throw new Error('Vui lòng đăng nhập để thực hiện thao tác này');
    }

    const isAuthor =
      Boolean(recipe.author) &&
      String(recipe.author) === String(currentUserId);

    if (!isAuthor) {
      res.status(403);
      throw new Error('Bạn chỉ có thể chỉnh sửa công thức do chính mình đăng');
    }

    const allowedFields = {};
    if (req.body.title !== undefined) allowedFields.title = String(req.body.title).trim();
    if (req.body.description !== undefined) allowedFields.description = String(req.body.description).trim();
    if (req.body.image !== undefined) allowedFields.image = String(req.body.image).trim();
    if (req.body.cookingTime !== undefined) allowedFields.cookingTime = Number(req.body.cookingTime) || 30;
    if (req.body.category !== undefined) allowedFields.category = req.body.category;
    if (Array.isArray(req.body.ingredients)) {
      allowedFields.ingredients = req.body.ingredients
        .map((item) => String(item).trim())
        .filter(Boolean);
    }
    if (Array.isArray(req.body.steps)) {
      allowedFields.steps = req.body.steps
        .map((step) => String(step).trim())
        .filter(Boolean);
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      allowedFields,
      { new: true, runValidators: true }
    ).populate('author', 'name email avatar');

    res.status(200).json(updatedRecipe);
  } catch (error) {
    next(error);
  }
};

// @desc    Xóa công thức (Tác giả xóa bài của mình, Admin xóa được tất cả)
// @route   DELETE /api/recipes/:id
const deleteRecipe = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(404);
      throw new Error('ID công thức không hợp lệ');
    }

    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      res.status(404);
      throw new Error('Không tìm thấy công thức');
    }

    const currentUserId = req.user?._id || req.user?.id;
    if (!currentUserId) {
      res.status(401);
      throw new Error('Vui lòng đăng nhập để thực hiện thao tác này');
    }

    const isAuthor =
      Boolean(recipe.author) &&
      String(recipe.author) === String(currentUserId);
    const isAdmin = req.user.role === 'admin';

    if (!isAuthor && !isAdmin) {
      res.status(403);
      throw new Error('Bạn không có quyền xóa công thức của người khác');
    }

    await Comment.deleteMany({ recipe: recipe._id });
    await Collection.updateMany(
      { recipes: recipe._id },
      { $pull: { recipes: recipe._id } }
    );

    await recipe.deleteOne();

    res.status(200).json({
      message: 'Đã xóa công thức thành công',
      id: req.params.id,
    });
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