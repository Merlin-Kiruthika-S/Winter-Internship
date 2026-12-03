
import express from 'express';
import User from '../models/Usermodel.js';
import checkRole from '../middleware/checkRole.js';

const router = express.Router();

// CREATE USER
router.post('/api/users', async (req, res) => {
    try {
        const user = await User.create(req.body);

        res.status(201).json({
            message: 'User created successfully',
            user
        });
    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// GET ALL USERS
router.get('/api/users', async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// GET USER BY ID
router.get('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json(user);
    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// DELETE USER
router.delete('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User deleted successfully'
        });
    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// ROLE MIDDLEWARE TEST
router.post('/api/admin-test', checkRole, (req, res) => {
    res.status(200).json({
        message: 'Admin action performed successfully'
    });
});

export default router;
