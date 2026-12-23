import User from '../models/User.js';

export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  const user = token && await User.findOne({ token });

  if (!user) {
    return res.status(401).json({ success: false, message: 'Please log in first' });
  }

  req.user = user;
  next();
};

export const admin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin only' });
  }
  next();
};
