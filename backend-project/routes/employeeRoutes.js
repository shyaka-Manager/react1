const express = require('express');
const pool = require('../db');
const isAuthenticated = require('../middleware/auth');

const router = express.Router();

// List employees (include department name)
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const sql = `SELECT e.*, d.DepartmentName
                 FROM Employees e
                 LEFT JOIN Departments d ON e.DepartmentCode = d.DepartmentCode`;
    const [rows] = await pool.query(sql);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create employee
router.post('/', isAuthenticated, async (req, res) => {
  const { FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode } = req.body;
  try {
    await pool.query(
      `INSERT INTO Employees (FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [FirstName, LastName, Position, Address, Telephone, Gender, hiredDate || null, DepartmentCode || null]
    );
    res.json({ message: 'Employee saved' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update employee
router.put('/:id', isAuthenticated, async (req, res) => {
  const id = req.params.id;
  const { FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode } = req.body;
  try {
    await pool.query(
      `UPDATE Employees SET FirstName=?, LastName=?, Position=?, Address=?, Telephone=?, Gender=?, hiredDate=?, DepartmentCode=? WHERE employeeNumber=?`,
      [FirstName, LastName, Position, Address, Telephone, Gender, hiredDate || null, DepartmentCode || null, id]
    );
    res.json({ message: 'Employee updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete employee
router.delete('/:id', isAuthenticated, async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM Employees WHERE employeeNumber = ?', [id]);
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
