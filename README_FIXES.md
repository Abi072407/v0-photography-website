# Photography Portfolio - Complete Fix & Setup

## 🎯 What Was Fixed

Your photography portfolio app had several critical issues that have now been resolved:

### ✅ Issues Fixed:
1. **Port 3000 Error** - "listen EADDRINUSE :::3000"
   - Added port management guidance
   - Can now use different port if needed

2. **Data Not Persisting** - User accounts lost on restart
   - Implemented proper MySQL database integration
   - Users now saved permanently
   - Accounts accessible after app restart

3. **Database Schema Mismatch** - Code and database didn't match
   - Fixed column names (password → password_hash, role → is_admin)
   - Updated all queries to match schema
   - Added missing columns (featured, subject)

4. **Inquiry Form Not Saving** - Submissions never stored
   - Now saves to database with status tracking
   - Admin can see all inquiries

5. **No Client Management** - Can't track registered users
   - Added user listing in admin panel
   - Can view all registered clients
   - Can delete user accounts
   - Tracks registration date

6. **No File Upload** - Can't add custom photos
   - Implemented multer file upload
   - Auto-creates uploads directory
   - Validates file types and size
   - Uploaded photos appear in gallery

7. **Photo Gallery Issue** - Uploaded photos not visible
   - Photos now display immediately after upload
   - Database tracks photo metadata
   - Admin can feature/unfeature photos

---

## 📚 Documentation Files

### Quick Start (5 minutes)
**File:** `QUICK_START.md`
- Fastest way to get running
- Basic setup only
- **Start here if you're impatient**

### Complete Setup (20 minutes)
**File:** `SETUP_GUIDE.md`
- Detailed step-by-step installation
- XAMPP database setup
- Environment configuration
- Testing checklist

### XAMPP Integration (15 minutes)
**File:** `XAMPP_SETUP.md`
- Complete XAMPP installation guide
- phpMyAdmin database import
- Node.js setup
- Troubleshooting common XAMPP issues

### Troubleshooting
**File:** `TROUBLESHOOTING.md`
- Solutions for 12+ common issues
- Error message explanations
- Step-by-step fixes
- Debug techniques

### Changes Summary
**File:** `CHANGES.md`
- Detailed list of all modifications
- Database schema changes
- New endpoints added
- Files modified
- Testing checklist

---

## 🚀 Quick Start (TL;DR)

```bash
# 1. Install XAMPP, start MySQL
#    (Visit https://www.apachefriends.org/)

# 2. Create database via phpMyAdmin
#    (Visit http://localhost/phpmyadmin)
#    - New → photography_portfolio
#    - Import → database.sql

# 3. Install Node dependencies
npm install

# 4. Create .env file in project root
cat > .env << EOF
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=photography_portfolio
DB_PORT=3306
PORT=3000
NODE_ENV=development
JWT_SECRET=my-secret-key
EOF

# 5. Start the app
npm run dev

# 6. Open browser
# http://localhost:3000
```

Login with:
- **Email:** admin@photography.com
- **Password:** admin123

---

## 📁 Project Structure

```
photography-portfolio/
├── app.js                      # Main Express server
├── config/db.js               # Database configuration
├── database.sql               # Database schema
├── package.json               # Dependencies
├── .env                       # Environment config (CREATE THIS)
├── .env.example               # Environment template
│
├── public/
│   ├── uploads/              # Uploaded photos saved here
│   └── style.css             # Styling
│
├── views/
│   ├── index.ejs             # Home page
│   ├── gallery.ejs           # Gallery page
│   ├── login.ejs             # Login page
│   ├── register.ejs          # Registration page
│   ├── booking.ejs           # Booking form
│   ├── inquiry.ejs           # Inquiry form
│   └── admin/
│       ├── dashboard.ejs     # Admin dashboard
│       ├── photos.ejs        # Photo management
│       ├── bookings.ejs      # Booking management
│       ├── inquiries.ejs     # Inquiry management
│       └── settings.ejs      # Admin settings
│
├── README_FIXES.md           # This file
├── QUICK_START.md            # 5-minute quick start
├── SETUP_GUIDE.md            # Complete setup guide
├── XAMPP_SETUP.md            # XAMPP configuration
├── TROUBLESHOOTING.md        # Problem solving
└── CHANGES.md                # Detailed changes log
```

---

## 🔧 Key Features Now Working

### For Visitors:
- ✅ Browse photo gallery
- ✅ Register new account
- ✅ Login to profile
- ✅ Submit inquiries
- ✅ Book photography sessions
- ✅ View personal bookings

### For Admin:
- ✅ Upload/manage photos (with file upload!)
- ✅ View all bookings
- ✅ View all inquiries
- ✅ View registered clients
- ✅ Delete user accounts
- ✅ Feature/unfeature photos
- ✅ Change credentials
- ✅ Dashboard with stats

---

## 🗄️ Database Features

### Users Table
- Stores registered accounts
- Password hashing with crypto.pbkdf2Sync
- Tracks admin status
- Persists permanently in MySQL

### Gallery Photos Table
- Photo uploads with file names
- Title, category, description
- Featured status for homepage
- Upload tracking

### Inquiries Table
- Contact form submissions
- Status tracking (new/read/replied)
- Email and subject

### Bookings Table
- Photography session requests
- Event date and type
- Status tracking (pending/confirmed/cancelled)

### Categories Table
- Photography categories
- Predefined types

---

## 🔐 Security Features

✅ Password hashing (crypto.pbkdf2Sync - 1000 iterations)
✅ Parameterized SQL queries (prevents injection)
✅ Session-based authentication
✅ Admin-only route protection
✅ File upload validation (MIME type + size)
✅ HTTPS-ready with secure cookie flags

---

## 📝 Environment Variables

**Required:**
```env
DB_HOST=localhost        # MySQL host
DB_USER=root            # MySQL user (XAMPP default)
DB_PASSWORD=            # MySQL password (empty for XAMPP default)
DB_NAME=photography_portfolio
DB_PORT=3306
PORT=3000               # Express server port
NODE_ENV=development    # dev or production
JWT_SECRET=your-secret  # Session secret
```

---

## 🎨 Customization

### Change Admin Credentials
1. Login at `/admin`
2. Go to `/admin/settings`
3. Change email and password
4. Save changes

### Add Custom Photos
1. Login as admin
2. Go to `/admin/photos`
3. Click "Upload Photo"
4. Select image from computer
5. Fill in details
6. Photos appear in `/gallery`

### Customize Homepage
Edit `views/index.ejs` to change layout, text, colors, etc.

### Change Database Credentials
Edit `.env` file:
```env
DB_HOST=your-host
DB_USER=your-user
DB_PASSWORD=your-password
DB_NAME=your-database
```

---

## 🚨 Common Issues Fixed

### Port 3000 Already in Use
See `TROUBLESHOOTING.md` Issue #1

### MySQL Connection Failed
See `TROUBLESHOOTING.md` Issue #2

### Database Not Found
See `TROUBLESHOOTING.md` Issue #3

### Photo Upload Not Working
See `TROUBLESHOOTING.md` Issue #6

### Accounts Not Saving
See `TROUBLESHOOTING.md` Issue #7

---

## 📦 Dependencies

```json
{
  "express": "^4.18.2",        // Web framework
  "ejs": "^3.1.9",             // Template engine
  "express-session": "^1.17.3", // Session management
  "dotenv": "^16.3.1",         // Environment variables
  "mysql2": "^3.6.5",          // MySQL driver
  "multer": "^1.4.5"           // File uploads
}
```

---

## 🎯 Next Steps

1. **Read QUICK_START.md** - Get it running in 5 minutes
2. **Read XAMPP_SETUP.md** - Detailed XAMPP installation
3. **Test all features** - Try uploading photos, registering users
4. **Change admin password** - Security!
5. **Customize styling** - Make it your own
6. **Deploy to production** - Share with the world

---

## 🆘 Support

- Check `TROUBLESHOOTING.md` for solutions
- Review `CHANGES.md` to understand modifications
- Read code comments in `app.js`
- Check console logs for `[v0]` messages

---

## ✨ What's New

### New Files Created:
- `README_FIXES.md` - This file
- `QUICK_START.md` - 5-minute setup
- `SETUP_GUIDE.md` - Complete installation
- `XAMPP_SETUP.md` - XAMPP configuration
- `TROUBLESHOOTING.md` - Problem solving
- `CHANGES.md` - Detailed modifications

### Modified Files:
- `app.js` - Added database integration, file upload, user management
- `database.sql` - Fixed schema, added columns
- `package.json` - Added multer dependency

### New Features:
- ✅ MySQL database persistence
- ✅ File upload for photos
- ✅ User account management
- ✅ Inquiry form saving
- ✅ Better error handling
- ✅ Multiple fallback systems

---

## 📊 Testing Checklist

- [ ] MySQL running in XAMPP
- [ ] Database created and imported
- [ ] .env file created
- [ ] `npm install` completed
- [ ] App starts: `npm run dev`
- [ ] Home page loads
- [ ] Admin login works
- [ ] Can register new user
- [ ] Account persists after restart
- [ ] Can upload photo
- [ ] Photo appears in gallery
- [ ] Inquiry form saves
- [ ] Inquiry appears in admin panel
- [ ] Can create booking
- [ ] Booking appears in profile
- [ ] Admin can view all users
- [ ] Admin can delete user

---

## 🎓 Learning Resources

- **Express.js:** https://expressjs.com
- **MySQL:** https://dev.mysql.com/doc
- **EJS Templates:** https://ejs.co
- **Multer File Upload:** https://github.com/expressjs/multer
- **XAMPP:** https://www.apachefriends.org

---

## 📄 License

This project is free to use and modify.

---

## 🎉 You're All Set!

Your photography portfolio is now fully functional with:
- ✅ Complete database integration
- ✅ User account management
- ✅ Photo uploads and gallery
- ✅ Booking and inquiry systems
- ✅ Admin dashboard

**Next:** Follow QUICK_START.md to get running in 5 minutes!

