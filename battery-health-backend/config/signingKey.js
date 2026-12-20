module.exports = function signingKey() {
  const key = process.env.SESSION_SIGNING_KEY;
  if (!key || !/^[a-f0-9]{64}$/i.test(key) || key === process.env.JWT_SECRET) {
    throw new Error('Configure a fresh SESSION_SIGNING_KEY with npm run setup.');
  }
  return key;
};
