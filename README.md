# Student Library Management System

## Project Overview
The Student Library Management System is a web-based application developed to manage library books and student records efficiently. It helps users add books, manage students, issue books, return books, and view library statistics.

## Technologies Used
- **Frontend:** React.js, JavaScript, CSS
- **Backend:** Node.js, Express.js
- **API Testing:** Postman
- **Version Control:** Git and GitHub

## Features
- Dashboard with library statistics
- Add and view books
- Delete books
- Add and view student records
- Issue books
- Return books
- Search and manage book records
- REST API integration between frontend and backend

## Project Structure
```text
Student-Library-Management-System/
│
├── backend/
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   └── App.css
    └── package.json
```

## Installation and Setup

### 1. Clone the Repository
```bash
git clone https://github.com/madinenisasibala90-g/Student-Library-Management-System.git
```

### 2. Start the Backend
```bash
cd Student-Library-Management-System/backend
npm install
node server.js
```
Backend runs at: `http://localhost:5000`

### 3. Start the Frontend

Open a new terminal:
```bash
cd Student-Library-Management-System/frontend
npm install
npm run dev
```

Open the frontend URL displayed in your terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/books | Get all books |
| POST | /api/books | Add a book |
| DELETE | /api/books/:id | Delete a book |
| GET | /api/students | Get all students |
| POST | /api/students | Add a student |
| GET | /api/dashboard | Get dashboard statistics |
| PUT | /api/books/:id/issue | Issue a book |
| PUT | /api/books/:id/return | Return a book |

## Future Enhancements
- Database integration using MongoDB
- Student login and authentication
- Book borrowing history
- Admin dashboard

## Author
**Madineni Venkata Sasibala**

## GitHub Repository
https://github.com/madinenisasibala90-g/Student-Library-Management-System
