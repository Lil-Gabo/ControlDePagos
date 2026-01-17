const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const { registerValidator, loginValidator } = require('./auth.validator');
const validate = require('../../middleware/validation.middleware');
const authMiddleware = require('../../middleware/auth.middleware');

router.post('/register', registerValidator, validate, authController.register);
router.post('/login', loginValidator, validate, authController.login);
router.post('/logout', authMiddleware, authController.logout);
router.get('/profile', authMiddleware, authController.getProfile);

module.exports = router;