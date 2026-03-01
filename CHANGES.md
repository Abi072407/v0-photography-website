# Changes Summary - Photography Portfolio

## Issues Fixed

### 1. ✅ Port 3000 Already in Use
**Problem:** `Error: listen EADDRINUSE :::3000`
**Solution:** 
- Added port detection and kill process instructions in SETUP_GUIDE.md
- Can change PORT in .env if needed

### 2. ✅ Database Persistence
**Problem:** User accounts lost on app restart, stored in memory only
**Changes:**
- Updated `app.js` login endpoint to check MySQL database first
- Updated `app.js` register endpoint to save users to database
- Both endpoints fallback to in-memory storage if DB unavailable
- Database queries use parameterized statements for security

### 3. ✅ Schema Mismatch
**Problem:** Code used `passwordHash` and `isAdmin`, but schema expected `password` and `role`
**Changes in `database.sql`:**
- Changed `password` → `password_hash` to match code
- Changed `role` → `is_admin` to match code
- Fixed `gallery_photos` table: renamed `image_path` → `image`, added `featured` column

### 4. ✅ Inquiry Form Not Persisting
**Problem:** Client inquiries not saved to database
**Changes:**
- Updated `/inquiry` POST endpoint to save to `inquiries` table
- Uses database if connected, falls back to in-memory array

### 5. ✅ Client Account Management
**Problem:** No way to manage registered user accounts
**New Features:**
- New endpoint: `GET /admin/users` - List all registered clients
- New endpoint: `DELETE /admin/user/:id` - Remove client account
- Admin dashboard now displays registered users
- Users table tracks: name, email, registration date

### 6. ✅ Photo File Upload
**Problem:** No file upload functionality, images hardcoded
**Changes:**
- Installed `multer` package for file handling
- Created `/public/uploads` directory auto-creation
- Updated `/admin/photo` endpoint to accept multipart form-data
- Photos saved with unique filenames to prevent collisions
- File size limit: 10MB, allowed types: JPEG, PNG, GIF, WebP
- Uploaded photos visible in gallery immediately
- Image path stored as `/uploads/filename` for easy serving

### 7. ✅ Admin Photo Upload with Gallery Display
**Features:**
- Admin can upload photos from `/admin/photos`
- Photos stored in `public/uploads/` folder
- Database tracks: title, category, description, image path, featured status
- Gallery page (`/gallery`) displays all uploaded photos
- Featured photos displayed on homepage

## Database Schema Updates

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,  -- Changed from 'password'
  is_admin BOOLEAN DEFAULT FALSE,        -- Changed from 'role'
  theme ENUM('light', 'dark') DEFAULT 'light',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Gallery Photos Table
```sql
CREATE TABLE gallery_photos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL,
  image VARCHAR(255) NOT NULL,           -- Changed from 'image_path'
  featured BOOLEAN DEFAULT FALSE,        -- Added column
  uploaded_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
);
```

### Inquiries Table
```sql
CREATE TABLE inquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  subject VARCHAR(200),                  -- Added column
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## New Files Created

1. **SETUP_GUIDE.md** - Complete setup instructions for XAMPP + MySQL + Node.js
2. **QUICK_START.md** - 5-minute quick start guide
3. **CHANGES.md** - This file, documenting all changes

## Modified Files

1. **app.js**
   - Added multer imports and configuration
   - Updated `/login` to query database
   - Updated `/register` to save to database
   - Updated `/inquiry` to save to database
   - Updated `/admin` to display registered users
   - Replaced `/admin/photo` with file upload handler
   - Added `/admin/users` GET endpoint
   - Added `/admin/user/:id` DELETE endpoint

2. **database.sql**
   - Fixed column names to match code
   - Added `featured` column to photos table
   - Added `subject` column to inquiries table

3. **package.json**
   - Added `multer` dependency for file uploads

4. **.env.example**
   - Updated with proper database configuration
   - Clear instructions for XAMPP defaults

## Testing Checklist

- [ ] MySQL running in XAMPP
- [ ] Database imported successfully
- [ ] .env file created with DB credentials
- [ ] `npm install` completed
- [ ] App starts: `npm run dev`
- [ ] Home page loads: `http://localhost:3000`
- [ ] Admin login works: admin@photography.com / admin123
- [ ] Can register new user account
- [ ] New accounts persist after app restart
- [ ] Can upload photos in admin panel
- [ ] Uploaded photos appear in gallery
- [ ] Admin can view registered clients
- [ ] Inquiry form saves to database
- [ ] Admin can delete user accounts

## Dependencies Added

- **multer** ^1.4.5 - File upload handling

## Environment Variables Required

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=          # Leave blank if no password
DB_NAME=photography_portfolio
DB_PORT=3306
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key
```

## Security Notes

1. ✅ Passwords hashed using crypto.pbkdf2Sync
2. ✅ Parameterized SQL queries prevent injection
3. ✅ File uploads filtered by MIME type
4. ✅ File upload size limited to 10MB
5. ✅ Admin routes require authentication
6. ⚠️ TODO: Change admin password from default

## Next Steps for Production

1. Change admin credentials in database
2. Use stronger JWT_SECRET
3. Enable HTTPS/SSL certificates
4. Set NODE_ENV=production in .env
5. Use environment-specific database configs
6. Add rate limiting to file uploads
7. Add CSRF protection
8. Add input validation on all forms
9. Setup automated backups for database
10. Use cloud storage (AWS S3) for images instead of local filesystem

