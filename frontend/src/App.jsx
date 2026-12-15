
import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:5000/api'

function App() {
  const [active, setActive] = useState('Dashboard')
  const [search, setSearch] = useState('')
  const [books, setBooks] = useState([])
  const [students, setStudents] = useState([])

  const [showForm, setShowForm] = useState(false)
  const [showStudentForm, setShowStudentForm] = useState(false)

  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    category: ''
  })

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    studentId: ''
  })

  const [error, setError] = useState('')

  // Fetch books and students from backend
  const fetchData = async () => {
    try {
      const [bookResponse, studentResponse] = await Promise.all([
        fetch(`${API}/books`),
        fetch(`${API}/students`)
      ])

      if (!bookResponse.ok || !studentResponse.ok) {
        throw new Error('Unable to fetch library data')
      }

      const bookData = await bookResponse.json()
      const studentData = await studentResponse.json()

      setBooks(bookData)
      setStudents(studentData)
      setError('')
    } catch (err) {
      setError('Backend connection failed. Please check your server.')
      console.error(err)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Add new book
  const addBook = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(`${API}/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBook)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add book')
      }

      setNewBook({ title: '', author: '', category: '' })
      setShowForm(false)
      await fetchData()
      alert('Book added successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // Register student
  const addStudent = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(`${API}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStudent)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to register student')
      }

      setNewStudent({ name: '', email: '', studentId: '' })
      setShowStudentForm(false)
      await fetchData()
      alert('Student registered successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // Issue book
  const issueBook = async (id) => {
    try {
      const response = await fetch(`${API}/books/${id}/issue`, {
        method: 'PUT'
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.message)

      await fetchData()
    } catch (err) {
      alert(err.message)
    }
  }

  // Return book
  const returnBook = async (id) => {
    try {
      const response = await fetch(`${API}/books/${id}/return`, {
        method: 'PUT'
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.message)

      await fetchData()
    } catch (err) {
      alert(err.message)
    }
  }

  // Delete book
  const deleteBook = async (id) => {
    if (!window.confirm('Are you sure you want to delete this book?')) {
      return
    }

    try {
      const response = await fetch(`${API}/books/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.message)

      await fetchData()
      alert('Book deleted successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // Dashboard calculations from actual data
  const totalBooks = books.length
  const totalStudents = students.length
  const issuedBooks = books.filter(
    book => book.status === 'Issued'
  ).length

  const availableBooks = books.filter(
    book => book.status === 'Available'
  ).length

  // Search books
  const filteredBooks = books.filter(book =>
    `${book.title} ${book.author} ${book.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const menu = [
    'Dashboard',
    'Books',
    'Students',
    'Issue Books',
    'Return Books',
    'Reports',
    'Settings'
  ]

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <span className="brand-icon">📚</span>
          <span>Libra<span className="brand-light">ry</span></span>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        {menu.map(item => (
          <button
            key={item}
            className={`menu-item ${active === item ? 'selected' : ''}`}
            onClick={() => {
              setActive(item)
              setSearch('')
              setShowForm(false)
              setShowStudentForm(false)
            }}
          >
            <span>
              {{
                Dashboard: '▦',
                Books: '📖',
                Students: '👨‍🎓',
                'Issue Books': '↗',
                'Return Books': '↙',
                Reports: '📊',
                Settings: '⚙'
              }[item]}
            </span>
            {item}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main">

        <header className="topbar">
          <div>
            <h2>Library Management</h2>
            <p>Manage your library in one place</p>
          </div>

          <div className="top-user">
            <span>🔔</span>
            <div className="admin-avatar">A</div>
            <strong>Admin</strong>
          </div>
        </header>

        <section className="content">

          {/* Page Heading */}
          <div className="welcome">
            <div>
              <h1>{active}</h1>
              <p>Welcome! Manage your library here.</p>
            </div>

            {active === 'Dashboard' || active === 'Books' ? (
              <button
                className="primary-btn"
                onClick={() => setShowForm(true)}
              >
                + Add New Book
              </button>
            ) : null}

            {active === 'Students' && (
              <button
                className="primary-btn"
                onClick={() => setShowStudentForm(true)}
              >
                + Add Student
              </button>
            )}
          </div>

          {error && <p style={{ color: 'red' }}>{error}</p>}

          {/* Dashboard Statistics */}
          <div className="stats">

            <div className="stat-card">
              <span className="stat-icon purple">📚</span>
              <p>Total Books</p>
              <h2>{totalBooks}</h2>
              <small>Books in library</small>
            </div>

            <div className="stat-card">
              <span className="stat-icon blue">🎓</span>
              <p>Total Students</p>
              <h2>{totalStudents}</h2>
              <small>Registered students</small>
            </div>

            <div className="stat-card">
              <span className="stat-icon orange">📤</span>
              <p>Issued Books</p>
              <h2>{issuedBooks}</h2>
              <small>Currently issued</small>
            </div>

            <div className="stat-card">
              <span className="stat-icon green">✓</span>
              <p>Available Books</p>
              <h2>{availableBooks}</h2>
              <small>Ready to issue</small>
            </div>

          </div>

          {/* Books Section */}
          {['Dashboard', 'Books', 'Issue Books', 'Return Books'].includes(active) && (
            <section className="table-card">

              <div className="table-heading">
                <div>
                  <h2>Book Collection</h2>
                  <p>Manage and monitor your books</p>
                </div>

                <input
                  className="search"
                  placeholder="Search books..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              {/* Add Book Form */}
              {showForm && (
                <form className="book-form" onSubmit={addBook}>

                  <input
                    placeholder="Book title"
                    value={newBook.title}
                    onChange={e =>
                      setNewBook({ ...newBook, title: e.target.value })
                    }
                    required
                  />

                  <input
                    placeholder="Author name"
                    value={newBook.author}
                    onChange={e =>
                      setNewBook({ ...newBook, author: e.target.value })
                    }
                    required
                  />

                  <input
                    placeholder="Category"
                    value={newBook.category}
                    onChange={e =>
                      setNewBook({ ...newBook, category: e.target.value })
                    }
                    required
                  />

                  <button className="primary-btn" type="submit">
                    Save Book
                  </button>

                  <button
                    className="cancel-btn"
                    type="button"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                </form>
              )}

              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>BOOK TITLE</th>
                      <th>AUTHOR</th>
                      <th>CATEGORY</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredBooks
                      .filter(book => {
                        if (active === 'Issue Books') {
                          return book.status === 'Available'
                        }
                        if (active === 'Return Books') {
                          return book.status === 'Issued'
                        }
                        return true
                      })
                      .map(book => (
                        <tr key={book.id}>
                          <td><strong>{book.title}</strong></td>
                          <td>{book.author}</td>
                          <td>{book.category}</td>

                          <td>
                            <span
                              className={`status ${
                                book.status === 'Available'
                                  ? 'available'
                                  : 'issued'
                              }`}
                            >
                              {book.status}
                            </span>
                          </td>

                          <td>
                            {book.status === 'Available' ? (
                              <button
                                className="action-btn"
                                onClick={() => issueBook(book.id)}
                              >
                                Issue
                              </button>
                            ) : (
                              <button
                                className="action-btn"
                                onClick={() => returnBook(book.id)}
                              >
                                Return
                              </button>
                            )}

                            <button
                              className="delete-btn"
                              onClick={() => deleteBook(book.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}

                    {filteredBooks.filter(book => {
                      if (active === 'Issue Books') {
                        return book.status === 'Available'
                      }
                      if (active === 'Return Books') {
                        return book.status === 'Issued'
                      }
                      return true
                    }).length === 0 && (
                      <tr>
                        <td colSpan="5">No books found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </section>
          )}

          {/* Students Section */}
          {active === 'Students' && (
            <section className="table-card">

              <div className="table-heading">
                <div>
                  <h2>Student Collection</h2>
                  <p>Manage registered students</p>
                </div>
              </div>

              {showStudentForm && (
                <form className="book-form" onSubmit={addStudent}>

                  <input
                    placeholder="Student name"
                    value={newStudent.name}
                    onChange={e =>
                      setNewStudent({ ...newStudent, name: e.target.value })
                    }
                    required
                  />

                  <input
                    type="email"
                    placeholder="Email address"
                    value={newStudent.email}
                    onChange={e =>
                      setNewStudent({ ...newStudent, email: e.target.value })
                    }
                    required
                  />

                  <input
                    placeholder="Student ID"
                    value={newStudent.studentId}
                    onChange={e =>
                      setNewStudent({ ...newStudent, studentId: e.target.value })
                    }
                    required
                  />

                  <button className="primary-btn" type="submit">
                    Register Student
                  </button>

                  <button
                    className="cancel-btn"
                    type="button"
                    onClick={() => setShowStudentForm(false)}
                  >
                    Cancel
                  </button>

                </form>
              )}

              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>STUDENT ID</th>
                      <th>STUDENT NAME</th>
                      <th>EMAIL</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.map(student => (
                      <tr key={student.id}>
                        <td>{student.studentId}</td>
                        <td><strong>{student.name}</strong></td>
                        <td>{student.email}</td>
                      </tr>
                    ))}

                    {students.length === 0 && (
                      <tr>
                        <td colSpan="3">No students registered yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </section>
          )}

          {/* Reports Section */}
          {active === 'Reports' && (
            <section className="table-card">
              <h2>Library Reports</h2>
              <p>Total Books: {totalBooks}</p>
              <p>Total Students: {totalStudents}</p>
              <p>Issued Books: {issuedBooks}</p>
              <p>Available Books: {availableBooks}</p>
            </section>
          )}

          {/* Settings Section */}
          {active === 'Settings' && (
            <section className="table-card">
              <h2>Settings</h2>
              <p>Student Library Management System</p>
              <p>Administrator: Admin User</p>
              <p>Backend API: {API}</p>
              <button className="action-btn" onClick={fetchData}>
                Refresh Data
              </button>
            </section>
          )}

        </section>
      </main>
    </div>
  )
}

export default App
