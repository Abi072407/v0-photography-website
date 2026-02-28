import pool from '../config/db.js';

export class Gallery {
  static async addPhoto(title, description, category, imagePath, userId) {
    const [result] = await pool.query(
      'INSERT INTO gallery_photos (title, description, category, image_path, uploaded_by) VALUES (?, ?, ?, ?, ?)',
      [title, description, category, imagePath, userId]
    );
    return result.insertId;
  }

  static async getAll() {
    const [photos] = await pool.query('SELECT * FROM gallery_photos ORDER BY created_at DESC');
    return photos;
  }

  static async getByCategory(category) {
    const [photos] = await pool.query(
      'SELECT * FROM gallery_photos WHERE category = ? ORDER BY created_at DESC',
      [category]
    );
    return photos;
  }

  static async deletePhoto(id) {
    await pool.query('DELETE FROM gallery_photos WHERE id = ?', [id]);
  }
}
