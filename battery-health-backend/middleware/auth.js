const jwt = require('jsonwebtoken');
const signingKey = require('../config/signingKey');

module.exports = function(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ message: 'Token error' });
  const token = parts[1];
  jwt.verify(token, signingKey(), { algorithms: ['HS256'] }, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Token invalid' });
    req.user = decoded;
    next();
  });
};
