// src/controllers/invitationsController.js

const { invitations } = require('../models');
const createCRUDController = require('../utils/crudController');
const { AppError } = require('../utils/errorHandler');

// Generate base CRUD operations
const baseCRUD = createCRUDController(invitations, 'Invitation');

// Custom create to add user_id from JWT token
const createInvitation = async (req, res, next) => {
  try {
    // Get user_id from JWT token (set by authMiddleware)
    const user_id = req.user?.user_id;
    
    if (!user_id) {
      throw new AppError('User authentication required', 401);
    }

    const invitation = await invitations.create({
      ...req.body,
      user_id, // Add user_id from token
    });

    res.status(201).json({
      success: true,
      data: invitation,
    });
  } catch (err) {
    next(err);
  }
};

// Custom getAll to filter by user
const getInvitations = async (req, res, next) => {
  try {
    // Optional: filter by logged-in user
    const user_id = req.user?.user_id;
    const where = user_id ? { user_id } : {};

    const items = await invitations.findAll({ where });

    res.json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createInvitation,
  getInvitations,
  getInvitationById: baseCRUD.getById,
  updateInvitation: baseCRUD.update,
  deleteInvitation: baseCRUD.delete,

  // Update couple info (custom)
  updateCoupleInfo: async (req, res, next) => {
    try {
      const invitation = await invitations.findByPk(req.params.id);
      
      if (!invitation) {
        throw new AppError('Invitation not found', 404);
      }

      // Only update couple-related fields
      const coupleFields = [
        'bride_name', 'bride_subtitle', 'bride_instagram', 'bride_facebook', 'bride_twitter', 'bride_youtube',
        'groom_name', 'groom_subtitle', 'groom_instagram', 'groom_facebook', 'groom_twitter', 'groom_youtube'
      ];

      const updates = {};
      coupleFields.forEach(field => {
        if (req.body[field] !== undefined) {
          updates[field] = req.body[field];
        }
      });

      await invitation.update(updates);
      
      res.json({
        success: true,
        data: invitation
      });
    } catch (err) {
      next(err);
    }
  },

  // Update theme
  updateTheme: async (req, res, next) => {
    try {
      const { theme } = req.body;
      
      if (!theme) {
        throw new AppError('Theme is required', 400);
      }

      const invitation = await invitations.findByPk(req.params.id);
      
      if (!invitation) {
        throw new AppError('Invitation not found', 404);
      }

      await invitation.update({ theme });
      
      res.json({
        success: true,
        data: invitation
      });
    } catch (err) {
      next(err);
    }
  },

  // Update settings
  updateSettings: async (req, res, next) => {
    try {
      const { settings } = req.body;
      
      if (!settings) {
        throw new AppError('Settings are required', 400);
      }

      const invitation = await invitations.findByPk(req.params.id);
      
      if (!invitation) {
        throw new AppError('Invitation not found', 404);
      }

      await invitation.update({ settings });
      
      res.json({
        success: true,
        data: invitation
      });
    } catch (err) {
      next(err);
    }
  },

  // Update music reference
  updateMusic: async (req, res, next) => {
    try {
      const { music_id } = req.body;
      
      if (!music_id) {
        throw new AppError('Music ID is required', 400);
      }

      const invitation = await invitations.findByPk(req.params.id);
      
      if (!invitation) {
        throw new AppError('Invitation not found', 404);
      }

      await invitation.update({ music_id });
      
      res.json({
        success: true,
        data: invitation
      });
    } catch (err) {
      next(err);
    }
  }
};