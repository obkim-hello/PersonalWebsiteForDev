import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  const handleResumeDownload = () => {
    window.open(`${import.meta.env.VITE_API_URL}/resume/download`, '_blank');
  };

  return (
    <header className="border-b border-github-light-border dark:border-github-dark-border bg-github-light-bg/80 dark:bg-github-dark-bg/80 backdrop-blur sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-mono text-github-light-accent dark:text-github-dark-accent text-xl font-semibold">
          Ken's Portfolio
        </Link>
        <nav className="flex items-center gap-6">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-accent dark:hover:text-github-dark-accent transition-colors ${
                isActive ? 'text-github-light-accent dark:text-github-dark-accent font-medium' : ''
              }`
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/projects" 
            className={({ isActive }) => 
              `text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-accent dark:hover:text-github-dark-accent transition-colors ${
                isActive ? 'text-github-light-accent dark:text-github-dark-accent font-medium' : ''
              }`
            }
          >
            Projects
          </NavLink>

          <button
            onClick={handleResumeDownload}
            className="text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-accent dark:hover:text-github-dark-accent transition-colors flex items-center gap-1"
          >
            📄 Resume
          </button>

          {isAuthenticated && user?.role === 'admin' && (
            <NavLink 
              to="/admin" 
              className={({ isActive }) => 
                `text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-accent dark:hover:text-github-dark-accent transition-colors ${
                  isActive ? 'text-github-light-accent dark:text-github-dark-accent font-medium' : ''
                }`
              }
            >
              Admin
            </NavLink>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">
                {user?.username}
              </span>
              <button
                onClick={logout}
                className="text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-accent dark:hover:text-github-dark-accent transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-accent dark:hover:text-github-dark-accent transition-colors"
            >
              Login
            </Link>
          )}

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}


