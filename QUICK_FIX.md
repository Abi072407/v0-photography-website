# Quick Fix Guide - All Issues Resolved

## What Was Fixed

### 1. Photo Upload Error (JSON Parse Error)
**Problem:** Server returned HTML instead of JSON when uploading photos
**Fix:** Changed frontend to use FormData instead of base64 JSON encoding
- Frontend now properly sends multipart/form-data
- Backend receives file via multer middleware
- Better error messages for upload failures

### 2. Port 3000 Already in Use
**Problem:** EADDRINUSE error when starting server
**Solution Added:**
- Server now detects port conflicts
- Provides clear error message with solutions
- Shows commands to kill blocking process
- Allows changing port: `PORT=3001 npm run dev`

### 3. Photo Gallery Not Showing Uploaded Images
**Problem:** Photos not visible after upload
**Fix:** 
- Proper file storage in `/public/uploads/`
- Correct image URL paths in database
- Frontend fetches from correct path

### 4. Improved Error Handling
- Multer errors now caught and returned as JSON
- File size validation (10MB limit)
- Image type validation (JPEG, PNG, GIF, WebP only)
- All database operations have try-catch

### 5. Database Persistence
- Admin account hash corrected
- Inquiry form saves to database
- Users persist across server restarts (when using MySQL)
- Client management working

## How to Run Now

### Step 1: Kill Port 3000 (if needed)
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Step 2: Start Server
```bash
npm install
npm run dev
```

### Step 3: Login
- Email: `admin@photography.com`
- Password: `admin123`

### Step 4: Upload Photos
1. Go to Admin > Manage Photos
2. Click "+ Upload Photo"
3. Fill in title, category, description
4. Select image file
5. Click "Upload Photo"
6. Photo appears in gallery immediately

## Testing Checklist

- [ ] Server starts without port errors
- [ ] Admin login works
- [ ] Photo upload works without JSON errors
- [ ] Photos visible in gallery
- [ ] Photos visible on homepage (featured)
- [ ] Inquiry form submits successfully
- [ ] Client accounts show in admin dashboard
- [ ] Can toggle featured photos
- [ ] Can delete photos

## If Still Having Issues

1. **Photo upload still failing?**
   - Check browser console for errors (F12)
   - Verify `/public/uploads/` folder exists
   - Check server logs for error messages

2. **Admin login not working?**
   - Verify database was imported with latest schema
   - Check admin hash matches in database

3. **Photos not showing?**
   - Clear browser cache (Ctrl+Shift+Delete)
   - Verify file uploaded to `/public/uploads/`
   - Check image URL in browser DevTools Network tab

4. **Database connection issues?**
   - Verify MySQL is running
   - Check `.env` file has correct credentials
   - Try running with in-memory storage (no DB) to test

See `TROUBLESHOOTING.md` for more detailed help.
