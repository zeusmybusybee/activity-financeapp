import { useEffect, useMemo, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import type { ReactElement } from 'react';
import type { SignatureCanvasHandle } from 'react-signature-canvas';
import api from '../utils/api';
import { useAuth } from '../state/auth';

const stepLabels = [
  'Tax Status',
  'Business Info',
  'Ownership',
  'Assets',
  'Liabilities',
  'Equity',
  'Profit & Loss',
  'Signature',
];

const defaultFormData = {
  taxStatus: { filingStatus: '', entityType: '', taxYear: '' },
  businessInfo: { businessName: '', industry: '', state: '', phone: '', email: '' },
  ownership: { ownershipStructure: '', ownerCount: '', controllingOwners: '' },
  assets: { cash: '', accountsReceivable: '', inventory: '', equipment: '' },
  liabilities: { loans: '', creditLines: '', leaseObligations: '', taxesPayable: '' },
  equity: { ownerEquity: '', retainedEarnings: '', shareholderLoans: '' },
  profitAndLoss: { revenue: '', cogs: '', operatingExpenses: '', netIncome: '' },
};

type FormData = typeof defaultFormData;

function getSavedForm() {
  try {
    const saved = localStorage.getItem('financeapp_intake');
    return saved ? (JSON.parse(saved) as { formData: FormData; step: number }) : null;
  } catch {
    return null;
  }
}

export default function ClientIntakePage() {
  const auth = useAuth();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [signatureData, setSignatureData] = useState('');
  const [signaturePad, setSignaturePad] = useState<SignatureCanvasHandle | null>(null);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const saved = getSavedForm();
    if (saved) {
      setFormData(saved.formData);
      setStep(saved.step);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('financeapp_intake', JSON.stringify({ formData, step }));
  }, [formData, step]);

  const updateField = (section: keyof FormData, field: string, value: string) => {
    setFormData((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
  };

  const handleNext = () => {
    if (step < stepLabels.length - 1) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    if (!signaturePad || signaturePad.isEmpty()) {
      setMessage('Please provide your signature before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const signature = signaturePad.toDataURL();
      setSignatureData(signature);
      await api.post('/submissions', {
        clientId: auth.user?.id,
        formData,
        signatureData: signature,
        status: 'SUBMITTED',
      });
      setMessage('Submission saved. Your PDF report will be generated shortly.');
      localStorage.removeItem('financeapp_intake');
    } catch {
      setMessage('Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const clearSignature = () => {
    signaturePad?.clear();
    setSignatureData('');
  };

  const currentSection = useMemo((): ReactElement | null => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Filing status</span>
              <select
                value={formData.taxStatus.filingStatus}
                onChange={(event) => updateField('taxStatus', 'filingStatus', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              >
                <option value="">Select filing status</option>
                <option value="Sole Proprietorship">Sole Proprietorship</option>
                <option value="Partnership">Partnership</option>
                <option value="LLC">LLC</option>
                <option value="Corporation">Corporation</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Entity type</span>
              <select
                value={formData.taxStatus.entityType}
                onChange={(event) => updateField('taxStatus', 'entityType', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              >
                <option value="">Select entity type</option>
                <option value="S-Corp">S-Corp</option>
                <option value="C-Corp">C-Corp</option>
                <option value="LLC">LLC</option>
                <option value="Nonprofit">Nonprofit</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Tax year</span>
              <input
                type="text"
                value={formData.taxStatus.taxYear}
                onChange={(event) => updateField('taxStatus', 'taxYear', event.target.value)}
                placeholder="e.g. 2025"
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              />
            </label>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Business name</span>
              <input
                value={formData.businessInfo.businessName}
                onChange={(event) => updateField('businessInfo', 'businessName', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Industry</span>
              <input
                value={formData.businessInfo.industry}
                onChange={(event) => updateField('businessInfo', 'industry', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">State</span>
                <input
                  value={formData.businessInfo.state}
                  onChange={(event) => updateField('businessInfo', 'state', event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Phone</span>
                <input
                  value={formData.businessInfo.phone}
                  onChange={(event) => updateField('businessInfo', 'phone', event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <input
                type="email"
                value={formData.businessInfo.email}
                onChange={(event) => updateField('businessInfo', 'email', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              />
            </label>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Ownership structure</span>
              <select
                value={formData.ownership.ownershipStructure}
                onChange={(event) => updateField('ownership', 'ownershipStructure', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              >
                <option value="">Select ownership structure</option>
                <option value="Sole Owner">Sole Owner</option>
                <option value="Partnership">Partnership</option>
                <option value="Multiple Owners">Multiple Owners</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Number of owners</span>
              <input
                value={formData.ownership.ownerCount}
                onChange={(event) => updateField('ownership', 'ownerCount', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Controlling owners</span>
              <input
                value={formData.ownership.controllingOwners}
                onChange={(event) => updateField('ownership', 'controllingOwners', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              />
            </label>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            {['cash', 'accountsReceivable', 'inventory', 'equipment'].map((field) => (
              <label key={field} className="block">
                <span className="text-sm font-medium text-slate-700">{field.replace(/([A-Z])/g, ' $1')}</span>
                <input
                  value={formData.assets[field as keyof FormData['assets']]}
                  onChange={(event) => updateField('assets', field, event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
                />
              </label>
            ))}
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            {['loans', 'creditLines', 'leaseObligations', 'taxesPayable'].map((field) => (
              <label key={field} className="block">
                <span className="text-sm font-medium text-slate-700">{field.replace(/([A-Z])/g, ' $1')}</span>
                <input
                  value={formData.liabilities[field as keyof FormData['liabilities']]}
                  onChange={(event) => updateField('liabilities', field, event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
                />
              </label>
            ))}
          </div>
        );
      case 5:
        return (
          <div className="space-y-4">
            {['ownerEquity', 'retainedEarnings', 'shareholderLoans'].map((field) => (
              <label key={field} className="block">
                <span className="text-sm font-medium text-slate-700">{field.replace(/([A-Z])/g, ' $1')}</span>
                <input
                  value={formData.equity[field as keyof FormData['equity']]}
                  onChange={(event) => updateField('equity', field, event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
                />
              </label>
            ))}
          </div>
        );
      case 6:
        return (
          <div className="space-y-4">
            {['revenue', 'cogs', 'operatingExpenses', 'netIncome'].map((field) => (
              <label key={field} className="block">
                <span className="text-sm font-medium text-slate-700">{field.replace(/([A-Z])/g, ' $1')}</span>
                <input
                  value={formData.profitAndLoss[field as keyof FormData['profitAndLoss']]}
                  onChange={(event) => updateField('profitAndLoss', field, event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
                />
              </label>
            ))}
          </div>
        );
      case 7:
        return (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">Draw your digital signature inside the box below.</p>
            <div className="rounded-3xl border border-slate-300 bg-slate-50 p-4">
              <SignatureCanvas
                penColor="#1d4ed8"
                canvasProps={{ className: 'h-64 w-full rounded-3xl bg-white shadow-sm' }}
                ref={(ref) => setSignaturePad(ref as SignatureCanvasHandle | null)}
              />
            </div>
            <button
              type="button"
              onClick={clearSignature}
              className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
            >
              Clear signature
            </button>
          </div>
        );
      default:
        return null;
    }
  }, [formData, signaturePad, step]);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-brand-600">Client Intake</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">{stepLabels[step]}</h1>
            <p className="mt-2 text-slate-500">Complete each section. Your progress saves automatically.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => auth.logout()}
              className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
            >
              Sign out
            </button>
          </div>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-4">
          {stepLabels.map((label, index) => (
            <div
              key={label}
              className={`rounded-2xl border px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition ${
                index === step ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="space-y-6">{currentSection}</div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 0}
            className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Back
          </button>
          {step < stepLabels.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Submit intake and generate PDF
            </button>
          )}
        </div>

        {message && <div className="mt-6 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-700">{message}</div>}
      </div>
    </div>
  );
}
