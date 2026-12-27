const taskModel = require('../models/tasks.model');

function getApiInfo(req, res) {
  res.status(200).json({
    name: 'Kalybai Nurseyit',
    group: 'SE-2535',
    variant: 0,
    resource: 'tasks',
    endpoints: [
      'GET /',
      'GET /api/tasks',
      'GET /api/tasks/:id',
      'POST /api/tasks',
      'PUT /api/tasks/:id',
      'PATCH /api/tasks/:id',
      'DELETE /api/tasks/:id'
    ]
  });
}

async function listTasks(req, res) {
  const status = req.query.status;

  if (status !== undefined && typeof status !== 'string') {
    return res.status(400).json({
      error: {
        status: 400,
        message: 'Validation failed',
        details: ['status must be provided once']
      }
    });
  }

  const tasks = await taskModel.listTasks(status);
  res.status(200).json({ count: tasks.length, data: tasks });
}

async function getTask(req, res) {
  const task = await taskModel.findTask(req.params.id);

  if (!task) {
    return res.status(404).json({ error: { status: 404, message: 'Record not found' } });
  }

  res.status(200).json({ data: task });
}

async function createTask(req, res) {
  const task = await taskModel.createTask(req.validatedTask);
  res.set('Location', '/api/tasks/' + task.id);
  res.status(201).json({ data: task });
}

async function replaceTask(req, res) {
  const task = await taskModel.updateTask(req.params.id, req.validatedTask, false);

  if (!task) {
    return res.status(404).json({ error: { status: 404, message: 'Record not found' } });
  }

  res.status(200).json({ data: task });
}

async function patchTask(req, res) {
  const task = await taskModel.updateTask(req.params.id, req.validatedTask, true);

  if (!task) {
    return res.status(404).json({ error: { status: 404, message: 'Record not found' } });
  }

  res.status(200).json({ data: task });
}

async function deleteTask(req, res) {
  const deleted = await taskModel.deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: { status: 404, message: 'Record not found' } });
  }

  res.status(204).end();
}

module.exports = {
  getApiInfo,
  listTasks,
  getTask,
  createTask,
  replaceTask,
  patchTask,
  deleteTask
};
