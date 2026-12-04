const Collection = require('./models/Collection');

exports.createCollection = async (req, res) => {
  try {
    const collection = await Collection.create({
      name: req.body.name,
      description: req.body.description,
      user: req.user._id,
      recipes: []
    });

    res.status(201).json(collection);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCollections = async (req, res) => {
  try {
    const collections = await Collection.find({
      user: req.user._id
    }).populate('recipes');

    res.json(collections);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCollectionById = async (req, res) => {
  try {
    const collection = await Collection.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('recipes');

    if (!collection)
      return res.status(404).json({ message: 'Không tìm thấy bộ sưu tập' });

    res.json(collection);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCollection = async (req, res) => {
  try {
    const collection = await Collection.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { name: req.body.name, description: req.body.description },
      { new: true, runValidators: true }
    );

    if (!collection)
      return res.status(404).json({ message: 'Không tìm thấy bộ sưu tập' });

    res.json(collection);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCollection = async (req, res) => {
  try {
    const collection = await Collection.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!collection)
      return res.status(404).json({ message: 'Không tìm thấy bộ sưu tập' });

    res.json({ message: 'Đã xóa bộ sưu tập' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.toggleRecipe = async (req, res) => {
  try {
    const { recipeId } = req.body;

    const collection = await Collection.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!collection)
      return res.status(404).json({ message: 'Không tìm thấy bộ sưu tập' });

    const exists = collection.recipes.some(
      id => id.toString() === recipeId
    );

    if (exists) {
      collection.recipes.pull(recipeId);
    } else {
      collection.recipes.addToSet(recipeId);
    }

    await collection.save();
    await collection.populate('recipes');

    res.json(collection);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};