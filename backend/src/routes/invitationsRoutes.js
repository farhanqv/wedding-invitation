// src/routes/invitationsRoutes.js

const express = require('express');
const router = express.Router();
const controller = require('../controllers/invitationsController');
const { validateFields } = require('../middleware/validation');
const { verifyToken } = require('../middleware/authMiddleware');

// Basic CRUD - Auth required
router.post('/', verifyToken, controller.createInvitation);
router.get('/', verifyToken, controller.getInvitations);
router.get('/:id', verifyToken, controller.getInvitationById);
router.put('/:id', verifyToken, controller.updateInvitation);
router.delete('/:id', verifyToken, controller.deleteInvitation);

// Specialized updates - Auth required
router.patch('/:id/couple', verifyToken, controller.updateCoupleInfo);
router.patch('/:id/theme', verifyToken, validateFields(['theme']), controller.updateTheme);
router.patch('/:id/settings', verifyToken, validateFields(['settings']), controller.updateSettings);
router.patch('/:id/music', verifyToken, validateFields(['music_id']), controller.updateMusic);

module.exports = router;