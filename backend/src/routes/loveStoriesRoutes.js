const express = require('express');
const router = express.Router({ mergeParams: true });
const controller = require('../controllers/loveStoriesController');
const { addInvitationFilter } = require('../middleware/validation');

// Apply invitation filter to all routes
router.use(addInvitationFilter);

router.post('/', controller.createStory);
router.get('/', controller.getStories);
router.put('/:id', controller.updateStory);
router.delete('/:id', controller.deleteStory);

module.exports = router;