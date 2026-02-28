import express from 'express';
import * as authController from '../controllers/authController.js';
import * as publicController from '../controllers/publicController.js';
import * as userController from '../controllers/userController.js';
import * as adminController from '../controllers/adminController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files allowed'));
    }
  }
});

// Public routes
router.get('/', publicController.home);
router.get('/gallery', publicController.gallery);
router.get('/inquiry', publicController.inquiry);
router.post('/inquiry', publicController.inquiry);
router.get('/booking', publicController.booking);
router.post('/booking', publicController.booking);

// Auth routes
router.get('/login', (req, res) => res.render('login'));
router.post('/login', authController.login);
router.get('/register', (req, res) => res.render('register'));
router.post('/register', authController.register);
router.get('/logout', authController.logout);

// User routes
router.get('/profile', requireAuth, userController.profile);
router.post('/profile/theme', requireAuth, userController.updateTheme);

// Admin routes
router.get('/admin/dashboard', requireAuth, requireAdmin, adminController.dashboard);
router.post('/admin/upload', requireAuth, requireAdmin, upload.single('photo'), adminController.uploadPhoto);
router.delete('/admin/photo/:id', requireAuth, requireAdmin, adminController.deletePhoto);
router.put('/admin/booking/:id', requireAuth, requireAdmin, adminController.updateBookingStatus);
router.put('/admin/inquiry/:id', requireAuth, requireAdmin, adminController.updateInquiryStatus);

export default router;
