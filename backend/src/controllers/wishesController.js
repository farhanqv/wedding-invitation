const { wishes } = require('../models');
const createCRUDController = require('../utils/crudController');

// Generate base CRUD
const baseCRUD = createCRUDController(wishes, 'Wish');

module.exports = {
  createWish: baseCRUD.create,
  getWishes: baseCRUD.getAll,
  deleteWish: baseCRUD.delete
};