import { User } from '../models/User.js';
import { hashPassword, comparePassword, generateToken } from '../utils/auth.js';

export const register = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (password !== confirmPassword) {
      return res.render('register', { error: 'Passwords do not match' });
    }

    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.render('register', { error: 'Email already registered' });
    }

    const hashedPassword = await hashPassword(password);
    const userId = await User.create(name, email, hashedPassword);
    const token = generateToken(userId);

    req.session.token = token;
    req.session.userId = userId;
    res.redirect('/profile');
  } catch (error) {
    res.render('register', { error: 'Registration failed' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findByEmail(email);
    if (!user) {
      return res.render('login', { error: 'Invalid email or password' });
    }

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      return res.render('login', { error: 'Invalid email or password' });
    }

    const token = generateToken(user.id);
    req.session.token = token;
    req.session.userId = user.id;

    if (user.role === 'admin') {
      res.redirect('/admin/dashboard');
    } else {
      res.redirect('/profile');
    }
  } catch (error) {
    res.render('login', { error: 'Login failed' });
  }
};

export const logout = (req, res) => {
  req.session.destroy();
  res.redirect('/');
};
