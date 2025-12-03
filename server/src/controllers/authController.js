import Member from '../models/Member.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

export const register = async (req, res, next) => {
  try {
    const { username, password, phone } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const newMember = await Member.create({ username, password: hashed, phone });
    res.status(201).json({ message: 'Registered', id: newMember._id });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const member = await Member.findOne({ username });
    if (!member) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, member.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: member._id , username: member.username}, process.env.JWT_SECRET);
    res.json({ token });
  } catch (err) {
    next(err);
  }
};
