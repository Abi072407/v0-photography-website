# Admin Account Credentials

## Fixed Admin Account

After running the updated `database.sql`, your admin account is now properly configured.

### Login Credentials
```
Email:    admin@photography.com
Password: admin123
```

## What Was Fixed

1. **Password Hash Mismatch** - The old hash was using bcrypt format, but the app uses PBKDF2 hashing
2. **Column Name Mismatch** - Database had `password` and `role` columns, but code expected `password_hash` and `is_admin`
3. **Hash Generation** - Generated the correct PBKDF2 hash that matches the app's hashing algorithm

## Setup Instructions

### Step 1: Delete Old Database
```bash
# In phpMyAdmin or MySQL CLI
DROP DATABASE IF EXISTS photography_portfolio;
```

### Step 2: Import Updated Schema
1. Open phpMyAdmin
2. Create new database: `photography_portfolio`
3. Click "Import" tab
4. Select and upload `database.sql` from your project root
5. Click "Go"

### Step 3: Verify Admin Account
```bash
# The admin user should now be created with this INSERT statement:
INSERT INTO users (name, email, password_hash, is_admin) VALUES 
('Admin', 'admin@photography.com', 'c3c3554b495c39759eab54da9c67a69fd4c6868e1def90a30bc1ed1f592a0c839c838f5ce89ed3893f64fe98bc8beb42d12398063cc2e8ed103b887ac0e33289', 1);
```

### Step 4: Start the App
```bash
npm run dev
# Visit http://localhost:3000
# Login with admin@photography.com / admin123
```

## Creating Additional Admin Accounts

If you need to create more admin accounts:

```bash
node scripts/generate-admin-hash.js
```

This will output the SQL INSERT statement for any password you want to use.

## Troubleshooting

### "Invalid credentials" error
- Make sure you imported the UPDATED database.sql with the correct hash
- Check that the `users` table has the correct columns: `password_hash` and `is_admin`
- Verify the email is exactly: `admin@photography.com`

### Hash mismatch
- The password hash is generated using PBKDF2 with these settings:
  - Algorithm: SHA256
  - Iterations: 1000
  - Salt: 'neverless-salt'
  - Digest: hex

### Port 3000 already in use
```bash
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

## File Changes

- `database.sql` - Updated admin hash
- `scripts/generate-admin-hash.js` - Script to generate new hashes
- This file - Admin credentials guide
