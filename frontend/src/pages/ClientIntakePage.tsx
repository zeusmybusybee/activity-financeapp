import { useEffect, useMemo, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import type { SignatureCanvasHandle } from 'react-signature-canvas';
import api from '../utils/api';
import ThemeToggle from '../components/ThemeToggle';
import { useAuth } from '../state/auth';

const stepLabels = [
  'Business & Tax Info',
  'Trial Balance',
  'Profit & Loss',
  'Balance Sheet',
  'Changes in Equity',
  'Cash Flow Statement',
  'Verification & e-Signature',
];

interface AccountRow {
  initialDebit: string;
  initialCredit: string;
  movementDebit: string;
  movementCredit: string;
  endDebit: string;
  endCredit: string;
}

const defaultFormData = {
  taxStatus: { filingStatus: 'Corporation', entityType: 'C-Corp', taxYear: '2025' },
  businessInfo: { businessName: '', industry: '', state: '', phone: '', email: '' },
  ownership: { ownershipStructure: '', ownerCount: '', controllingOwners: '' },
  trialBalance: {
    cash: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    tradeReceivables: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    otherCurrentAsset: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    equipment: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    intangibleAssets: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    tradePayables: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    notesPayable: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    notesPayableNet: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    equity: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    retainedEarnings: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    incomeSummary: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    revenue: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    costOfServices: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    salariesWages: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    generalAdmin: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    salesMarketing: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    travellingTransport: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    mealsEntertainment: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    legalProfessional: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    duesSubscriptions: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    miscellaneous: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    insurance: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    performanceBond: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    permitsLicenses: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    otherExpense: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    donation: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    depreciation: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    otherIncome: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    otherExpenses: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
    provisionTax: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' },
  } as Record<string, AccountRow>,
  profitAndLoss: {
    revenue: '0',
    costOfServices: '0',
    grossProfit: '0',
    operatingExpenses: {
      salariesWages: '0',
      generalAdmin: '0',
      salesMarketing: '0',
      travellingTransport: '0',
      mealsEntertainment: '0',
      legalProfessional: '0',
      duesSubscriptions: '0',
      miscellaneous: '0',
      insurance: '0',
      performanceBond: '0',
      permitsLicenses: '0',
      otherExpense: '0',
      donation: '0',
      depreciation: '0',
    },
    totalOperatingExpenses: '0',
    operatingProfit: '0',
    otherIncome: '0',
    otherExpenses: '0',
    totalOtherIncomeExpenses: '0',
    incomeBeforeTax: '0',
    provisionTax: '0',
    netIncome: '0',
  },
  balanceSheet: {
    assets: {
      cash: '0',
      tradeReceivables: '0',
      otherCurrentAsset: '0',
      equipment: '0',
      intangibleAssets: '0',
    },
    liabilities: {
      tradePayables: '0',
      notesPayable: '0',
      notesPayableNet: '0',
    },
    equity: {
      capitalStock: '0',
      retainedUnappropriated: '0',
      retainedAppropriated: '0',
    },
  },
  equityChanges: {
    initial: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
    commonStock: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
    commonStockSub: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
    stockSubRec: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
    netIncome: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
    stockDividends: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
    cashDividends: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
    appropriation: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
    ending: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
  } as Record<string, Record<string, string>>,
  cashFlow: {
    operating: {
      netIncome: '0',
      depreciation: '0',
      receivablesChange: '0',
      otherCurrentChange: '0',
      payablesChange: '0',
      interestPaid: '0',
    },
    investing: {
      ppePurchase: '0',
      intangiblePurchase: '0',
    },
    financing: {
      notesPayableChange: '0',
    },
    cashBeginning: '0',
    cashEnding: '0',
  },
};

type FormData = typeof defaultFormData;

const trialBalanceMeta = [
  { key: 'cash', label: 'Cash' },
  { key: 'tradeReceivables', label: 'Trade and Other Receivables' },
  { key: 'otherCurrentAsset', label: 'Other Current Asset' },
  { key: 'equipment', label: 'Property, Plant and Equipment' },
  { key: 'intangibleAssets', label: 'Intangible Assets' },
  { key: 'tradePayables', label: 'Trade and Other Payables' },
  { key: 'notesPayable', label: 'Notes Payable' },
  { key: 'notesPayableNet', label: 'Notes Payable - net of current portion' },
  { key: 'equity', label: 'Equity' },
  { key: 'retainedEarnings', label: 'Retained Earnings - Unappropriated' },
  { key: 'incomeSummary', label: 'Income Summary' },
  { key: 'revenue', label: 'Revenue' },
  { key: 'costOfServices', label: 'Cost of Services' },
  { key: 'salariesWages', label: 'Salaries, Wages, and Employee Benefits' },
  { key: 'generalAdmin', label: 'General and Administrative Expense' },
  { key: 'salesMarketing', label: 'Sales, Marketing and Advertising Expense' },
  { key: 'travellingTransport', label: 'Travelling and Transportation Expense' },
  { key: 'mealsEntertainment', label: 'Meals, Representation and Entertainment' },
  { key: 'legalProfessional', label: 'Legal and Professional Fees' },
  { key: 'duesSubscriptions', label: 'Dues, Membership and Subscription' },
  { key: 'miscellaneous', label: 'Miscellaneous Expense' },
  { key: 'insurance', label: 'Insurance Expense' },
  { key: 'performanceBond', label: 'Performance Bond' },
  { key: 'permitsLicenses', label: 'Permits, Fees, Licenses and Taxes' },
  { key: 'otherExpense', label: 'Other Expense' },
  { key: 'donation', label: 'Donation' },
  { key: 'depreciation', label: 'Depreciation Expense' },
  { key: 'otherIncome', label: 'Other Income' },
  { key: 'otherExpenses', label: 'Other Expenses' },
  { key: 'provisionTax', label: 'PROVISION FOR INCOME TAX' }
];

export default function ClientIntakePage() {
  const auth = useAuth();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(() => {
    try {
      const saved = localStorage.getItem('financeapp_intake');
      return saved ? JSON.parse(saved).formData : defaultFormData;
    } catch {
      return defaultFormData;
    }
  });
  const [signaturePad, setSignaturePad] = useState<SignatureCanvasHandle | null>(null);
  const [validationError, setValidationError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalMessage, setShowModalMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successInfo, setSuccessInfo] = useState('');

  const [maxStep, setMaxStep] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('financeapp_intake');
      return saved ? JSON.parse(saved).maxStep || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: 'Mabuhay! I am your AI Finance Compliance Assistant. Ask me how to generate correct values, balance your Trial Balance movements, or clarify Assets = Liabilities + Equity!' }
  ]);

  useEffect(() => {
    localStorage.setItem('financeapp_intake', JSON.stringify({ formData, step, maxStep }));
  }, [formData, step, maxStep]);

  const numVal = (v: string | number): number => {
    if (v === undefined || v === null || v === '') return 0;
    const clean = String(v).replace(/,/g, '');
    const num = parseFloat(clean);
    return isNaN(num) ? 0 : num;
  };

  const generateRandomCorrectData = () => {
    // Generate valid correct values using unique randomized scalars
    const scaleFactors = [0.4, 0.7, 1.2, 1.5, 2.0, 2.5, 0.5, 3.2];
    const K = scaleFactors[Math.floor(Math.random() * scaleFactors.length)];

    const fFmt = (n: number) => Math.round(n * K).toLocaleString('en-US', { maximumFractionDigits: 0 });

    const genData: FormData = {
      taxStatus: { filingStatus: 'Corporation', entityType: 'C-Corp', taxYear: String(2020 + Math.floor(Math.random() * 10)) },
      businessInfo: {
        businessName: `PACIFIC CONGLOMERATE ${String(Math.floor(Math.random() * 899 + 100))}`,
        industry: 'Energy & Infrastructure',
        state: 'Makati City, Metro Manila, Philippines',
        phone: '+63 2 8' + String(Math.floor(Math.random() * 90000000 + 10000000)),
        email: `contact@pacific-${String(Math.floor(Math.random() * 9000))}.com.ph`
      },
      ownership: { ownershipStructure: 'Multiple Owners', ownerCount: '5', controllingOwners: 'Pacific Holdings Inc.' },
      trialBalance: {
        cash: { initialDebit: fFmt(8500000), initialCredit: '0', movementDebit: fFmt(9437500), movementCredit: '0', endDebit: fFmt(17937500), endCredit: '0' },
        tradeReceivables: { initialDebit: fFmt(10000000), initialCredit: '0', movementDebit: fFmt(10000000), movementCredit: '0', endDebit: fFmt(20000000), endCredit: '0' },
        otherCurrentAsset: { initialDebit: fFmt(3000000), initialCredit: '0', movementDebit: fFmt(2000000), movementCredit: '0', endDebit: fFmt(5000000), endCredit: '0' },
        equipment: { initialDebit: fFmt(25000000), initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: fFmt(25000000), endCredit: '0' },
        intangibleAssets: { initialDebit: fFmt(25000000), initialCredit: '0', movementDebit: fFmt(5000000), movementCredit: '0', endDebit: fFmt(30000000), endCredit: '0' },
        tradePayables: { initialDebit: '0', initialCredit: fFmt(3500000), movementDebit: '0', movementCredit: fFmt(6500000), endDebit: '0', endCredit: fFmt(10000000) },
        notesPayable: { initialDebit: '0', initialCredit: fFmt(2000000), movementDebit: fFmt(2000000), movementCredit: fFmt(1000000), endDebit: '0', endCredit: fFmt(1000000) },
        notesPayableNet: { initialDebit: '0', initialCredit: fFmt(6000000), movementDebit: fFmt(1000000), movementCredit: '0', endDebit: '0', endCredit: fFmt(5000000) },
        equity: { initialDebit: '0', initialCredit: fFmt(50000000), movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: fFmt(50000000) },
        retainedEarnings: { initialDebit: '0', initialCredit: fFmt(10000000), movementDebit: '0', movementCredit: fFmt(21937500), endDebit: '0', endCredit: fFmt(31937500) },
        incomeSummary: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(21937500), movementCredit: '0', endDebit: '0', endCredit: '0' },
        revenue: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: fFmt(100000000), endDebit: '0', endCredit: fFmt(100000000) },
        costOfServices: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(25000000), movementCredit: '0', endDebit: fFmt(25000000), endCredit: '0' },
        salariesWages: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(20000000), movementCredit: '0', endDebit: fFmt(20000000), endCredit: '0' },
        generalAdmin: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(10000000), movementCredit: '0', endDebit: fFmt(10000000), endCredit: '0' },
        salesMarketing: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(5000000), movementCredit: '0', endDebit: fFmt(5000000), endCredit: '0' },
        travellingTransport: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(1000000), movementCredit: '0', endDebit: fFmt(1000000), endCredit: '0' },
        mealsEntertainment: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(500000), movementCredit: '0', endDebit: fFmt(500000), endCredit: '0' },
        legalProfessional: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(1000000), movementCredit: '0', endDebit: fFmt(1000000), endCredit: '0' },
        duesSubscriptions: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(300000), movementCredit: '0', endDebit: fFmt(300000), endCredit: '0' },
        miscellaneous: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(300000), movementCredit: '0', endDebit: fFmt(300000), endCredit: '0' },
        insurance: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(100000), movementCredit: '0', endDebit: fFmt(100000), endCredit: '0' },
        performanceBond: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(2500000), movementCredit: '0', endDebit: fFmt(2500000), endCredit: '0' },
        permitsLicenses: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(3000000), movementCredit: '0', endDebit: fFmt(3000000), endCredit: '0' },
        otherExpense: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(100000), movementCredit: '0', endDebit: fFmt(100000), endCredit: '0' },
        donation: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(100000), movementCredit: '0', endDebit: fFmt(100000), endCredit: '0' },
        depreciation: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(1000000), movementCredit: '0', endDebit: fFmt(1000000), endCredit: '0' },
        otherIncome: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: fFmt(15000), endDebit: '0', endCredit: fFmt(150000) },
        otherExpenses: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(1000000), movementCredit: '0', endDebit: fFmt(1000000), endCredit: '0' },
        provisionTax: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(7312500), movementCredit: '0', endDebit: fFmt(7312500), endCredit: '0' },
      },
      profitAndLoss: {
        revenue: fFmt(100000000),
        costOfServices: fFmt(25000000),
        grossProfit: fFmt(75000000),
        operatingExpenses: {
          salariesWages: fFmt(20000000),
          generalAdmin: fFmt(10000000),
          salesMarketing: fFmt(5000000),
          travellingTransport: fFmt(1000000),
          mealsEntertainment: fFmt(500000),
          legalProfessional: fFmt(1000000),
          duesSubscriptions: fFmt(300000),
          miscellaneous: fFmt(300000),
          insurance: fFmt(100000),
          performanceBond: fFmt(2500000),
          permitsLicenses: fFmt(3000000),
          otherExpense: fFmt(100000),
          donation: fFmt(100000),
          depreciation: fFmt(1000000),
        },
        totalOperatingExpenses: fFmt(44900000),
        operatingProfit: fFmt(30100000),
        otherIncome: fFmt(150000),
        otherExpenses: fFmt(1000000),
        totalOtherIncomeExpenses: fFmt(-850000),
        incomeBeforeTax: fFmt(29250000),
        provisionTax: fFmt(7312500),
        netIncome: fFmt(21937500),
      },
      balanceSheet: {
        assets: {
          cash: fFmt(17937500),
          tradeReceivables: fFmt(20000000),
          otherCurrentAsset: fFmt(5000000),
          equipment: fFmt(25000000),
          intangibleAssets: fFmt(30000000),
        },
        liabilities: {
          tradePayables: fFmt(10000000),
          notesPayable: fFmt(1000000),
          notesPayableNet: fFmt(5000000),
        },
        equity: {
          capitalStock: fFmt(50000000),
          retainedUnappropriated: fFmt(31937500),
          retainedAppropriated: '0',
        },
      },
      equityChanges: {
        initial: { capitalStock: fFmt(50000000), reAppropriated: '0', reUnappropriated: fFmt(10000000), oci: '0', total: fFmt(60000000) },
        commonStock: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
        commonStockSub: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
        stockSubRec: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
        netIncome: { capitalStock: '0', reAppropriated: '0', reUnappropriated: fFmt(21937500), oci: '0', total: fFmt(21937500) },
        stockDividends: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
        cashDividends: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
        appropriation: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' },
        ending: { capitalStock: fFmt(50000000), reAppropriated: '0', reUnappropriated: fFmt(31937500), oci: '0', total: fFmt(81937500) },
      },
      cashFlow: {
        operating: {
          netIncome: fFmt(21937500),
          depreciation: fFmt(1000000),
          receivablesChange: fFmt(-10000000),
          otherCurrentChange: fFmt(-2000000),
          payablesChange: fFmt(6500000),
          interestPaid: fFmt(-1000000),
        },
        investing: {
          ppePurchase: '0',
          intangiblePurchase: fFmt(-5000000),
        },
        financing: {
          notesPayableChange: fFmt(-2000000),
        },
        cashBeginning: fFmt(8500000),
        cashEnding: fFmt(17937500),
      },
    };

    setFormData(genData);
    setMaxStep(6); // unlock all tabs immediately for testing!
    setValidationError('');
    setSuccessInfo(`Generated Mathematically PERFECT Correct Random Data with scale factor of ${K}! All tabs unlocked. ₱`);
  };

  // Math validations per steps
  const validateStep = (currentStep: number): boolean => {
    setValidationError('');
    if (currentStep === 0) {
      // Info step
      if (!formData.businessInfo.businessName || !formData.businessInfo.email) {
        setValidationError('Business Name and Email are required.');
        return false;
      }
      return true;
    }

    if (currentStep === 1) {
      // Trial Balance
      let totalInitialD = 0, totalInitialC = 0;
      let totalMoveD = 0, totalMoveC = 0;
      let totalEndD = 0, totalEndC = 0;

      trialBalanceMeta.forEach((acc) => {
        const row = formData.trialBalance[acc.key] || { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' };
        totalInitialD += numVal(row.initialDebit);
        totalInitialC += numVal(row.initialCredit);
        totalMoveD += numVal(row.movementDebit);
        totalMoveC += numVal(row.movementCredit);
        totalEndD += numVal(row.endDebit);
        totalEndC += numVal(row.endCredit);
      });

      if (totalInitialD !== totalInitialC) {
        setValidationError(`Initial Balances do not match! Debits: ₱${totalInitialD.toLocaleString()} vs Credits: ₱${totalInitialC.toLocaleString()}`);
        return false;
      }
      if (totalMoveD !== totalMoveC) {
        setValidationError(`Movements do not match! Debits: ₱${totalMoveD.toLocaleString()} vs Credits: ₱${totalMoveC.toLocaleString()}`);
        return false;
      }
      if (totalEndD !== totalEndC) {
        setValidationError(`Ending Balances do not match! Debits: ₱${totalEndD.toLocaleString()} vs Credits: ₱${totalEndC.toLocaleString()}`);
        return false;
      }
      return true;
    }

    if (currentStep === 2) {
      // Profit & Loss
      const pnl = formData.profitAndLoss;
      const rev = numVal(pnl.revenue);
      const cogs = numVal(pnl.costOfServices);
      const gp = numVal(pnl.grossProfit);
      if (gp !== rev - cogs) {
        setValidationError(`Gross Profit must equal Revenue - Cost of Services! Calc: ₱${(rev - cogs).toLocaleString()}`);
        return false;
      }

      // Calculate total op expenses
      let calculatedOpex = 0;
      Object.keys(pnl.operatingExpenses).forEach((k) => {
        calculatedOpex += numVal((pnl.operatingExpenses as any)[k]);
      });

      if (numVal(pnl.totalOperatingExpenses) !== calculatedOpex) {
        setValidationError(`Entered Total Operating Expenses (₱${numVal(pnl.totalOperatingExpenses).toLocaleString()}) does not match sum of detailed expenses (₱${calculatedOpex.toLocaleString()}).`);
        return false;
      }

      const calcOpProfit = gp - calculatedOpex;
      if (numVal(pnl.operatingProfit) !== calcOpProfit) {
        setValidationError(`Operating Profit must equal Gross Profit - Total Operating Expenses! Calc: ₱${calcOpProfit.toLocaleString()}`);
        return false;
      }

      const totalOther = numVal(pnl.otherIncome) - numVal(pnl.otherExpenses);
      if (numVal(pnl.totalOtherIncomeExpenses) !== totalOther) {
        setValidationError(`Total Other Income / Expense must be Other Income - Other Expenses.`);
        return false;
      }

      const calcPreTax = calcOpProfit + totalOther;
      if (numVal(pnl.incomeBeforeTax) !== calcPreTax) {
        setValidationError(`Income Before Income Tax must equal Operating Profit + Other Income/Expense: Calc: ₱${calcPreTax.toLocaleString()}`);
        return false;
      }

      const tax = numVal(pnl.provisionTax);
      const net = numVal(pnl.netIncome);
      if (net !== calcPreTax - tax) {
        setValidationError(`Net Income must equal Pre-tax Income - Tax! Calc: ₱${(calcPreTax - tax).toLocaleString()}`);
        return false;
      }

      return true;
    }

    if (currentStep === 3) {
      // Balance Sheet
      const bs = formData.balanceSheet;
      
      const assets = bs.assets;
      const totalAssets = numVal(assets.cash) + numVal(assets.tradeReceivables) + numVal(assets.otherCurrentAsset) + numVal(assets.equipment) + numVal(assets.intangibleAssets);

      const liabilities = bs.liabilities;
      const totalLiabilities = numVal(liabilities.tradePayables) + numVal(liabilities.notesPayable) + numVal(liabilities.notesPayableNet);

      const equity = bs.equity;
      const totalEquity = numVal(equity.capitalStock) + numVal(equity.retainedUnappropriated) + numVal(equity.retainedAppropriated);

      const discrepancy = totalAssets - (totalLiabilities + totalEquity);
      if (discrepancy !== 0) {
        setValidationError(`Balance Sheet does not balance! Assets: ₱${totalAssets.toLocaleString()} vs Liabilities+Equity: ₱${(totalLiabilities + totalEquity).toLocaleString()} (Discrepancy: ₱${discrepancy.toLocaleString()}).`);
        return false;
      }

      // Check alignment with Trial Balance Cash Ending and P&L Net Income
      const trialCashEnding = numVal(formData.trialBalance.cash.endDebit);
      if (numVal(assets.cash) !== trialCashEnding) {
        setValidationError(`Balance Sheet Cash (₱${numVal(assets.cash).toLocaleString()}) must match Ending Trial Balance Cash (₱${trialCashEnding.toLocaleString()}).`);
        return false;
      }

      return true;
    }

    if (currentStep === 4) {
      // Statement of Changes in Equity
      const eq = formData.equityChanges;
      
      // Net Income input validation with P&L statement
      const pnlNet = numVal(formData.profitAndLoss.netIncome);
      if (numVal(eq.netIncome.reUnappropriated) !== pnlNet) {
        setValidationError(`Net Income in Equity Statement (₱${numVal(eq.netIncome.reUnappropriated).toLocaleString()}) must match Profit & Loss Net Income (₱${pnlNet.toLocaleString()}).`);
        return false;
      }

      // Ending Retained Earnings validation with Balance Sheet Unappropriated RE
      const bsUnapp = numVal(formData.balanceSheet.equity.retainedUnappropriated);
      if (numVal(eq.ending.reUnappropriated) !== bsUnapp) {
        setValidationError(`Ending Unappropriated Retained Earnings (₱${numVal(eq.ending.reUnappropriated).toLocaleString()}) must match Balance Sheet Unappropriated RE (₱${bsUnapp.toLocaleString()}).`);
        return false;
      }

      // ending total check
      const endingTotal = numVal(eq.ending.capitalStock) + numVal(eq.ending.reAppropriated) + numVal(eq.ending.reUnappropriated) + numVal(eq.ending.oci);
      if (numVal(eq.ending.total) !== endingTotal) {
        setValidationError(`Ending Total (₱${numVal(eq.ending.total).toLocaleString()}) does not match sum of individual columns (₱${endingTotal.toLocaleString()}).`);
        return false;
      }

      return true;
    }

    if (currentStep === 5) {
      // Cash Flow Statement
      const cf = formData.cashFlow;
      const pnlNet = numVal(formData.profitAndLoss.netIncome);

      if (numVal(cf.operating.netIncome) !== pnlNet) {
        setValidationError(`Cash Flow Net Income (₱${numVal(cf.operating.netIncome).toLocaleString()}) must match Profit & Loss (₱${pnlNet.toLocaleString()}).`);
        return false;
      }

      // Ending Cash check
      const netOps = (numVal(cf.operating.netIncome) + numVal(cf.operating.depreciation)) +
                     numVal(cf.operating.receivablesChange) + numVal(cf.operating.otherCurrentChange) +
                     numVal(cf.operating.payablesChange) + numVal(cf.operating.interestPaid);
      const netInv = numVal(cf.investing.ppePurchase) + numVal(cf.investing.intangiblePurchase);
      const netFin = numVal(cf.financing.notesPayableChange);

      const netIncreaseAvailable = netOps + netInv + netFin;
      const calcEndingCash = numVal(cf.cashBeginning) + netIncreaseAvailable;

      if (numVal(cf.cashEnding) !== calcEndingCash) {
        setValidationError(`Calculated Ending Cash (₱${calcEndingCash.toLocaleString()}) does not equal Entered Ending Cash (₱${numVal(cf.cashEnding).toLocaleString()}).`);
        return false;
      }

      const bsCash = numVal(formData.balanceSheet.assets.cash);
      if (calcEndingCash !== bsCash) {
        setValidationError(`Ending Cash Flow Cash (₱${calcEndingCash.toLocaleString()}) must match Balance Sheet Cash (₱${bsCash.toLocaleString()}).`);
        return false;
      }

      return true;
    }

    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setMaxStep((prev) => Math.max(prev, step + 1));
      if (step < stepLabels.length - 1) {
        setStep(step + 1);
      }
    }
  };

  const proceedNextStep = () => {
    setShowSuccessModal(false);
    if (step < stepLabels.length - 1) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setValidationError('');
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    if (!signaturePad || signaturePad.isEmpty()) {
      setValidationError('Please sign in the verification box to complete the intake.');
      return;
    }

    setSubmitting(true);
    try {
      const signature = signaturePad.toDataURL();
      await api.post('/submissions', {
        formData,
        signatureData: signature,
        status: 'SUBMITTED',
      });
      setShowModalMessage('CONGRATULATIONS! Your Financial Intake is officially submitted. Comprehensive PDFs have been compiled by the engine.');
      setShowSuccessModal(true);
      
      // Clear localStorage cache to force fresh, blank sheets for the next encoder submission!
      localStorage.removeItem('financeapp_intake');
      setFormData(JSON.parse(JSON.stringify(defaultFormData)));
      setStep(0);
      setMaxStep(0);
      signaturePad.clear();
    } catch (err) {
      setValidationError('Submission failed. Please make sure the backend is live.');
    } finally {
      setSubmitting(false);
    }
  };

  const clearSignature = () => {
    signaturePad?.clear();
  };

  const updateNestedField = (pathStr: string, value: string) => {
    const keys = pathStr.split('.');
    setFormData((prev) => {
      const updated = JSON.parse(JSON.stringify(prev));
      let current = updated;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;

      // Ensure that we run live automatic calculations upon every field change!
      
      // 1. Profit & Loss Computations
      const pnl = updated.profitAndLoss;
      const rev = numVal(pnl.revenue);
      const cogs = numVal(pnl.costOfServices);
      const gp = rev - cogs;
      pnl.grossProfit = String(gp);

      let calcOpex = 0;
      Object.keys(pnl.operatingExpenses).forEach((k) => {
        calcOpex += numVal(pnl.operatingExpenses[k]);
      });
      pnl.totalOperatingExpenses = String(calcOpex);

      const opProfit = gp - calcOpex;
      pnl.operatingProfit = String(opProfit);

      const oInc = numVal(pnl.otherIncome);
      const oExp = numVal(pnl.otherExpenses);
      const netOther = oInc - oExp;
      pnl.totalOtherIncomeExpenses = String(netOther);

      const calcBeforeTax = opProfit + netOther;
      pnl.incomeBeforeTax = String(calcBeforeTax);

      const tax = calcBeforeTax > 0 ? calcBeforeTax * 0.25 : 0;
      pnl.provisionTax = String(tax);

      const netInc = calcBeforeTax - tax;
      pnl.netIncome = String(netInc);

      // 2. Sync to other forms
      // BS cash automatically syncs to Ending Trial Balance cash (debit)
      const trialCashEnd = numVal(updated.trialBalance.cash.endDebit);
      updated.balanceSheet.assets.cash = String(trialCashEnd);

      // Sync PNL Net Income to Equity changes Net Income Row, and ending unappropriated Retained Earnings directly to Balance Sheet unappropriated!
      const eqChanges = updated.equityChanges;
      eqChanges.netIncome.reUnappropriated = String(netInc);

      // Auto compute Equity Changes row totals
      Object.keys(eqChanges).forEach((rowKey) => {
        const r = eqChanges[rowKey];
        if (rowKey !== 'ending') {
          const rowTot = numVal(r.capitalStock) + numVal(r.reAppropriated) + numVal(r.reUnappropriated) + numVal(r.oci);
          r.total = String(rowTot);
        }
      });

      // Auto compute Ending Equity columns
      const endC = eqChanges.ending;
      endC.capitalStock = String(numVal(eqChanges.initial.capitalStock) + numVal(eqChanges.commonStock.capitalStock) + numVal(eqChanges.commonStockSub.capitalStock) - numVal(eqChanges.stockSubRec.capitalStock));
      endC.reAppropriated = String(numVal(eqChanges.initial.reAppropriated) + numVal(eqChanges.netIncome.reAppropriated) + numVal(eqChanges.appropriation.reAppropriated));
      endC.reUnappropriated = String(numVal(eqChanges.initial.reUnappropriated) + numVal(eqChanges.netIncome.reUnappropriated) + numVal(eqChanges.appropriation.reUnappropriated));
      endC.oci = String(numVal(eqChanges.initial.oci) + numVal(eqChanges.netIncome.oci) + numVal(eqChanges.appropriation.oci));
      endC.total = String(numVal(endC.capitalStock) + numVal(endC.reAppropriated) + numVal(endC.reUnappropriated) + numVal(endC.oci));

      // Put ending Retained earnings back to balance sheet
      updated.balanceSheet.equity.retainedUnappropriated = endC.reUnappropriated;

      // Auto Cash Flow syncs
      const cf = updated.cashFlow;
      cf.operating.netIncome = String(netInc);
      
      // Sync depreciation to CF operating activities
      const pnlDep = numVal(pnl.operatingExpenses.depreciation);
      cf.operating.depreciation = String(pnlDep);

      const netOpsGen = numVal(cf.operating.netIncome) + numVal(cf.operating.depreciation) + 
                        numVal(cf.operating.receivablesChange) + numVal(cf.operating.otherCurrentChange) + 
                        numVal(cf.operating.payablesChange);
      const netOps = netOpsGen + numVal(cf.operating.interestPaid);
      const netInv = numVal(cf.investing.ppePurchase) + numVal(cf.investing.intangiblePurchase);
      const netFin = numVal(cf.financing.notesPayableChange);
      const cfEnding = numVal(cf.cashBeginning) + netOps + netInv + netFin;
      cf.cashEnding = String(cfEnding);

      return updated;
    });
  };

  const currentSection = useMemo((): JSX.Element | null => {
    switch (step) {
      case 0:
        return (
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-md font-bold uppercase text-cyan-400 tracking-wider">Business Information</h3>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-300">Legal Business Name</span>
                <input
                  value={formData.businessInfo.businessName}
                  onChange={(e) => updateNestedField('businessInfo.businessName', e.target.value)}
                  placeholder="e.g. ABC INCORPORATED"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none"
                />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-300">Industry Sector</span>
                <input
                  value={formData.businessInfo.industry}
                  onChange={(e) => updateNestedField('businessInfo.industry', e.target.value)}
                  placeholder="e.g. Services"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none"
                />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-300">State / Address HQ</span>
                <input
                  value={formData.businessInfo.state}
                  onChange={(e) => updateNestedField('businessInfo.state', e.target.value)}
                  placeholder="e.g. Quezon City, Philipines"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none"
                />
              </label>
            </div>
            <div className="space-y-4">
              <h3 className="text-md font-bold uppercase text-cyan-400 tracking-wider">Tax & Ownership Details</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-300">Filing Period Year</span>
                  <input
                    value={formData.taxStatus.taxYear}
                    onChange={(e) => updateNestedField('taxStatus.taxYear', e.target.value)}
                    placeholder="e.g. 2025"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 focus:border-cyan-500 focus:outline-none"
                  />
                </label>
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-300">Entity Structure</span>
                  <select
                    value={formData.taxStatus.entityType}
                    onChange={(e) => updateNestedField('taxStatus.entityType', e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 focus:border-cyan-500 focus:outline-none"
                  >
                    <option value="S-Corp">S-Corp (Small Corp)</option>
                    <option value="C-Corp">C-Corp (Regular Corp)</option>
                    <option value="LLC">LLC (PTE)</option>
                  </select>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-300">Headcount Owners</span>
                  <input
                    value={formData.ownership.ownerCount}
                    onChange={(e) => updateNestedField('ownership.ownerCount', e.target.value)}
                    placeholder="e.g. 2"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 focus:border-cyan-500 focus:outline-none"
                  />
                </label>
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-300">Contact Email</span>
                  <input
                    value={formData.businessInfo.email}
                    onChange={(e) => updateNestedField('businessInfo.email', e.target.value)}
                    placeholder="email@abc.com"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 focus:border-cyan-500 focus:outline-none"
                  />
                </label>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <p className="text-xs text-slate-400">Ensure total debits equal total credits for Initial Balances, Movements, and End Balances.</p>
            <div className="overflow-x-auto max-h-[500px]">
              <table className="min-w-full divide-y divide-slate-800 text-left border border-slate-800">
                <thead className="bg-slate-950 text-[10px] uppercase font-bold sticky top-0 z-10 text-cyan-400">
                  <tr>
                    <th className="px-3 py-2 border-r border-slate-800">Account</th>
                    <th className="px-3 py-2 text-center border-r border-slate-800" colSpan={2}>Initial Balances ({(parseInt(formData.taxStatus.taxYear) || 2025) - 1})</th>
                    <th className="px-3 py-2 text-center border-r border-slate-800" colSpan={2}>Year {formData.taxStatus.taxYear || 2025} Movements</th>
                    <th className="px-3 py-2 text-center border-r border-slate-800" colSpan={2}>Ending Balances ({formData.taxStatus.taxYear || 2025})</th>
                  </tr>
                  <tr className="bg-slate-900 border-t border-slate-800">
                    <th className="px-3 py-1 border-r border-slate-800">Name</th>
                    <th className="px-3 py-1 text-right">Debit</th>
                    <th className="px-3 py-1 text-right border-r border-slate-800">Credit</th>
                    <th className="px-3 py-1 text-right">Debit</th>
                    <th className="px-3 py-1 text-right border-r border-slate-800">Credit</th>
                    <th className="px-3 py-1 text-right">Debit</th>
                    <th className="px-3 py-1 text-right border-r border-slate-800">Credit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-xs">
                  {trialBalanceMeta.map((acc) => {
                    const row = formData.trialBalance[acc.key] || { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' };
                    return (
                      <tr key={acc.key} className="hover:bg-slate-900/30">
                        <td className="px-3 py-1.5 font-medium text-slate-300 border-r border-slate-800">{acc.label}</td>
                        {['initialDebit', 'initialCredit', 'movementDebit', 'movementCredit', 'endDebit', 'endCredit'].map((field) => (
                          <td key={field} className="px-1 py-1">
                            <input
                              value={(row as any)[field]}
                              onChange={(e) => updateNestedField(`trialBalance.${acc.key}.${field}`, e.target.value)}
                              onBlur={(e) => {
                                const raw = e.target.value.replace(/,/g, '');
                                const parsed = parseFloat(raw);
                                if (!isNaN(parsed)) {
                                  const formatted = parsed.toLocaleString('en-US', { maximumFractionDigits: 0 });
                                  updateNestedField(`trialBalance.${acc.key}.${field}`, formatted);
                                }
                              }}
                              className="w-20 bg-slate-900/60 border border-slate-800 text-right px-2 py-0.5 rounded focus:border-cyan-500 focus:outline-none"
                            />
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot className="bg-slate-950 font-bold text-xs text-cyan-400 border-t border-slate-800">
                  <tr>
                    <td className="px-3 py-2 border-r border-slate-800 text-slate-100 uppercase">Automatic Totals:</td>
                    <td className="px-1 py-2 text-right">
                      ₱{Object.values(formData.trialBalance).reduce((sum, r) => sum + numVal(r.initialDebit), 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-1 py-2 text-right border-r border-slate-800">
                      ₱{Object.values(formData.trialBalance).reduce((sum, r) => sum + numVal(r.initialCredit), 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-1 py-2 text-right">
                      ₱{Object.values(formData.trialBalance).reduce((sum, r) => sum + numVal(r.movementDebit), 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-1 py-2 text-right border-r border-slate-800">
                      ₱{Object.values(formData.trialBalance).reduce((sum, r) => sum + numVal(r.movementCredit), 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-1 py-2 text-right">
                      ₱{Object.values(formData.trialBalance).reduce((sum, r) => sum + numVal(r.endDebit), 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-1 py-2 text-right border-r border-slate-800">
                      ₱{Object.values(formData.trialBalance).reduce((sum, r) => sum + numVal(r.endCredit), 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-md font-bold uppercase text-cyan-400 tracking-wider">Top-Line Revenue & Direct Costs</h3>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-300">Revenue / Service Invoices</span>
                <input
                  value={formData.profitAndLoss.revenue}
                  onChange={(e) => updateNestedField('profitAndLoss.revenue', e.target.value)}
                  onBlur={(e) => {
                    const raw = e.target.value.replace(/,/g, '');
                    const parsed = parseFloat(raw);
                    if (!isNaN(parsed)) {
                      updateNestedField('profitAndLoss.revenue', parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                    }
                  }}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none"
                />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-300">Cost of Services / Delivery Cost</span>
                <input
                  value={formData.profitAndLoss.costOfServices}
                  onChange={(e) => updateNestedField('profitAndLoss.costOfServices', e.target.value)}
                  onBlur={(e) => {
                    const raw = e.target.value.replace(/,/g, '');
                    const parsed = parseFloat(raw);
                    if (!isNaN(parsed)) {
                      updateNestedField('profitAndLoss.costOfServices', parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                    }
                  }}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none"
                />
              </label>
              <div className="p-4 bg-slate-950/50 border border-slate-850 rounded-xl space-y-1">
                <p className="text-xs uppercase text-slate-500 font-bold">Auto-Computed Gross Profit:</p>
                <p className="text-lg font-extrabold text-cyan-400 font-mono">
                  ₱{(numVal(formData.profitAndLoss.revenue) - numVal(formData.profitAndLoss.costOfServices)).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-md font-bold uppercase text-cyan-400 tracking-wider">Detailed Operating Expenses</h3>
              <div className="grid gap-4 sm:grid-cols-2 max-h-[250px] overflow-y-auto pr-2">
                {Object.keys(formData.profitAndLoss.operatingExpenses).map((field) => (
                  <label key={field} className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-400 uppercase">{field.replace(/([A-Z])/g, ' $1')}</span>
                    <input
                      value={(formData.profitAndLoss.operatingExpenses as any)[field]}
                      onChange={(e) => updateNestedField(`profitAndLoss.operatingExpenses.${field}`, e.target.value)}
                      onBlur={(e) => {
                        const raw = e.target.value.replace(/,/g, '');
                        const parsed = parseFloat(raw);
                        if (!isNaN(parsed)) {
                          updateNestedField(`profitAndLoss.operatingExpenses.${field}`, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                        }
                      }}
                      className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-xs focus:border-cyan-500 focus:outline-none"
                    />
                  </label>
                ))}
              </div>
              <div className="pt-4 border-t border-slate-800 space-y-2.5">
                <div className="grid grid-cols-2 gap-3 bg-slate-950/60 p-4 border border-slate-850 rounded-2xl text-xs">
                  <div>
                    <p className="text-slate-500 font-bold uppercase">Total Opex (Auto)</p>
                    <p className="text-sm font-extrabold text-slate-200 font-mono">
                      ₱{numVal(formData.profitAndLoss.totalOperatingExpenses).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 font-bold uppercase font-mono text-xs">Operating Profit (Auto)</p>
                    <p className="text-sm font-extrabold text-slate-200 font-mono">
                      ₱{numVal(formData.profitAndLoss.operatingProfit).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                  <div className="col-span-2 border-t border-slate-850 my-1 pt-1.5 flex justify-between">
                    <span className="text-slate-400">Tax Provision (25% Auto)</span>
                    <span className="font-extrabold text-slate-300 font-mono">
                      ₱{numVal(formData.profitAndLoss.provisionTax).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="col-span-2 border-t border-slate-850 pt-2 flex justify-between text-sm">
                    <span className="text-cyan-400 font-bold uppercase">Net Income (Auto)</span>
                    <span className="font-black text-cyan-400 font-mono">
                      ₱{numVal(formData.profitAndLoss.netIncome).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="space-y-4">
                <h3 className="text-md font-bold uppercase text-cyan-400 tracking-wider">Assets</h3>
                <div className="space-y-3">
                  {Object.keys(formData.balanceSheet.assets).map((k) => (
                    <label key={k} className="block text-xs">
                      <span className="text-slate-400 uppercase font-medium">{k.replace(/([A-Z])/g, ' $1')}</span>
                      {k === 'cash' ? (
                        <div className="w-full mt-1.5 bg-slate-900 border border-cyan-800 text-cyan-400 px-3 py-2 rounded text-sm font-bold font-mono">
                          ₱{numVal(formData.balanceSheet.assets[k as keyof FormData['balanceSheet']['assets']]).toLocaleString('en-US', { maximumFractionDigits: 0 })} (TB Cash Link)
                        </div>
                      ) : (
                        <input
                          value={(formData.balanceSheet.assets as any)[k]}
                          onChange={(e) => updateNestedField(`balanceSheet.assets.${k}`, e.target.value)}
                          onBlur={(e) => {
                            const raw = e.target.value.replace(/,/g, '');
                            const parsed = parseFloat(raw);
                            if (!isNaN(parsed)) {
                              updateNestedField(`balanceSheet.assets.${k}`, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                            }
                          }}
                          className="w-full mt-1.5 bg-slate-900/60 border border-slate-800 px-3 py-2 rounded focus:border-cyan-500 focus:outline-none"
                        />
                      )}
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-md font-bold uppercase text-cyan-400 tracking-wider">Liabilities</h3>
                <div className="space-y-3">
                  {Object.keys(formData.balanceSheet.liabilities).map((k) => (
                    <label key={k} className="block text-xs font-medium text-slate-400 uppercase">
                      {k.replace(/([A-Z])/g, ' $1')}
                      <input
                        value={(formData.balanceSheet.liabilities as any)[k]}
                        onChange={(e) => updateNestedField(`balanceSheet.liabilities.${k}`, e.target.value)}
                        onBlur={(e) => {
                          const raw = e.target.value.replace(/,/g, '');
                          const parsed = parseFloat(raw);
                          if (!isNaN(parsed)) {
                            updateNestedField(`balanceSheet.liabilities.${k}`, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                          }
                        }}
                        className="w-full mt-1.5 bg-slate-900/60 border border-slate-800 px-3 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-md font-bold uppercase text-cyan-400 tracking-wider">Equity</h3>
                <div className="space-y-3">
                  {Object.keys(formData.balanceSheet.equity).map((k) => (
                    <label key={k} className="block text-xs font-medium text-slate-400 uppercase">
                      {k.replace(/([A-Z])/g, ' $1')}
                      {k === 'retainedUnappropriated' ? (
                        <div className="w-full mt-1.5 bg-slate-900 border border-cyan-800 text-cyan-400 px-3 py-2 rounded text-sm font-bold font-mono">
                          ₱{numVal(formData.balanceSheet.equity[k as keyof FormData['balanceSheet']['equity']]).toLocaleString('en-US', { maximumFractionDigits: 0 })} (Equity Link)
                        </div>
                      ) : (
                        <input
                          value={(formData.balanceSheet.equity as any)[k]}
                          onChange={(e) => updateNestedField(`balanceSheet.equity.${k}`, e.target.value)}
                          onBlur={(e) => {
                            const raw = e.target.value.replace(/,/g, '');
                            const parsed = parseFloat(raw);
                            if (!isNaN(parsed)) {
                              updateNestedField(`balanceSheet.equity.${k}`, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                            }
                          }}
                          className="w-full mt-1.5 bg-slate-900/60 border border-slate-800 px-3 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none"
                        />
                      )}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 border-t border-slate-800 pt-6">
              <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl text-xs space-y-1">
                <p className="text-slate-500 font-bold uppercase">Total Assets (Auto):</p>
                <p className="text-lg font-extrabold text-cyan-400 font-mono">
                  ₱{(numVal(formData.balanceSheet.assets.cash) +
                     numVal(formData.balanceSheet.assets.tradeReceivables) +
                     numVal(formData.balanceSheet.assets.otherCurrentAsset) +
                     numVal(formData.balanceSheet.assets.equipment) +
                     numVal(formData.balanceSheet.assets.intangibleAssets)).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </p>
              </div>
              <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl text-xs space-y-1">
                <p className="text-slate-500 font-bold uppercase">Liabilities + Equity (Auto):</p>
                <p className="text-lg font-extrabold text-cyan-400 font-mono">
                  ₱{(numVal(formData.balanceSheet.liabilities.tradePayables) +
                     numVal(formData.balanceSheet.liabilities.notesPayable) +
                     numVal(formData.balanceSheet.liabilities.notesPayableNet) +
                     numVal(formData.balanceSheet.equity.capitalStock) +
                     numVal(formData.balanceSheet.equity.retainedUnappropriated) +
                     numVal(formData.balanceSheet.equity.retainedAppropriated)).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </p>
              </div>
              <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl text-xs space-y-1">
                <p className="text-slate-500 font-bold uppercase">Discrepancy (Auto):</p>
                {(() => {
                  const ta = numVal(formData.balanceSheet.assets.cash) + numVal(formData.balanceSheet.assets.tradeReceivables) + numVal(formData.balanceSheet.assets.otherCurrentAsset) + numVal(formData.balanceSheet.assets.equipment) + numVal(formData.balanceSheet.assets.intangibleAssets);
                  const tle = numVal(formData.balanceSheet.liabilities.tradePayables) + numVal(formData.balanceSheet.liabilities.notesPayable) + numVal(formData.balanceSheet.liabilities.notesPayableNet) + numVal(formData.balanceSheet.equity.capitalStock) + numVal(formData.balanceSheet.equity.retainedUnappropriated) + numVal(formData.balanceSheet.equity.retainedAppropriated);
                  const d = ta - tle;
                  return (
                    <p className={`text-lg font-black font-mono ${Math.abs(d) < 0.01 ? 'text-emerald-400' : 'text-rose-400 animate-pulse'}`}>
                      ₱{d.toLocaleString('en-US', { maximumFractionDigits: 0 })} {Math.abs(d) < 0.01 ? ' (Balanced! 🎉)' : ' (Imbalanced)'}
                    </p>
                  );
                })()}
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4 max-h-[500px] overflow-x-auto">
            <p className="text-xs text-slate-400">Statement of Changes in Equity (Cash equivalents). Track transitions from Balances at Dec 31, {(parseInt(formData.taxStatus.taxYear) || 2025) - 1} to Dec 31, {formData.taxStatus.taxYear || 2025}.</p>
            <table className="min-w-full divide-y divide-slate-800 text-xs">
              <thead className="bg-slate-950 font-bold uppercase text-[10px] text-cyan-400">
                <tr>
                  <th className="px-3 py-2">Row Name</th>
                  <th className="px-3 py-2 text-right">Capital Stock</th>
                  <th className="px-3 py-2 text-right">RE Appropriated</th>
                  <th className="px-3 py-2 text-right">RE Unappropriated</th>
                  <th className="px-3 py-2 text-right">OCI</th>
                  <th className="px-3 py-2 text-right">Total Row (₱)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {Object.keys(formData.equityChanges).map((k) => (
                  <tr key={k} className="hover:bg-slate-900/30">
                    <td className="px-3 py-2 font-semibold text-slate-300 capitalize">{k.replace(/([A-Z])/g, ' $1')}</td>
                    {['capitalStock', 'reAppropriated', 'reUnappropriated', 'oci', 'total'].map((f) => (
                      <td key={f} className="px-1 py-1 text-right">
                        {k === 'ending' || f === 'total' || (k === 'netIncome' && f === 'reUnappropriated') ? (
                          <div className="bg-slate-900/40 border border-slate-850 text-right px-2 py-0.5 rounded text-cyan-400 font-semibold font-mono w-24">
                            ₱{numVal(formData.equityChanges[k][f]).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                          </div>
                        ) : (
                          <input
                            value={(formData.equityChanges[k] as any)[f]}
                            onChange={(e) => updateNestedField(`equityChanges.${k}.${f}`, e.target.value)}
                            onBlur={(e) => {
                              const raw = e.target.value.replace(/,/g, '');
                              const parsed = parseFloat(raw);
                              if (!isNaN(parsed)) {
                                updateNestedField(`equityChanges.${k}.${f}`, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                              }
                            }}
                            className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-right text-slate-100 w-24 focus:border-cyan-500 focus:outline-none"
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-widest">Operating & Investing Cash Flows</h3>
                <div className="space-y-2 border-b border-slate-850 pb-4">
                  <h4 className="text-xs font-bold uppercase text-slate-400">Operating Activities:</h4>
                  {Object.keys(formData.cashFlow.operating).map((k) => (
                    <label key={k} className="flex justify-between items-center text-xs">
                      <span className="capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                      {k === 'netIncome' ? (
                        <div className="w-40 bg-slate-900 border border-cyan-800 text-cyan-400 text-right px-2 py-1 rounded text-xs font-bold font-mono">
                          ₱{numVal(formData.cashFlow.operating.netIncome).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                        </div>
                      ) : k === 'depreciation' ? (
                        <div className="w-40 bg-slate-900 border border-cyan-800 text-cyan-400 text-right px-2 py-1 rounded text-xs font-bold font-mono">
                          ₱{numVal(formData.cashFlow.operating.depreciation).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                        </div>
                      ) : (
                        <input
                          value={(formData.cashFlow.operating as any)[k]}
                          onChange={(e) => updateNestedField(`cashFlow.operating.${k}`, e.target.value)}
                          onBlur={(e) => {
                            const raw = e.target.value.replace(/,/g, '');
                            const parsed = parseFloat(raw);
                            if (!isNaN(parsed)) {
                              updateNestedField(`cashFlow.operating.${k}`, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                            }
                          }}
                          className="w-40 bg-slate-900 border border-slate-800 text-right px-2 py-1 rounded focus:border-cyan-500 focus:outline-none"
                        />
                      )}
                    </label>
                  ))}
                </div>
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase text-slate-400">Investing Activities:</h4>
                  {Object.keys(formData.cashFlow.investing).map((k) => (
                    <label key={k} className="flex justify-between items-center text-xs">
                      <span className="capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                      <input
                        value={(formData.cashFlow.investing as any)[k]}
                        onChange={(e) => updateNestedField(`cashFlow.investing.${k}`, e.target.value)}
                        onBlur={(e) => {
                          const raw = e.target.value.replace(/,/g, '');
                          const parsed = parseFloat(raw);
                          if (!isNaN(parsed)) {
                            updateNestedField(`cashFlow.investing.${k}`, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                          }
                        }}
                        className="w-40 bg-slate-900 border border-slate-800 text-right px-2 py-1 rounded focus:border-cyan-500 focus:outline-none"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-l border-slate-800 pl-6">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-widest">Financing & Recon</h3>
                <div className="space-y-2 border-b border-slate-850 pb-4">
                  <h4 className="text-xs font-bold uppercase text-slate-400">Financing Activities:</h4>
                  {Object.keys(formData.cashFlow.financing).map((k) => (
                    <label key={k} className="flex justify-between items-center text-xs">
                      <span className="capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                      <input
                        value={(formData.cashFlow.financing as any)[k]}
                        onChange={(e) => updateNestedField(`cashFlow.financing.${k}`, e.target.value)}
                        onBlur={(e) => {
                          const raw = e.target.value.replace(/,/g, '');
                          const parsed = parseFloat(raw);
                          if (!isNaN(parsed)) {
                            updateNestedField(`cashFlow.financing.${k}`, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                          }
                        }}
                        className="w-40 bg-slate-900 border border-slate-800 text-right px-2 py-1 rounded focus:border-cyan-500 focus:outline-none"
                      />
                    </label>
                  ))}
                </div>
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold uppercase text-slate-400">Cash Reconciliation:</h4>
                  <label className="flex justify-between items-center text-xs">
                    <span>Beginning of Year Cash:</span>
                    <input
                      value={formData.cashFlow.cashBeginning}
                      onChange={(e) => updateNestedField('cashFlow.cashBeginning', e.target.value)}
                      onBlur={(e) => {
                        const raw = e.target.value.replace(/,/g, '');
                        const parsed = parseFloat(raw);
                        if (!isNaN(parsed)) {
                          updateNestedField('cashFlow.cashBeginning', parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                        }
                      }}
                      className="w-40 bg-slate-900 border border-slate-800 text-right px-2 py-1 rounded focus:border-cyan-500 focus:outline-none"
                    />
                  </label>
                  <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-1 mt-4">
                    <p className="text-[10px] uppercase text-slate-500 font-bold">Auto-Calculated Ending Cash:</p>
                    <p className="text-lg font-black text-cyan-400 font-mono">
                      ₱{numVal(formData.cashFlow.cashEnding).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </p>
                    <p className="text-[9px] text-slate-500 leading-normal mt-1">
                      (₱{numVal(formData.cashFlow.cashBeginning).toLocaleString('en-US', { maximumFractionDigits: 0 })} beg. + 
                      ₱{((numVal(formData.cashFlow.operating.netIncome) + numVal(formData.cashFlow.operating.depreciation) + numVal(formData.cashFlow.operating.receivablesChange) + numVal(formData.cashFlow.operating.otherCurrentChange) + numVal(formData.cashFlow.operating.payablesChange) + numVal(formData.cashFlow.operating.interestPaid)) + (numVal(formData.cashFlow.investing.ppePurchase) + numVal(formData.cashFlow.investing.intangiblePurchase)) + numVal(formData.cashFlow.financing.notesPayableChange)).toLocaleString('en-US', { maximumFractionDigits: 0 })} net change)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-4">
            <h3 className="text-md font-bold text-amber-500 uppercase">Verification & Signature Required</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              By signing below, you verify that you have manually audited and verified all 5 financial statement grids on this portal. Discrepancy checks have passed, and mathematical validation is officially closed.
            </p>
            
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex justify-center">
              <SignatureCanvas
                penColor="#06b6d4"
                canvasProps={{ className: 'h-40 w-full sm:w-[500px] bg-slate-900 border border-slate-700 rounded-xl' }}
                ref={(ref) => setSignaturePad(ref as SignatureCanvasHandle | null)}
              />
            </div>
            
            <div className="flex gap-4">
              <button
                type="button"
                onClick={clearSignature}
                className="rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold px-4 py-2 transition"
              >
                Clear Signature Box
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  }, [formData, step]);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userText = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setChatInput('');

    setTimeout(() => {
      let aiText = "As your audit companion, I suggest clicking the '🎲 Generate Correct Audit Data (PESO)' button on the top right. It instantly produces correct, balanced values across the entire form so you can test and submit in Pesos (₱) instantly!";
      const lower = userText.toLowerCase();
      if (lower.includes('trial') || lower.includes('move')) {
        aiText = "In Step 2 (Trial Balance), your Movements columns must balance exactly. Ensure the Debit and Credit totals match by debiting Income Summary by ₱21,937,500 during movements, and crediting Retained Earnings unappropriated by ₱21,937,500.";
      } else if ((lower.includes('profit') && lower.includes('loss')) || lower.includes('p&l') || lower.includes('income statement')) {
        aiText = "For Profit and Loss, think of it as the story of performance over a period, not a snapshot on one date. Start at Revenue, subtract Cost of Services to get Gross Profit, then subtract Operating Expenses to arrive at Operating Profit. After that, include Other Income and Other Expenses to reach Income Before Tax, deduct Provision for Tax, and the result is Net Income. Senior accountants check whether each subtotal is logically linked to the source accounts, while beginners should focus on this sequence: Revenue -> Gross Profit -> Operating Profit -> Income Before Tax -> Net Income. If one figure looks wrong, trace upward from Net Income and confirm each subtotal before moving to the next line.";
      } else if (lower.includes('balance sheet') || (lower.includes('assets') && lower.includes('liabilities')) || lower.includes('financial position')) {
        aiText = "The Balance Sheet is a position statement at a specific date. It answers: what the company owns, what it owes, and what remains for the owners. Assets should equal Liabilities plus Equity at all times. From a senior review perspective, the first check is structural: does the statement balance? The second check is linkage: does Cash agree to the Trial Balance and does Retained Earnings agree to the Equity section? For a beginner, keep the rule simple: Assets are resources, Liabilities are obligations, Equity is the residual interest. If Assets do not equal Liabilities plus Equity, something is missing, duplicated, or posted to the wrong side.";
      } else if (lower.includes('equity') || lower.includes('changes in equity') || lower.includes('retained earnings')) {
        aiText = "The Statement of Changes in Equity explains why the owners' interest moved from the beginning of the year to the end of the year. It is not just a list of balances; it is a bridge. Begin with opening balances, then add movements such as Net Income, share issues, appropriations, or dividend effects, and arrive at ending balances. A senior accountant expects the Net Income line here to match the Profit and Loss statement and the ending Retained Earnings to agree with the Balance Sheet. For a beginner, the easiest way to read it is: Opening Equity + Profit - Distributions +/- Other Movements = Ending Equity.";
      } else if (lower.includes('cash flow') || lower.includes('cashflow') || lower.includes('statement of cash flows')) {
        aiText = "The Cash Flow Statement explains why cash changed during the year. Profit does not automatically mean cash increased, so this statement reconciles accounting income to real cash movement. Review it in three sections: Operating Activities, Investing Activities, and Financing Activities. Operating shows cash generated by the business itself, Investing covers long-term asset purchases or disposals, and Financing reflects borrowing, repayments, or owner funding. A senior accountant checks whether Ending Cash agrees with the Balance Sheet cash figure. For a beginner, the key formula is: Beginning Cash + Net Cash Movement = Ending Cash. If that does not tie out, inspect each section before trusting the final cash number.";
      } else if (lower.includes('cash') || lower.includes('flow')) {
        aiText = "The Statement of Cash Flows reconciles your Beginning Cash to Ending Cash. Your Ending Cash (₱17,937,500 multiplied by any scale factor) must match your Balance Sheet Cash assets exactly.";
      } else if (lower.includes('balance') || lower.includes('asset') || lower.includes('equity')) {
        aiText = "Your Balance Sheet must balance perfectly: Assets must equal Liabilities + Stockholders' Equity. If there's an imbalance, click the '🎲 Generate Correct Audit Data (PESO)' button to preview perfectly scaled, correct data.";
      }
      setChatMessages(prev => [...prev, { sender: 'ai', text: aiText }]);
    }, 600);
  };

  return (
    <div className="theme-page client-intake-page min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      {/* HEADER NAVBAR */}
      <header className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
            Finance App v.2
          </span>
          <span className="text-xs bg-slate-800 py-1 px-2.5 rounded-full font-semibold text-slate-400 border border-slate-700">
            Data Entry Clerk Edition
          </span>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button
            onClick={generateRandomCorrectData}
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-slate-950 font-extrabold py-2 px-4 rounded-xl shadow-lg shadow-indigo-950/20 transition-all transform hover:-translate-y-0.5 animate-pulse"
          >
           Generate Correct Audit Data (PESO)
          </button>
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
        
        {/* STEPPER WIDGET */}
        <div className="grid gap-2 grid-cols-2 md:grid-cols-7">
          {stepLabels.map((label, idx) => {
            const isLocked = idx > maxStep;
            return (
              <button
                key={label}
                disabled={isLocked}
                className={`rounded-xl border p-3 flex flex-col justify-between text-xs font-semibold uppercase tracking-wider text-left transition ${
                  idx === step
                    ? 'border-cyan-500 bg-cyan-950/40 text-cyan-400 shadow-md shadow-cyan-900/60'
                    : isLocked
                    ? 'border-slate-850 bg-slate-950/20 text-slate-600 cursor-not-allowed'
                    : 'border-slate-800 bg-slate-900/40 text-emerald-500 hover:bg-slate-900/60'
                }`}
                onClick={() => {
                  validateStep(step);
                  setStep(idx);
                }}
              >
                <span className="text-[10px] block opacity-50">Step {idx + 1}</span>
                <span className="truncate mt-1 block">{label}</span>
              </button>
            );
          })}
        </div>

        {/* FEEDBACK MESSAGES */}
        {validationError && (
          <div className="rounded-2xl border border-red-900 bg-red-950/50 p-4 text-sm text-red-300 flex items-start gap-3 animate-pulse">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="font-bold uppercase tracking-wider text-red-400">MATH INTEGRITY DISCREPANCY</p>
              <p className="mt-1 leading-relaxed">{validationError}</p>
            </div>
          </div>
        )}

        {successInfo && (
          <div className="rounded-2xl border border-emerald-900 bg-emerald-950/30 p-4 text-sm text-emerald-300 flex items-start gap-3">
            <span className="text-xl">✅</span>
            <div>
              <p className="font-bold uppercase tracking-wider text-emerald-400">STATE SYNCHRONIZED</p>
              <p className="mt-1 leading-relaxed">{successInfo}</p>
            </div>
          </div>
        )}

        {/* ACTIVE FORM SHEETS */}
        <div className="border border-slate-800 bg-slate-950/40 backdrop-blur rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
              {stepLabels[step]}
            </h2>
            <p className="text-slate-400 text-sm mt-1">Manual account audit and data synchronization workspace.</p>
          </div>

          <div className="space-y-6">{currentSection}</div>

          {/* BOTTOM NAVIGATION ACTIONS */}
          <div className="flex justify-between items-center bg-slate-950 p-6 rounded-2xl border border-slate-850 shadow-lg mt-8">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 0}
              className="rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 px-5 py-2.5 font-bold transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Previous Section
            </button>
            
            <div className="flex items-center gap-3">
              {step < stepLabels.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-cyan-950/25 border border-cyan-400/20 transition transform hover:-translate-y-0.5"
                >
                  Next →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold px-8 py-2.5 rounded-xl shadow-lg border border-emerald-400/20 transition transform hover:-translate-y-0.5 disabled:opacity-50 animate-pulse"
                >
                  {submitting ? 'Submitting...' : 'Submit and Finish'}
                </button>
              )}
            </div>
          </div>
        </div>

      </main>

      {/* FOOTER METADATA */}
      <footer className="border-t border-slate-855 bg-slate-950 p-4 text-center text-xs text-slate-500">
        Finance App v.2 • Enterprise Math Compliance Core Version 4.2.1 • Powered by pdfkit
      </footer>

      {/* SUCCESS POP-UP / MODAL */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6">
            <div className="text-center">
              <span className="text-5xl inline-block bg-cyan-950/60 p-4 rounded-full border border-cyan-800">
                🎉
              </span>
              <h3 className="mt-4 text-xl font-bold bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent">
                Compliance Validated!
              </h3>
              <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                {modalMessage}
              </p>
            </div>
            
            <button
              onClick={() => {
                if (step === stepLabels.length - 1) {
                  setShowSuccessModal(false);
                  setStep(0);
                } else {
                  proceedNextStep();
                }
              }}
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold py-3 px-4 rounded-xl transition"
            >
              {step === stepLabels.length - 1 ? 'Close & Review' : 'Awesome, Proceed!'}
            </button>
          </div>
        </div>
      )}

      {/* AI COMPLIANCE CHATBOT helper widget */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        {chatbotOpen && (
          <div className="w-80 h-96 border border-slate-800 bg-slate-950 rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-3 animate-fade-in text-slate-100">
            <div className="bg-cyan-950 border-b border-cyan-800 px-4 py-3 flex text-xs justify-between items-center text-cyan-400 font-bold uppercase tracking-wider">
              <span>🤖 Compliance AI Companion</span>
              <button onClick={() => setChatbotOpen(false)} className="text-slate-400 hover:text-white font-extrabold text-sm">✕</button>
            </div>
            <div className="flex-1 p-3 overflow-y-auto space-y-3.5 text-xs text-slate-300">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-2.5 rounded-xl max-w-[85%] leading-relaxed ${
                    msg.sender === 'user' ? 'bg-cyan-600 text-slate-950 font-semibold' : 'bg-slate-900 border border-slate-800'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-2 border-t border-slate-850 flex gap-1.5 bg-slate-950">
              <input
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask helper bot..."
                className="flex-1 bg-slate-900 border border-slate-800 text-xs px-2.5 py-1.5 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
              />
              <button onClick={handleSendMessage} className="bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg transition">Send</button>
            </div>
          </div>
        )}
        <button
          onClick={() => setChatbotOpen(!chatbotOpen)}
          className="bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-black p-4 rounded-full shadow-2xl transition hover:-translate-y-1 transform border border-cyan-400/20 active:scale-95 flex items-center justify-center"
        >
          <span className="text-lg">AI Helper</span>
        </button>
      </div>
    </div>
  );
}
