import express from 'express';
import session from 'express-session';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import mysql from 'mysql2/promise.js';

dotenv.config();

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// MySQL Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'photography_portfolio',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

let dbConnected = false;

// Test MySQL connection on startup
pool.getConnection().then(conn => {
  console.log('[v0] MySQL connection successful');
  dbConnected = true;
  conn.release();
}).catch(err => {
  console.log('[v0] MySQL connection failed, using in-memory storage:', err.message);
  dbConnected = false;
});

// Password hashing with Node's built-in crypto
function hashPassword(password) {
  return crypto.pbkdf2Sync(password, 'neverless-salt', 1000, 64, 'sha256').toString('hex');
}

function verifyPassword(password, hash) {
  return hashPassword(password) === hash;
}

// In-memory data store
let users = [];
let inquiries = [];
let bookings = [];
let photos = [
  { id: 1, title: 'Wedding Collection', category: 'Wedding', description: 'Beautiful wedding moments', image: '/placeholder.svg?width=300&height=300', featured: true },
  { id: 2, title: 'Portrait Series', category: 'Portrait', description: 'Professional portraits', image: '/placeholder.svg?width=300&height=300', featured: true },
  { id: 3, title: 'Event Coverage', category: 'Event', description: 'Corporate and private events', image: '/placeholder.svg?width=300&height=300', featured: false }
];

// Middleware setup
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
  secret: process.env.JWT_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000
  }
}));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// User middleware
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Routes
app.get('/', (req, res) => {
  res.render('index', { photos });
});

app.get('/gallery', (req, res) => {
  res.render('gallery', { photos });
});

app.get('/inquiry', (req, res) => {
  res.render('inquiry');
});

app.post('/inquiry', async (req, res) => {
  try {
    if (dbConnected) {
      const conn = await pool.getConnection();
      await conn.execute(
        'INSERT INTO inquiries (name, email, subject, message, status) VALUES (?, ?, ?, ?, ?)',
        [req.body.name, req.body.email, req.body.subject, req.body.message, 'new']
      );
      conn.release();
    } else {
      const inquiry = { id: inquiries.length + 1, name: req.body.name, email: req.body.email, subject: req.body.subject, message: req.body.message, status: 'new' };
      inquiries.push(inquiry);
    }
    res.render('inquiry', { success: 'Thank you! We will get back to you soon.' });
  } catch (err) {
    console.log('[v0] Inquiry error:', err);
    res.render('inquiry', { error: 'Failed to submit inquiry' });
  }
});

app.get('/booking', (req, res) => {
  res.render('booking');
});

app.post('/booking', async (req, res) => {
  try {
    if (dbConnected) {
      const conn = await pool.getConnection();
      await conn.execute(
        'INSERT INTO bookings (name, email, event_date, event_type, status) VALUES (?, ?, ?, ?, ?)',
        [req.body.name, req.body.email, req.body.eventDate, req.body.eventType, 'pending']
      );
      conn.release();
    } else {
      const booking = { id: bookings.length + 1, name: req.body.name, email: req.body.email, date: req.body.eventDate, type: req.body.eventType, status: 'pending' };
      bookings.push(booking);
    }
    res.render('booking', { success: 'Booking request submitted successfully!' });
  } catch (err) {
    console.log('[v0] Booking error:', err);
    res.render('booking', { error: 'Failed to submit booking' });
  }
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).render('login', { error: 'Invalid credentials' });
  }
  
  req.session.user = { id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin, theme: user.theme };
  res.redirect(user.isAdmin ? '/admin' : '/profile');
});

app.get('/register', (req, res) => {
  res.render('register');
});

app.post('/register', (req, res) => {
  const { name, email, password, confirmPassword } = req.body;
  
  if (!password || password !== confirmPassword) {
    return res.status(400).render('register', { error: 'Passwords do not match' });
  }
  
  if (users.find(u => u.email === email)) {
    return res.status(400).render('register', { error: 'Email already exists' });
  }
  
  const newUser = {
    id: users.length + 1,
    name,
    email,
    passwordHash: hashPassword(password),
    isAdmin: false,
    theme: 'light'
  };
  users.push(newUser);
  
  req.session.user = { id: newUser.id, name: newUser.name, email: newUser.email, isAdmin: false, theme: 'light' };
  res.render('login', { success: 'Account created! Please login.' });
});

app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

app.get('/profile', (req, res) => {
  if (!req.session.user) return res.redirect('/login');
  const userBookings = bookings.filter(b => b.email === req.session.user.email);
  res.render('profile', { bookings: userBookings });
});

app.post('/profile/theme', (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: 'Unauthorized' });
  const { theme } = req.body;
  req.session.user.theme = theme;
  res.json({ success: true });
});

// Admin routes
app.get('/admin', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  res.render('admin/dashboard', { bookings, inquiries, photos, user: req.session.user });
});

app.get('/admin/dashboard', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).render('404');
  res.render('admin/dashboard', { bookings, inquiries, photos, user: req.session.user });
});

app.get('/admin/photos', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  try {
    let photoList = photos;
    if (dbConnected) {
      const conn = await pool.getConnection();
      const [rows] = await conn.execute('SELECT * FROM gallery_photos ORDER BY id DESC');
      conn.release();
      photoList = rows;
    }
    res.render('admin/photos', { photos: photoList, user: req.session.user });
  } catch (err) {
    console.log('[v0] Error fetching photos:', err);
    res.render('admin/photos', { photos, user: req.session.user });
  }
});

app.get('/admin/bookings', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  try {
    let bookingList = bookings;
    if (dbConnected) {
      const conn = await pool.getConnection();
      const [rows] = await conn.execute('SELECT * FROM bookings ORDER BY id DESC');
      conn.release();
      bookingList = rows;
    }
    res.render('admin/bookings', { bookings: bookingList, user: req.session.user });
  } catch (err) {
    console.log('[v0] Error fetching bookings:', err);
    res.render('admin/bookings', { bookings, user: req.session.user });
  }
});

app.get('/admin/inquiries', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  try {
    let inquiryList = inquiries;
    if (dbConnected) {
      const conn = await pool.getConnection();
      const [rows] = await conn.execute('SELECT * FROM inquiries ORDER BY id DESC');
      conn.release();
      inquiryList = rows;
    }
    res.render('admin/inquiries', { inquiries: inquiryList, user: req.session.user });
  } catch (err) {
    console.log('[v0] Error fetching inquiries:', err);
    res.render('admin/inquiries', { inquiries, user: req.session.user });
  }
});

// Photo Management
app.post('/admin/photo', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const { title, category, description, imageData } = req.body;
  
  try {
    if (dbConnected) {
      const conn = await pool.getConnection();
      await conn.execute(
        'INSERT INTO gallery_photos (title, category, description, image, featured) VALUES (?, ?, ?, ?, ?)',
        [title, category, description, imageData || '/placeholder.svg?width=300&height=300', false]
      );
      const [result] = await conn.execute('SELECT LAST_INSERT_ID() as id');
      conn.release();
      return res.json({ success: true, photo: { id: result[0].id, title, category, description, image: imageData, featured: false } });
    } else {
      const newPhoto = { id: photos.length + 1, title, category, description, image: imageData || '/placeholder.svg?width=300&height=300', featured: false };
      photos.push(newPhoto);
      return res.json({ success: true, photo: newPhoto });
    }
  } catch (err) {
    console.log('[v0] Error uploading photo:', err);
    res.status(500).json({ error: 'Failed to upload photo' });
  }
});

app.put('/admin/photo/:id', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const photo = photos.find(p => p.id === parseInt(req.params.id));
  if (photo) {
    Object.assign(photo, req.body);
  }
  res.json({ success: true });
});

app.put('/admin/photo/:id/feature', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  
  try {
    if (dbConnected) {
      const conn = await pool.getConnection();
      await conn.execute('UPDATE gallery_photos SET featured = ? WHERE id = ?', [req.body.featured ? 1 : 0, req.params.id]);
      conn.release();
    } else {
      const photo = photos.find(p => p.id === parseInt(req.params.id));
      if (photo) photo.featured = req.body.featured;
    }
    res.json({ success: true });
  } catch (err) {
    console.log('[v0] Error updating photo feature:', err);
    res.status(500).json({ error: 'Failed to update photo' });
  }
});

app.delete('/admin/photo/:id', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  
  try {
    if (dbConnected) {
      const conn = await pool.getConnection();
      await conn.execute('DELETE FROM gallery_photos WHERE id = ?', [req.params.id]);
      conn.release();
    } else {
      const index = photos.findIndex(p => p.id === parseInt(req.params.id));
      if (index > -1) photos.splice(index, 1);
    }
    res.json({ success: true });
  } catch (err) {
    console.log('[v0] Error deleting photo:', err);
    res.status(500).json({ error: 'Failed to delete photo' });
  }
});

// Booking Management
app.put('/admin/booking/:id', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const { status } = req.body;
  const booking = bookings.find(b => b.id === parseInt(req.params.id));
  if (booking) booking.status = status;
  res.json({ success: true });
});

app.delete('/admin/booking/:id', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const index = bookings.findIndex(b => b.id === parseInt(req.params.id));
  if (index > -1) {
    bookings.splice(index, 1);
  }
  res.json({ success: true });
});

// Inquiry Management
app.put('/admin/inquiry/:id', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const { status } = req.body;
  const inquiry = inquiries.find(i => i.id === parseInt(req.params.id));
  if (inquiry) inquiry.status = status;
  res.json({ success: true });
});

app.delete('/admin/inquiry/:id', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const index = inquiries.findIndex(i => i.id === parseInt(req.params.id));
  if (index > -1) {
    inquiries.splice(index, 1);
  }
  res.json({ success: true });
});

// Admin credential management
app.get('/admin/settings', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  res.render('admin/settings', { user: req.session.user });
});

app.post('/admin/change-credentials', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const { currentPassword, newEmail, newPassword, confirmPassword } = req.body;
  
  const adminUser = users.find(u => u.id === req.session.user.id);
  if (!adminUser) return res.status(404).json({ error: 'Admin user not found' });
  
  if (!verifyPassword(currentPassword, adminUser.passwordHash)) {
    return res.status(401).json({ error: 'Current password is incorrect' });
  }
  
  if (newPassword && newPassword !== confirmPassword) {
    return res.status(400).json({ error: 'New passwords do not match' });
  }
  
  if (newEmail && newEmail !== adminUser.email && users.find(u => u.email === newEmail)) {
    return res.status(400).json({ error: 'Email already in use' });
  }
  
  if (newEmail) adminUser.email = newEmail;
  if (newPassword) adminUser.passwordHash = hashPassword(newPassword);
  
  req.session.user.email = adminUser.email;
  res.json({ success: true, message: 'Credentials updated successfully' });
});

// Booking status update and delete
app.put('/admin/booking/:id', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  
  try {
    if (dbConnected) {
      const conn = await pool.getConnection();
      await conn.execute('UPDATE bookings SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
      conn.release();
    } else {
      const booking = bookings.find(b => b.id === parseInt(req.params.id));
      if (booking) booking.status = req.body.status;
    }
    res.json({ success: true });
  } catch (err) {
    console.log('[v0] Error updating booking:', err);
    res.status(500).json({ error: 'Failed to update booking' });
  }
});

app.delete('/admin/booking/:id', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  
  try {
    if (dbConnected) {
      const conn = await pool.getConnection();
      await conn.execute('DELETE FROM bookings WHERE id = ?', [req.params.id]);
      conn.release();
    } else {
      const index = bookings.findIndex(b => b.id === parseInt(req.params.id));
      if (index > -1) bookings.splice(index, 1);
    }
    res.json({ success: true });
  } catch (err) {
    console.log('[v0] Error deleting booking:', err);
    res.status(500).json({ error: 'Failed to delete booking' });
  }
});

// Inquiry status update and delete
app.put('/admin/inquiry/:id', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  
  try {
    if (dbConnected) {
      const conn = await pool.getConnection();
      await conn.execute('UPDATE inquiries SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
      conn.release();
    } else {
      const inquiry = inquiries.find(i => i.id === parseInt(req.params.id));
      if (inquiry) inquiry.status = req.body.status;
    }
    res.json({ success: true });
  } catch (err) {
    console.log('[v0] Error updating inquiry:', err);
    res.status(500).json({ error: 'Failed to update inquiry' });
  }
});

app.delete('/admin/inquiry/:id', async (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  
  try {
    if (dbConnected) {
      const conn = await pool.getConnection();
      await conn.execute('DELETE FROM inquiries WHERE id = ?', [req.params.id]);
      conn.release();
    } else {
      const index = inquiries.findIndex(i => i.id === parseInt(req.params.id));
      if (index > -1) inquiries.splice(index, 1);
    }
    res.json({ success: true });
  } catch (err) {
    console.log('[v0] Error deleting inquiry:', err);
    res.status(500).json({ error: 'Failed to delete inquiry' });
  }
});

// Debug endpoint
app.get('/debug/data', (req, res) => {
  res.json({
    users: users.map(u => ({ id: u.id, name: u.name, email: u.email, isAdmin: u.isAdmin })),
    photos: photos,
    bookings: bookings,
    inquiries: inquiries
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404');
});

// Error handler
app.use((err, req, res, next) => {
  console.error('[v0]', err.message);
  res.status(500).render('404');
});

// Start server
const PORT = process.env.PORT || 3000;

function initServer() {
  try {
    // Initialize admin user
    users.push({
      id: 1,
      name: 'Admin User',
      email: 'admin@photography.com',
      passwordHash: hashPassword('admin123'),
      isAdmin: true,
      theme: 'light'
    });

    app.listen(PORT, () => {
      console.log(`[v0] Server running on http://localhost:${PORT}`);
      console.log(`[v0] Demo Credentials: admin@photography.com / admin123`);
    });
  } catch (err) {
    console.error('[v0] Initialization error:', err);
    process.exit(1);
  }
}

initServer();
