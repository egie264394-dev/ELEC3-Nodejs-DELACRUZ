
# N6 - Middleware and API Testing

A REST-style API using Node.js, Express, and custom middleware.

## Student Information

- Name: EGIE BOY P. DELA CRUZ
- Section: IV-BSIT A
- Activity: N6 - Middleware and API Testing

## Base URL

http://localhost:8000

## Middleware

- Logger Middleware: Logs the HTTP method, URL, and date/time of every incoming request.
- JSON Header Middleware: Sets the Content-Type header to application/json for API responses.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update an existing student |
| DELETE | `/api/students/:id` | Delete a student |

## Testing

All five API endpoints were tested using Postman.