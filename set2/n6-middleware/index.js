
/*
Name: EGIE BOY P. DELA CRUZ
Section: IV-BSIT A
Activity: N6 - Middleware and API Testing
Date: November 29, 2026
*/

const express = require("express");

const app = express();
const PORT = 8000;

// Initial in-memory student records
let students = [
    { id: 1, name: "Juan Dela Cruz", course: "BSIT" },
    { id: 2, name: "Maria Santos", course: "BSIT" },
    { id: 3, name: "Pedro Reyes", course: "BSIT" }
];

// Middleware 1: Logger
// Logs the HTTP method, URL, and date/time of every request.
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(
        `[${dateTime}] ${req.method} ${req.originalUrl}`
    );

    next();
}

// Middleware 2: JSON response header
// Sets the Content-Type header for API responses.
function jsonHeaderMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");
    next();
}

// Register the middleware
app.use(loggerMiddleware);
app.use("/api", jsonHeaderMiddleware);
app.use(express.json());

// GET: Retrieve all students
app.get("/api/students", (req, res) => {
    res.status(200).json(students);
});

// GET: Retrieve a student by ID
app.get("/api/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

// POST: Add a new student
app.post("/api/students", (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    const newId = students.length > 0
        ? Math.max(...students.map(s => s.id)) + 1
        : 1;

    const newStudent = {
        id: newId,
        name,
        course
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});

// PUT: Update an existing student
app.put("/api/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    student.name = name;
    student.course = course;

    res.status(200).json(student);
});

// DELETE: Remove a student
app.delete("/api/students/:id", (req, res) => {
    const studentIndex = students.findIndex(
        s => s.id === Number(req.params.id)
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1)[0];

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent
    });
});

// Handle invalid JSON and other request errors
app.use((err, req, res, next) => {
    res.status(err.status || 400).json({
        message: "Invalid request data"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`N6 Middleware API running at http://localhost:${PORT}`);
    console.log("Name: EGIE BOY P. DELA CRUZ | Section: IV-BSIT A");
});