# Complete XAMPP + MySQL + Node.js Setup

## What is XAMPP?
XAMPP is a free local server package that includes:
- **X** - Cross Platform
- **A** - Apache (Web Server)
- **M** - MySQL (Database)
- **P** - PHP (Server Language)
- **P** - Perl (Server Language)

For this project, we only need the **MySQL** part from XAMPP.

---

## Installation Steps

### Step 1: Download XAMPP
1. Visit: https://www.apachefriends.org/download.html
2. Choose your OS: Windows, Mac, or Linux
3. Download latest version (8.0+)

### Step 2: Install XAMPP

**Windows:**
1. Run `xampp-windows-x64-installer.exe`
2. Click "Next" through installation
3. Choose installation folder (default: `C:\xampp`)
4. Finish installation
5. Launch XAMPP Control Panel

**Mac:**
1. Open the .dmg file
2. Drag XAMPP to Applications folder
3. Launch from Applications → XAMPP → manager-osx

**Linux:**
```bash
chmod +x xampp-linux-x64-installer.run
sudo ./xampp-linux-x64-installer.run
```

### Step 3: Start MySQL in XAMPP

1. Open XAMPP Control Panel
2. Look for "MySQL" in the list
3. Click **"Start"** button next to MySQL
4. You should see:
   - Status: **Running**
   - Port: 3306

---

## Database Setup with phpMyAdmin

### Access phpMyAdmin

1. Make sure Apache is also running (click Start next to Apache)
2. Open browser: **http://localhost/phpmyadmin**
3. You should see phpMyAdmin login screen

### Create Database

1. Click **"New"** button in left sidebar
2. Enter database name: **photography_portfolio**
3. Choose charset: **utf8mb4_unicode_ci**
4. Click **"Create"**

### Import Schema

1. Select **photography_portfolio** database (left sidebar)
2. Click **"Import"** tab (top menu)
3. Under "Choose File" → Click Browse
4. Select **`database.sql`** from your project folder
5. Click **"Go"** button
6. Success message appears!

### Verify Tables Created

In left sidebar, expand **photography_portfolio** and you should see:
- users
- gallery_photos
- inquiries
- bookings
- categories

---

## Node.js Setup

### Install Node.js

1. Visit: https://nodejs.org
2. Download **LTS version** (Long Term Support)
3. Run installer and complete setup
4. Verify installation:

```bash
node --version
npm --version
```

---

## Project Setup

### Step 1: Open Terminal/Command Prompt

**Windows:**
- Press `Win + R`
- Type: `cmd`
- Press Enter

**Mac/Linux:**
- Open Terminal app

### Step 2: Navigate to Project

```bash
# Example paths
cd C:\path\to\photography-portfolio        # Windows
cd /Users/yourname/photography-portfolio    # Mac
cd ~/photography-portfolio                  # Linux
```

### Step 3: Install Dependencies

```bash
npm install
```

This reads `package.json` and installs:
- express
- ejs
- express-session
- dotenv
- mysql2
- multer

### Step 4: Create .env File

Create a new file named `.env` in your project root:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=photography_portfolio
DB_PORT=3306
PORT=3000
NODE_ENV=development
JWT_SECRET=change-this-secret-key
```

**Important Notes:**
- If you set a MySQL password during XAMPP install, add it to `DB_PASSWORD`
- Don't share `.env` file (it's in .gitignore)
- `DB_USER=root` is XAMPP default
- `DB_PASSWORD=` is blank by default (leave empty if no password set)

### Step 5: Verify MySQL Connection

Before starting the app, confirm MySQL is running:

```bash
# Windows
netstat -ano | findstr 3306

# Mac/Linux
lsof -i :3306
```

You should see MySQL listening on port 3306.

### Step 6: Start the App

```bash
npm run dev
```

You should see:
```
[v0] MySQL connection successful
[v0] Server running on http://localhost:3000
[v0] Demo Credentials: admin@photography.com / admin123
```

### Step 7: Open in Browser

Navigate to: **http://localhost:3000**

You should see the photography portfolio homepage!

---

## Common Xampp Issues & Fixes

### ❌ MySQL Won't Start

**Cause:** Port 3306 already in use

**Fix Windows:**
```powershell
netstat -ano | findstr :3306
taskkill /PID <NUMBER> /F
# Then click Start in XAMPP
```

**Fix Mac/Linux:**
```bash
lsof -ti:3306 | xargs kill -9
```

### ❌ Can't Access phpMyAdmin

**Cause:** Apache not running

**Fix:** In XAMPP Control Panel, click "Start" next to Apache

### ❌ "Access denied for user 'root'@'localhost'"

**Cause:** Wrong password in .env

**Fix:** 
1. If you didn't set a password during XAMPP install, leave `DB_PASSWORD=` empty
2. If you set a password, update it in .env
3. To reset: Uninstall MySQL and reinstall XAMPP

### ❌ "Unknown database 'photography_portfolio'"

**Cause:** Database not created

**Fix:** 
1. Open phpMyAdmin: http://localhost/phpmyadmin
2. Follow "Create Database" steps above
3. Import the database.sql file

### ❌ "Connection refused" when starting app

**Cause:** MySQL not running or wrong port

**Fix:**
1. Check XAMPP Control Panel - MySQL should show "Running"
2. Verify port in .env matches: `DB_PORT=3306`
3. Try stopping/starting MySQL again

---

## Manage XAMPP

### Stop Services

In XAMPP Control Panel:
1. Click "Stop" next to MySQL
2. Click "Stop" next to Apache (if running)

### Start Services

In XAMPP Control Panel:
1. Click "Start" next to MySQL
2. Click "Start" next to Apache (optional)

### Access Database from Command Line

```bash
mysql -u root -p

# If no password, just press Enter when asked for password
# If you have a password, type it
```

Then you can run SQL commands:
```sql
SHOW DATABASES;
USE photography_portfolio;
SHOW TABLES;
SELECT * FROM users;
```

Type `EXIT;` to quit.

---

## Production Deployment

For production, DON'T use XAMPP. Instead use:

- **Managed Database Services:**
  - Heroku Postgres
  - AWS RDS
  - Google Cloud SQL
  - DigitalOcean Managed Databases

- **Hosting Platforms:**
  - Vercel (Node.js)
  - Heroku (Node.js + Database)
  - DigitalOcean App Platform
  - AWS EC2 + RDS

See SETUP_GUIDE.md for more deployment options.

---

## Quick Reference

| Task | Command |
|------|---------|
| Install dependencies | `npm install` |
| Start app | `npm run dev` |
| Access phpMyAdmin | http://localhost/phpmyadmin |
| Access app | http://localhost:3000 |
| Admin login | admin@photography.com / admin123 |
| Stop MySQL | XAMPP Control Panel → MySQL → Stop |
| View MySQL | Command: `mysql -u root -p` |

---

## Support

If you encounter issues:

1. Check console logs for `[v0]` messages
2. Ensure MySQL is running in XAMPP
3. Verify .env file has correct credentials
4. Restart XAMPP services
5. Check CHANGES.md for detailed fix information

