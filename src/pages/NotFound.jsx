
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="hero">
      <h1>404 - Page Not Found</h1>

      <p>Sorry! The page you are looking for does not exist.</p>

      <Link className="primary-btn" to="/">
        Go Home
      </Link>
    </section>
  );
}
