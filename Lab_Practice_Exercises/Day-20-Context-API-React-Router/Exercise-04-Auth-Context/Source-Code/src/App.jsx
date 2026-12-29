import { useState } from 'react';
import { useAuth } from './context/AuthContext.jsx';
import './App.css';

export default function App() {
  const { user, isAuthenticated, login, logout } = useAuth();
  const [name, setName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav.sharma@campus.edu');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid sample email address.');
      return;
    }
    if (!passcode.trim()) {
      setError('Enter any non-empty demo passcode to start the simulated session.');
      return;
    }
    setError('');
    login(email, name);
    setPasscode('');
  };

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <span className="eyebrow">Day 20 · Exercise 04</span>
          <h1>AuthContext (Demonstration Login / Logout)</h1>
        </div>
        <div className="status">
          <span className={isAuthenticated ? 'status-dot online' : 'status-dot'} />
          <span>{isAuthenticated ? `Signed in: ${user.name}` : 'Signed out'}</span>
        </div>
      </header>

      <aside className="disclaimer" role="note">
        <strong>Demonstration Auth Notice:</strong> This exercise stores session state purely in React memory
        to teach <code>AuthContext</code> and <code>useAuth()</code>. It does <strong>not</strong> perform backend
        verification, password hashing, CSRF protection, or JWT issuance, and must never be used for production security.
      </aside>

      <main className="card">
        {isAuthenticated ? (
          <div className="profile-view">
            <span className="badge-success">Demo Session Active</span>
            <h2>Welcome, {user.name}</h2>
            <dl className="profile-grid">
              <div><dt>Email</dt><dd>{user.email}</dd></div>
              <div><dt>Role</dt><dd>{user.role}</dd></div>
              <div><dt>Started At</dt><dd>{user.loggedInAt}</dd></div>
            </dl>
            <button type="button" className="btn btn-danger" onClick={logout}>
              Logout from Demo Session
            </button>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Sign In (Client-Side Demo)</h2>
            <p className="muted">Enter any sample details below to simulate authentication inside React state.</p>
            {error && <div className="error-box" role="alert">{error}</div>}
            <label>
              <span>Student Name</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              <span>Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>
              <span>Demo Passcode (not stored or sent anywhere)</span>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Any non-empty value"
              />
            </label>
            <button type="submit" className="btn btn-primary">Start Demo Session</button>
          </form>
        )}
      </main>
    </div>
  );
}
