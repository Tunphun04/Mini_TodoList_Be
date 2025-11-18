const Todo = require('../models/todo');
const mongoose = require('mongoose');
const AppError = require('../utils/AppError');


exports.create = async (req, res, next) => {
try {
const { title } = req.body;
const todo = await Todo.create({ title, userId: req.user._id });
res.status(201).json(todo);
} catch (err) { next(err); }
};


exports.list = async (req, res, next) => {
try {
const { page = 1, limit = 10, completed } = req.query;
const filter = { userId: req.user._id };
if (typeof completed !== 'undefined') filter.completed = completed === 'true';


const skip = (Math.max(parseInt(page, 10), 1) - 1) * Math.max(parseInt(limit, 10), 1);
const todos = await Todo.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit, 10));
const total = await Todo.countDocuments(filter);
res.json({ data: todos, meta: { total, page: Number(page), limit: Number(limit) } });
} catch (err) { next(err); }
};


exports.update = async (req, res, next) => {
try {
const { id } = req.params;
if (!mongoose.Types.ObjectId.isValid(id)) return next(new AppError('Invalid id', 400));


const update = {};
if (typeof req.body.title !== 'undefined') update.title = req.body.title;
if (typeof req.body.completed !== 'undefined') update.completed = req.body.completed;


if (Object.keys(update).length === 0) return next(new AppError('Nothing to update', 400));


const todo = await Todo.findOneAndUpdate({ _id: id, userId: req.user._id }, update, { new: true, runValidators: true });
if (!todo) return next(new AppError('Todo not found', 404));
res.json(todo);
} catch (err) { next(err); }
};


exports.remove = async (req, res, next) => {
try {
const { id } = req.params;
if (!mongoose.Types.ObjectId.isValid(id)) return next(new AppError('Invalid id', 400));
const todo = await Todo.findOneAndDelete({ _id: id, userId: req.user._id });
if (!todo) return next(new AppError('Todo not found', 404));
res.json({ message: 'Todo deleted' });
} catch (err) { next(err); }
};