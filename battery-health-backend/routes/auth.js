const express = require('express');
const router = express.Router();
const { register, login, ensureAdminExists } = require('../controllers/authController');

// Create initial admin if none (one-time)
router.post('/init', ensureAdminExists);
router.post('/register', register);
router.post('/login', login);

module.exports = router;
