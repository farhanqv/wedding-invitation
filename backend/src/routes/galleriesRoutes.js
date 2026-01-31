const express = require('express');
const router = express.Router({ mergeParams: true });
const controller = require('../controllers/galleriesController');
const { addInvitationFilter } = require('../middleware/validation');

// Apply invitation filter to all routes
router.use(addInvitationFilter);

router.post('/', controller.createGalleryItem);
router.get('/', controller.getGallery);
router.get('/:id', controller.getGalleryItemById);
router.put('/:id', controller.updateGalleryItem);
router.delete('/:id', controller.deleteGalleryItem);

module.exports = router;