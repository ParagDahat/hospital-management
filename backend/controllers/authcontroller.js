import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const cookieName = process.env.COOKIE_NAME || 'token';
const jwtSecret = process.env.JWT_SECRET || 'secret';
const jwtExpires = process.env.JWT_EXPIRES_IN || '7d';

const sendTokenCookie = (res, userId) => {
  const token = jwt.sign({ id: userId }, jwtSecret, { expiresIn: jwtExpires });
  res.cookie(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24 * 7
  });
  return token;
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: 'Email & password required' });

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ msg: 'Invalid credentials' });

  const match = await user.matchPassword(password);
  if (!match) return res.status(401).json({ msg: 'Invalid credentials' });

  sendTokenCookie(res, user._id);

  
  const safeUser = {
    id: user._id, name: user.name, email: user.email, role: user.role,
    specialization: user.specialization, phone: user.phone, hospital: user.hospital
  };
  res.json({ user: safeUser });
};

export const logout = async (req, res) => {
  res.clearCookie(cookieName, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  });
  res.json({ msg: 'Logged out' });
};

export const me = async (req, res) => {
  try {
    const token = req.cookies?.[cookieName];
    if (!token) return res.json({ user: null });

    const decoded = jwt.verify(token, jwtSecret);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.json({ user: null });

    res.json({ user });
  } catch {
    res.json({ user: null });
  }
};
