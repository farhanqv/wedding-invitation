const bcrypt = require('bcrypt');
const { users } = require('../models');
const { AppError } = require('../utils/errorHandler');

const handleNewUser = async (req, res, next) => {
  try {
    const { user, pwd, email } = req.body;
    
    if (!user || !pwd) {
      throw new AppError('Username and password are required', 400);
    }

    if (!email) {
      throw new AppError('Email is required', 400);
    }

    // Check for duplicate username
    const duplicateUser = await users.findOne({ where: { username: user } });
    if (duplicateUser) {
      throw new AppError('Username already exists', 409);
    }

    // Check for duplicate email
    const duplicateEmail = await users.findOne({ where: { email } });
    if (duplicateEmail) {
      throw new AppError('Email already exists', 409);
    }

    // Encrypt password
    const hashedPwd = await bcrypt.hash(pwd, 10);

    // Create new user
    const newUser = await users.create({
      username: user,
      email,
      password_hash: hashedPwd
    });

    res.status(201).json({
      success: true,
      message: `User ${newUser.username} created successfully`,
      data: {
        user_id: newUser.user_id,
        username: newUser.username,
        email: newUser.email
      }
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { handleNewUser };