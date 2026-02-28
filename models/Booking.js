import pool from '../config/db.js';

export class Booking {
  static async create(userId, name, email, eventType, eventDate, location, notes) {
    const [result] = await pool.query(
      'INSERT INTO bookings (user_id, name, email, event_type, event_date, location, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, name, email, eventType, eventDate, location, notes]
    );
    return result.insertId;
  }

  static async getAll() {
    const [bookings] = await pool.query('SELECT * FROM bookings ORDER BY created_at DESC');
    return bookings;
  }

  static async getByUserId(userId) {
    const [bookings] = await pool.query('SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    return bookings;
  }

  static async updateStatus(id, status) {
    await pool.query('UPDATE bookings SET status = ? WHERE id = ?', [status, id]);
  }
}
