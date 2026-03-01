# Quick Update Guide - Copy These Files

## Files to Copy to Your Project

### Step 1: Copy These 4 View Files
```
FROM v0 → TO Your Project
views/admin/dashboard.ejs → /views/admin/dashboard.ejs (REPLACE)
views/admin/bookings.ejs → /views/admin/bookings.ejs (NEW)
views/admin/inquiries.ejs → /views/admin/inquiries.ejs (NEW)
views/admin/photos.ejs → /views/admin/photos.ejs (NEW)
```

### Step 2: Update app.js Routes

Find this section in your `app.js`:
```javascript
// Admin routes
app.get('/admin', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  res.render('admin/dashboard', { bookings, inquiries, photos, user: req.session.user });
});

app.get('/admin/dashboard', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.status(403).render('404');
  res.render('admin/dashboard', { bookings, inquiries, photos, user: req.session.user });
});
```

ADD these lines right after the above section:
```javascript
app.get('/admin/photos', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  res.render('admin/photos', { photos, user: req.session.user });
});

app.get('/admin/bookings', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  res.render('admin/bookings', { bookings, user: req.session.user });
});

app.get('/admin/inquiries', (req, res) => {
  if (!req.session.user || !req.session.user.isAdmin) return res.redirect('/login');
  res.render('admin/inquiries', { inquiries, user: req.session.user });
});
```

## What Changed

### Dashboard Now Shows:
- Clean overview with 3 stat cards
- Total Bookings with "View & Manage" link
- Total Inquiries with "View & Manage" link  
- Total Photos with "View & Manage" link
- No scrolling needed - everything visible at once

### New Dedicated Pages:

**Manage Bookings** (`/admin/bookings`)
- Full table of all booking requests
- Edit status: Pending → Approved → Rejected
- Delete any booking
- Shows: Name, Email, Event Type, Date, Status

**Client Inquiries** (`/admin/inquiries`)
- Card layout showing full inquiry details
- Mark as: New → Read → Replied
- Delete any inquiry
- Shows: Name, Email, Subject, Full Message, Date

**Manage Photos** (`/admin/photos`)
- Grid gallery of all photos
- Mark as Featured/Unfeatured
- Featured photos auto-display on homepage/gallery
- Upload new photos via modal dialog
- Delete any photo

## Features Preserved
✓ Admin authentication check on all pages
✓ All CRUD operations still work (Create, Read, Update, Delete)
✓ Status dropdowns
✓ Delete buttons with confirmation
✓ Sidebar navigation
✓ In-memory data storage
✓ Feature toggle for photos
✓ Dark/Light mode toggle

## No Database Changes Needed
All data operations use in-memory storage (JavaScript arrays):
- `photos` array
- `bookings` array  
- `inquiries` array
- `users` array

## Testing After Update

1. **Dashboard**
   - Navigate to `/admin`
   - See 3 stat cards
   - Stats match actual data

2. **Manage Bookings**
   - Click "View & Manage" on Booking card OR navigate to `/admin/bookings`
   - See all bookings in table
   - Change status with dropdown
   - Delete works with confirmation
   - Count matches dashboard

3. **Client Inquiries**
   - Click "View & Manage" on Inquiries card OR navigate to `/admin/inquiries`
   - See all inquiries in cards
   - Change status with dropdown
   - Delete works with confirmation
   - Count matches dashboard

4. **Manage Photos**
   - Click "View & Manage" on Photos card OR navigate to `/admin/photos`
   - See all photos in grid
   - Toggle Featured status
   - Featured photos show blue badge
   - Click Upload to add new photo
   - Delete works with confirmation
   - Count matches dashboard
   - Featured photos appear on homepage

5. **Sidebar Navigation**
   - Active link highlights in blue
   - All links work properly
   - Logout button works

## Troubleshooting

**Photos not showing on homepage?**
- Make sure photos have `featured: true`
- Refresh the page to clear cache
- Check browser console for errors

**Stat counts wrong?**
- Check that booking/inquiry forms still POST data correctly
- Verify data is saved to arrays
- Visit `/debug/data` endpoint to see current data

**Styles look broken?**
- Ensure `/css/style.css` exists
- Check that CSS variables (--primary, --accent) are defined
- Clear browser cache

**Routes not found?**
- Make sure new routes are added to app.js after existing admin routes
- Check that files are named exactly as specified
- Verify `/views/admin/` folder exists

## That's It!
Your admin dashboard is now fully refactored with separate management pages. All functionality works exactly the same - just better organized!
