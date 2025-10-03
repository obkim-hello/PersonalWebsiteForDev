import { useState } from 'react';
import { useAuth } from '@contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-github-light-bg dark:bg-github-dark-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-github-light-text dark:text-github-dark-text">
            Admin Login
          </h2>
          <p className="mt-2 text-center text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">
            Sign in to manage your portfolio
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="github-card p-8">
            {error && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-github-light-text dark:text-github-dark-text">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md shadow-sm placeholder-github-light-textSecondary dark:placeholder-github-dark-textSecondary focus:outline-none focus:ring-github-light-accent focus:border-github-light-accent dark:focus:ring-github-dark-accent dark:focus:border-github-dark-accent bg-github-light-bg dark:bg-github-dark-bg text-github-light-text dark:text-github-dark-text"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-github-light-text dark:text-github-dark-text">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md shadow-sm placeholder-github-light-textSecondary dark:placeholder-github-dark-textSecondary focus:outline-none focus:ring-github-light-accent focus:border-github-light-accent dark:focus:ring-github-dark-accent dark:focus:border-github-dark-accent bg-github-light-bg dark:bg-github-dark-bg text-github-light-text dark:text-github-dark-text"
                  placeholder="Enter your password"
                />
              </div>
            </div>
            <div className="mt-6">
              <button type="submit" disabled={isLoading} className="w-full github-button disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}


