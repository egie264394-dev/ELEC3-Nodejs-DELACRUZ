# ELEC 3 - Node.js Self-Paced Assignment

**Name:** EGIE BOY P. DELA CRUZ

**Section:** IV-BSIT A

**Course Code and Title:** ELEC 3 - Node.js

---

# Set 1 Activities

### N1 - Project Setup and Package Management

**Folder:** [N1 - Project Setup and Package Management](set1/n1-setup/)

Description: Demonstrates how to initialize a Node.js project, manage npm packages, configure package.json, and run a Node.js application.

**How to Run:**

```bash
cd set1/n1-setup
npm install
npm start
```

**Screenshots:**

#### 1. Node.js and npm Version Check

![Node.js and npm Version Check](set1/n1-setup/screenshots/Version_Check.png)

#### 2. Completed package.json

![Completed package.json](set1/n1-setup/screenshots/Finished_Package.json.png)

#### 3. Successful npm start Output

![npm start Output](set1/n1-setup/screenshots/Npm-start-output.png)

**Written Answers:** [N1 Answers](set1/n1-setup/N1_answers.docx)

---

### N2 - Modular Calculator

**Folder:** [N2 - Modular Calculator](set1/n2-calculator/)

Description: Demonstrates the use of Node.js modules by developing a modular calculator with five mathematical operations, formatted results, and error handling.

**Features:**

1. Addition
2. Subtraction
3. Multiplication
4. Division
5. Average
6. Division-by-zero error handling
7. Unknown-operation error handling
8. Operating system information using the built-in `os` module

**How to Run:**

```bash
cd set1/n2-calculator

node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 12 8
```

**Error Testing:**

```bash
node index.js divide 12 0
node index.js power 12 8
```

**Screenshots:**

#### 1. Calculator Operations

![Calculator Operations](set1/n2-calculator/screenshots/Calculator-operations.png)

#### 2. Error Handling

![Calculator Errors](set1/n2-calculator/screenshots/Calculator-errors.png)

---

### N3 - File Manager

**Folder:** [N3 - File Manager](set1/n3-file-manager/)

### Project Description

A command-line file management application built with Node.js using the built-in `fs` and `path` modules. It allows users to manage text files stored in a dedicated `files` folder.

### Features

- Create new text files.
- Read the contents of existing files.
- Update files by appending new content.
- Delete existing text files.
- List all files with their full paths, file names, extensions, and contents.
- Display an error message when a requested file does not exist.

### Technologies Used

- Node.js
- JavaScript
- File System (`fs`) module
- Path (`path`) module
- Visual Studio Code

### How to Run

Open the terminal and navigate to the N3 folder:

```bash
cd set1/n3-file-manager
```

**Create a file:**

```bash
node index.js create notes.txt "Hello"
```

**Read a file:**

```bash
node index.js read notes.txt
```

**Update a file:**

```bash
node index.js update notes.txt "New content"
```

**List all files:**

```bash
node index.js list
```

**Delete a file:**

```bash
node index.js delete notes.txt
```

### Screenshots

**1. Create and Read — `Create-and-Read.png`**

![Create and Read](set1/n3-file-manager/screenshots/Create-and-Read.png)

**2. Update — `Update.png`**

![Update](set1/n3-file-manager/screenshots/Update.png)

**3. List — `List.png`**

![List](set1/n3-file-manager/screenshots/List.png)

**4. Delete — `Delete.png`**

![Delete](set1/n3-file-manager/screenshots/Delete.png)

**5. Error Handling — `Error-Handling.png`**

![Error Handling](set1/n3-file-manager/screenshots/Error-Handling.png)

### Conclusion

This activity demonstrates how to use Node.js built-in modules to perform basic file management operations. It also demonstrates file path handling, command-line arguments, and basic error handling.

---

# Set 2 Activities

### N4 - Basic HTTP Server

**Folder:** [N4 - Basic HTTP Server](set2/n4-server/)

### Project Description

A basic HTTP server application developed using Node.js built-in `http` module. The server listens on port 8000 and handles different URL routes.

### Features

- Create an HTTP server using the built-in `http` module.
- Listen for incoming requests on port 8000.
- Display a home page containing the developer's name and section.
- Display an About page.
- Display a Contact page.
- Return a 404 response for unknown routes.
- Use appropriate HTTP status codes and Content-Type headers.

### How to Run

```bash
cd set2/n4-server
node index.js
```

### Browser Routes

- Home: `http://localhost:8000/`
- About: `http://localhost:8000/about`
- Contact: `http://localhost:8000/contact`
- 404 Test: `http://localhost:8000/invalid`

### Screenshots

**1. Home Page**

![N4 Home Page](set2/n4-server/screenshots/n4-home-page.png)

**2. About Page**

![N4 About Page](set2/n4-server/screenshots/n4-about-page.png)

**3. Contact Page**

![N4 Contact Page](set2/n4-server/screenshots/n4-contact-page.png)

**4. 404 Page**

![N4 404 Page](set2/n4-server/screenshots/n4-404-page.png)

---

### N5 - REST-Style API

**Folder:** [N5 - REST-Style API](set2/n5-api/)

### Project Description

A REST-style API developed using Node.js that manages student records through HTTP requests. The application uses an in-memory array for storing data without requiring a database.

### Features

- Retrieve all student records.
- Retrieve a specific student using an ID.
- Add a new student using POST.
- Update an existing student using PUT.
- Delete a student using DELETE.
- Return JSON responses with appropriate HTTP status codes.
- Include at least three sample student records.

### How to Run

```bash
cd set2/n5-api
node index.js
```

### API Base URL

`http://localhost:8000`

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Screenshot

**N5 API Test — `n5-api-test.png`**

![N5 API Test](set2/n5-api/screenshots/n5-api-test.png)

**Additional Documentation:** [N5 README](set2/n5-api/README.md)

---

### N6 - API with Middleware

**Folder:** [N6 - API with Middleware](set2/n6-middleware/)

### Project Description

An enhanced version of the N5 REST-style API that implements middleware functions to process incoming HTTP requests and responses.

### Features

- Implement a logger middleware.
- Log the HTTP method, URL, and date/time of incoming requests.
- Implement middleware that sets the Content-Type header to `application/json`.
- Use `next()` to pass control to the next middleware.
- Support GET, POST, PUT, and DELETE operations.
- Test all API endpoints using Postman.

### How to Run

```bash
cd set2/n6-middleware
npm install
node index.js
```

### API Base URL

`http://localhost:8000`

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Screenshots

**1. POST Student**

![N6 POST Student](set2/n6-middleware/screenshots/n6-post-student.png)

**2. GET All Students**

![N6 GET All Students](set2/n6-middleware/screenshots/n6-get-all-students.png)

**3. GET Student by ID**

![N6 GET Student by ID](set2/n6-middleware/screenshots/n6-get-student-by-id.png)

**4. PUT Student**

![N6 PUT Student](set2/n6-middleware/screenshots/n6-put-student.png)

**5. DELETE Student**

![N6 DELETE Student](set2/n6-middleware/screenshots/n6-delete-student.png)

**6. Terminal Logger Output**

![N6 Terminal Logger](set2/n6-middleware/screenshots/n6-terminal-logger.png)

**Written Answers:** [N6 Answers](set2/n6-middleware/N6_answers.docx)

---

# Repository Structure

```text
ELEC3-Nodejs-DELACRUZ/
│
├── set1/
│   ├── n1-setup/
│   ├── n2-calculator/
│   └── n3-file-manager/
│
├── set2/
│   ├── n4-server/
│   ├── n5-api/
│   └── n6-middleware/
│
├── .gitignore
└── README.md
```

---

# Conclusion

This repository contains the completed Node.js self-paced activities for Set 1 and Set 2. These activities demonstrate fundamental Node.js concepts, including project setup, package management, modular programming, file management, HTTP server development, REST-style API creation, and middleware implementation.

All activities are organized into their respective folders with source code, screenshots, and required documentation.