
import express from 'express';
import Student from '../models/Student.js';
import upload from '../middleware/upload.js';
import cloudinary from '../conflict/cloudinary.js';

const router = express.Router();

// CREATE student with image
router.post('/students', upload.single('image'), async (req, res) => {
    try {
        let imageUrl = '';
        let imagePublicId = '';

        if (req.file) {
            const base64 = req.file.buffer.toString('base64');
            const dataUri = `data:${req.file.mimetype};base64,${base64}`;

            const result = await cloudinary.uploader.upload(dataUri, {
                folder: 'students'
            });

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const student = await Student.create({
            ...req.body,
            imageUrl,
            imagePublicId
        });

        res.status(201).json({
            message: 'Student created successfully',
            student
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET all students
router.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET student by ID
router.get('/students/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(student);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE student
router.put('/students/:id', upload.single('image'), async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        const updateData = { ...req.body };

        if (req.file) {
            const base64 = req.file.buffer.toString('base64');
            const dataUri = `data:${req.file.mimetype};base64,${base64}`;

            const result = await cloudinary.uploader.upload(dataUri, {
                folder: 'students'
            });

            if (student.imagePublicId) {
                await cloudinary.uploader.destroy(student.imagePublicId);
            }

            updateData.imageUrl = result.secure_url;
            updateData.imagePublicId = result.public_id;
        }

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: 'Student updated successfully',
            student: updatedStudent
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE student
router.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        if (student.imagePublicId) {
            await cloudinary.uploader.destroy(student.imagePublicId);
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;
