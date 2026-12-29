import { Link, useLocation } from 'react-router-dom';

export default function NotFoundPage() {
  const location = useLocation();
  return (
    <section className="page-card not-found">
      <span className="error-code">404</span>
      <h1>Page Not Found</h1>
      <p className="lead">No route matched <code>{location.pathname}</code>.</p>
      <Link className="btn btn-primary" to="/">Return to Home</Link>
    </section>
  );
}
