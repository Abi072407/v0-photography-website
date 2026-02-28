import pool from '../config/db.js';

export class Category {
  static async getAll() {
    const [categories] = await pool.query('SELECT * FROM categories ORDER BY name');
    return categories;
  }

  static async getById(id) {
    const [categories] = await pool.query('SELECT * FROM categories WHERE id = ?', [id]);
    return categories[0];
  }

  static async create(name, description) {
    const [result] = await pool.query(
      'INSERT INTO categories (name, description) VALUES (?, ?)',
      [name, description]
    );
    return result.insertId;
  }
}
