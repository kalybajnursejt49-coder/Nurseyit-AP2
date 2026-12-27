# Assignment 2 - Tasks API

Student: Kalybai Nurseyit  
Group: SE-2535  
Last digit of student ID: 0  
Variant: 0 (Tasks)

## Install and run

Use Node.js 22 or newer.

    npm install
    npm start

The API listens on port 3000. Set PORT to use another port.

For development with automatic restart:

    npm run dev

## Endpoints

| Method | Path | Result |
| --- | --- | --- |
| GET | / | API information |
| GET | /api/tasks | List tasks |
| GET | /api/tasks?status=todo | Filter tasks by status |
| GET | /api/tasks/:id | Find one task |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Replace a task |
| PATCH | /api/tasks/:id | Update selected fields |
| DELETE | /api/tasks/:id | Delete a task |

A task requires title and status. Status values are todo, in-progress and done. Description and dueDate are optional. Dates use YYYY-MM-DD.

## Architecture

The request ID middleware creates a UUID and adds it to the X-Request-Id response header. The logger records the request method, path, status and duration. Express parses JSON, then the router matches the tasks path and runs validation before a controller. Controllers call the model, and the model reads or writes data/tasks.json with asynchronous file operations. Mutations run one at a time and save through a temporary file. A repeated status query parameter returns a 400 response. Unknown paths and thrown errors are handled by the final middleware.

## What Express replaced from Assignment 1

Express now matches routes and exposes route parameters and query parameters through req.params and req.query. The express.json middleware parses request bodies, replacing the manual stream reader and JSON.parse code. res.status and res.json replace the manual status code, content-type header and JSON response writing. Express 5 forwards rejected async controller promises to the centralized error handler.

## Postman

Import postman/assignment2.postman_collection.json and run the requests in order. The Create task request saves taskId for the later get, update and delete requests. The collection also checks invalid JSON, validation errors, missing records, unsupported methods and unknown paths.

