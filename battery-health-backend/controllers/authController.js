const User = require('../models/User');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

function signToken(user) {
  return jwt.sign({ id: user._id, username: user.username, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
}

exports.ensureAdminExists = async (req, res) => {
  try {
    const count = await User.countDocuments();
    if (count > 0) return res.status(400).json({ message: 'Users already exist' });
    const adminPassword = process.env.ADMIN_PASSWORD || 'adminpass';
    const admin = new User({ username: 'admin', password: adminPassword, role: 'admin' });
    await admin.save();
    return res.json({ message: 'Admin created', username: 'admin', password: adminPassword });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'username and password required' });
    const user = new User({ username, password, role });
    await user.save();
    const token = signToken(user);
    res.json({ token });
  } catch (err) {
    // handle duplicate username nicely
    if (err.code === 11000) return res.status(400).json({ message: 'Username already taken' });
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'username and password required' });
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = signToken(user);
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
