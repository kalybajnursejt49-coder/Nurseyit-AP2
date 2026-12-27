const express = require('express');
const taskController = require('../controllers/tasks.controller');
const validateBody = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

router.route('/')
  .get(taskController.listTasks)
  .post(validateBody(false), taskController.createTask)
  .head(methodNotAllowed(['GET', 'POST']))
  .all(methodNotAllowed(['GET', 'POST']));

router.route('/:id')
  .get(taskController.getTask)
  .put(validateBody(false), taskController.replaceTask)
  .patch(validateBody(true), taskController.patchTask)
  .delete(taskController.deleteTask)
  .head(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']))
  .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

module.exports = router;
