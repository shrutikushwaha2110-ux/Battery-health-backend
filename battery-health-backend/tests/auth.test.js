const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');
const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/user');
const signingKey = require('../config/signingKey');
const dbName = 'battery_auth_test_' + randomBytes(8).toString('hex');
const fresh = () => randomBytes(32).toString('hex');
const password = fresh();
let server, base;

before(async () => {
  process.env.SESSION_SIGNING_KEY = fresh();
  await mongoose.connect('mongodb://127.0.0.1:27017/' + dbName, { serverSelectionTimeoutMS: 5000 });
  const app = express();
  app.use(express.json());
  app.use('/auth', require('../routes/auth'));
  app.get('/session', require('../middleware/auth'), (req, res) => res.json({ role: req.user.role }));
  server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  base = 'http://127.0.0.1:' + server.address().port;
});
after(async () => {
  server?.close();
  if (mongoose.connection.name === dbName) await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

function post(path, body) {
  return fetch(base + '/auth/' + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
}
function session(token) {
  return fetch(base + '/session', { headers: { Authorization: 'Bearer ' + token } });
}

test('no public admin bootstrap or privileged sign-up', async () => {
  assert.equal((await post('init', {})).status, 404);
  assert.equal((await post('register', { username: 'admin', password })).status, 400);
  assert.equal((await post('register', { username: 'guest', password, role: 'admin' })).status, 400);
  assert.equal(await User.countDocuments(), 0);
});
test('operator sign-up, login and signing-key rotation', async () => {
  const credentials = { username: 'operator', password };
  const registration = await post('register', credentials);
  assert.equal(registration.status, 200);
  const { token } = await registration.json();
  assert.deepEqual(await (await session(token)).json(), { role: 'operator' });
  process.env.SESSION_SIGNING_KEY = fresh();
  assert.equal((await session(token)).status, 401);
  const login = await post('login', credentials);
  assert.equal((await session((await login.json()).token)).status, 200);
});
test('admin login requires a rotated credential', async () => {
  const old = { username: 'admin', password: fresh() };
  const user = await User.create({ ...old, role: 'admin' });
  assert.equal((await post('login', old)).status, 401);
  user.password = password;
  user.adminRotatedAt = new Date();
  await user.save();
  assert.equal((await post('login', old)).status, 401);
  const result = await post('login', { username: 'admin', password });
  assert.equal(result.status, 200);
  assert.deepEqual(Object.keys(await result.json()), ['token']);
});
test('rejects absent or invalid signing keys', () => {
  const current = process.env.SESSION_SIGNING_KEY;
  try {
    delete process.env.SESSION_SIGNING_KEY;
    assert.throws(signingKey);
    process.env.SESSION_SIGNING_KEY = 'short';
    assert.throws(signingKey);
  } finally {
    process.env.SESSION_SIGNING_KEY = current;
  }
});
