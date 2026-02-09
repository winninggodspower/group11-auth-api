// middleware/database.js
const db = require('../config/db');

async function ensureDbConnection(req, res, next) {
  try {
    await db.connect();
    next();
  } catch (error) {
    res.status(500).json({ error: 'Database connection failed' });
  }
}

module.exports = ensureDbConnection;