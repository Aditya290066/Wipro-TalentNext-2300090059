import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="page-card">
      <span className="tag">Route: /</span>
      <h1>Student Management Portal</h1>
      <p className="lead">
        Powered by <code>react-router-dom</code> v6 (<code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, and <code>NavLink</code>).
        URLs stay synchronized with browser history and bookmarks.
      </p>
      <div className="btn-row">
        <Link className="btn btn-primary" to="/students">Open Students</Link>
        <Link className="btn" to="/courses">Browse Courses</Link>
        <Link className="btn" to="/unknown-page">Test 404 Route</Link>
      </div>
    </section>
  );
}
