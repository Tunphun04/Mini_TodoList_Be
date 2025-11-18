const AppError = require('../utils/AppError');


module.exports = (err, req, res, next) => {
// If it's an AppError, use its status
if (err instanceof AppError) {
return res.status(err.statusCode).json({ error: err.message });
}


// Handle mongoose duplicate error
if (err.name === 'MongoServerError' && err.code === 11000) {
const field = Object.keys(err.keyPattern || {})[0] || 'field';
return res.status(409).json({ error: `${field} already exists` });
}


// Mongoose validation error
if (err.name === 'ValidationError') {
const messages = Object.values(err.errors).map((e) => e.message);
return res.status(400).json({ error: messages.join(', ') });
}


console.error(err);
return res.status(500).json({ error: 'Internal Server Error' });
};