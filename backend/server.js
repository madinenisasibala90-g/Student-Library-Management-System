
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Empty data - no default records
let books = [];
let students = [];

// Home
app.get("/", (req, res) => {
  res.send("Student Library Management API is running");
});

// Dashboard statistics
app.get("/api/dashboard", (req, res) => {
  res.json({
    totalBooks: books.length,
    totalStudents: students.length,
    issuedBooks: books.filter(b => b.status === "Issued").length,
    availableBooks: books.filter(b => b.status === "Available").length
  });
});

// Get all books
app.get("/api/books", (req, res) => {
  res.json(books);
});

// Add book
app.post("/api/books", (req, res) => {
  const { title, author, category } = req.body;

  if (!title || !author || !category) {
    return res.status(400).json({
      message: "Please enter all book details"
    });
  }

  const book = {
    id: Date.now(),
    title,
    author,
    category,
    status: "Available"
  };

  books.push(book);
  res.status(201).json(book);
});

// Delete book
app.delete("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = books.some(b => b.id === id);

  if (!exists) {
    return res.status(404).json({ message: "Book not found" });
  }

  books = books.filter(b => b.id !== id);
  res.json({ message: "Book deleted successfully" });
});

// Register student
app.post("/api/students", (req, res) => {
  const { name, email, studentId } = req.body;

  if (!name || !email || !studentId) {
    return res.status(400).json({
      message: "Please enter all student details"
    });
  }

  const student = {
    id: Date.now(),
    name,
    email,
    studentId
  };

  students.push(student);
  res.status(201).json(student);
});

// Get students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// Issue book
app.put("/api/books/:id/issue", (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (book.status === "Issued") {
    return res.status(400).json({ message: "Book already issued" });
  }

  book.status = "Issued";
  res.json({ message: "Book issued successfully", book });
});

// Return book
app.put("/api/books/:id/return", (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (book.status === "Available") {
    return res.status(400).json({ message: "Book is already available" });
  }

  book.status = "Available";
  res.json({ message: "Book returned successfully", book });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
