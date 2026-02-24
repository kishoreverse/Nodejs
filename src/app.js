const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

// Middlewares
app.use(express.json()); // for JSON data
app.use(cors());         // allow frontend connection
app.use(morgan('dev'));  // show API logs

// Routes
// const userRoutes = require('./routes/user.routes');
// app.use('/api/users', userRoutes);

module.exports = app;