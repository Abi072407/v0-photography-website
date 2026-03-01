# Photo Upload & Admin Security Guide

## How to Upload and Feature Photos

### Step 1: Access Photo Management
1. Login to admin dashboard at `/admin`
2. Click "Manage Photos" in the sidebar
3. Click the "+ Add Photo" button

### Step 2: Upload a Photo
1. Fill in the photo details:
   - **Photo Title**: Name of the photo (e.g., "Wedding of Sarah & John")
   - **Category**: Wedding, Portrait, Event, Birthday, or Corporate
   - **Description**: Brief description of the photo
   - **Select Photo File**: Click to browse and select an image from your computer

2. Click "Upload Photo" button
3. The photo will appear in your gallery

### Step 3: Feature Photos for Homepage
1. Go to "Manage Photos"
2. Look for the photo you want to feature
3. Click "Feature" button to make it appear on the homepage
4. Click "Unfeature" to remove it from the homepage
5. Featured photos show a blue border indicator

### Photo Display
- **Featured photos** automatically appear on the homepage under "Featured Work"
- **All photos** appear in the Gallery page
- Photos are stored as base64 data (no file uploads needed)

---

## How to Change Admin Credentials (Security)

### Why Change Credentials?
- **Security**: Change default admin password after setup
- **Access Control**: Update email for password recovery
- **Protection**: Keep your admin account secure from unauthorized access

### Step 1: Access Settings
1. Login to admin dashboard
2. Click "Settings" in the sidebar (at the bottom)
3. You'll see "Change Login Credentials" form

### Step 2: Change Password
1. **Enter current password**: Your existing admin password
2. **Enter new password**: Strong password (mix of uppercase, lowercase, numbers, symbols)
3. **Confirm new password**: Retype the new password
4. Click "Update Credentials"

### Step 3: Change Email
1. **Enter current password**: Your existing admin password
2. **Enter new email**: New email address for admin account
3. Leave password fields blank if you only want to change email
4. Click "Update Credentials"

### Step 4: Change Both Email & Password
1. Fill in all fields:
   - Current password (required)
   - New email (optional)
   - New password (optional)
   - Confirm new password
2. Click "Update Credentials"
3. Account will update and you'll see confirmation message

---

## Security Best Practices

### Strong Password Guidelines
✓ Use at least 12 characters
✓ Mix uppercase and lowercase letters
✓ Include numbers (0-9)
✓ Include special characters (!@#$%^&*)
✓ Don't use personal information
✓ Don't reuse old passwords

### Examples of Strong Passwords
- NeverLess2024!Secure#Admin
- PhotographyAdmin@2024Secure
- SecurePass123!PhotoAdmin

### Examples of Weak Passwords (AVOID)
✗ admin123
✗ password
✗ 12345678
✗ neverless
✗ your birth year

---

## File Changes Made

### New Files Created:
- `/views/admin/settings.ejs` - Admin settings page for credential changes

### Files Modified:
- `app.js` - Added routes for:
  - `GET /admin/settings` - Display settings page
  - `POST /admin/change-credentials` - Process credential updates
  - Modified `/admin/photo` POST - Now accepts base64 image data

- `views/admin/photos.ejs` - Updated photo upload form to:
  - Handle file selection from computer
  - Convert images to base64
  - Display uploaded images

- `views/admin/bookings.ejs` - Added Settings link to sidebar
- `views/admin/inquiries.ejs` - Added Settings link to sidebar
- `views/admin/dashboard.ejs` - Added Settings link to sidebar

---

## Troubleshooting

### Photos not showing after upload?
1. Check browser console for errors (F12 > Console tab)
2. Make sure image file size is reasonable (under 5MB recommended)
3. Try refreshing the page after upload

### Can't change credentials?
1. Verify you entered current password correctly
2. Ensure new passwords match in confirmation field
3. Check that email format is valid
4. Try refreshing and logging in again

### Forgot admin password?
Currently there's no password recovery. You would need to:
1. Stop the server (Ctrl+C)
2. Reset the admin account in app.js code
3. Restart the server

For production, consider adding email-based password recovery.

---

## Feature Summary

✅ Upload photos from your computer
✅ Auto-display featured photos on homepage
✅ Organize by category (Wedding, Portrait, Event, etc.)
✅ Change admin email anytime
✅ Change admin password securely
✅ View all settings in one secure page
✅ Strong password validation
