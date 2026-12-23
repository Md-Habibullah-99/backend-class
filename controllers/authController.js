import { randomUUID } from 'crypto';
import User from '../models/User.js';

const sendUser = async (user, status, res) => {
  user.token = randomUUID();
  await user.save();

  const { _id, name, email, role, token } = user;
  res.status(status).json({ success: true, data: { _id, name, email, role, token } });
};

export const register = async (req, res) => {
  const { name, email, password } = req.body || {};

  if (email && await User.findOne({ email })) {
    return res.status(400).json({ success: false, message: 'Email already registered' });
  }

  await sendUser(new User({ name, email, password }), 201, res);
};

export const login = async (req, res) => {
  const { email, password } = req.body || {};

  const user = email && await User.findOne({ email });
  if (!user || user.password !== password) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  await sendUser(user, 200, res);
};
