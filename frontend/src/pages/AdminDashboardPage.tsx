import { useEffect, useMemo, useState } from 'react';
import api from '../utils/api';
import { useAuth } from '../state/auth';

type Submission = {
  id: string;
  status: string;
  createdAt: string;
  submittedAt: string | null;
  pdfTrialBalance?: string;
  pdfProfitLoss?: string;
  pdfBalanceSheet?: string;
  client: { email: string };
  formData?: Record<string, any>;
};

export default function AdminDashboardPage() {
  const auth = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filter, setFilter] = useState('');

  const filteredSubmissions = useMemo(
    () => submissions.filter((submission) => submission.client.email.toLowerCase().includes(filter.toLowerCase())),
    [filter, submissions],
  );

  // Extract net income from formData
  const getNetIncome = (formData?: Record<string, any>) => {
    return parseFloat(formData?.profitAndLoss?.netIncome || 0) || 0;
  };

  // Calculate statistics
  const stats = useMemo(() => {
    const totalSubmissions = submissions.length;
    const aggregatedIncome = submissions.reduce((sum, sub) => sum + getNetIncome(sub.formData), 0);
    const averageNetIncome = totalSubmissions > 0 ? aggregatedIncome / totalSubmissions : 0;

    return {
      totalSubmissions,
      aggregatedIncome,
      averageNetIncome,
    };
  }, [submissions]);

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

        {/* Statistics Cards */}
        <div className="mb-8 grid gap-6 sm:grid-cols-3">
          {/* Total Submissions Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Total Submissions</p>
            <p className="mt-3 text-4xl font-bold text-brand-600">{stats.totalSubmissions}</p>
            <p className="mt-2 text-sm text-slate-500">Number of completed submissions</p>
          </div>

          {/* Aggregated Income Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Aggregated Income</p>
            <p className="mt-3 text-4xl font-bold text-brand-600">${stats.aggregatedIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <p className="mt-2 text-sm text-slate-500">Total income from all clients</p>
          </div>

          {/* Average Net Income Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Average Net Income</p>
            <p className="mt-3 text-4xl font-bold text-brand-600">${stats.averageNetIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <p className="mt-2 text-sm text-slate-500">Average per client</p>
          </div>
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
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Company / Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Date / Year</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Net Income</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Reports</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredSubmissions.map((submission) => (
                <tr key={submission.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">{submission.client.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {submission.submittedAt ? new Date(submission.submittedAt).toLocaleDateString() : new Date(submission.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">
                    ${getNetIncome(submission.formData).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4 text-sm text-brand-600">
                    <div className="flex flex-col gap-2">
                      {submission.pdfTrialBalance ? (
                        <a href={submission.pdfTrialBalance} target="_blank" rel="noreferrer" className="font-semibold underline hover:text-brand-700">
                          Trial Balance
                        </a>
                      ) : null}
                      {submission.pdfProfitLoss ? (
                        <a href={submission.pdfProfitLoss} target="_blank" rel="noreferrer" className="font-semibold underline hover:text-brand-700">
                          P&L Statement
                        </a>
                      ) : null}
                      {submission.pdfBalanceSheet ? (
                        <a href={submission.pdfBalanceSheet} target="_blank" rel="noreferrer" className="font-semibold underline hover:text-brand-700">
                          Balance Sheet
                        </a>
                      ) : null}
                      {!submission.pdfTrialBalance && !submission.pdfProfitLoss && !submission.pdfBalanceSheet && (
                        <span className="text-slate-400">No PDFs</span>
                      )}
                    </div>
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
