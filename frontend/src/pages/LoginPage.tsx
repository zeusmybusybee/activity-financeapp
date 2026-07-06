import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import { useAuth } from '../state/auth';

export default function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const user = await auth.login(email, password);
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/client/welcome');
      }
    } catch (err) {
      setError('Login failed. Check your credentials.');
    }
  };

  return (
    <div className="theme-page login-page flex min-h-screen items-center justify-center bg-slate-900 text-slate-100 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950/60 p-10 shadow-2xl backdrop-blur-sm">
        <div className="mb-8">
          <div className="mb-6 flex justify-end">
            <ThemeToggle />
          </div>
          <div className="text-center">
            <span className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              Finance App v.2
            </span>
            <p className="mt-3 text-sm text-slate-400">Sign in to continue to your financial intake workflow.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-xl border border-red-900 bg-red-950/40 p-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <label className="block">
            <span className="text-sm font-medium text-slate-300">Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@company.com"
              className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-300">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-slate-100 placeholder-slate-700 focus:border-cyan-500 focus:outline-none"
              required
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold px-5 py-3 text-sm transition-all transform hover:-translate-y-0.5"
          >
            Sign in
          </button>
        </form>

        {/* <div className="mt-6 text-center text-xs text-slate-500">
          Admin: admin@financeapp.local / Admin123! <br />
          Client: client@financeapp.local / Client123!
        </div> */}
      </div>
    </div>
  );
}
