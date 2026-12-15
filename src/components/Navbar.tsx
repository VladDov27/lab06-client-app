import { Link, NavLink } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { NotificationBell } from './NotificationBell';

export function Navbar() {
  const { isAuthenticated, userName, logout } = useAuthStore();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'text-blue-400 font-medium'
      : 'text-slate-300 hover:text-white transition-colors';

  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-lg font-bold text-blue-500">
            Lab06 App
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <NavLink to="/" end className={linkClass}>
              Головна
            </NavLink>
            <NavLink to="/dashboard" className={linkClass}>
              Дашборд
            </NavLink>
            <NavLink to="/users" className={linkClass}>
              Користувачі
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              Про проєкт
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <NotificationBell />
              <span className="text-sm text-slate-300 hidden sm:inline">{userName}</span>
              <button
                onClick={logout}
                className="px-3 py-1.5 text-sm rounded-lg border border-slate-700 hover:bg-slate-800 transition-colors"
              >
                Вийти
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-3 py-1.5 text-sm rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
            >
              Увійти
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
