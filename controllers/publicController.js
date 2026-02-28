import { Gallery } from '../models/Gallery.js';
import { Category } from '../models/Category.js';
import { Inquiry } from '../models/Inquiry.js';
import { Booking } from '../models/Booking.js';

export const home = async (req, res) => {
  const photos = await Gallery.getAll();
  res.render('index', { user: req.user, photos: photos.slice(0, 6) });
};

export const gallery = async (req, res) => {
  const { category } = req.query;
  const categories = await Category.getAll();
  let photos;

  if (category) {
    photos = await Gallery.getByCategory(category);
  } else {
    photos = await Gallery.getAll();
  }

  res.render('gallery', { user: req.user, photos, categories, selectedCategory: category });
};

export const inquiry = async (req, res) => {
  if (req.method === 'GET') {
    return res.render('inquiry', { user: req.user });
  }

  try {
    const { name, email, phone, message } = req.body;
    await Inquiry.create(name, email, phone, message);
    res.render('inquiry', { user: req.user, success: 'Thank you! We will contact you soon.' });
  } catch (error) {
    res.render('inquiry', { user: req.user, error: 'Failed to submit inquiry' });
  }
};

export const booking = async (req, res) => {
  if (req.method === 'GET') {
    const categories = await Category.getAll();
    return res.render('booking', { user: req.user, eventTypes: categories });
  }

  try {
    const { name, email, eventType, eventDate, location, notes } = req.body;
    await Booking.create(req.user?.id || null, name, email, eventType, eventDate, location, notes);
    res.render('booking', { user: req.user, success: 'Booking request submitted!' });
  } catch (error) {
    res.render('booking', { user: req.user, error: 'Failed to submit booking' });
  }
};
