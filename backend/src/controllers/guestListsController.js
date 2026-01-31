const { guest_lists } = require('../models');
const createCRUDController = require('../utils/crudController');

// Generate base CRUD
const baseCRUD = createCRUDController(guest_lists, 'Guest');

module.exports = {
  addGuest: baseCRUD.create,
  getGuests: baseCRUD.getAll,
  updateGuest: baseCRUD.update,
  deleteGuest: baseCRUD.delete
};