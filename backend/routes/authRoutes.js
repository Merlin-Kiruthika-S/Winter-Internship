
const express = require('express');
const router = express.Router();

// Import controller functions
const {
    register,
    login,
    logout
} = require('../controllers/authController');

// Import middleware
const authMiddleware = require('../middleware/authMiddleware');
const checkRole = require('../middleware/checkRole');

// Register new user
router.post('/register', register);

// Login user
router.post('/login', login);

// Protected profile route
router.get('/profile', authMiddleware, (req, res) => {
    res.status(200).json({
        message: 'Profile accessed successfully',
        user: req.user
    });
});

// Admin-only route
router.get('/admin', authMiddleware, checkRole('admin'), (req, res) => {
    res.status(200).json({
        message: 'Welcome Admin'
    });
});

// Logout user
router.post('/logout', logout);

// Export router
module.exports = router;
