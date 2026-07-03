import { useEffect, useMemo, useState } from 'react';
import api from '../utils/api';
import { useAuth } from '../state/auth';
import ThemeToggle from '../components/ThemeToggle';

type Submission = {
  id: string;
  status: string;
  createdAt: string;
  submittedAt: string | null;
  pdfTrialBalance?: string;
  pdfProfitLoss?: string;
  pdfBalanceSheet?: string;
  pdfEquity?: string;
  pdfCashFlow?: string;
  client: { email: string };
  formData?: Record<string, any>;
};

export default function AdminDashboardPage() {
  const auth = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filter, setFilter] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredSubmissions = useMemo(
    () => submissions.filter((submission) => submission.client.email.toLowerCase().includes(filter.toLowerCase())),
    [filter, submissions],
  );

  // Extract net income from formData cleanly without splitting at decimal commas!
  const getNetIncome = (formData?: Record<string, any>) => {
    const val = formData?.profitAndLoss?.netIncome;
    if (val === undefined || val === null || val === '') return 0;
    const clean = String(val).replace(/,/g, '');
    const num = parseFloat(clean);
    return isNaN(num) ? 0 : num;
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

  const loadSubmissions = () => {
    api.get('/submissions')
      .then((response) => setSubmissions(response.data))
      .catch(() => setSubmissions([]));
  };

  useEffect(() => {
    loadSubmissions();
  }, []);

  const handleSelectOne = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(filteredSubmissions.map((s) => s.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) return;
    if (!window.confirm(`Are you sure you want to permanently delete ${selectedIds.length} submission(s)? This action is irreversible.`)) return;

    try {
      await api.delete('/submissions', { data: { ids: selectedIds } });
      setSelectedIds([]);
      loadSubmissions();
    } catch {
      alert('Delete operation failed.');
    }
  };

  const handleDeleteOne = async (id: string) => {
    if (!window.confirm('Permanently delete this financial submission?')) return;
    try {
      await api.delete('/submissions', { data: { ids: [id] } });
      setSelectedIds((prev) => prev.filter((item) => item !== id));
      loadSubmissions();
    } catch {
      alert('Delete operation failed.');
    }
  };

  return (
    <div className="theme-page admin-dashboard-page min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      {/* HEADER NAVBAR */}
      <header className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
            Finance App v.2
          </span>
          <span className="text-xs bg-slate-800 py-1 px-2.5 rounded-full font-semibold text-slate-400 border border-slate-700">
            ADMIN CENTRAL
          </span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => auth.logout()}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700 transition"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* CORE WORKSPACE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-400 font-bold">Submissions Ledger</p>
          <h1 className="text-4xl font-extrabold text-white mt-1">Audit Operations</h1>
          <p className="text-slate-400 text-sm mt-1">Manually inspect, print, and verify generated statement PDF files.</p>
        </div>

        {/* STATISTICS CORES */}
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="border border-slate-800 bg-slate-950/40 backdrop-blur rounded-3xl p-6 shadow-xl space-y-2">
            <p className="text-xs uppercase tracking-[0.15em] text-slate-500 font-semibold">Total Submissions</p>
            <p className="text-4xl font-extrabold text-cyan-400">{stats.totalSubmissions}</p>
            <p className="text-xs text-slate-500">Form entries generated by clients</p>
          </div>

          <div className="border border-slate-800 bg-slate-950/40 backdrop-blur rounded-3xl p-6 shadow-xl space-y-2">
             <p className="text-xs uppercase tracking-[0.15em] text-slate-500 font-semibold">Aggregated Income</p>
             <p className="text-4xl font-extrabold text-cyan-400">
               ₱{stats.aggregatedIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
             </p>
             <p className="text-xs text-slate-500">Gross sum of verified Net Income</p>
           </div>
 
           <div className="border border-slate-800 bg-slate-950/40 backdrop-blur rounded-3xl p-6 shadow-xl space-y-2">
             <p className="text-xs uppercase tracking-[0.15em] text-slate-500 font-semibold">Average Net Income</p>
             <p className="text-4xl font-extrabold text-cyan-400">
               ₱{stats.averageNetIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
             </p>
            <p className="text-xs text-slate-500">Mean margin average per audit</p>
          </div>
        </div>

        {/* CONTROL DECK */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-slate-950/30 p-4 border border-slate-800 rounded-2xl">
          <input
            type="search"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder="🔍 Filter by email..."
            className="w-full sm:w-80 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
          />
          
          {selectedIds.length > 0 && (
            <button
              onClick={handleDeleteSelected}
              className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-xl shadow-lg shadow-red-950/20 text-sm transition"
            >
              🗑️ Delete Selected ({selectedIds.length})
            </button>
          )}
        </div>

        {/* DATA LEDGER TABLE */}
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/20 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-800 text-left">
              <thead className="bg-slate-950/80 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-4 w-12 text-center">
                    <input
                      type="checkbox"
                      checked={filteredSubmissions.length > 0 && selectedIds.length === filteredSubmissions.length}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="rounded border-slate-800 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer h-4 w-4"
                    />
                  </th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Submitted Period</th>
                  <th className="px-6 py-4">Income Margin</th>
                  <th className="px-6 py-4 text-center">Financial Reports</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850 bg-slate-900/10 text-slate-300 text-sm">
                {filteredSubmissions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                      No matching verified submissions available.
                    </td>
                  </tr>
                ) : (
                  filteredSubmissions.map((submission) => (
                    <tr key={submission.id} className={`transition ${selectedIds.includes(submission.id) ? 'bg-cyan-950/15' : 'hover:bg-slate-900/20'}`}>
                      <td className="px-4 py-4 whitespace-nowrap text-center">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(submission.id)}
                          onChange={(e) => handleSelectOne(submission.id, e.target.checked)}
                          className="rounded border-slate-800 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer h-4 w-4"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-100">
                        {submission.client.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-slate-400 text-xs">
                        <div className="font-semibold text-slate-300">
                          Period: {submission.formData?.taxStatus?.taxYear || '2025'}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500">
                          {submission.submittedAt
                            ? new Date(submission.submittedAt).toLocaleDateString()
                            : new Date(submission.createdAt).toLocaleDateString()}
                        </div>
                        <span className="block mt-1 text-[10px] text-slate-600 font-mono select-all">
                          ID: {submission.id}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-bold text-slate-100">
                        ₱{getNetIncome(submission.formData).toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-center text-xs">
                          {submission.pdfTrialBalance ? (
                            <a
                              href={submission.pdfTrialBalance}
                              target="_blank"
                              rel="noreferrer"
                              className="font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition"
                            >
                              Trial Balance
                            </a>
                          ) : null}
                          {submission.pdfProfitLoss ? (
                            <a
                              href={submission.pdfProfitLoss}
                              target="_blank"
                              rel="noreferrer"
                              className="font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition"
                            >
                              P&L Statement
                            </a>
                          ) : null}
                          {submission.pdfBalanceSheet ? (
                            <a
                              href={submission.pdfBalanceSheet}
                              target="_blank"
                              rel="noreferrer"
                              className="font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition"
                            >
                              Balance Sheet
                            </a>
                          ) : null}
                          {submission.pdfEquity ? (
                            <a
                              href={submission.pdfEquity}
                              target="_blank"
                              rel="noreferrer"
                              className="font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition"
                            >
                               Equity Changes
                            </a>
                          ) : null}
                          {submission.pdfCashFlow ? (
                            <a
                              href={submission.pdfCashFlow}
                              target="_blank"
                              rel="noreferrer"
                              className="font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition"
                            >
                              Cash Flow
                            </a>
                          ) : null}
                          {!submission.pdfTrialBalance &&
                            !submission.pdfProfitLoss &&
                            !submission.pdfBalanceSheet &&
                            !submission.pdfEquity &&
                            !submission.pdfCashFlow && (
                              <span className="text-slate-600 block col-span-5 text-center">
                                Pending pdf generation...
                              </span>
                            )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleDeleteOne(submission.id)}
                          className="bg-slate-800 hover:bg-red-950 text-slate-400 hover:text-red-300 font-bold py-1.5 px-3 rounded-lg border border-slate-700 hover:border-red-900 transition text-xs"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* FOOTER METADATA */}
      <footer className="border-t border-slate-855 bg-slate-950 p-4 text-center text-xs text-slate-500">
        Finance App v.2 • Admin Central Command v4.2.1 • Powered by pdfkit
      </footer>
    </div>
  );
}
