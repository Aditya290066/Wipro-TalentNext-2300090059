import StudentCard from './components/StudentCard.jsx';
import './App.css';

const STUDENTS = [
  { studentId: 'ST201', studentName: 'Aarav Sharma', department: 'CSE', marks: 88 },
  { studentId: 'ST202', studentName: 'Diya Patel', department: 'IT', marks: 94 },
  { studentId: 'ST203', studentName: 'Rohan Verma', department: 'ECE', marks: 72 },
  { studentId: 'ST204', studentName: 'Ananya Nair', department: 'CSE', marks: 81 },
  { studentId: 'ST205', studentName: 'Kabir Mehta', department: 'Mechanical', marks: 36 },
];

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">Day 16 · Exercise 01 — Passing Data with React Props</p>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2>Student Cards via Props ({STUDENTS.length} Students)</h2>
          <p className="muted">
            Each <code>StudentCard</code> receives <code>studentId</code>,{' '}
            <code>studentName</code>, <code>department</code>, and <code>marks</code> as
            read-only props from <code>App</code>.
          </p>

          <div className="cards-grid">
            {STUDENTS.map((student) => (
              <StudentCard
                key={student.studentId}
                studentId={student.studentId}
                studentName={student.studentName}
                department={student.department}
                marks={student.marks}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · React Props &amp; State Lab</div>
      </footer>
    </div>
  );
}

export default App;
