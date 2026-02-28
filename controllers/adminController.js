import { Gallery } from '../models/Gallery.js';
import { Inquiry } from '../models/Inquiry.js';
import { Booking } from '../models/Booking.js';
import { Category } from '../models/Category.js';

export const dashboard = async (req, res) => {
  const bookings = await Booking.getAll();
  const inquiries = await Inquiry.getAll();
  const photos = await Gallery.getAll();
  const categories = await Category.getAll();

  res.render('admin/dashboard', {
    user: req.user,
    bookings,
    inquiries,
    photos,
    categories
  });
};

export const uploadPhoto = async (req, res) => {
  if (!req.file) {
    return res.render('admin/dashboard', { user: req.user, error: 'No file uploaded' });
  }

  try {
    const { title, description, category } = req.body;
    const imagePath = `/uploads/${req.file.filename}`;
    await Gallery.addPhoto(title, description, category, imagePath, req.user.id);
    res.render('admin/dashboard', { user: req.user, success: 'Photo uploaded successfully' });
  } catch (error) {
    res.render('admin/dashboard', { user: req.user, error: 'Upload failed' });
  }
};

export const deletePhoto = async (req, res) => {
  try {
    const { id } = req.params;
    await Gallery.deletePhoto(id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Delete failed' });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await Booking.updateStatus(id, status);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Update failed' });
  }
};

export const updateInquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await Inquiry.updateStatus(id, status);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Update failed' });
  }
};
