const express = require('express');
const router = express.Router({ mergeParams: true });
const controller = require('../controllers/wishesController');
const { addInvitationFilter } = require('../middleware/validation');

// Apply invitation filter to all routes
router.use(addInvitationFilter);

router.post('/', controller.createWish);
router.get('/', controller.getWishes);
router.delete('/:id', controller.deleteWish);

module.exports = router;