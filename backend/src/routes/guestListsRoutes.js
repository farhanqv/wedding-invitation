const express = require('express');
const router = express.Router({ mergeParams: true });
const controller = require('../controllers/guestListsController');
const { addInvitationFilter } = require('../middleware/validation');

// Apply invitation filter to all routes
router.use(addInvitationFilter);

router.post('/', controller.addGuest);
router.get('/', controller.getGuests);
router.put('/:id', controller.updateGuest);
router.delete('/:id', controller.deleteGuest);

module.exports = router;