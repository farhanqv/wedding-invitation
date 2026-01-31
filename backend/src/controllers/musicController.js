const { music } = require('../models');
const createCRUDController = require('../utils/crudController');

// Generate base CRUD
const baseCRUD = createCRUDController(music, 'Music');

module.exports = {
  createMusic: baseCRUD.create,
  getAllMusic: baseCRUD.getAll,
  updateMusic: baseCRUD.update,
  deleteMusic: baseCRUD.delete
};