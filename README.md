# Assignment 2 - Tasks API

Student: Kalybai Nurseyit
Group: SE-2535
Variant: 0 (Tasks)

## Install and run

Use Node.js 22 or newer.

    npm install
    npm start

The API listens on port 3000. Set PORT to use another port.

## Endpoints

| Method | Path | Result |
| --- | --- | --- |
| GET | / | API information |
| GET | /api/tasks | List tasks |
| GET | /api/tasks?status=todo | Filter tasks |
| GET | /api/tasks/:id | Find one task |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Replace a task |
| PATCH | /api/tasks/:id | Update selected fields |
| DELETE | /api/tasks/:id | Delete a task |

## Architecture

Express parses JSON and matches routes. Middleware adds request IDs, logs requests and validates task data. Controllers call the model, which reads and writes data/tasks.json. Mutations run one at a time and save through a temporary file. Repeated status query parameters return a 400 response.

## Postman

Import postman/assignment2.postman_collection.json and run the requests.
