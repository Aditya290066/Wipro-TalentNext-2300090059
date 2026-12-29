import { useState } from 'react';
import './App.css';

const SUBJECTS = [
  { key: 'mathematics', label: 'Mathematics' },
  { key: 'dbms', label: 'Database Management Systems' },
  { key: 'java', label: 'Java Programming' },
  { key: 'react', label: 'React & Web Development' },
  { key: 'networks', label: 'Computer Networks' },
];

const INITIAL_MARKS = {
  mathematics: '',
  dbms: '',
  java: '',
  react: '',
  networks: '',
};

const PASS_THRESHOLD = 40;

function App() {
  const [marks, setMarks] = useState(INITIAL_MARKS);
  const [error, setError] = useState('');

  const handleChange = (subjectKey, value) => {
    setError('');
    setMarks((prev) => ({ ...prev, [subjectKey]: value }));
  };

  const handleReset = () => {
    setMarks(INITIAL_MARKS);
    setError('');
  };

  const allEntered = SUBJECTS.every((s) => marks[s.key].trim() !== '');
  const numericValues = SUBJECTS.map((s) => Number(marks[s.key]));
  const hasInvalid =
    allEntered && numericValues.some((v) => Number.isNaN(v) || v < 0 || v > 100);

  const total =
    allEntered && !hasInvalid ? numericValues.reduce((sum, v) => sum + v, 0) : null;
  const average = total !== null ? total / SUBJECTS.length : null;
  const passedAllSubjects =
    total !== null && numericValues.every((v) => v >= PASS_THRESHOLD);
  const isPass = total !== null && passedAllSubjects && average >= PASS_THRESHOLD;

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">Day 16 · Exercise 03 — Student Marks Calculator</p>
        </div>
      </header>

      <main className="container">
        <div className="two-col">
          <section className="card">
            <h2>Enter Subject Marks (0–100)</h2>
            <p className="muted">
              Pass rule: <strong>&gt;= {PASS_THRESHOLD}</strong> in every subject AND average{' '}
              <strong>&gt;= {PASS_THRESHOLD}</strong>.
            </p>

            <form className="marks-form" onSubmit={(e) => e.preventDefault()}>
              {SUBJECTS.map((subject) => (
                <div className="form-group" key={subject.key}>
                  <label htmlFor={subject.key}>{subject.label}</label>
                  <input
                    id={subject.key}
                    type="number"
                    min="0"
                    max="100"
                    placeholder="Enter marks (0 - 100)"
                    value={marks[subject.key]}
                    onChange={(e) => handleChange(subject.key, e.target.value)}
                  />
                </div>
              ))}

              {hasInvalid && (
                <p className="error-text">Please enter valid marks between 0 and 100 only.</p>
              )}
              {error && <p className="error-text">{error}</p>}

              <button type="button" className="btn btn-outline" onClick={handleReset}>
                Reset Marks
              </button>
            </form>
          </section>

          <section className="card">
            <h2>Result Summary</h2>
            {total === null ? (
              <p className="empty-state">
                Enter valid marks (0–100) for all 5 subjects to view Total, Average, and
                Pass/Fail status.
              </p>
            ) : (
              <div className="result-box">
                <div className="metric-row">
                  <span>Total Marks</span>
                  <strong>{total} / 500</strong>
                </div>
                <div className="metric-row">
                  <span>Average</span>
                  <strong>{average.toFixed(2)}%</strong>
                </div>
                <div className="metric-row">
                  <span>Pass Threshold</span>
                  <span>
                    &gt;= {PASS_THRESHOLD} per subject &amp; avg &gt;= {PASS_THRESHOLD}
                  </span>
                </div>
                <div className={`result-banner ${isPass ? 'pass' : 'fail'}`}>
                  Status: {isPass ? 'PASS' : 'FAIL'}
                </div>
                {!passedAllSubjects && (
                  <p className="fail-note">
                    One or more subjects are below the {PASS_THRESHOLD}-mark passing threshold.
                  </p>
                )}
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · React Marks Calculator Lab</div>
      </footer>
    </div>
  );
}

export default App;
