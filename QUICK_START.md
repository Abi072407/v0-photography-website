# Quick Start Guide - 5 Minutes to Run

## Prerequisites Installed?
- [ ] XAMPP (MySQL running)
- [ ] Node.js v16+
- [ ] This project folder

---

## Step 1: Database Setup (2 minutes)

### Option A: Using phpMyAdmin (Easiest)
```
1. Open http://localhost/phpmyadmin
2. Create new database: "photography_portfolio"
3. Click Import tab → Select "database.sql" → Click Go
4. Done!
```

### Option B: Using Command Line
```bash
mysql -u root -p
```
Then copy & paste entire contents of `database.sql` and press Enter.

---

## Step 2: Install Dependencies (1 minute)

```bash
npm install
```

---

## Step 3: Create .env File (1 minute)

Create file `.env` in project root:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=photography_portfolio
DB_PORT=3306
PORT=3000
NODE_ENV=development
JWT_SECRET=my-secret-key
```

**If you set a MySQL password in XAMPP**, update `DB_PASSWORD` value.

---

## Step 4: Start the App (1 minute)

```bash
npm run dev
```

Expected output:
```
[v0] MySQL connection successful
[v0] Server running on http://localhost:3000
[v0] Demo Credentials: admin@photography.com / admin123
```

---

## Step 5: Open in Browser

```
http://localhost:3000
```

---

## Test Login
- **Email:** `admin@photography.com`
- **Password:** `admin123`
- **URL:** `http://localhost:3000/login`

---

## Features to Test

1. **Home Page** - `/` - View featured photos
2. **Gallery** - `/gallery` - Browse all photos
3. **Register** - `/register` - Create new account
4. **Login** - `/login` - Sign in
5. **Profile** - `/profile` - View your bookings (after login)
6. **Admin Dashboard** - `/admin` - Manage photos, bookings, inquiries, users
7. **Upload Photos** - Admin → Photo Gallery → Upload
8. **Manage Clients** - Admin → Users tab

---

## Common Issues

### ❌ "Error: listen EADDRINUSE :::3000"
Port 3000 already in use.

**Windows (PowerShell as Admin):**
```powershell
netstat -ano | findstr :3000
taskkill /PID <NUMBER> /F
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

### ❌ "Error: connect ECONNREFUSED 127.0.0.1:3306"
MySQL not running.
- Open XAMPP Control Panel
- Click "Start" next to MySQL

### ❌ "Unknown database 'photography_portfolio'"
Database not created. Redo Step 1.

### ❌ "Cannot find module 'express'"
Dependencies not installed. Run:
```bash
npm install
```

---

## File Structure

```
project/
├── app.js                 # Main server file
├── database.sql          # Database schema
├── package.json          # Dependencies
├── .env.example          # Environment template
├── .env                  # Your actual config (create this)
├── public/
│   ├── uploads/          # Uploaded photos saved here
│   └── style.css
└── views/                # EJS templates
    ├── index.ejs
    ├── gallery.ejs
    ├── login.ejs
    ├── register.ejs
    └── admin/
        ├── dashboard.ejs
        ├── photos.ejs
        ├── bookings.ejs
        └── inquiries.ejs
```

---

## Next Steps

1. Change admin password at `/admin/settings`
2. Customize site content
3. Upload your own photos
4. Update business information
5. Deploy to production

---

## Support

Check logs in console for `[v0]` messages - these help debug issues.

