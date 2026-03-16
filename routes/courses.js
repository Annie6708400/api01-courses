const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all courses
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM courses ORDER BY created_at DESC');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET course by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM courses WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Course not found' });
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create course
router.post('/', async (req, res) => {
  const { title, description, coverimage, instructor, category, rating, price } = req.body;
  try {
    const [result] = await pool.query(
      `INSERT INTO courses (title, description, coverimage, instructor, category, rating, price)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, description, coverimage, instructor, category, rating || 0.0, price || 0.0]
    );
    const [newRow] = await pool.query('SELECT * FROM courses WHERE id = ?', [result.insertId]);
    res.status(201).json(newRow[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update course
router.put('/:id', async (req, res) => {
  const { title, description, coverimage, instructor, category, rating, price } = req.body;
  try {
    const [result] = await pool.query(
      `UPDATE courses SET title=?, description=?, coverimage=?, instructor=?, category=?, rating=?, price=?
       WHERE id=?`,
      [title, description, coverimage, instructor, category, rating, price, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Course not found' });
    res.status(200).json({ message: 'Course updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE course
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM courses WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Course not found' });
    res.status(200).json({ message: 'Course deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH update rating only (special update endpoint ⭐)
router.patch('/:id/rating', async (req, res) => {
  const { rating } = req.body;
  if (rating === undefined || rating < 0 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be between 0 and 5' });
  }
  try {
    const [result] = await pool.query(
      'UPDATE courses SET rating = ? WHERE id = ?',
      [rating, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Course not found' });
    res.status(200).json({ message: 'Rating updated', rating });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;