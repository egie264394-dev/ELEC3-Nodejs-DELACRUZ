/*
Name: EGIE BOY P. DELA CRUZ
Section: IV-BSIT A
Activity: N4 - Basic HTTP Server
Date: November 29, 2026
*/

// Import built-in HTTP module
const http = require('http');

// Create HTTP server
const server = http.createServer((req, res) => {

    // Display home page
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Welcome! EGIE BOY P. DELA CRUZ - IV-BSIT A</h1>');
    }

    // Display about page
    else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>About Me</h1><p>I am an IT student learning Node.js.</p>');
    }

    // Display contact page
    else if (req.url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Contact Page</h1><p>Welcome to my contact page.</p>');
    }

    // Handle unknown URLs
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Page not found</h1>');
    }
});

// Start the server on port 8000
server.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});