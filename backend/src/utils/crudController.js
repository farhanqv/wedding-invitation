const { AppError } = require('./errorHandler');

/**
 * Generic CRUD controller factory
 * @param {Object} model - Sequelize model
 * @param {String} modelName - Human-readable model name for error messages
 */
const createCRUDController = (model, modelName = 'Resource') => {
  return {
    // CREATE
    create: async (req, res, next) => {
      try {
        const item = await model.create(req.body);
        res.status(201).json({
          success: true,
          data: item
        });
      } catch (err) {
        next(err);
      }
    },

    // GET ALL (with optional filtering)
    getAll: async (req, res, next) => {
      try {
        const where = req.filter || {};
        const items = await model.findAll({ where });
        res.json({
          success: true,
          count: items.length,
          data: items
        });
      } catch (err) {
        next(err);
      }
    },

    // GET BY ID
    getById: async (req, res, next) => {
      try {
        const item = await model.findByPk(req.params.id);
        
        if (!item) {
          throw new AppError(`${modelName} not found`, 404);
        }
        
        res.json({
          success: true,
          data: item
        });
      } catch (err) {
        next(err);
      }
    },

    // UPDATE
    update: async (req, res, next) => {
      try {
        const item = await model.findByPk(req.params.id);
        
        if (!item) {
          throw new AppError(`${modelName} not found`, 404);
        }

        await item.update(req.body);
        
        res.json({
          success: true,
          data: item
        });
      } catch (err) {
        next(err);
      }
    },

    // DELETE
    delete: async (req, res, next) => {
      try {
        const deleted = await model.destroy({ 
          where: { [model.primaryKeyAttribute]: req.params.id } 
        });
        
        if (!deleted) {
          throw new AppError(`${modelName} not found`, 404);
        }
        
        res.json({
          success: true,
          message: `${modelName} deleted successfully`
        });
      } catch (err) {
        next(err);
      }
    }
  };
};

module.exports = createCRUDController;