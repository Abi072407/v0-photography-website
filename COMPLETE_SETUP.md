# Complete Setup Guide - Neverless Photography App

## What Was Fixed

### 1. Admin Login Issue
- **Problem**: Admin account hash was incorrect, preventing login
- **Solution**: Database schema now has correct PBKDF2 hash for `admin@photography.com` / `admin123`
- **Status**: ✅ FIXED

### 2. Client Dashboard (Profile Page)
- **Problem**: Showing zero bookings even when client submitted booking requests
- **Solution**: Updated `/profile` route to fetch bookings from database instead of in-memory array
- **Result**: Client dashboard now shows real-time bookings from database

### 3. Admin Dashboard
- **Problem**: Showing zero bookings, inquiries, and photos despite requests being submitted
- **Solution**: Updated `/admin` and `/admin/dashboard` routes to fetch all data from database
- **Result**: Admin dashboard now displays accurate counts and real data

### 4. Gallery Homepage
- **Problem**: Plain, unreadable design with poor typography
- **Solution**: Redesigned with elegant, minimalist aesthetic
- **Features**:
  - Clean, modern typography with proper hierarchy
  - Responsive grid gallery (320px min width)
  - Professional color scheme (dark text on light backgrounds)
  - Smooth hover effects and transitions
  - Mobile-optimized layout

---

## System Architecture

### Database Flow
```
Client submits booking
    ↓
POST /booking → Saves to MySQL database
    ↓
GET /profile → Fetches from database
    ↓
Client sees real bookings in dashboard
```

### Admin Dashboard Flow
```
Bookings submitted → Saved to database
    ↓
GET /admin → Fetches all data from database
    ↓
Admin sees accurate stats (not zeros)
```

---

## Step-by-Step Setup

### Prerequisites
- XAMPP (MySQL, Apache, PHP)
- Node.js v18+
- npm or pnpm

### 1. Start XAMPP MySQL
```bash
# On Windows
Open XAMPP Control Panel → Start MySQL

# On Mac/Linux
sudo /Applications/XAMPP/xamppfiles/bin/mysql.server start
```

### 2. Create Database
```sql
-- Open phpMyAdmin at http://localhost/phpmyadmin
-- Create new database: photography_portfolio
-- Import database.sql file
```

### 3. Install Dependencies
```bash
cd /path/to/project
npm install
```

### 4. Configure Environment Variables
```bash
# Create .env file in project root
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=photography_portfolio
DB_PORT=3306
NODE_ENV=development
```

### 5. Start Server
```bash
npm run dev
```

Server will start at http://localhost:3000

---

## Testing Admin Features

### Admin Login
- **Email**: `admin@photography.com`
- **Password**: `admin123`
- **Access**: http://localhost:3000/admin

### Admin Dashboard Features
1. **View Stats**
   - Total bookings count
   - Total inquiries count
   - Total photos count
   - All updated in real-time from database

2. **Manage Photos**
   - Upload photos with title, category, description
   - Toggle featured status
   - Delete photos
   - Photos display on homepage immediately

3. **Manage Bookings**
   - View all client bookings
   - Update status (pending → confirmed/cancelled)
   - Delete bookings

4. **View Inquiries**
   - See all client inquiries
   - Mark as read/replied
   - Delete inquiries

---

## Testing Client Features

### Client Registration & Login
1. Go to http://localhost:3000/register
2. Create account (or use test account)
3. Login at http://localhost:3000/login
4. View profile with your bookings

### Submit Booking
1. Click "Book a Session"
2. Fill form with event details
3. Submit booking
4. Booking saved to database
5. View in client dashboard: http://localhost:3000/profile

### Submit Inquiry
1. Click "Contact" or "Inquiry"
2. Fill contact form
3. Submit
4. Admin sees in `/admin/inquiries`

---

## Database Tables

### users
- `id` (INT PRIMARY KEY)
- `name` (VARCHAR)
- `email` (VARCHAR UNIQUE)
- `password_hash` (VARCHAR) - PBKDF2 encrypted
- `is_admin` (BOOLEAN)
- `theme` (light/dark)
- `created_at` (TIMESTAMP)

### bookings
- `id` (INT PRIMARY KEY)
- `user_id` (INT FOREIGN KEY → users)
- `name` (VARCHAR)
- `email` (VARCHAR)
- `event_type` (VARCHAR)
- `event_date` (DATE)
- `location` (VARCHAR)
- `notes` (TEXT)
- `status` (pending/confirmed/cancelled)
- `created_at` (TIMESTAMP)

### gallery_photos
- `id` (INT PRIMARY KEY)
- `title` (VARCHAR)
- `description` (TEXT)
- `category` (VARCHAR)
- `image` (VARCHAR) - file path
- `featured` (BOOLEAN)
- `uploaded_by` (INT FOREIGN KEY → users)
- `created_at` (TIMESTAMP)

### inquiries
- `id` (INT PRIMARY KEY)
- `name` (VARCHAR)
- `email` (VARCHAR)
- `subject` (VARCHAR)
- `message` (TEXT)
- `status` (new/read/replied)
- `created_at` (TIMESTAMP)

---

## Troubleshooting

### "Port 3000 already in use"
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### "Cannot connect to database"
1. Ensure MySQL is running
2. Verify credentials in .env file
3. Check database exists: `CREATE DATABASE photography_portfolio;`
4. Run database.sql: Import in phpMyAdmin

### "Admin login fails"
1. Clear browser cookies
2. Database must have imported database.sql with correct hash
3. Check email is exactly: `admin@photography.com`
4. Password: `admin123`

### "Bookings not showing in admin dashboard"
1. Ensure database connection is working
2. Verify booking was inserted into `bookings` table (check phpMyAdmin)
3. Restart server: `npm run dev`

---

## API Endpoints Summary

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | /login | None | User login |
| POST | /register | None | User registration |
| GET | /profile | User | View user bookings |
| GET | /admin | Admin | Admin dashboard |
| POST | /booking | None | Submit booking |
| POST | /inquiry | None | Submit inquiry |
| POST | /admin/photo | Admin | Upload photo |
| PUT | /admin/photo/:id/featured | Admin | Toggle featured |
| DELETE | /admin/photo/:id | Admin | Delete photo |
| PUT | /admin/booking/:id | Admin | Update booking status |
| DELETE | /admin/booking/:id | Admin | Delete booking |
| PUT | /admin/inquiry/:id | Admin | Update inquiry status |
| DELETE | /admin/inquiry/:id | Admin | Delete inquiry |

---

## Next Steps

1. **Complete Setup**: Follow steps 1-5 above
2. **Test Admin**: Login with provided credentials
3. **Test Client**: Create account and submit booking
4. **Upload Photos**: Use admin panel to upload featured photos
5. **Customize**: Edit branding, colors, services

---

## Support

If issues persist:
1. Check database.sql was imported correctly
2. Verify .env variables match your setup
3. Clear browser cache (Ctrl+Shift+Delete)
4. Restart server
5. Check browser console for errors (F12)
