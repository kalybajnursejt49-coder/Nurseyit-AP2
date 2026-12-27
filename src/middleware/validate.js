const { validateTask } = require('../models/tasks.model');

function validateBody(partial) {
  return function taskValidation(req, res, next) {
    const result = validateTask(req.body, partial);

    if (result.errors.length > 0) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: result.errors
        }
      });
    }

    req.validatedTask = result.task;
    next();
  };
}

module.exports = validateBody;
