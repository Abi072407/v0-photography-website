import { User } from '../models/User.js';
import { Booking } from '../models/Booking.js';

export const profile = async (req, res) => {
  if (!req.user) return res.redirect('/login');

  const bookings = await Booking.getByUserId(req.user.id);
  res.render('profile', { user: req.user, bookings });
};

export const updateTheme = async (req, res) => {
  if (!req.user) return res.redirect('/login');

  try {
    const { theme } = req.body;
    if (['light', 'dark'].includes(theme)) {
      await User.updateTheme(req.user.id, theme);
      req.user.theme = theme;
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update theme' });
  }
};
