
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero">
      <h1>Welcome to Frontend Lab 🚀</h1>

      <p>
        Learn and explore React 19, Vite, React Router,
        Context API and Hooks.
      </p>

      <Link className="primary-btn" to="/users">
        Explore Users
      </Link>
    </section>
  );
}
