import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const cookieName = process.env.COOKIE_NAME || 'token';
const jwtSecret = process.env.JWT_SECRET || 'secret';

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.[cookieName];
    if (!token) return res.status(401).json({ msg: 'Not authenticated' });

    const decoded = jwt.verify(token, jwtSecret);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({ msg: 'User not found' });

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ msg: 'Invalid or expired token' });
  }
};

export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ msg: 'Not authenticated' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ msg: 'Forbidden' });
    next();
  };
};
