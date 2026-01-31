const express = require('express');
const router = express.Router({ mergeParams: true });
const controller = require('../controllers/eventSchedulesController');
const { addInvitationFilter } = require('../middleware/validation');

// Apply invitation filter to all routes
router.use(addInvitationFilter);

router.post('/', controller.createSchedule);
router.get('/', controller.getSchedules);
router.get('/:id', controller.getScheduleById);
router.put('/:id', controller.updateSchedule);
router.delete('/:id', controller.deleteSchedule);

module.exports = router;