require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cors = require('cors');
const MySQLStore = require('express-mysql-session')(session);

// --- Route imports ---
const authRoutes = require('./routes/authRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const salaryRoutes = require('./routes/salaryRoutes');
const reportRoutes = require('./routes/reportRoutes');

// --- MySQL connection for session store ---
const sessionOptions = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'EPMS'
};
const sessionStore = new MySQLStore(sessionOptions);

// --- Express app setup ---
const app = express();

// ✅ Body parsing (modern Express)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ CORS setup (configurable)
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
console.log(`CORS: allowing origin ${FRONTEND_URL}`);
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests from any localhost port (for Vite dev)
    if (!origin || origin.match(/^http:\/\/localhost:\d+$/)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// ✅ Session setup
app.use(
  session({
    key: process.env.SESSION_KEY || 'epms_session',
    secret: process.env.SESSION_SECRET || 'change-this-secret',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: Number(process.env.SESSION_MAX_AGE) || 2 * 60 * 60 * 1000, // 2 hours default
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === 'true' || false,
      sameSite: process.env.COOKIE_SAMESITE || 'lax'
    }
  })
);

// --- Test route ---
app.get('/test', (req, res) => {
  res.json({ message: '✅ Backend is alive and connected!' });
});

// --- Mount routes ---
app.use('/api', authRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/salaries', salaryRoutes);
app.use('/api/reports', reportRoutes);

// --- Error handling middleware ---
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// --- Start server ---
const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`🚀 Backend running on http://localhost:${PORT}`)
);
