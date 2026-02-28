import pool from '../config/db.js';

export class User {
  static async create(name, email, password) {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return users[0];
  }

  static async findById(id) {
    const [users] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    return users[0];
  }

  static async updateTheme(userId, theme) {
    await pool.query('UPDATE users SET theme = ? WHERE id = ?', [theme, userId]);
  }

  static async getTheme(userId) {
    const user = await this.findById(userId);
    return user?.theme || 'light';
  }
}
