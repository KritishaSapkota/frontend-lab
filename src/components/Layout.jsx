
import { NavLink, Outlet } from 'react-router-dom';

import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();

  const navStyle = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary text-primary-contrast'
        : 'text-muted hover:bg-bg hover:text-fg'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">

      {/* Responsive Navbar */}
      <header className="sticky top-0 z-50 border-b border-line bg-surface">
        <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">

          <h2 className="mr-auto text-xl font-bold tracking-tight">
            Frontend Lab
          </h2>

          <div className="flex flex-wrap items-center gap-2">

            <NavLink to="/" className={navStyle}>
              Home
            </NavLink>

            <NavLink to="/users" className={navStyle}>
              Users
            </NavLink>

            {user && (
              <NavLink to="/profile" className={navStyle}>
                Profile
              </NavLink>
            )}

            {!user ? (
              <NavLink to="/login" className={navStyle}>
                Login
              </NavLink>
            ) : (
              <button
                onClick={logout}
                className="rounded-lg border border-line px-4 py-2 text-sm font-medium transition hover:bg-bg"
              >
                Logout ({user.name})
              </button>
            )}

            <button
              onClick={toggle}
              className="rounded-lg border border-line px-4 py-2 text-sm font-medium transition hover:bg-bg"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>

          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 p-4 md:p-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-line bg-surface p-5 text-center text-sm text-muted">
        <p>© 2026 Frontend Lab | Built by Kritagya Sapkota</p>
      </footer>

    </div>
  );
}
