const Recipe = require('../models/Recipe');

exports.searchRecipes = async (req, res) => {
  try {
    const { keyword = '', category = '', sort = 'newest' } = req.query;
    const filter = {};

    if (keyword.trim()) {
      filter.$or = [
        { title: { $regex: keyword.trim(),$options: 'i' } },
        { ingredients: { $regex: keyword.trim(),$options: 'i' } },
      ];
    }

    if (category && category !== 'all') {
      filter.category = category;
    }

    const sortOption = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };

    const recipes = await Recipe.find(filter)
      .populate('author', 'name avatar')
      .sort(sortOption);

    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};