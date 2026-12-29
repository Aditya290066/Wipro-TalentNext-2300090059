import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import './App.css';

const STUDENTS = [
  { id: '101', name: 'Aarav Sharma', department: 'Computer Science', semester: 5, email: 'aarav.sharma@campus.edu', marks: 91, mentor: 'Dr. Menon' },
  { id: '102', name: 'Diya Patel', department: 'Information Technology', semester: 5, email: 'diya.patel@campus.edu', marks: 95, mentor: 'Prof. Kulkarni' },
  { id: '103', name: 'Rohan Verma', department: 'Electronics', semester: 3, email: 'rohan.verma@campus.edu', marks: 83, mentor: 'Dr. Iyer' },
  { id: '104', name: 'Ananya Rao', department: 'Computer Science', semester: 4, email: 'ananya.rao@campus.edu', marks: 88, mentor: 'Prof. Das' },
];

function StudentDirectory() {
  return (
    <section className="card">
      <div className="head-row">
        <div>
          <span className="tag">Route: /students</span>
          <h1>Student Directory</h1>
        </div>
        <Link className="btn" to="/students/999">Test Invalid ID (/students/999)</Link>
      </div>
      <p className="muted">Select any student to navigate to their dynamic route <code>/students/:id</code>.</p>
      <div className="grid">
        {STUDENTS.map((s) => (
          <article key={s.id} className="item-card">
            <span className="id-tag">ID #{s.id}</span>
            <h2>{s.name}</h2>
            <p className="muted">{s.department} · {s.marks}%</p>
            <Link className="detail-link" to={`/students/${s.id}`}>View Profile →</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function StudentDetail() {
  const { id } = useParams();
  const student = STUDENTS.find((s) => s.id === id);

  if (!student) {
    return (
      <section className="card not-found">
        <span className="error-pill">Student Not Found</span>
        <h1>No record for ID <code>{id}</code></h1>
        <p className="muted">
          <code>useParams()</code> extracted <code>id=&quot;{id}&quot;</code>, which does not match any enrolled student.
        </p>
        <Link className="btn btn-primary" to="/students">← Back to Student Directory</Link>
      </section>
    );
  }

  return (
    <section className="card">
      <span className="tag">Dynamic Route: /students/{id}</span>
      <div className="head-row">
        <h1>{student.name}</h1>
        <span className="marks-badge">{student.marks}%</span>
      </div>
      <dl className="details-grid">
        <div><dt>Student ID</dt><dd>{student.id}</dd></div>
        <div><dt>Department</dt><dd>{student.department}</dd></div>
        <div><dt>Semester</dt><dd>Semester {student.semester}</dd></div>
        <div><dt>Email</dt><dd>{student.email}</dd></div>
        <div><dt>Faculty Mentor</dt><dd>{student.mentor}</dd></div>
      </dl>
      <Link className="btn" to="/students">← Back to Student Directory</Link>
    </section>
  );
}

export default function App() {
  return (
    <div className="shell">
      <header className="navbar">
        <div className="brand">Student Portal <span>Day 21 · Ex 02</span></div>
        <Link className="btn" to="/students">Directory</Link>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/students" replace />} />
          <Route path="/students" element={<StudentDirectory />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="*" element={<Navigate to="/students" replace />} />
        </Routes>
      </main>
    </div>
  );
}
