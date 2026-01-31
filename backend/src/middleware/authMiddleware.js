// src/middleware/authMiddleware.js

const jwt = require('jsonwebtoken');
const { AppError } = require('../utils/errorHandler');

/**
 * Verify JWT access token
 */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  
  console.log('Auth Header:', authHeader); // DEBUG
  
  if (!authHeader?.startsWith('Bearer ')) {
    return next(new AppError('Access token is required', 401));
  }

  const token = authHeader.split(' ')[1];
  console.log('Token extracted:', token ? 'Yes' : 'No'); // DEBUG

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    console.log('Decoded token:', decoded); // DEBUG
    
    req.user = decoded; // Attach user info to request
    
    console.log('User attached to request:', req.user); // DEBUG
    next();
  } catch (err) {
    console.error('Token verification error:', err.message); // DEBUG
    
    if (err.name === 'TokenExpiredError') {
      return next(new AppError('Access token expired', 401));
    }
    return next(new AppError('Invalid access token', 403));
  }
};

/**
 * Check if user has admin role
 */
const requireAdmin = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return next(new AppError('Admin access required', 403));
  }
  next();
};

module.exports = { verifyToken, requireAdmin };