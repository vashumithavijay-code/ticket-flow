const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Standard Auth Routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Admin Analytics Route
router.get('/users-count', authController.getUserCount);

module.exports = router;