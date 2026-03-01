import crypto from 'crypto';

// This script generates the correct password hash for the admin account
// Password: admin123

const password = 'admin123';
const hash = crypto.pbkdf2Sync(password, 'neverless-salt', 1000, 64, 'sha256').toString('hex');

console.log('\n========================================');
console.log('ADMIN ACCOUNT HASH GENERATOR');
console.log('========================================\n');
console.log('Password: admin123');
console.log('Email: admin@photography.com');
console.log('\nGenerated Password Hash:');
console.log(hash);
console.log('\n========================================');
console.log('SQL INSERT STATEMENT:');
console.log('========================================\n');
console.log(`INSERT INTO users (name, email, password_hash, is_admin) VALUES ('Admin', 'admin@photography.com', '${hash}', 1);\n`);
