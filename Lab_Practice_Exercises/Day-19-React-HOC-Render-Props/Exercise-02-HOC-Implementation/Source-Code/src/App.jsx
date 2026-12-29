import { useCallback, useState } from 'react';
import withLogger from './hoc/withLogger.jsx';
import StudentList from './components/StudentList.jsx';
import CourseList from './components/CourseList.jsx';
import './App.css';

const LoggedStudentList = withLogger(StudentList, 'StudentList');
const LoggedCourseList = withLogger(CourseList, 'CourseList');

const STUDENTS = [
  { id: 1, rollNumber: 'CS2024001', name: 'Aarav Sharma', department: 'Computer Science', marks: 91 },
  { id: 2, rollNumber: 'IT2024004', name: 'Diya Patel', department: 'Information Technology', marks: 94 },
  { id: 3, rollNumber: 'CS2024009', name: 'Kabir Nair', department: 'Computer Science', marks: 84 },
  { id: 4, rollNumber: 'EC2024011', name: 'Meera Iyer', department: 'Electronics', marks: 88 },
  { id: 5, rollNumber: 'IT2024018', name: 'Rohan Verma', department: 'Information Technology', marks: 79 },
];

const COURSES = [
  { code: 'CS301', title: 'React & Frontend Architecture', level: 'Intermediate', credits: 4, department: 'Computer Science' },
  { code: 'CS402', title: 'Spring Boot Microservices', level: 'Advanced', credits: 4, department: 'Computer Science' },
  { code: 'IT205', title: 'Database Management Systems', level: 'Core', credits: 3, department: 'Information Technology' },
  { code: 'EC210', title: 'Digital Signal Processing', level: 'Intermediate', credits: 3, department: 'Electronics' },
];

export default function App() {
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [showStudents, setShowStudents] = useState(true);
  const [showCourses, setShowCourses] = useState(true);
  const [logs, setLogs] = useState([]);

  const handleLog = useCallback((entry) => {
    setLogs((prev) => [entry, ...prev].slice(0, 14));
  }, []);

  return (
    <div className="page">
      <header className="page-header">
        <span className="eyebrow">Day 19 · Exercise 02</span>
        <h1>Reusing <code>withLogger</code> Across Multiple Components</h1>
        <p className="lead">
          Both <code>StudentList</code> and <code>CourseList</code> are wrapped by the same Higher Order Component.
          Filter changes trigger live prop-update logs independently for each component.
        </p>
      </header>

      <section className="toolbar">
        <div className="tool-group">
          <label htmlFor="dept-select">Department Filter (StudentList)</label>
          <select id="dept-select" value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)}>
            <option value="All">All Departments</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics</option>
          </select>
        </div>

        <div className="tool-group">
          <label htmlFor="level-select">Level Filter (CourseList)</label>
          <select id="level-select" value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)}>
            <option value="All">All Levels</option>
            <option value="Core">Core</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div className="tool-actions">
          <button type="button" className="btn" onClick={() => setShowStudents((v) => !v)}>
            {showStudents ? 'Unmount StudentList' : 'Mount StudentList'}
          </button>
          <button type="button" className="btn" onClick={() => setShowCourses((v) => !v)}>
            {showCourses ? 'Unmount CourseList' : 'Mount CourseList'}
          </button>
        </div>
      </section>

      <main className="grid-2">
        <section>
          {showStudents ? (
            <LoggedStudentList
              students={STUDENTS}
              departmentFilter={departmentFilter}
              onLog={handleLog}
            />
          ) : (
            <div className="panel muted">StudentList is unmounted.</div>
          )}
        </section>

        <section>
          {showCourses ? (
            <LoggedCourseList
              courses={COURSES}
              levelFilter={levelFilter}
              onLog={handleLog}
            />
          ) : (
            <div className="panel muted">CourseList is unmounted.</div>
          )}
        </section>
      </main>

      <section className="panel log-panel">
        <div className="log-panel-head">
          <h2>Live Logger Stream (mirrors <code>console.log()</code>)</h2>
          <button type="button" className="btn btn-sm" onClick={() => setLogs([])}>Clear</button>
        </div>
        {logs.length === 0 ? (
          <p className="muted">No events recorded.</p>
        ) : (
          <ul className="log-list">
            {logs.map((entry, index) => (
              <li key={`${entry.time}-${index}`} className={`log-row log-${entry.event.toLowerCase()}`}>
                <span className="pill">{entry.event}</span>
                <strong>{entry.component}</strong>
                <span className="log-time">{entry.time}</span>
                <span className="log-json">{entry.detail}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
