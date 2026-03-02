# Troubleshooting Guide

## Issue 1: Error - "listen EADDRINUSE :::3000"

**What it means:** Port 3000 is already being used by another application

**Causes:**
- Another instance of the app is still running
- Another application using port 3000
- Port 3000 locked from previous crash

### Fix - Windows (PowerShell as Admin)

```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID_NUMBER> /F

# Try starting app again
npm run dev
```

Example:
```powershell
C:\> netstat -ano | findstr :3000
  TCP    [::]:3000              [::]:0                 LISTENING       12345

C:\> taskkill /PID 12345 /F
SUCCESS: The process with PID 12345 has been terminated.

C:\> npm run dev
[v0] Server running on http://localhost:3000
```

### Fix - Mac/Linux

```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Try starting app again
npm run dev
```

### Alternative: Use Different Port

Edit `.env`:
```env
PORT=3001
```

Then start app:
```bash
npm run dev
# Now accessible at http://localhost:3001
```

---

## Issue 2: Error - "MySQL connection failed"

**What it means:** App cannot connect to MySQL database

**Symptoms:**
- Server starts but shows: `[v0] MySQL connection failed`
- Falls back to in-memory storage (data lost on restart)

### Causes & Fixes

#### Fix 1: MySQL Not Running

**XAMPP users:**
1. Open XAMPP Control Panel
2. Check "MySQL" row
3. If not "Running", click **Start**
4. Wait 5 seconds
5. Restart app: `npm run dev`

**Command line check:**
```bash
# Windows
netstat -ano | findstr 3306

# Mac/Linux
lsof -i :3306
```

#### Fix 2: Wrong Credentials in .env

```env
# Check these values
DB_HOST=localhost      # ✓ Correct
DB_USER=root          # ✓ Correct for XAMPP
DB_PASSWORD=          # Leave empty if no password
DB_NAME=photography_portfolio
DB_PORT=3306          # ✓ Default MySQL port
```

**If you set a MySQL password:**
```env
DB_PASSWORD=your_password_here
```

#### Fix 3: Database Not Created

```
# Open phpMyAdmin: http://localhost/phpmyadmin
1. Click "New" in left sidebar
2. Database name: photography_portfolio
3. Click "Create"
4. Click Import tab
5. Choose database.sql file
6. Click Go
```

#### Fix 4: Wrong Port

XAMPP default MySQL port is **3306**. If you changed it:

```bash
# Check MySQL port in XAMPP
# XAMPP Control Panel → MySQL → Config → my.ini
# Look for: port=3306

# Update .env to match
DB_PORT=3306
```

---

## Issue 3: Error - "Unknown database 'photography_portfolio'"

**What it means:** Database exists in MySQL but tables not created

### Fix

1. Open phpMyAdmin: **http://localhost/phpmyadmin**
2. Select **photography_portfolio** database
3. Click **Import** tab
4. Browse to **database.sql**
5. Click **Go**

Wait for success message. Check that these tables now exist:
- users
- gallery_photos
- inquiries
- bookings
- categories

---

## Issue 4: Error - "Cannot find module 'express'"

**What it means:** Node.js dependencies not installed

### Fix

```bash
npm install
```

Wait for completion. You should see:
```
added 123 packages in 45s
```

---

## Issue 5: Login Not Working - Invalid Credentials

**Symptom:** "Invalid credentials" error even with correct password

**Causes:**

### Cause 1: Using Wrong Admin Credentials

Default credentials:
- **Email:** admin@photography.com
- **Password:** admin123

Try these exact credentials. If still failing:

### Cause 2: Data Not Persisted from Registration

Check that MySQL connection succeeded:
- Look for `[v0] MySQL connection successful` in console logs
- If not present, see "Issue 2: MySQL connection failed"

### Cause 3: User Data Corrupted

Fix the admin account manually:

```bash
# Connect to MySQL
mysql -u root -p
# Press Enter if no password

# Run these commands
USE photography_portfolio;
SELECT * FROM users;

# If admin doesn't exist, insert new admin:
INSERT INTO users (name, email, password_hash, is_admin, theme) 
VALUES ('Admin', 'admin@photography.com', '0f1f2f3f4f5f6f7f8f9f0f1f2f3f4f5f6f7f8f9f0f1f2f3f4f5f6f7f8f9f0f1f', 1, 'light');
```

---

## Issue 6: Photo Upload Not Working

**Symptom:** Upload fails or photos don't appear

### Fix 1: Missing Uploads Directory

The app should auto-create it, but manually create if needed:

**Windows:**
```
Right-click project folder → New → Folder
Name it: public/uploads
```

**Mac/Linux:**
```bash
mkdir -p public/uploads
```

### Fix 2: File Size Too Large

Max file size: 10MB

**Fix:** Choose smaller image

### Fix 3: Invalid File Type

Allowed types:
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)

**Fix:** Convert image to one of these formats

### Fix 4: Upload Endpoint Error

Check console logs for errors:
- Look for `[v0] Error uploading photo:`
- Note the specific error message

---

## Issue 7: Registration Not Saving

**Symptom:** Account created but lost on app restart

**Cause:** MySQL not connected, storing in memory only

### Fix

Ensure MySQL is running:
1. XAMPP Control Panel → MySQL → Start
2. Check console for: `[v0] MySQL connection successful`
3. Test registration again
4. Restart app - account should persist

---

## Issue 8: Admin Page Access Denied

**Symptom:** Redirected to login when accessing /admin

**Causes:**

### Cause 1: Not Logged In
Go to `/login` and sign in first

### Cause 2: Not an Admin Account
Admin account created differently. Use:
- **Email:** admin@photography.com
- **Password:** admin123

### Cause 3: Session Expired
Log out and log in again:
- Click logout (if available)
- Or clear browser cookies: Settings → Clear browsing data

---

## Issue 9: No Styled CSS / Ugly Layout

**Symptom:** Page loads but looks plain/broken

### Fix 1: CSS File Missing

Check that file exists: `/public/style.css`

If missing, create it with basic styles or check routing.

### Fix 2: MIME Type Error

Verify app.js has:
```javascript
app.use(express.static(path.join(__dirname, 'public')));
```

This line serves static files (CSS, images, etc.)

---

## Issue 10: Inquiry Form Not Saving

**Symptom:** Form submits but inquiry never received

### Fix

Ensure MySQL is connected:
1. Check console: `[v0] MySQL connection successful`
2. Check that inquiries table exists
3. Try submitting inquiry again
4. Check if MySQL is running

---

## Issue 11: App Crashes or Won't Start

**Symptom:** No error message, app just won't run

### Fix 1: Check Node Version

```bash
node --version
```

Should be v16 or higher. If older, upgrade Node.js from https://nodejs.org

### Fix 2: Clear npm Cache

```bash
npm cache clean --force
npm install
npm run dev
```

### Fix 3: Check for Syntax Errors

Look at console output carefully. Look for:
- SyntaxError
- ReferenceError
- Cannot find module

### Fix 4: Reinstall Everything

```bash
# Remove node_modules
rm -rf node_modules
npm cache clean --force

# Reinstall
npm install

# Try again
npm run dev
```

---

## Issue 12: Profile Page Shows No Bookings

**Symptom:** User logged in but no bookings displayed

### Causes:

1. **No bookings made yet** - Create a booking at /booking
2. **Bookings not saved** - Check MySQL is running
3. **Wrong user email** - Bookings filtered by email

### Fix

1. Ensure MySQL connected
2. Make a new booking
3. Go to /profile
4. Booking should appear

---

## Debug Console

Use these browser tools to debug:

**Chrome/Edge:**
1. Press `F12`
2. Go to "Network" tab
3. Make request (submit form, upload file, etc.)
4. Look for red errors
5. Click request to see details

**Firefox:**
1. Press `Ctrl+Shift+E` (Windows) or `Cmd+Shift+E` (Mac)
2. Go to "Network" tab
3. Reproduce the issue
4. Look for failed requests (red)

---

## Server Console Logs

Watch these logs while troubleshooting:

```
[v0] MySQL connection successful     ✓ Database connected
[v0] MySQL connection failed         ✗ Database issue
[v0] Error uploading photo:          ✗ File upload error
[v0] Error updating inquiry:         ✗ Inquiry save error
[v0] Login error:                    ✗ Login failed
```

---

## Still Not Working?

1. **Read XAMPP_SETUP.md** - Step-by-step XAMPP configuration
2. **Read SETUP_GUIDE.md** - Complete installation guide
3. **Check CHANGES.md** - All modifications made
4. **Read app.js comments** - Code documentation

### Last Resort

Delete everything and start fresh:

```bash
# Delete all local data
rm -rf node_modules
rm .env

# Reset to clean state
npm cache clean --force

# Follow QUICK_START.md from beginning
npm install

# Create new .env from .env.example
# Copy all content from .env.example to new .env

npm run dev
```

---

## Getting Help

When asking for help, provide:

1. Error message (copy/paste from console)
2. What you were doing when it happened
3. Your .env file (without passwords)
4. Console logs (copy from terminal/PowerShell)
5. Steps you've already tried

