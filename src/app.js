const express = require('express');
const taskRoutes = require('./routes/tasks.routes');
const taskController = require('./controllers/tasks.controller');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const methodNotAllowed = require('./middleware/methodNotAllowed');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/')
  .get(taskController.getApiInfo)
  .head(methodNotAllowed(['GET']))
  .all(methodNotAllowed(['GET']));

app.use('/api/tasks', taskRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
