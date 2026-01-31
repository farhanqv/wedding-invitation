const { love_stories } = require('../models');
const createCRUDController = require('../utils/crudController');

// Generate base CRUD
const baseCRUD = createCRUDController(love_stories, 'Love Story');

module.exports = {
  createStory: baseCRUD.create,
  getStories: baseCRUD.getAll,
  updateStory: baseCRUD.update,
  deleteStory: baseCRUD.delete
};