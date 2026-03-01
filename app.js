import express from 'express';
import session from 'express-session';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

dotenv.config();

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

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

app.post('/inquiry', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).render('inquiry', { error: 'All fields required' });
  }
  inquiries.push({ id: inquiries.length + 1, name, email, subject, message, status: 'pending', created: new Date() });
  res.render('inquiry', { success: 'Inquiry sent successfully!' });
});

app.get('/booking', (req, res) => {
  res.render('booking');
});

app.post('/booking', (req, res) => {
  const { name, email, eventDate, eventType, location, notes } = req.body;
  if (!name || !email || !eventDate || !eventType) {
    return res.status(400).render('booking', { error: 'All fields required' });
  }
  bookings.push({ id: bookings.length + 1, name, email, eventDate, eventType, location, notes, status: 'pending', created: new Date() });
  res.render('booking', { success: 'Booking request submitted!' });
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

app.get('/admin/photos', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  res.render('admin/photos', { photos, user: req.session.user });
});

app.get('/admin/bookings', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  res.render('admin/bookings', { bookings, user: req.session.user });
});

app.get('/admin/inquiries', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  res.render('admin/inquiries', { inquiries, user: req.session.user });
});

// Photo Management
app.post('/admin/photo', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const { title, category, description, imageData } = req.body;
  const newPhoto = {
    id: photos.length + 1,
    title,
    category,
    description,
    image: imageData || '/placeholder.svg?width=300&height=300',
    featured: false,
    createdAt: new Date()
  };
  photos.push(newPhoto);
  res.json({ success: true, photo: newPhoto });
});

app.put('/admin/photo/:id', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const photo = photos.find(p => p.id === parseInt(req.params.id));
  if (photo) {
    Object.assign(photo, req.body);
  }
  res.json({ success: true });
});

app.put('/admin/photo/:id/feature', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const photo = photos.find(p => p.id === parseInt(req.params.id));
  if (photo) {
    photo.featured = req.body.featured;
  }
  res.json({ success: true });
});

app.delete('/admin/photo/:id', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).json({ error: 'Unauthorized' });
  const index = photos.findIndex(p => p.id === parseInt(req.params.id));
  if (index > -1) {
    photos.splice(index, 1);
  }
  res.json({ success: true });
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
