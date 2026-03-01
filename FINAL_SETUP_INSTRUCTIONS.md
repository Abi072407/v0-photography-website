# Neverless Photography - Complete Setup Guide

## Project Status
All code has been successfully created and is ready to use. The application features:
- Express.js backend with EJS templating
- MySQL database integration for persistent storage
- Admin dashboard with photo, booking, and inquiry management
- Responsive UI design
- User authentication and admin functionality

## Files Included

### Core Application
- `app.js` - Main Express application with MySQL support
- `package.json` - Dependencies: express, ejs, express-session, dotenv, mysql2
- `.env.example` - Environment variables template

### Views (EJS Templates)
```
views/
├── index.ejs             # Homepage with featured photos
├── gallery.ejs           # Photo gallery
├── booking.ejs           # Booking form
├── inquiry.ejs           # Contact form
├── login.ejs             # Login page
├── 404.ejs               # Error page
├── partials/
│   ├── navbar.ejs        # Navigation bar
│   └── footer.ejs        # Footer
└── admin/
    ├── dashboard.ejs     # Admin stats overview
    ├── photos.ejs        # Photo management
    ├── bookings.ejs      # Booking management
    ├── inquiries.ejs     # Inquiry management
    └── settings.ejs      # Account settings
```

### Public Assets
- `public/` - Static files (CSS, images, uploads folder)

## Setup Instructions

### 1. Environment Variables
Create a `.env` file in the project root:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=photography_portfolio
JWT_SECRET=your-super-secret-key
NODE_ENV=development
```

### 2. Database Setup
Create the MySQL database and tables:

```sql
CREATE DATABASE photography_portfolio;
USE photography_portfolio;

-- Users table
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  passwordHash VARCHAR(255),
  isAdmin BOOLEAN DEFAULT FALSE,
  theme VARCHAR(50) DEFAULT 'light',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Gallery photos table
CREATE TABLE gallery_photos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255),
  category VARCHAR(100),
  description TEXT,
  image LONGTEXT,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE bookings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255),
  email VARCHAR(255),
  event_date DATE,
  event_type VARCHAR(100),
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inquiries table
CREATE TABLE inquiries (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255),
  email VARCHAR(255),
  subject VARCHAR(255),
  message TEXT,
  status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Application
```bash
npm run dev
```

Server will start on `http://localhost:3000`

## Default Admin Account
After running the app for the first time:

1. Click "Register" to create a new account
2. Login with your credentials
3. To make the account an admin, run in MySQL:
```sql
UPDATE users SET isAdmin = TRUE WHERE email = 'your_email@example.com';
```

Then logout and login again to access the admin panel.

## Admin Features

### Dashboard
- View stats: Total bookings, inquiries, and photos
- Quick navigation to management pages

### Manage Photos
- Upload new photos (selects from your computer)
- Toggle photos as "Featured" for homepage display
- Delete photos
- View all photos in grid format

### Manage Bookings
- View all booking requests
- Change status (Pending → Approved → Rejected)
- Delete booking requests

### Client Inquiries
- View all inquiry messages
- Mark as Read/Replied
- Delete inquiries

### Settings
- Change admin email
- Change admin password
- Secure credential management

## Features Working

✅ Photo upload with base64 encoding and MySQL storage
✅ Photo featured/unfeatured toggle
✅ Delete photos, bookings, inquiries
✅ All admin buttons respond immediately
✅ Data persists in MySQL database
✅ Booking form saves to database
✅ Inquiry form saves to database
✅ User registration and authentication
✅ Admin credential management
✅ Session management

## Troubleshooting

**MySQL Connection Error:**
- Ensure MySQL is running
- Check `.env` file credentials
- Verify database exists

**Port 3000 already in use:**
- Kill the process: `lsof -ti:3000 | xargs kill -9`
- Or change port in `app.js`

**Photos not uploading:**
- Check browser console for errors
- Verify file input is present in photo form
- Check MySQL `gallery_photos` table

**Buttons not responding:**
- Clear browser cache
- Check developer console (F12) for errors
- Verify MySQL connection is working

## Development Notes

- The app uses in-memory storage as fallback if MySQL is unavailable
- All user sessions are stored in memory (not persistent across restarts)
- Photos are stored as base64 in the database
- Password hashing uses PBKDF2 with crypto module
- No external authentication library needed

## Next Steps

1. Deploy to Vercel or your hosting platform
2. Connect to a managed MySQL database (AWS RDS, PlanetScale, etc.)
3. Configure production environment variables
4. Set up automated backups for photo database
5. Customize branding and styling in public/css/style.css
