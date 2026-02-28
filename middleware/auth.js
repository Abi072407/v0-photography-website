import { verifyToken } from '../utils/auth.js';
import pool from '../config/db.js';

export const authMiddleware = async (req, res, next) => {
  const token = req.session?.token || req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return next();
  }

  const decoded = verifyToken(token);
  if (decoded) {
    const [users] = await pool.query('SELECT * FROM users WHERE id = ?', [decoded.userId]);
    if (users.length > 0) {
      req.user = users[0];
    }
  }
  next();
};

export const requireAuth = (req, res, next) => {
  if (!req.user) {
    return res.redirect('/login');
  }
  next();
};

export const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).send('Access Denied');
  }
  next();
};
