require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const corsOptions = require('./src/config/cors.options.js');
const { handleError } = require('./src/utils/errorHandler.js');

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const publicInvitationRoutes = require('./src/routes/publicInvitationRoutes.js');


const authRoutes = require('./src/routes/authRoutes.js');
const invitationRoutes = require('./src/routes/invitationsRoutes.js');
const eventScheduleRoutes = require('./src/routes/eventSchedulesRoutes.js');
const galleryRoutes = require('./src/routes/galleriesRoutes.js');
const guestListRoutes = require('./src/routes/guestListsRoutes.js');
const loveStoryRoutes = require('./src/routes/loveStoriesRoutes.js');
const wishRoutes = require('./src/routes/wishesRoutes.js');
const musicRoutes = require('./src/routes/musicRoutes.js');

app.use('/api/public/invitations', publicInvitationRoutes);

// Auth routes
app.use('/api/auth', authRoutes);


// Invitation routes
app.use('/api/invitations', invitationRoutes);
app.use('/api/invitations/:invitationId/schedules', eventScheduleRoutes);
app.use('/api/invitations/:invitationId/gallery', galleryRoutes);
app.use('/api/invitations/:invitationId/guests', guestListRoutes);
app.use('/api/invitations/:invitationId/love-stories', loveStoryRoutes);
app.use('/api/invitations/:invitationId/wishes', wishRoutes);

// Music routes (global)
app.use('/api/music', musicRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true,
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Global error handler (must be last)
app.use(handleError);

module.exports = app;