import pool from '../config/db.js';

export class Inquiry {
  static async create(name, email, phone, message) {
    const [result] = await pool.query(
      'INSERT INTO inquiries (name, email, phone, message) VALUES (?, ?, ?, ?)',
      [name, email, phone, message]
    );
    return result.insertId;
  }

  static async getAll() {
    const [inquiries] = await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC');
    return inquiries;
  }

  static async updateStatus(id, status) {
    await pool.query('UPDATE inquiries SET status = ? WHERE id = ?', [status, id]);
  }
}
