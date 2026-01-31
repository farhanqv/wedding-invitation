const express = require('express');
const router = express.Router();
const { handleLogin, handleRefreshToken } = require('../controllers/authController');
const { handleNewUser } = require('../controllers/registerController');
const { validateFields } = require('../middleware/validation');

router.post('/register', validateFields(['user', 'pwd', 'email']), handleNewUser);
router.post('/login', validateFields(['user', 'pwd']), handleLogin);
router.post('/refresh', validateFields(['refreshToken']), handleRefreshToken);

module.exports = router;