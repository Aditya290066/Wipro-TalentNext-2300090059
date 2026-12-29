import { useContext } from 'react';
import { StudentContext } from '../context/StudentContext.jsx';

export default function Header() {
  const { students } = useContext(StudentContext);
  const avgMarks = students.length
    ? (students.reduce((sum, s) => sum + Number(s.marks), 0) / students.length).toFixed(1)
    : '0.0';

  return (
    <header className="topbar">
      <div>
        <span className="eyebrow">Day 20 · Exercise 03</span>
        <h1>StudentContext Shared State</h1>
      </div>
      <div className="badges">
        <span className="badge-pill">Total Students: <strong>{students.length}</strong></span>
        <span className="badge-pill badge-green">Avg Marks: <strong>{avgMarks}%</strong></span>
      </div>
    </header>
  );
}
