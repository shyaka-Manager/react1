// routes/authRoutes.js
const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db');

const router = express.Router();

// --- Ensure user table exists ---
(async () => {
  try {
    console.log('🛠️ Checking if Users table exists...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS Users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
      )
    `);

    const [rows] = await pool.query('SELECT COUNT(*) AS c FROM Users');
    if (rows[0].c === 0) {
      const hashed = await bcrypt.hash('password123', 10);
      await pool.query('INSERT INTO Users (username, password) VALUES (?, ?)', ['admin', hashed]);
      console.log('✅ Default user created: admin / password123');
    } else {
      console.log(`✅ Users table already has ${rows[0].c} record(s).`);
    }
  } catch (err) {
    console.error('❌ Error ensuring Users table:', err);
  }
})();

// --- Login route ---
router.post('/login', async (req, res, next) => {
  try {
    console.log('🧾 Incoming login request body:', req.body);

    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const [rows] = await pool.query('SELECT * FROM Users WHERE username = ?', [username]);
    if (rows.length === 0) {
      console.log('❌ No user found with username:', username);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];
    const passwordOk = await bcrypt.compare(password, user.password);
    if (!passwordOk) {
      console.log('❌ Password mismatch for user:', username);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    req.session.userId = user.id;
    req.session.username = user.username;

    console.log('✅ Login successful for user:', username);
    res.json({ message: 'Logged in' });
  } catch (err) {
    console.error('❌ Login route error:', err);
    next(err); // pass error to error middleware
  }
});

// --- Logout route ---
router.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.error('❌ Logout error:', err);
      return res.status(500).json({ message: 'Could not log out' });
    }
    res.json({ message: 'Logged out' });
  });
});

// --- Whoami route ---
router.get('/whoami', (req, res) => {
  if (req.session && req.session.userId) {
    return res.json({ authenticated: true, username: req.session.username });
  }
  res.json({ authenticated: false });
});

module.exports = router;
