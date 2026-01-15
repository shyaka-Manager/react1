const express = require('express');
const pool = require('../db');
const isAuthenticated = require('../middleware/auth');

const router = express.Router();

router.get('/monthly', isAuthenticated, async (req, res) => {
  const { month } = req.query;
  if (!month) return res.status(400).json({ message: 'month is required (YYYY-MM)' });

  const sql = `SELECT e.FirstName, e.LastName, e.Position, d.DepartmentName as Department, s.NetSalary
               FROM Salary s
               JOIN Employees e ON s.employeeNumber = e.employeeNumber
               JOIN Departments d ON e.DepartmentCode = d.DepartmentCode
               WHERE s.month = ?`;
  const [rows] = await pool.query(sql, [month]);
  res.json(rows);
});

module.exports = router;
