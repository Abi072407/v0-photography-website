# Neverless Photography - Complete Testing Guide

## System Overview
The app is now fully functional with:
- User authentication (login/register)
- Admin dashboard with photo management
- Featured photos system
- Booking request management
- Inquiry/contact form management
- Dynamic gallery and homepage

## Setup
1. **Start the server**: `npm run dev`
2. **Access the app**: http://localhost:3000
3. **Debug data**: http://localhost:3000/debug/data (shows all stored data)

## Admin Testing

### Login as Admin
1. Go to `/login`
2. Email: `admin@photography.com`
3. Password: `admin123`
4. Should redirect to `/admin` dashboard

### Admin Dashboard Features

#### 1. Featured Photos Management
- **Location**: Manage Photos section
- **Features**:
  - View all photos with visual cards
  - Photos with blue border = featured
  - Click "Feature" button to add to homepage
  - Click "Unfeature" to remove from homepage
  - Featured photos appear on `/` (home) and `/gallery`

#### 2. Manage Bookings
- **Location**: Manage Bookings section
- **Features**:
  - See all booking requests
  - Change status: Pending → Approved → Rejected
  - Delete bookings
  - View booking details

#### 3. Client Inquiries
- **Location**: Client Inquiries section
- **Features**:
  - See all contact inquiries
  - Mark as: New → Read → Replied
  - Delete inquiries
  - View full message

## User Testing

### Register New Account
1. Go to `/register`
2. Fill in: Name, Email, Password
3. Confirm password matches
4. Redirects to login page
5. Login with new credentials
6. Redirects to `/profile`

### User Profile
- View your bookings
- See booking status updates
- Logout button

### Booking Form
1. Go to `/booking`
2. Fill: Name, Email, Event Type, Date
3. Optional: Location, Notes
4. Submit → Shows success message
5. Check admin dashboard for new booking

### Inquiry Form
1. Go to `/inquiry`
2. Fill: Name, Email, Subject, Message
3. Submit → Shows success message
4. Check admin dashboard for new inquiry

### Gallery
1. Go to `/gallery`
2. Shows all photos from database
3. Click photo to view in lightbox
4. Only featured photos show on homepage

## Feature Testing Checklist

### Homepage (`/`)
- [ ] Neverless logo visible
- [ ] Featured Work section shows featured photos only
- [ ] "Book a Session" button works
- [ ] Navigation bar shows correct links

### Gallery (`/gallery`)
- [ ] All photos display in grid
- [ ] Can click to view in lightbox
- [ ] Shows photo title and category
- [ ] Close modal works

### Booking (`/booking`)
- [ ] Form validates (required fields)
- [ ] Success message after submit
- [ ] Data appears in admin dashboard

### Inquiry (`/inquiry`)
- [ ] Form validates
- [ ] Success message
- [ ] Data in admin dashboard

### Authentication
- [ ] Register creates new user
- [ ] Login with admin credentials works
- [ ] Admin redirects to `/admin`
- [ ] Regular user redirects to `/profile`
- [ ] Logout clears session

### Admin Dashboard
- [ ] Photos section shows all photos
- [ ] Can toggle featured status
- [ ] Bookings table shows all requests
- [ ] Can change booking status
- [ ] Inquiries show all submissions
- [ ] Can change inquiry status
- [ ] Delete buttons work

## Data Persistence
- All data stored in-memory during session
- Data resets when server restarts
- For production, implement database storage

## Troubleshooting

### Port 3000 already in use
```bash
# Kill existing process
lsof -ti:3000 | xargs kill -9
# Or use different port
PORT=3001 npm run dev
```

### CSS not loading
- Check: `/public/css/style.css` exists
- Browser cache: Ctrl+Shift+Delete

### Login not working
- Check debug data: http://localhost:3000/debug/data
- Verify admin user exists in users array

### Admin dashboard not loading
- Ensure logged in as admin (isAdmin: true)
- Check browser console for errors

## Production Readiness
- [ ] Replace in-memory storage with database
- [ ] Add file upload handling for photos
- [ ] Implement email notifications
- [ ] Add payment integration
- [ ] Set up SSL/HTTPS
- [ ] Configure environment variables
