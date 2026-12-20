const User = require('../models/user');
const jwt = require('jsonwebtoken');
const signingKey = require('../config/signingKey');

function signToken(user) {
  return jwt.sign({ id: user._id, username: user.username, role: user.role }, signingKey(), { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
}

function credentials(body) {
  if (typeof body?.username !== 'string' || typeof body.password !== 'string') return null;
  const username = body.username.trim();
  if (!username || !body.password) return null;
  return { username, password: body.password };
}

exports.register = async (req, res) => {
  try {
    const input = credentials(req.body);
    if (!input || input.username.toLowerCase() === 'admin' ||
        (req.body.role !== undefined && req.body.role !== 'operator')) {
      return res.status(400).json({ message: 'Use a valid operator username and password' });
    }
    const user = new User({ ...input, role: 'operator' });
    await user.save();
    const token = signToken(user);
    res.json({ token });
  } catch (err) {
    // handle duplicate username nicely
    if (err.code === 11000) return res.status(400).json({ message: 'Username already taken' });
    res.status(400).json({ message: 'Registration failed' });
  }
};

exports.login = async (req, res) => {
  try {
    const input = credentials(req.body);
    if (!input) return res.status(400).json({ message: 'Username and password required' });
    const user = await User.findOne({ username: input.username });
    // Existing admin hashes must be rotated locally before they can authenticate.
    if (!user || (user.role === 'admin' && !user.adminRotatedAt)) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await user.comparePassword(input.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = signToken(user);
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Login failed' });
  }
};
