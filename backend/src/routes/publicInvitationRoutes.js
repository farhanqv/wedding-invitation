// src/routes/publicInvitationRoutes.js
// Public routes for viewing invitations (NO AUTH REQUIRED)

const express = require('express');
const router = express.Router();
const { 
  invitations, 
  event_schedules, 
  gallery, 
  love_stories, 
  wishes,
  music
} = require('../models');

// GET single invitation with all related data (PUBLIC - no auth)
// Used for: Template previews, shared invitation links
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const invitation = await invitations.findOne({
      where: { 
        invitation_id: id,
        is_published: true  // Only show published invitations
      },
      attributes: { 
        exclude: ['user_id', 'session_token', 'is_anonymous']  // Hide sensitive data
      },
      include: [
        {
          model: event_schedules,
          as: 'event_schedules',
          attributes: { exclude: ['created_at', 'updated_at'] },
          order: [['order_number', 'ASC']]
        },
        {
          model: gallery,
          as: 'gallery',
          attributes: { exclude: ['created_at', 'updated_at'] },
          order: [['order_number', 'ASC']]
        },
        {
          model: love_stories,
          as: 'love_stories',
          attributes: { exclude: ['created_at', 'updated_at'] },
          order: [['story_order', 'ASC']]
        },
        {
          model: wishes,
          as: 'wishes',
          where: { is_approved: true },
          required: false,
          attributes: ['wish_id', 'sender_name', 'message', 'created_at'],
          order: [['created_at', 'DESC']],
          limit: 50  // Limit to 50 most recent wishes
        },
        {
          model: music,
          as: 'music',
          attributes: ['id', 'title', 'artist', 'file_url']
        }
      ]
    });

    if (!invitation) {
      return res.status(404).json({ 
        success: false,
        error: 'Invitation not found or not published' 
      });
    }

    // Increment view count
    await invitation.increment('view_count');

    res.json({
      success: true,
      data: invitation
    });
  } catch (error) {
    console.error('Error fetching public invitation:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
});

// GET all published template invitations (for template gallery)
router.get('/templates/all', async (req, res) => {
  try {
    const templates = await invitations.findAll({
      where: { 
        is_published: true,
        theme: ['classic', 'modern', 'elegant']  // Only template themes
      },
      attributes: { 
        exclude: ['user_id', 'session_token', 'is_anonymous', 'gift', 'rsvp']
      },
      include: [
        {
          model: event_schedules,
          as: 'event_schedules',
          attributes: ['event_name', 'location', 'event_date'],
          limit: 1
        }
      ],
      order: [['created_at', 'DESC']],
      limit: 10
    });

    res.json({
      success: true,
      data: templates
    });
  } catch (error) {
    console.error('Error fetching templates:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
});

// POST a new wish to an invitation (PUBLIC - no auth)
router.post('/:id/wishes', async (req, res) => {
  try {
    const { id } = req.params;
    const { sender_name, sender_email, message } = req.body;

    // Verify invitation exists and is published
    const invitation = await invitations.findOne({
      where: { 
        invitation_id: id,
        is_published: true
      }
    });

    if (!invitation) {
      return res.status(404).json({ 
        success: false,
        error: 'Invitation not found' 
      });
    }

    // Create the wish
    const wish = await wishes.create({
      invitation_id: id,
      sender_name,
      sender_email,
      message,
      is_approved: true  // Auto-approve for now
    });

    res.status(201).json({
      success: true,
      data: wish
    });
  } catch (error) {
    console.error('Error creating wish:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to create wish' 
    });
  }
});

module.exports = router;