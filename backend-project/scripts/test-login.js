require('dotenv').config();
const pool = require('../db');
const bcrypt = require('bcryptjs');

(async () => {
  try {
    const username = process.env.TEST_USER || 'admin';
    const password = process.env.TEST_PASS || 'password123';
    const [rows] = await pool.query('SELECT * FROM Users WHERE username = ?', [username]);
    if (rows.length === 0) {
      console.log('User not found');
      process.exit(1);
    }
    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password);
    console.log('Login test for', username, '=>', ok ? 'SUCCESS' : 'FAIL');
    process.exit(ok ? 0 : 2);
  } catch (err) {
    console.error('Error in test-login:', err.message || err);
    process.exit(3);
  }
})();
