# Photography Portfolio Setup Guide

## System Requirements
- **XAMPP** (MySQL + PHP + Apache)
- **Node.js** (v16+)
- **npm** or **yarn**

---

## Step 1: Install XAMPP

### Windows/Mac/Linux:
1. Download XAMPP from [https://www.apachefriends.org/](https://www.apachefriends.org/)
2. Install XAMPP to `C:\xampp` (Windows) or `/Applications/XAMPP` (Mac)
3. Launch XAMPP Control Panel
4. Start **MySQL** and **Apache** (if you need the web interface)

---

## Step 2: Set Up MySQL Database

### Using phpMyAdmin (GUI):
1. Open http://localhost/phpmyadmin in your browser
2. Click **"New"** in left sidebar
3. Create database: `photography_portfolio`
4. Import the `database.sql` file:
   - Select the database `photography_portfolio`
   - Click **"Import"** tab
   - Choose `database.sql` from the project folder
   - Click **"Go"**

### Using Command Line:
```bash
# Open MySQL command prompt
mysql -u root -p

# Then run:
CREATE DATABASE IF NOT EXISTS photography_portfolio;
USE photography_portfolio;

# Copy and paste entire contents of database.sql
```

---

## Step 3: Configure Environment Variables

Create a `.env` file in your project root:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=photography_portfolio
DB_PORT=3306

# Server Configuration
PORT=3000
NODE_ENV=development

# Session Configuration
JWT_SECRET=your-secret-key-change-this
```

**Important:** 
- If you set a MySQL password during XAMPP setup, update `DB_PASSWORD`
- Do NOT commit `.env` to git (it's in .gitignore)

---

## Step 4: Kill Existing Process on Port 3000

### Windows (PowerShell as Admin):
```bash
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

### Mac/Linux:
```bash
lsof -ti:3000 | xargs kill -9
```

---

## Step 5: Install Dependencies

```bash
# Navigate to project folder
cd /path/to/photography-portfolio

# Install Node packages
npm install

# Or if you prefer yarn
yarn install
```

---

## Step 6: Start the Application

```bash
# Development mode with auto-restart
npm run dev

# Or production mode
npm start
```

The app will start at: **http://localhost:3000**

---

## Step 7: Verify Database Connection

### Check MySQL Status:
- XAMPP Control Panel should show "Running" next to MySQL
- In phpMyAdmin, you should see `photography_portfolio` database with tables

### Check App Status:
- Open http://localhost:3000 in browser
- You should see the photography portfolio homepage
- Check console logs for `[v0] MySQL connection successful`

---

## Admin Credentials

**Email:** `admin@photography.com`
**Password:** `admin123`

⚠️ **Change these after first login!**

---

## Troubleshooting

### Error: "connect ECONNREFUSED 127.0.0.1:3306"
- MySQL is not running in XAMPP
- Start MySQL from XAMPP Control Panel

### Error: "Unknown database 'photography_portfolio'"
- Database not created
- Run the database.sql file through phpMyAdmin or command line

### Error: "listen EADDRINUSE :::3000"
- Port 3000 already in use
- Follow Step 4 to kill the process, or change PORT in .env

### Error: "Cannot find module 'express'"
- Dependencies not installed
- Run `npm install` again

---

## File Upload Feature (Photos)

1. Go to **Admin Dashboard** → **Photo Gallery**
2. Click **"Upload Photo"**
3. Select an image file from your computer
4. Fill in title, category, description
5. Click **"Upload"**
6. Photos appear in gallery and admin dashboard

Images are stored in `public/uploads/` directory.

---

## Manage Client Accounts

The admin can view all registered users in:
- **Admin Dashboard** → **Users** section
- View, edit, or delete client accounts
- Change user roles between regular user and admin

---

## Next Steps

1. Customize your photography portfolio
2. Change admin credentials
3. Add your own photos
4. Update business information
5. Deploy to production (Vercel, Heroku, etc.)

