import { useCallback, useState } from 'react';
import StudentTracker from './components/StudentTracker.jsx';
import './App.css';

const STUDENT_NAMES = ['Aarav Sharma', 'Diya Patel', 'Rohan Verma'];

function App() {
  const [isMounted, setIsMounted] = useState(true);
  const [studentIndex, setStudentIndex] = useState(0);
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((phase, message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [{ id: Date.now() + Math.random(), phase, message, time }, ...prev]);
  }, []);

  const handleSwitchStudent = () => {
    setStudentIndex((prev) => (prev + 1) % STUDENT_NAMES.length);
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">
            Day 17 · Exercise 03 — Class Component Lifecycle Methods
          </p>
        </div>
      </header>

      <main className="container">
        <div className="two-col">
          <section className="card">
            <h2>Lifecycle Controls</h2>
            <p className="muted">
              Toggle mount/unmount or update state/props to observe{' '}
              <code>componentDidMount</code>, <code>componentDidUpdate</code>, and{' '}
              <code>componentWillUnmount</code>. Open DevTools Console too.
            </p>

            <div className="btn-row">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsMounted((prev) => !prev)}
              >
                {isMounted ? 'Unmount Tracker' : 'Mount Tracker'}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleSwitchStudent}
                disabled={!isMounted}
              >
                Switch Student Prop
              </button>
            </div>

            {isMounted ? (
              <StudentTracker studentName={STUDENT_NAMES[studentIndex]} onLog={addLog} />
            ) : (
              <div className="unmounted-box">
                <strong>StudentTracker is unmounted.</strong>
                <p>Click &ldquo;Mount Tracker&rdquo; to trigger componentDidMount() again.</p>
              </div>
            )}
          </section>

          <section className="card">
            <div className="log-header">
              <h2>Lifecycle Log ({logs.length})</h2>
              <button type="button" className="btn-clear" onClick={handleClearLogs}>
                Clear Log
              </button>
            </div>

            {logs.length === 0 ? (
              <p className="muted">No lifecycle events recorded yet.</p>
            ) : (
              <ul className="log-list">
                {logs.map((entry) => (
                  <li key={entry.id} className={`log-item ${entry.phase.toLowerCase()}`}>
                    <div className="log-meta">
                      <span className="phase-pill">{entry.phase}</span>
                      <span className="log-time">{entry.time}</span>
                    </div>
                    <p>{entry.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">Wipro TalentNext Phase 2 · Class Lifecycle Lab</div>
      </footer>
    </div>
  );
}

export default App;
