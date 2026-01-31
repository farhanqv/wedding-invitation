const { event_schedules } = require('../models');
const createCRUDController = require('../utils/crudController');
const { AppError } = require('../utils/errorHandler');

// Generate base CRUD with proper model name
const baseCRUD = createCRUDController(event_schedules, 'Event Schedule');

// Custom getById to respect invitation scoping
const getScheduleById = async (req, res, next) => {
  try {
    const item = await event_schedules.findOne({
      where: {
        event_id: req.params.id,
        invitation_id: req.params.invitationId
      }
    });

    if (!item) {
      throw new AppError('Event Schedule not found', 404);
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
  createSchedule: baseCRUD.create,
  getSchedules: baseCRUD.getAll,
  getScheduleById,
  updateSchedule: baseCRUD.update,
  deleteSchedule: baseCRUD.delete
};