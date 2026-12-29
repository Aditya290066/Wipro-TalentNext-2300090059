import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import './App.css';

function HomeView() {
  const navigate = useNavigate();
  return (
    <section className="card">
      <span className="tag">Home</span>
      <h1>Programmatic Navigation &amp; Smooth Transitions</h1>
      <p className="muted">
        Click navigation tabs or quick-jump buttons below. Each route view uses a subtle CSS opacity fade transition keyed on <code>location.pathname</code>.
      </p>
      <div className="btn-row">
        <button type="button" className="btn btn-primary" onClick={() => navigate('/students')}>
          Jump to Students
        </button>
        <button type="button" className="btn" onClick={() => navigate('/courses')}>
          Jump to Courses
        </button>
        <button type="button" className="btn" onClick={() => navigate('/reports')}>
          Jump to Reports
        </button>
      </div>
    </section>
  );
}

function StudentsView() {
  const navigate = useNavigate();
  return (
    <section className="card">
      <span className="tag">Students</span>
      <h1>Enrolled Students</h1>
      <ul className="simple-list">
        <li><strong>Aarav Sharma</strong><span>Computer Science · 91%</span></li>
        <li><strong>Diya Patel</strong><span>Information Technology · 95%</span></li>
        <li><strong>Rohan Verma</strong><span>Electronics · 83%</span></li>
      </ul>
      <button type="button" className="btn btn-primary" onClick={() => navigate('/reports', { state: { source: 'Students Page' } })}>
        Open Performance Reports →
      </button>
    </section>
  );
}

function CoursesView() {
  const navigate = useNavigate();
  return (
    <section className="card">
      <span className="tag">Courses</span>
      <h1>Active Courses</h1>
      <ul className="simple-list">
        <li><strong>CS301</strong><span>React Routing &amp; Transitions</span></li>
        <li><strong>CS310</strong><span>Node.js Core HTTP &amp; Streams</span></li>
        <li><strong>CS402</strong><span>Spring Boot Integration</span></li>
      </ul>
      <button type="button" className="btn" onClick={() => navigate('/students')}>View Enrolled Students</button>
    </section>
  );
}

function ReportsView() {
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <section className="card">
      <span className="tag">Reports</span>
      <h1>Performance Reports</h1>
      {location.state?.source && (
        <div className="notice">Navigated programmatically from: <strong>{location.state.source}</strong></div>
      )}
      <p className="muted">Average batch score: <strong>89.7%</strong> across 3 active tracks.</p>
      <button type="button" className="btn" onClick={() => navigate('/', { replace: true })}>
        Replace History &amp; Go Home
      </button>
    </section>
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <div className="shell">
      <header className="navbar">
        <div className="brand">Student Portal <span>Day 21 · Ex 03</span></div>
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/students" className={navClass}>Students</NavLink>
          <NavLink to="/courses" className={navClass}>Courses</NavLink>
          <NavLink to="/reports" className={navClass}>Reports</NavLink>
        </nav>
        <div className="history-btns">
          <button type="button" className="btn btn-sm" onClick={() => navigate(-1)}>← Back</button>
          <button type="button" className="btn btn-sm" onClick={() => navigate(1)}>Forward →</button>
        </div>
      </header>

      <main className="content">
        <div key={location.pathname} className="route-fade">
          <Routes location={location}>
            <Route path="/" element={<HomeView />} />
            <Route path="/students" element={<StudentsView />} />
            <Route path="/courses" element={<CoursesView />} />
            <Route path="/reports" element={<ReportsView />} />
            <Route path="*" element={<HomeView />} />
          </Routes>
        </div>
      </main>

      <footer className="footer">Current path: <code>{location.pathname}</code></footer>
    </div>
  );
}
