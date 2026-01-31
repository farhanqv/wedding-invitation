const { AppError } = require('../utils/errorHandler');

/**
 * Validate required fields in request body
 */
const validateFields = (fields) => {
  return (req, res, next) => {
    const missing = fields.filter(field => !req.body[field]);
    
    if (missing.length > 0) {
      return next(new AppError(`Missing required fields: ${missing.join(', ')}`, 400));
    }
    
    next();
  };
};

/**
 * Validate UUID format
 */
const validateUUID = (paramName = 'id') => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  
  return (req, res, next) => {
    const value = req.params[paramName];
    
    if (!uuidRegex.test(value)) {
      return next(new AppError(`Invalid ${paramName} format`, 400));
    }
    
    next();
  };
};

/**
 * Add invitation_id filter for nested routes
 */
const addInvitationFilter = (req, res, next) => {
  if (req.params.invitationId) {
    req.filter = { invitation_id: req.params.invitationId };
    req.body.invitation_id = req.params.invitationId;
  }
  next();
};

module.exports = { 
  validateFields, 
  validateUUID,
  addInvitationFilter
};