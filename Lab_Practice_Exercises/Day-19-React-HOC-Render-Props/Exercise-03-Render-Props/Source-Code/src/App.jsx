import { useState } from 'react';
import DataProvider from './components/DataProvider.jsx';
import './App.css';

const STUDENTS = [
  { id: 'S101', name: 'Aarav Sharma', department: 'Computer Science', email: 'aarav@campus.edu', marks: 91 },
  { id: 'S102', name: 'Diya Patel', department: 'Information Technology', email: 'diya@campus.edu', marks: 95 },
  { id: 'S103', name: 'Rohan Verma', department: 'Electronics', email: 'rohan@campus.edu', marks: 83 },
  { id: 'S104', name: 'Ananya Rao', department: 'Computer Science', email: 'ananya@campus.edu', marks: 88 },
  { id: 'S105', name: 'Kabir Nair', department: 'Mechanical', email: 'kabir@campus.edu', marks: 76 },
];

const COURSES = [
  { code: 'CS301', title: 'React & State Patterns', category: 'Frontend', instructor: 'Dr. Menon', duration: '6 weeks' },
  { code: 'CS405', title: 'Spring Boot REST APIs', category: 'Backend', instructor: 'Prof. Kulkarni', duration: '8 weeks' },
  { code: 'DB202', title: 'MySQL & JPA Fundamentals', category: 'Database', instructor: 'Dr. Iyer', duration: '5 weeks' },
  { code: 'CS310', title: 'Node.js Core Runtime', category: 'Backend', instructor: 'Prof. Das', duration: '4 weeks' },
];

export default function App() {
  const [studentView, setStudentView] = useState('table');

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">Day 19 · Exercise 03</span>
          <h1>Render Props Pattern (<code>DataProvider</code>)</h1>
          <p className="lead">
            A single reusable <code>DataProvider</code> handles search and category filtering, then delegates rendering to
            the parent through its <code>render</code> prop.
          </p>
        </div>
        <div className="view-toggle" role="group" aria-label="Student layout">
          <button
            type="button"
            className={studentView === 'table' ? 'btn btn-active' : 'btn'}
            onClick={() => setStudentView('table')}
          >
            Table View
          </button>
          <button
            type="button"
            className={studentView === 'cards' ? 'btn btn-active' : 'btn'}
            onClick={() => setStudentView('cards')}
          >
            Card View
          </button>
        </div>
      </header>

      <main className="stack">
        <DataProvider
          title="Student Records"
          items={STUDENTS}
          searchFields={['id', 'name', 'department', 'email']}
          categoryKey="department"
          searchPlaceholder="Search student name, email, or ID..."
          render={({ items, clearFilters }) => {
            if (items.length === 0) {
              return (
                <div className="empty-state">
                  <p>No matching students found.</p>
                  <button type="button" className="btn" onClick={clearFilters}>Reset Filters</button>
                </div>
              );
            }

            if (studentView === 'cards') {
              return (
                <div className="card-grid">
                  {items.map((student) => (
                    <article key={student.id} className="item-card">
                      <div className="item-top">
                        <code>{student.id}</code>
                        <span className="badge">{student.marks}%</span>
                      </div>
                      <h3>{student.name}</h3>
                      <p className="muted">{student.department}</p>
                      <p className="email">{student.email}</p>
                    </article>
                  ))}
                </div>
              );
            }

            return (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Email</th>
                    <th>Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((student) => (
                    <tr key={student.id}>
                      <td><code>{student.id}</code></td>
                      <td>{student.name}</td>
                      <td>{student.department}</td>
                      <td>{student.email}</td>
                      <td><span className="badge">{student.marks}%</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            );
          }}
        />

        <DataProvider
          title="Course Catalog"
          items={COURSES}
          searchFields={['code', 'title', 'instructor', 'category']}
          categoryKey="category"
          searchPlaceholder="Search course code, title, or instructor..."
          render={({ items, clearFilters }) => {
            if (items.length === 0) {
              return (
                <div className="empty-state">
                  <p>No matching courses found.</p>
                  <button type="button" className="btn" onClick={clearFilters}>Reset Filters</button>
                </div>
              );
            }

            return (
              <div className="card-grid">
                {items.map((course) => (
                  <article key={course.code} className="item-card">
                    <div className="item-top">
                      <span className="course-code">{course.code}</span>
                      <span className="cat-pill">{course.category}</span>
                    </div>
                    <h3>{course.title}</h3>
                    <p className="muted">{course.instructor} · {course.duration}</p>
                  </article>
                ))}
              </div>
            );
          }}
        />
      </main>
    </div>
  );
}
