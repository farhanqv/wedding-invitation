const { users } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { AppError } = require('../utils/errorHandler');

const handleLogin = async (req, res, next) => {
  try {
    const { user, pwd } = req.body;
    
    if (!user || !pwd) {
      throw new AppError('Username and password are required', 400);
    }

    // Find user in DB
    const foundUser = await users.findOne({ where: { username: user } });
    
    if (!foundUser) {
      throw new AppError('Invalid username or password', 401);
    }

    // Compare passwords
    const match = await bcrypt.compare(pwd, foundUser.password_hash);
    
    if (!match) {
      throw new AppError('Invalid username or password', 401);
    }

    // Create JWTs
    const accessToken = jwt.sign(
      { 
        user_id: foundUser.user_id,
        username: foundUser.username,
        role: foundUser.role
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { 
        user_id: foundUser.user_id,
        username: foundUser.username 
      },
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: '7d' }
    );

    // Send tokens to client
    res.json({
      success: true,
      message: `User ${foundUser.username} logged in successfully`,
      data: {
        accessToken,
        refreshToken,
        user: {
          user_id: foundUser.user_id,
          username: foundUser.username,
          email: foundUser.email,
          role: foundUser.role
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

// Refresh token endpoint
const handleRefreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      throw new AppError('Refresh token is required', 400);
    }

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    // Generate new access token
    const accessToken = jwt.sign(
      { 
        user_id: decoded.user_id,
        username: decoded.username 
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: '15m' }
    );

    res.json({
      success: true,
      data: { accessToken }
    });
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return next(new AppError('Invalid or expired refresh token', 401));
    }
    next(err);
  }
};

module.exports = { handleLogin, handleRefreshToken };