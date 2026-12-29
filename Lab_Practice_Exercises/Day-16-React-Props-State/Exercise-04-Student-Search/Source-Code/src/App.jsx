import { useState } from 'react';
import './App.css';

const STUDENTS = [
  { id: 'ST301', name: 'Aarav Sharma', department: 'Computer Science', semester: '6th', marks: 88 },
  { id: 'ST302', name: 'Diya Patel', department: 'Information Technology', semester: '6th', marks: 94 },
  { id: 'ST303', name: 'Rohan Verma', department: 'Electronics', semester: '4th', marks: 72 },
  { id: 'ST304', name: 'Ananya Nair', department: 'Computer Science', semester: '6th', marks: 81 },
  { id: 'ST305', name: 'Kabir Mehta', department: 'Mechanical', semester: '4th', marks: 68 },
  { id: 'ST306', name: 'Sneha Reddy', department: 'Information Technology', semester: '8th', marks: 91 },
];

function App() {
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();
  const filteredStudents = STUDENTS.filter(
    (student) =>
      student.id.toLowerCase().includes(trimmed) ||
      student.name.toLowerCase().includes(trimmed) ||
      student.department.toLowerCase().includes(trimmed)
  );

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">Day 16 · Exercise 04 — Dynamic Student Search (useState)</p>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2>Search Students</h2>
          <p className="muted">Filter dynamically by student ID, name, or department.</p>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Search by name, department, or ID (e.g., CSE, Diya, ST303)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search students"
            />
            {query && (
              <button type="button" className="btn-clear" onClick={() => setQuery('')}>
                Clear
              </button>
            )}
          </div>

          <p className="result-count">
            Showing <strong>{filteredStudents.length}</strong> of {STUDENTS.length} students
          </p>

          {filteredStudents.length === 0 ? (
            <div className="empty-state">
              <strong>No students found</strong>
              <p>
                No records match &ldquo;{query}&rdquo;. Try another name, department, or student
                ID.
              </p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Student Name</th>
                    <th>Department</th>
                    <th>Semester</th>
                    <th>Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.department}</td>
                      <td>{student.semester}</td>
                      <td>{student.marks} / 100</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · React Student Search Lab</div>
      </footer>
    </div>
  );
}

export default App;
