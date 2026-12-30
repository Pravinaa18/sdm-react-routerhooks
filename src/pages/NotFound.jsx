import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container page">
      <section className="card not-found">
        <span className="not-found-code">404</span>
        <h1>Page not found</h1>
        <p>
          Sorry, the page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/" className="btn btn-primary">Back to Home →</Link>
      </section>
    </div>
  );
}

export default NotFound;
