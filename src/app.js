const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');
const erreurMiddleware = require('./middlewares/erreurMiddleware');

const app = express();

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api', routes);
app.use('/', routes);

// Erreurs
app.use(erreurMiddleware);

module.exports = app;
