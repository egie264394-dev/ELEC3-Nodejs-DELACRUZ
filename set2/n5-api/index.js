
/*
Name: EGIE BOY P. DELA CRUZ
Section: IV-BSIT A
Activity: N5 - REST-style API
Date: November 29, 2026
*/

// Import built-in HTTP module
const http = require('http');

// Create an in-memory array of students
let students = [
    { id: 1, name: 'Juan Dela Cruz', course: 'BSIT' },
    { id: 2, name: 'Maria Santos', course: 'BSIT' },
    { id: 3, name: 'Pedro Reyes', course: 'BSIT' }
];

// Create HTTP server
const server = http.createServer((req, res) => {

    // Set response content type to JSON
    res.setHeader('Content-Type', 'application/json');

    // Get the request URL
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    // GET - Retrieve all students
    if (req.method === 'GET' && pathname === '/api/students') {
        res.writeHead(200);
        res.end(JSON.stringify(students));
    }

    // GET - Retrieve a student by ID
    else if (req.method === 'GET' && pathname.startsWith('/api/students/')) {
        const id = Number(pathname.split('/')[3]);
        const student = students.find(s => s.id === id);

        if (student) {
            res.writeHead(200);
            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: 'Student not found' }));
        }
    }

    // POST - Add a new student
    else if (req.method === 'POST' && pathname === '/api/students') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const newStudent = JSON.parse(body);
                newStudent.id = students.length > 0
                    ? Math.max(...students.map(s => s.id)) + 1
                    : 1;

                students.push(newStudent);

                res.writeHead(201);
                res.end(JSON.stringify(newStudent));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Invalid JSON data' }));
            }
        });
    }

    // PUT - Update an existing student
    else if (req.method === 'PUT' && pathname.startsWith('/api/students/')) {
        const id = Number(pathname.split('/')[3]);
        const student = students.find(s => s.id === id);
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            if (!student) {
                res.writeHead(404);
                res.end(JSON.stringify({ message: 'Student not found' }));
                return;
            }

            try {
                const updatedData = JSON.parse(body);

                student.name = updatedData.name;
                student.course = updatedData.course;

                res.writeHead(200);
                res.end(JSON.stringify(student));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Invalid JSON data' }));
            }
        });
    }

    // DELETE - Remove a student
    else if (req.method === 'DELETE' && pathname.startsWith('/api/students/')) {
        const id = Number(pathname.split('/')[3]);
        const index = students.findIndex(s => s.id === id);

        if (index !== -1) {
            const deletedStudent = students.splice(index, 1)[0];

            res.writeHead(200);
            res.end(JSON.stringify({
                message: 'Student deleted successfully',
                student: deletedStudent
            }));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: 'Student not found' }));
        }
    }

    // Handle unknown routes
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Route not found' }));
    }
});

// Start the server on port 8000
server.listen(8000, () => {
    console.log('N5 REST API running at http://localhost:8000');
});