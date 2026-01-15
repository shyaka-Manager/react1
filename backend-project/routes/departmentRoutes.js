const express = require('express');
const pool = require('../db');
const isAuthenticated = require('../middleware/auth');

const router = express.Router();

// List departments
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Departments');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create department
router.post('/', isAuthenticated, async (req, res) => {
  const { DepartmentCode, DepartmentName, GrossSalary } = req.body;
  try {
    await pool.query('INSERT INTO Departments (DepartmentCode, DepartmentName, GrossSalary) VALUES (?, ?, ?)', [DepartmentCode, DepartmentName, GrossSalary || 0]);
    res.json({ message: 'Department created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create department without auth (for quick testing)
router.post('/noauth', async (req, res) => {
  const { DepartmentCode, DepartmentName, GrossSalary } = req.body;
  try {
    await pool.query('INSERT INTO Departments (DepartmentCode, DepartmentName, GrossSalary) VALUES (?, ?, ?)', [DepartmentCode, DepartmentName, GrossSalary || 0]);
    res.json({ message: 'Department created (noauth)' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update department
router.put('/:code', isAuthenticated, async (req, res) => {
  const code = req.params.code;
  const { DepartmentName, GrossSalary } = req.body;
  try {
    await pool.query('UPDATE Departments SET DepartmentName = ?, GrossSalary = ? WHERE DepartmentCode = ?', [DepartmentName, GrossSalary || 0, code]);
    res.json({ message: 'Department updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete department
router.delete('/:code', isAuthenticated, async (req, res) => {
  const code = req.params.code;
  try {
    await pool.query('DELETE FROM Departments WHERE DepartmentCode = ?', [code]);
    res.json({ message: 'Department deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
