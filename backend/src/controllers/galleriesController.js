const { gallery } = require('../models');
const createCRUDController = require('../utils/crudController');
const { AppError } = require('../utils/errorHandler');

// Generate base CRUD
const baseCRUD = createCRUDController(gallery, 'Gallery Item');

// Custom getById to respect invitation scoping
const getGalleryItemById = async (req, res, next) => {
  try {
    const item = await gallery.findOne({
      where: {
        id: req.params.id,
        invitation_id: req.params.invitationId
      }
    });

    if (!item) {
      throw new AppError('Gallery Item not found', 404);
    }

    res.json({
      success: true,
      data: item
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createGalleryItem: baseCRUD.create,
  getGallery: baseCRUD.getAll,
  getGalleryItemById,
  updateGalleryItem: baseCRUD.update,
  deleteGalleryItem: baseCRUD.delete
};