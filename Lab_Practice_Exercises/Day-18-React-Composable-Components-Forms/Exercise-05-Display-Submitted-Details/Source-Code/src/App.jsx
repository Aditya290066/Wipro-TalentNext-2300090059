import { useState } from 'react';
import StudentRegistrationForm from './components/StudentRegistrationForm.jsx';
import SubmittedStudents from './components/SubmittedStudents.jsx';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [latestStudent, setLatestStudent] = useState(null);

  const handleRegister = (student) => {
    setStudents((prev) => [student, ...prev]);
    setLatestStudent(student);
  };

  const handleRemove = (id) => {
    setStudents((prev) => prev.filter((item) => item.id !== id));
    if (latestStudent && latestStudent.id === id) {
      setLatestStudent(null);
    }
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">
            Day 18 · Exercise 05 — Complete Registration &amp; Submitted Details Summary
          </p>
        </div>
      </header>

      <main className="container">
        <div className="workflow-layout">
          <StudentRegistrationForm onRegister={handleRegister} />
          <SubmittedStudents
            students={students}
            latestStudent={latestStudent}
            onRemove={handleRemove}
          />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          Wipro TalentNext Phase 2 · Student Registration Workflow Lab
        </div>
      </footer>
    </div>
  );
}

export default App;
