const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const authRoutes = require('./routes/auth.routes');
const todoRoutes = require('./routes/todo.routes');
const errorHandler = require('./middlewares/error.middleware');


const app = express();


// Basic middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));


// Rate limit for auth endpoints
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, standardHeaders: true });
app.use('/api/login', authLimiter);
app.use('/api/register', authLimiter);


// Routes
app.use('/api', authRoutes);
app.use('/api/todos', todoRoutes);


// 404
app.use((req, res) => res.status(404).json({ error: 'Not Found' }));


// Error handler (central)
app.use(errorHandler);


module.exports = app;