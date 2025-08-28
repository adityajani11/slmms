const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const signAccessToken = (user) => {
  const payload = {};
  const opts = {
    subject: user._id.toString(),
    expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m'
  };
  // add role in payload
  // return jwt.sign({ role: user.role }, process.env.JWT_ACCESS_SECRET, opts);
  return jwt.sign({ role: user.role }, "KSS_SECRET", opts);
};

const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString('hex');
};

module.exports = { signAccessToken, generateRefreshToken };
