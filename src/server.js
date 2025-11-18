require('dotenv').config();
require('express-async-errors'); // automatically forward async errors to error middleware
const app = require('./app');
const connectDB = require('./config/db');


const PORT = process.env.PORT ;


connectDB()
.then(() => {
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch((err) => {
console.error('Failed to start server:', err);
process.exit(1);
});