import { useState } from 'react';
import StudentRegistrationForm from './components/StudentRegistrationForm.jsx';
import './App.css';

function App() {
  const [lastStudent, setLastStudent] = useState(null);

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">
            Day 18 · Exercise 01 — Reusable Student Registration Form Component
          </p>
        </div>
      </header>

      <main className="container">
        <StudentRegistrationForm
          title="New Student Registration"
          onSubmit={(student) => setLastStudent(student)}
        />

        {lastStudent && (
          <div className="success-banner">
            Submitted: <strong>{lastStudent.name}</strong> ({lastStudent.rollNumber}) —{' '}
            {lastStudent.department}, {lastStudent.gender}, {lastStudent.email}
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · Composable Forms Lab</div>
      </footer>
    </div>
  );
}

export default App;
