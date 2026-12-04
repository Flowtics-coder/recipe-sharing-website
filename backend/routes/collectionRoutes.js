const express = require('express');
const router = express.Router();

const { protect: authMiddleware } = require('../middleware/authMiddleware');

const {
  createCollection,
  getCollections,
  getCollectionById,
  updateCollection,
  deleteCollection,
  toggleRecipe
} = require('../collectionController');
router.use(authMiddleware);

router.post('/', createCollection);
router.get('/', getCollections);
router.get('/:id', getCollectionById);
router.put('/:id', updateCollection);
router.delete('/:id', deleteCollection);
router.post('/:id/recipes', toggleRecipe);

module.exports = router;