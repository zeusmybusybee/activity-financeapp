import { useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth';
import ThemeToggle from '../components/ThemeToggle';

export default function ClientWelcomePage() {
  const auth = useAuth();
  const navigate = useNavigate();

  return (
    <div className="theme-page client-welcome-page flex min-h-screen flex-col items-center justify-center bg-slate-900 text-slate-100 px-4 py-8">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-950/60 p-10 shadow-2xl backdrop-blur-sm">
        <div className="mb-6 flex justify-end">
          <ThemeToggle />
        </div>
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-400 font-extrabold">Welcome back</p>
          <h1 className="mt-4 text-3xl font-black text-white bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent">
            Hello, {auth.user?.email}
          </h1>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            Authorized session established. Access your comprehensive multi-step digital ledger sheets to create or continue audit submissions under your Data Entry Clerk credentials.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => navigate('/client/intake')}
            className="rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold px-6 py-4 transition-all transform hover:-translate-y-0.5"
          >
            Start / Continue Audit Sheets
          </button>
          <button
            type="button"
            onClick={() => auth.logout()}
            className="rounded-2xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold px-6 py-4 transition"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
