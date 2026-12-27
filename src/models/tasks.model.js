const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const dataFile = path.join(__dirname, '..', '..', 'data', 'tasks.json');
const statuses = ['todo', 'in-progress', 'done'];
let mutationQueue = Promise.resolve();

function serializeMutation(operation) {
  const result = mutationQueue.then(operation);
  mutationQueue = result.then(() => undefined, () => undefined);
  return result;
}

async function readAll() {
  const text = await fs.readFile(dataFile, 'utf8');
  return JSON.parse(text);
}

async function writeAll(tasks) {
  const temporaryFile = dataFile + '.' + process.pid + '.tmp';
  await fs.writeFile(temporaryFile, JSON.stringify(tasks, null, 2));
  await fs.rename(temporaryFile, dataFile);
}

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validateTask(body, partial) {
  const errors = [];
  const task = {};

  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['request body must be a JSON object'], task };
  }

  if (Object.prototype.hasOwnProperty.call(body, 'title')) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      errors.push('title must be a non-empty string');
    } else if (body.title.length > 100) {
      errors.push('title must be at most 100 characters');
    } else {
      task.title = body.title;
    }
  } else if (!partial) {
    errors.push('title is required');
  }

  if (Object.prototype.hasOwnProperty.call(body, 'status')) {
    if (!statuses.includes(body.status)) {
      errors.push('status must be one of: ' + statuses.join(', '));
    } else {
      task.status = body.status;
    }
  } else if (!partial) {
    errors.push('status is required');
  }

  if (Object.prototype.hasOwnProperty.call(body, 'description')) {
    if (typeof body.description !== 'string') {
      errors.push('description must be a string');
    } else {
      task.description = body.description;
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, 'dueDate')) {
    if (!isValidDate(body.dueDate)) {
      errors.push('dueDate must be a valid YYYY-MM-DD date');
    } else {
      task.dueDate = body.dueDate;
    }
  }

  return { errors, task };
}

async function listTasks(status) {
  let tasks = await readAll();

  if (status !== undefined) {
    const wantedStatus = status.toLowerCase();
    tasks = tasks.filter(task => task.status.toLowerCase() === wantedStatus);
  }

  return tasks;
}

async function findTask(id) {
  const tasks = await readAll();
  return tasks.find(task => task.id === id) || null;
}

async function createTask(fields) {
  return serializeMutation(async () => {
    const tasks = await readAll();
    const now = new Date().toISOString();
    const task = {
      ...fields,
      id: randomUUID(),
      createdAt: now,
      updatedAt: now
    };

    tasks.push(task);
    await writeAll(tasks);
    return task;
  });
}

async function updateTask(id, fields, partial) {
  return serializeMutation(async () => {
    const tasks = await readAll();
    const index = tasks.findIndex(task => task.id === id);

    if (index < 0) {
      return null;
    }

    const current = tasks[index];
    tasks[index] = {
      ...(partial ? current : {}),
      ...fields,
      id: current.id,
      createdAt: current.createdAt,
      updatedAt: new Date().toISOString()
    };

    await writeAll(tasks);
    return tasks[index];
  });
}

async function deleteTask(id) {
  return serializeMutation(async () => {
    const tasks = await readAll();
    const index = tasks.findIndex(task => task.id === id);

    if (index < 0) {
      return false;
    }

    tasks.splice(index, 1);
    await writeAll(tasks);
    return true;
  });
}

module.exports = {
  validateTask,
  listTasks,
  findTask,
  createTask,
  updateTask,
  deleteTask
};
