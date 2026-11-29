# N5 - REST-style API

A simple REST-style API using Node.js built-in HTTP module.
This project uses an in-memory array of students without a database.

## Base URL

http://localhost:8000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update an existing student |
| DELETE | `/api/students/:id` | Delete a student |

## Status Codes

- `200` - Successful request
- `201` - Student created
- `404` - Student not found
- `400` - Invalid JSON data