const Recipe = require('../models/Recipe');

exports.searchRecipes = async (req, res) => {
  try {
    const { keyword = '', category, sort = 'newest' } = req.query;

    const filter = {};

    if (keyword) {
      filter.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { ingredients: { $regex: keyword, $options: 'i' } }
      ];
    }

    if (category) filter.category = category;

    const sortOption = sort === 'oldest'
      ? { createdAt: 1 }
      : { createdAt: -1 };

    const recipes = await Recipe.find(filter).sort(sortOption);

    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};