# To-Do List API using Express.js
## About
This is a basic To-Do List API made using Express.js. It can add, view, update and delete tasks. This project is made for learning REST APIs.

## Features

- Add new task
- View all tasks
- View single task
- Update task
- Change task status
- Delete task

## Technologies Used

- Node.js
- Express.js

## Installation

1. Download or clone the project.
2. Open terminal in project folder.
3. Install express:npm install express
4. Run the server:node server.js
Server will start on:http://localhost:3000

## API Endpoints

### Add Task
Method:POST /tasks

### Get All Tasks
Method:GET /tasks

### Get Single Task
Method:GET /tasks/:id

### Update Task
Method:PUT /tasks/:id

### Update Task Status
Method:PATCH /tasks/:id

### Delete Task
Method:DELETE /tasks/:id

## Sample Task
{
    "title": "Learn Express",
    "description": "Practice CRUD APIs",
    "status": "Pending"
}

## Note

This project is not connected to any database. The tasks are stored in an array. When the server stops, all tasks will be deleted.

## What I Learned

- Express.js basics
- REST API methods
- Routes
- Request and Response
- JSON data
- CRUD operations

## Author

Abhay Gutte
