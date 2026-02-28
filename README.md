# Neverless Photography Portfolio & Booking Website

A full-stack photography portfolio and booking platform built with Node.js, Express.js, MySQL, and EJS. Features a luxury black and white theme with dark/light mode toggle and admin management panel.

## Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **Frontend**: EJS Templates with Tailwind-like CSS
- **Authentication**: JWT + Session-based
- **File Uploads**: Multer
- **Password Hashing**: bcrypt

## Features

### Public Features
- **Home Page**: Hero section with featured photography showcase
- **Gallery**: Grid view with category filters (Wedding, Portrait, Events, Commercial, Nature)
- **Lightbox Modal**: Click photos to view full-size with grayscale-to-color hover effects
- **Inquiry Form**: Contact form for general inquiries
- **Booking Page**: Schedule photography sessions with event details

### User Features
- **User Registration & Login**: Secure authentication with bcrypt password hashing
- **User Profile**: View personal information and booking history
- **Dark/Light Mode**: Theme toggle with database persistence
- **Booking History**: Track all booking requests and their statuses

### Admin Features
- **Admin Dashboard**: Overview of bookings, inquiries, and photos
- **Photo Management**: Upload, view, and delete gallery photos
- **Booking Management**: View and update booking request statuses (Pending, Confirmed, Cancelled)
- **Inquiry Management**: View inquiry messages and update status (New, Read, Replied)
- **Admin Authentication**: Separate admin login with role-based access control

## Project Structure

```
photography-website/
├── config/
│   └── db.js                 # MySQL connection pool
├── controllers/
│   ├── authController.js     # Login, register, logout
│   ├── publicController.js   # Home, gallery, inquiry, booking
│   ├── userController.js     # Profile, theme management
│   └── adminController.js    # Admin dashboard, photo upload
├── models/
│   ├── User.js               # User model
│   ├── Gallery.js            # Gallery photos model
│   ├── Inquiry.js            # Inquiry model
│   ├── Booking.js            # Booking model
│   └── Category.js           # Category model
├── middleware/
│   └── auth.js               # Authentication middleware
├── routes/
│   └── index.js              # All routes and multer setup
├── utils/
│   └── auth.js               # Password hashing, JWT utilities
├── views/
│   ├── layout.ejs            # Main layout template
│   ├── index.ejs             # Home page
│   ├── gallery.ejs           # Gallery page
│   ├── booking.ejs           # Booking form
│   ├── inquiry.ejs           # Inquiry form
│   ├── login.ejs             # Login page
│   ├── register.ejs          # Registration page
│   ├── profile.ejs           # User profile
│   ├── 404.ejs               # 404 error page
│   ├── partials/
│   │   ├── navbar.ejs        # Navigation bar
│   │   └── footer.ejs        # Footer
│   └── admin/
│       └── dashboard.ejs     # Admin dashboard
├── public/
│   ├── css/
│   │   └── style.css         # Main stylesheet
│   ├── uploads/              # Uploaded photos directory
│   └── logo.png              # Neverless logo
├── app.js                    # Main application file
├── database.sql              # Database schema and seed data
├── package.json
└── .env.example              # Environment variables template
```

## Installation & Setup

### 1. Prerequisites
- Node.js (v16+)
- MySQL Server
- npm

### 2. Clone & Install Dependencies

```bash
npm install
```

### 3. Database Setup

**Option A: Manual Setup**

1. Create MySQL database:
```sql
CREATE DATABASE photography_portfolio;
```

2. Import the schema:
```bash
mysql -u root -p photography_portfolio < database.sql
```

**Option B: Connection String Setup**

If using a MySQL connection URL, skip the manual setup above.

### 4. Environment Configuration

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=photography_portfolio
DB_PORT=3306
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=3000
NODE_ENV=development
```

### 5. Create Uploads Directory

```bash
mkdir -p public/uploads
```

### 6. Start the Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Demo Login Credentials

**Admin User:**
- Email: `admin@photography.com`
- Password: `admin123`

Note: Update these credentials in production after the first login.

## Usage Guide

### As a Regular User
1. Navigate to the home page
2. Browse gallery with category filters
3. Fill out inquiry form to contact
4. Register/Login to make booking requests
5. Access profile to view booking history and toggle dark mode

### As an Admin
1. Login with admin credentials
2. Access `/admin/dashboard`
3. Upload photos with titles, descriptions, and categories
4. Manage booking requests and inquiries
5. Update statuses and respond to customers

## Key Features Explained

### Dark/Light Mode
- Toggle button in user profile
- Preference saved to database
- Uses CSS variables for smooth transitions
- Falls back to localStorage for non-authenticated users

### Photo Upload
- Accepts: JPG, JPEG, PNG, GIF, WebP
- Stored in `public/uploads/`
- File names include timestamp for uniqueness
- Admin-only access

### Authentication
- Session-based with JWT tokens
- Password hashed with bcrypt (10 rounds)
- Protected routes with middleware
- Admin role-based access control

### Database Features
- Proper foreign key relationships
- Timestamps for created/updated records
- Status tracking for bookings and inquiries
- User theme preferences stored

## Security Considerations

1. **Password Hashing**: bcrypt with 10 salt rounds
2. **Session Security**: HTTP-only cookies, secure flag in production
3. **Input Validation**: Basic validation on forms
4. **SQL Injection Prevention**: Parameterized queries with mysql2
5. **Admin Protection**: Role-based middleware on sensitive routes

## Customization

### Update Brand Colors
Edit `/public/css/style.css`:
```css
:root {
  --primary: #000000;
  --secondary: #ffffff;
  --accent: #f5f5f5;
  --text-dark: #1a1a1a;
  --text-light: #ffffff;
  --border: #e0e0e0;
}
```

### Update Contact Information
Edit `/views/partials/footer.ejs` and `/views/inquiry.ejs`

### Add Categories
Insert into MySQL:
```sql
INSERT INTO categories (name, description) VALUES ('Your Category', 'Description');
```

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check DB_HOST, DB_USER, DB_PASSWORD in .env
- Ensure database exists: `CREATE DATABASE photography_portfolio;`

### File Upload Not Working
- Check `public/uploads/` directory exists and is writable
- Verify file size doesn't exceed server limits
- Check file extension is supported (jpg, png, gif, webp)

### Port Already in Use
- Change PORT in .env file
- Or kill existing process: `lsof -ti:3000 | xargs kill -9`

## Performance Tips

1. Optimize images before upload
2. Consider adding image compression middleware
3. Implement caching for gallery queries
4. Add pagination for large photo collections

## Future Enhancements

- Email notifications for bookings
- Payment integration (Stripe)
- Advanced photo editing in admin
- Social media sharing
- Client reviews and testimonials
- Email reminders for scheduled sessions
- Multi-language support

## Support

For issues or questions, contact: hello@neverless.com

## License

This project is created for educational and commercial use. Feel free to customize and deploy!
