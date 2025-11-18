const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');


exports.register = async (req, res, next) => {
const { username, password } = req.body;
try {
const hashed = await bcrypt.hash(password, 10);
const user = await User.create({ username, password: hashed });
return res.status(201).json({ message: 'User registered successfully', user: { id: user._id, username: user.username } });
} catch (err) {
next(err);
}
};


exports.login = async (req, res, next) => {
const { username, password } = req.body;
try {
const user = await User.findOne({ username });
if (!user) return next(new AppError('Invalid credentials', 401));

const match = await bcrypt.compare(password, user.password);
if (!match) return next(new AppError('Invalid credentials', 401));


const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
return res.json({ token, expiresIn: '1h' });
} catch (err) {
next(err);
}
};