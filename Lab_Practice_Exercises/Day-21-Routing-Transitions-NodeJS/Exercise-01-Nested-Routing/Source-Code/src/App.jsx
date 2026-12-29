import { useState } from 'react';
import { Navigate, NavLink, Outlet, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';

const INITIAL_STUDENTS = [
  { id: 1, name: 'Aarav Sharma', department: 'Computer Science', marks: 91 },
  { id: 2, name: 'Diya Patel', department: 'Information Technology', marks: 95 },
  { id: 3, name: 'Rohan Verma', department: 'Electronics', marks: 83 },
  { id: 4, name: 'Ananya Rao', department: 'Computer Science', marks: 87 },
];

function StudentsLayout({ count }) {
  const tabClass = ({ isActive }) => (isActive ? 'sub-tab active' : 'sub-tab');
  return (
    <section className="card">
      <div className="layout-head">
        <div>
          <span className="tag">Nested Layout: /students</span>
          <h1>Students Workspace</h1>
        </div>
        <span className="count-pill">{count} records</span>
      </div>
      <nav className="sub-nav" aria-label="Student sub-routes">
        <NavLink to="/students" end className={tabClass}>List (index)</NavLink>
        <NavLink to="/students/add" className={tabClass}>Add Student (/students/add)</NavLink>
        <NavLink to="/students/summary" className={tabClass}>Summary (/students/summary)</NavLink>
      </nav>
      <div className="outlet-box">
        <Outlet />
      </div>
    </section>
  );
}

function StudentIndex({ students }) {
  return (
    <table className="data-table">
      <thead>
        <tr><th>ID</th><th>Name</th><th>Department</th><th>Marks</th></tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td><code>{s.id}</code></td>
            <td>{s.name}</td>
            <td>{s.department}</td>
            <td>{s.marks}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AddStudentView({ onAdd }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [marks, setMarks] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const score = Number(marks);
    if (!name.trim()) { setError('Name is required.'); return; }
    if (marks === '' || Number.isNaN(score) || score < 0 || score > 100) {
      setError('Enter marks between 0 and 100.');
      return;
    }
    onAdd({ name: name.trim(), department, marks: score });
    navigate('/students');
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Student Record</h2>
      {error && <div className="error-box">{error}</div>}
      <label><span>Name</span><input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Kabir Nair" /></label>
      <label>
        <span>Department</span>
        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="Computer Science">Computer Science</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Electronics">Electronics</option>
        </select>
      </label>
      <label><span>Marks</span><input type="number" min="0" max="100" value={marks} onChange={(e) => setMarks(e.target.value)} placeholder="e.g., 88" /></label>
      <button type="submit" className="btn btn-primary">Save &amp; Return to List</button>
    </form>
  );
}

function SummaryView({ students }) {
  const avg = students.length
    ? (students.reduce((sum, s) => sum + s.marks, 0) / students.length).toFixed(1)
    : '0.0';
  const byDept = students.reduce((acc, s) => {
    acc[s.department] = (acc[s.department] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="summary">
      <div className="stats-row">
        <div className="stat"><strong>{students.length}</strong><span>Total Students</span></div>
        <div className="stat"><strong>{avg}%</strong><span>Average Marks</span></div>
        <div className="stat"><strong>{Object.keys(byDept).length}</strong><span>Departments</span></div>
      </div>
      <ul className="dept-list">
        {Object.entries(byDept).map(([dept, total]) => (
          <li key={dept}><span>{dept}</span><strong>{total}</strong></li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const addStudent = (record) => {
    setStudents((prev) => [...prev, { ...record, id: prev.length ? Math.max(...prev.map((x) => x.id)) + 1 : 1 }]);
  };

  return (
    <div className="shell">
      <header className="navbar">
        <div className="brand">Student Portal <span>Day 21 · Ex 01</span></div>
        <nav className="top-nav">
          <NavLink to="/students" className="top-link">Students</NavLink>
          <NavLink to="/about" className="top-link">About</NavLink>
        </nav>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/students" replace />} />
          <Route path="/students" element={<StudentsLayout count={students.length} />}>
            <Route index element={<StudentIndex students={students} />} />
            <Route path="add" element={<AddStudentView onAdd={addStudent} />} />
            <Route path="summary" element={<SummaryView students={students} />} />
          </Route>
          <Route
            path="/about"
            element={
              <section className="card">
                <h1>About Nested Routing</h1>
                <p className="muted">
                  The <code>/students</code> parent route renders a shared header and sub-navigation tabs while child routes render inside <code>&lt;Outlet /&gt;</code>.
                </p>
              </section>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
