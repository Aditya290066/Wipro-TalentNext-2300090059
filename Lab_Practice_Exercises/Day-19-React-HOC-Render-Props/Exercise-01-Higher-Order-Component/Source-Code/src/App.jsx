import { useCallback, useState } from 'react';
import withLogger from './hoc/withLogger.jsx';
import StudentCard from './components/StudentCard.jsx';
import './App.css';

const LoggedStudentCard = withLogger(StudentCard, 'StudentCard');

const STUDENTS = [
  { name: 'Aarav Sharma', rollNumber: 'CS2024001', department: 'Computer Science', semester: 5, marks: 89.5, email: 'aarav.sharma@campus.edu' },
  { name: 'Diya Patel', rollNumber: 'IT2024014', department: 'Information Technology', semester: 5, marks: 93.0, email: 'diya.patel@campus.edu' },
  { name: 'Rohan Verma', rollNumber: 'EC2024008', department: 'Electronics', semester: 3, marks: 82.0, email: 'rohan.verma@campus.edu' },
];

export default function App() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showEmail, setShowEmail] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [logs, setLogs] = useState([]);

  const handleLog = useCallback((entry) => {
    setLogs((prev) => [entry, ...prev].slice(0, 10));
  }, []);

  const currentStudent = STUDENTS[selectedIndex];

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">Day 19 · Exercise 01</span>
          <h1>Higher Order Component (<code>withLogger</code>)</h1>
          <p className="lead">
            Wraps a component to log mount, prop updates, and unmount lifecycle events to the browser console with a subtle status badge.
          </p>
        </div>
      </header>

      <section className="panel controls-panel">
        <div className="control-group">
          <span className="control-label">Select Student (triggers prop update):</span>
          <div className="btn-row">
            {STUDENTS.map((s, idx) => (
              <button
                key={s.rollNumber}
                type="button"
                className={idx === selectedIndex ? 'btn btn-primary' : 'btn'}
                onClick={() => setSelectedIndex(idx)}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
        <div className="btn-row">
          <button type="button" className="btn" onClick={() => setShowEmail((v) => !v)}>
            {showEmail ? 'Hide Email Prop' : 'Show Email Prop'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setIsVisible((v) => !v)}>
            {isVisible ? 'Unmount Component' : 'Mount Component'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setLogs([])}>
            Clear Log Panel
          </button>
        </div>
      </section>

      <main className="layout">
        <section className="panel">
          <h2 className="section-title">Enhanced Component Output</h2>
          {isVisible ? (
            <LoggedStudentCard
              student={currentStudent}
              showEmail={showEmail}
              onLog={handleLog}
            />
          ) : (
            <div className="empty-box">
              StudentCard is currently unmounted. Click <strong>Mount Component</strong> to mount it again.
            </div>
          )}
        </section>

        <section className="panel">
          <h2 className="section-title">Recent <code>withLogger</code> Events</h2>
          <p className="helper-text">Open DevTools Console (F12) to inspect the matching <code>console.log()</code> entries.</p>
          {logs.length === 0 ? (
            <p className="muted">No events captured yet.</p>
          ) : (
            <ul className="log-list">
              {logs.map((item, idx) => (
                <li key={`${item.time}-${idx}`} className={`log-item log-${item.event.toLowerCase()}`}>
                  <div className="log-head">
                    <span className="event-tag">{item.event}</span>
                    <strong>{item.component}</strong>
                    <span className="log-time">{item.time}</span>
                  </div>
                  <div className="log-detail">{item.detail}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
