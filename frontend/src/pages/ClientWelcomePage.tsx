import { useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth';

export default function ClientWelcomePage() {
  const auth = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-8">
      <div className="w-full max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 shadow-xl">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-brand-600">Welcome back</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900">Hello, {auth.user?.email}</h1>
          <p className="mt-3 text-slate-500">Start or continue your multi-step financial intake form to create your submission.</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => navigate('/client/intake')}
            className="rounded-2xl bg-brand-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-brand-700"
          >
            Continue intake form
          </button>
          <button
            type="button"
            onClick={() => auth.logout()}
            className="rounded-2xl border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-700 transition hover:border-slate-400"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
