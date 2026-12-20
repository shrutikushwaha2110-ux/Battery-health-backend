const mongoose = require('mongoose');
const User = require('../models/user');
require('dotenv').config();

async function rotate() {
  const password = process.env.NEW_ADMIN_PASSWORD;
  if (!password || password.length < 16 || Buffer.byteLength(password) > 72 ||
      password === process.env.ADMIN_PASSWORD || !process.env.MONGO_URI) {
    throw new Error('Set MONGO_URI and a fresh NEW_ADMIN_PASSWORD (16+ characters, up to 72 bytes).');
  }
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  const account = await User.findOne({ username: 'admin' });
  if (account && account.role !== 'admin') throw new Error('Reserved name already occupied');
  const admin = account || new User({ username: 'admin', role: 'admin' });
  admin.password = password;
  admin.adminRotatedAt = new Date();
  await admin.save(); // User model hashes the password before saving.
  console.log('Admin password updated. Rotate SESSION_SIGNING_KEY to invalidate existing sessions.');
}

rotate().catch(() => {
  console.error('Admin update failed. Check the MongoDB target, reserved account and new password requirements.');
  process.exitCode = 1;
}).finally(() => mongoose.disconnect());
