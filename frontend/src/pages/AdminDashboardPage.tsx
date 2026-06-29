import { useEffect, useMemo, useState } from 'react';
import api from '../utils/api';
import { useAuth } from '../state/auth';

type Submission = {
  id: string;
  status: string;
  createdAt: string;
  submittedAt: string | null;
  pdfPath: string | null;
  client: { email: string };
};

export default function AdminDashboardPage() {
  const auth = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filter, setFilter] = useState('');

  const filteredSubmissions = useMemo(
    () => submissions.filter((submission) => submission.client.email.toLowerCase().includes(filter.toLowerCase())),
    [filter, submissions],
  );

  useEffect(() => {
    api.get('/submissions').then((response) => setSubmissions(response.data)).catch(() => setSubmissions([]));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-brand-600">Admin Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Client submissions</h1>
            <p className="mt-2 text-slate-500">Review, filter, and download completed intake reports.</p>
          </div>
          <button
            type="button"
            onClick={auth.logout}
            className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
          >
            Sign out
          </button>
        </div>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder="Filter by client email"
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:w-80"
          />
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Submitted</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredSubmissions.map((submission) => (
                <tr key={submission.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">{submission.client.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm uppercase text-slate-600">{submission.status}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {submission.submittedAt ? new Date(submission.submittedAt).toLocaleString() : 'Draft'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-600">
                    {submission.pdfPath ? (
                      <a href={submission.pdfPath} target="_blank" rel="noreferrer" className="font-semibold underline">
                        Download
                      </a>
                    ) : (
                      'No PDF'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
