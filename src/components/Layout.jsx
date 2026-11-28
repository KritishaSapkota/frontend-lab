
import { NavLink, Outlet } from 'react-router-dom';

import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();

  return (
    <>
      <header className="navbar">
        <h2>Frontend Lab</h2>

        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/users">Users</NavLink>

          {user && <NavLink to="/profile">Profile</NavLink>}

          {!user ? (
            <NavLink to="/login">Login</NavLink>
          ) : (
            <button onClick={logout}>
              Logout ({user.name})
            </button>
          )}

          <button onClick={toggle}>
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </nav>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer>
        <p>© 2026 Frontend Lab | Built by Kritagya Sapkota</p>
      </footer>
    </>
  );
}
