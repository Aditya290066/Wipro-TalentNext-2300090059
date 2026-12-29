import { useState } from 'react';
import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import './App.css';

function HomePage() {
  const navigate = useNavigate();
  return (
    <section className="card">
      <span className="tag">Public Route: /</span>
      <h1>Student Portal Home</h1>
      <p className="lead">
        Anyone can view this public page. Attempting to visit <code>/dashboard</code> while signed out redirects to{' '}
        <code>/login</code> and remembers where you wanted to go via <code>location.state</code>.
      </p>
      <div className="btn-row">
        <button type="button" className="btn btn-primary" onClick={() => navigate('/dashboard')}>
          Go to Protected Dashboard
        </button>
      </div>
    </section>
  );
}

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('diya.patel@campus.edu');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const fromPath = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid sample email.');
      return;
    }
    if (!passcode.trim()) {
      setError('Enter any non-empty demo passcode.');
      return;
    }
    login(email);
    navigate(fromPath, { replace: true });
  };

  return (
    <section className="card">
      <span className="tag">Route: /login</span>
      <h1>Demo Login</h1>
      {location.state?.from && (
        <div className="redirect-note">
          You were redirected from <code>{location.state.from.pathname}</code>. Sign in below to return automatically.
        </div>
      )}
      {isAuthenticated && (
        <div className="redirect-note">You are already signed in. Continue to <button type="button" className="link-btn" onClick={() => navigate('/dashboard')}>/dashboard</button>.</div>
      )}
      <form className="form" onSubmit={handleSubmit}>
        {error && <div className="error-box" role="alert">{error}</div>}
        <label>
          <span>Sample Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          <span>Demo Passcode</span>
          <input type="password" value={passcode} onChange={(e) => setPasscode(e.target.value)} placeholder="Any non-empty value" />
        </label>
        <button type="submit" className="btn btn-primary">Sign In &amp; Continue</button>
      </form>
    </section>
  );
}

function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <section className="card">
      <span className="tag tag-green">Protected Route: /dashboard</span>
      <h1>Student Dashboard</h1>
      <p className="lead">
        Signed in as <strong>{user.email}</strong> (session started at {user.loggedInAt}).
      </p>
      <div className="stats-row">
        <div className="stat"><strong>91.4%</strong><span>Overall Attendance</span></div>
        <div className="stat"><strong>4</strong><span>Enrolled Courses</span></div>
        <div className="stat"><strong>8.7</strong><span>Current GPA</span></div>
      </div>
      <button type="button" className="btn btn-danger" onClick={handleLogout}>Logout</button>
    </section>
  );
}

export default function App() {
  const { isAuthenticated, user, logout } = useAuth();
  const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <div className="shell">
      <header className="navbar">
        <div className="brand">Student Portal <span>Day 20 · Ex 05</span></div>
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/dashboard" className={navClass}>Dashboard</NavLink>
          {isAuthenticated ? (
            <button type="button" className="btn btn-sm" onClick={logout}>Logout ({user.name})</button>
          ) : (
            <NavLink to="/login" className={navClass}>Login</NavLink>
          )}
        </nav>
      </header>

      <main className="content">
        <aside className="disclaimer" role="note">
          <strong>Client-Side Demo Limitation:</strong> Route protection here uses in-memory React Context only.
          Real applications enforce authorization on the backend server (e.g., Spring Security + signed tokens/sessions).
        </aside>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
    </div>
  );
}
