require('dotenv').config();
const pool = require('../db');
const bcrypt = require('bcryptjs');

(async () => {
  try {
    const username = process.env.ADMIN_USER || 'admin';
    const passwordPlain = process.env.ADMIN_PASS || 'password123';

    const [rows] = await pool.query('SELECT COUNT(*) AS c FROM Users WHERE username = ?', [username]);
    if (rows[0].c > 0) {
      console.log(`✅ User '${username}' already exists.`);
      process.exit(0);
    }

    const hashed = await bcrypt.hash(passwordPlain, 10);
    await pool.query('INSERT INTO Users (username, password) VALUES (?, ?)', [username, hashed]);
    console.log(`✅ Created user '${username}' with provided/default password.`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error creating admin user:', err.message || err);
    process.exit(1);
  }
})();
