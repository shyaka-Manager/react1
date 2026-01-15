const express = require('express');
const pool = require('../db');
const isAuthenticated = require('../middleware/auth');

const router = express.Router();

router.get('/', isAuthenticated, async (req, res) => {
  const { month } = req.query;
  let sql = `SELECT s.*, e.FirstName, e.LastName, e.Position, e.DepartmentCode
             FROM Salary s JOIN Employees e ON s.employeeNumber = e.employeeNumber`;
  const params = [];
  if (month) {
    sql += ' WHERE s.month = ?';
    params.push(month);
  }
  const [rows] = await pool.query(sql, params);
  res.json(rows);
});

router.post('/', isAuthenticated, async (req, res) => {
  const { employeeNumber, month, GrossSalary, TotalDeduction } = req.body;
  const NetSalary = Number(GrossSalary) - Number(TotalDeduction);
  try {
    await pool.query(
      `INSERT INTO Salary (employeeNumber, month, GrossSalary, TotalDeduction, NetSalary)
       VALUES (?, ?, ?, ?, ?)`,
      [employeeNumber, month, GrossSalary, TotalDeduction, NetSalary]
    );
    res.json({ message: 'Salary record saved', NetSalary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', isAuthenticated, async (req, res) => {
  const id = req.params.id;
  const { GrossSalary, TotalDeduction, month } = req.body;
  const NetSalary = Number(GrossSalary) - Number(TotalDeduction);
  try {
    await pool.query(
      'UPDATE Salary SET GrossSalary=?, TotalDeduction=?, NetSalary=?, month=? WHERE salaryId=?',
      [GrossSalary, TotalDeduction, NetSalary, month, id]
    );
    res.json({ message: 'Salary updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', isAuthenticated, async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM Salary WHERE salaryId = ?', [id]);
    res.json({ message: 'Salary deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
