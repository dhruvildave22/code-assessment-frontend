import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Role } from '../../types';
import { Button } from '../ui/button';

const linkBase =
  'px-3 py-1 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors';

export default function Navbar() {
  const { user, logout, token } = useAuth();

  const isAdmin = user?.role === ('ADMIN' as Role);

  return (
    <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="h-7 w-7 rounded bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">
              CA
            </span>
            <span className="text-sm font-semibold text-slate-100">Code Assessment</span>
          </Link>
          <nav className="hidden gap-2 md:flex">
            <NavLink
              to="/questions"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? 'bg-slate-800 text-white' : ''}`
              }
            >
              Questions
            </NavLink>
            {isAdmin && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? 'bg-slate-800 text-white' : ''}`
                }
              >
                Admin
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user && (
            <>
              <span className="hidden flex-col text-right text-xs md:flex">
                <span className="font-medium text-slate-100">{user.name}</span>
                <span className="text-[10px] uppercase tracking-wide text-primary">
                  {user.role.toLowerCase()}
                </span>
              </span>
              {user.profilePicture ? (
                <img
                  src={user.profilePicture}
                  alt={user.name}
                  className="h-8 w-8 rounded-full border border-slate-700 object-cover"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold text-slate-200">
                  {user.name
                    .split(' ')
                    .map((p) => p[0])
                    .join('')
                    .toUpperCase()}
                </div>
              )}
            </>
          )}
          {!token ? (
            <Link to="/login">
              <Button size="sm" className="text-xs px-3">
                Sign in
              </Button>
            </Link>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="text-xs px-3"
              onClick={logout}
            >
              Logout
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

