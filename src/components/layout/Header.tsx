import { Link, NavLink } from 'react-router';
import { useAuthStore } from '@/stores/authStore';
import NotificationBell from '@/components/NotificationBell';

export default function Header() {
  const { user, logout } = useAuthStore();

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 hover:text-gray-900 dark:text-gray-300'
    }`;

  return (
    <header className="border-b bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-lg font-bold text-blue-600">
            Lab06 App
          </Link>
          <nav className="flex items-center gap-4">
            <NavLink to="/" className={navClass}>
              Головна
            </NavLink>
            <NavLink to="/dashboard" className={navClass}>
              Дашборд
            </NavLink>
            <NavLink to="/users" className={navClass}>
              Користувачі
            </NavLink>
            <NavLink to="/about" className={navClass}>
              Про проєкт
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <NotificationBell />
              <span className="hidden text-sm text-gray-600 sm:inline dark:text-gray-300">{user.name}</span>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
              >
                Вийти
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Увійти
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
