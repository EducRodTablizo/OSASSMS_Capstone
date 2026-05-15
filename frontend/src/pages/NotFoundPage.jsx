import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="page-shell not-found-screen">
      <div className="panel-card not-found-card">
        <h1>404</h1>
        <p>Page not found.</p>
        <Link to="/dashboard" className="primary-button">Return to Dashboard</Link>
      </div>
    </div>
  );
}
