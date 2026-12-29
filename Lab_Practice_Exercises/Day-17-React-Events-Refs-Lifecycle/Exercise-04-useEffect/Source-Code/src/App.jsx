import { useCallback, useState } from 'react';
import StudyTimer from './components/StudyTimer.jsx';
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

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <h1>Student Management System</h1>
          <p className="subtitle">
            Day 17 · Exercise 04 — Mount, Update &amp; Cleanup with useEffect
          </p>
        </div>
      </header>

      <main className="container">
        <div className="two-col">
          <section className="card">
            <h2>Effect Controls</h2>
            <p className="muted">
              Demonstrates functional equivalents of <code>componentDidMount</code>,{' '}
              <code>componentDidUpdate</code>, and <code>componentWillUnmount</code> including{' '}
              <code>clearInterval</code> cleanup. Check DevTools Console as well.
            </p>

            <div className="btn-row">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsMounted((prev) => !prev)}
              >
                {isMounted ? 'Unmount Timer' : 'Mount Timer'}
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
              <StudyTimer studentName={STUDENT_NAMES[studentIndex]} onLog={addLog} />
            ) : (
              <div className="unmounted-box">
                <strong>StudyTimer is unmounted.</strong>
                <p>The interval timer was cleanly stopped by the useEffect cleanup function.</p>
              </div>
            )}
          </section>

          <section className="card">
            <div className="log-header">
              <h2>Effect Log ({logs.length})</h2>
              <button type="button" className="btn-clear" onClick={() => setLogs([])}>
                Clear Log
              </button>
            </div>
            {logs.length === 0 ? (
              <p className="muted">No effect events logged yet.</p>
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
        <div className="container">Wipro TalentNext Phase 2 · React useEffect Lab</div>
      </footer>
    </div>
  );
}

export default App;
