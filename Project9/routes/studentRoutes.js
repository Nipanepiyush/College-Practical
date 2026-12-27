import express from 'express';
import mongoose from 'mongoose';
import Student from '../models/Student.js';

const router = express.Router();

// Middleware: verify MongoDB connection is active before running DB queries
function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error:
        'MongoDB is not connected. Start local MongoDB or set MONGODB_URI in .env.',
    });
  }
  return next();
}

// GET /api/students - Fetch all students (supports optional ?q= search)
router.get('/', requireDatabase, async (req, res) => {
  try {
    const queryText = (req.query.q || '').trim();
    const filter = queryText
      ? {
          $or: [
            { name: { $regex: queryText, $options: 'i' } },
            { rollNo: { $regex: queryText, $options: 'i' } },
            { email: { $regex: queryText, $options: 'i' } },
            { department: { $regex: queryText, $options: 'i' } },
          ],
        }
      : {};

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/students - Create a new student document in MongoDB
router.post('/', requireDatabase, async (req, res) => {
  try {
    const { name, rollNo, email, department, year } = req.body;
    const created = await Student.create({
      name,
      rollNo,
      email,
      department,
      year,
    });
    res.status(201).json(created);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        error: 'A student with this Roll No or Email already exists.',
      });
    }
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/students/:id - Update a student document by MongoDB _id
router.put('/:id', requireDatabase, async (req, res) => {
  try {
    const { name, rollNo, email, department, year } = req.body;
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { name, rollNo, email, department, year },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Student record not found.' });
    }
    res.json(updated);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        error: 'Roll No or Email is already used by another student.',
      });
    }
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/students/:id - Delete a student document by MongoDB _id
router.delete('/:id', requireDatabase, async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Student record not found.' });
    }
    res.json({ message: 'Student deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
