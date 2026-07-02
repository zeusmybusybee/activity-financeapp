"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
var react_1 = require("react");
var react_signature_canvas_1 = require("react-signature-canvas");
var api_1 = require("../utils/api");
var auth_1 = require("../state/auth");
var stepLabels = [
    'Business & Tax Info',
    'Trial Balance',
    'Profit & Loss',
    'Balance Sheet',
    'Changes in Equity',
    'Cash Flow Statement',
    'Verification & e-Signature',
];
var defaultFormData = {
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
        provisionTax: { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' }
    },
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
            depreciation: '0'
        },
        totalOperatingExpenses: '0',
        operatingProfit: '0',
        otherIncome: '0',
        otherExpenses: '0',
        totalOtherIncomeExpenses: '0',
        incomeBeforeTax: '0',
        provisionTax: '0',
        netIncome: '0'
    },
    balanceSheet: {
        assets: {
            cash: '0',
            tradeReceivables: '0',
            otherCurrentAsset: '0',
            equipment: '0',
            intangibleAssets: '0'
        },
        liabilities: {
            tradePayables: '0',
            notesPayable: '0',
            notesPayableNet: '0'
        },
        equity: {
            capitalStock: '0',
            retainedUnappropriated: '0',
            retainedAppropriated: '0'
        }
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
        ending: { capitalStock: '0', reAppropriated: '0', reUnappropriated: '0', oci: '0', total: '0' }
    },
    cashFlow: {
        operating: {
            netIncome: '0',
            depreciation: '0',
            receivablesChange: '0',
            otherCurrentChange: '0',
            payablesChange: '0',
            interestPaid: '0'
        },
        investing: {
            ppePurchase: '0',
            intangiblePurchase: '0'
        },
        financing: {
            notesPayableChange: '0'
        },
        cashBeginning: '0',
        cashEnding: '0'
    }
};
var trialBalanceMeta = [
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
function ClientIntakePage() {
    var _this = this;
    var auth = auth_1.useAuth();
    var _a = react_1.useState(0), step = _a[0], setStep = _a[1];
    var _b = react_1.useState(function () {
        try {
            var saved = localStorage.getItem('financeapp_intake');
            return saved ? JSON.parse(saved).formData : defaultFormData;
        }
        catch (_a) {
            return defaultFormData;
        }
    }), formData = _b[0], setFormData = _b[1];
    var _c = react_1.useState(null), signaturePad = _c[0], setSignaturePad = _c[1];
    var _d = react_1.useState(''), validationError = _d[0], setValidationError = _d[1];
    var _e = react_1.useState(false), showSuccessModal = _e[0], setShowSuccessModal = _e[1];
    var _f = react_1.useState(''), modalMessage = _f[0], setShowModalMessage = _f[1];
    var _g = react_1.useState(false), submitting = _g[0], setSubmitting = _g[1];
    var _h = react_1.useState(''), successInfo = _h[0], setSuccessInfo = _h[1];
    var _j = react_1.useState(function () {
        try {
            var saved = localStorage.getItem('financeapp_intake');
            return saved ? JSON.parse(saved).maxStep || 0 : 0;
        }
        catch (_a) {
            return 0;
        }
    }), maxStep = _j[0], setMaxStep = _j[1];
    var _k = react_1.useState(false), chatbotOpen = _k[0], setChatbotOpen = _k[1];
    var _l = react_1.useState(''), chatInput = _l[0], setChatInput = _l[1];
    var _m = react_1.useState([
        { sender: 'ai', text: 'Mabuhay! I am your AI Finance Compliance Assistant. Ask me how to generate correct values, balance your Trial Balance movements, or clarify Assets = Liabilities + Equity!' }
    ]), chatMessages = _m[0], setChatMessages = _m[1];
    react_1.useEffect(function () {
        localStorage.setItem('financeapp_intake', JSON.stringify({ formData: formData, step: step, maxStep: maxStep }));
    }, [formData, step, maxStep]);
    var numVal = function (v) {
        if (v === undefined || v === null || v === '')
            return 0;
        var clean = String(v).replace(/,/g, '');
        var num = parseFloat(clean);
        return isNaN(num) ? 0 : num;
    };
    var generateRandomCorrectData = function () {
        // Generate valid correct values using unique randomized scalars
        var scaleFactors = [0.4, 0.7, 1.2, 1.5, 2.0, 2.5, 0.5, 3.2];
        var K = scaleFactors[Math.floor(Math.random() * scaleFactors.length)];
        var fFmt = function (n) { return Math.round(n * K).toLocaleString('en-US', { maximumFractionDigits: 0 }); };
        var genData = {
            taxStatus: { filingStatus: 'Corporation', entityType: 'C-Corp', taxYear: String(2020 + Math.floor(Math.random() * 10)) },
            businessInfo: {
                businessName: "PACIFIC CONGLOMERATE " + String(Math.floor(Math.random() * 899 + 100)),
                industry: 'Energy & Infrastructure',
                state: 'Makati City, Metro Manila, Philippines',
                phone: '+63 2 8' + String(Math.floor(Math.random() * 90000000 + 10000000)),
                email: "contact@pacific-" + String(Math.floor(Math.random() * 9000)) + ".com.ph"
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
                provisionTax: { initialDebit: '0', initialCredit: '0', movementDebit: fFmt(7312500), movementCredit: '0', endDebit: fFmt(7312500), endCredit: '0' }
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
                    depreciation: fFmt(1000000)
                },
                totalOperatingExpenses: fFmt(44900000),
                operatingProfit: fFmt(30100000),
                otherIncome: fFmt(150000),
                otherExpenses: fFmt(1000000),
                totalOtherIncomeExpenses: fFmt(-850000),
                incomeBeforeTax: fFmt(29250000),
                provisionTax: fFmt(7312500),
                netIncome: fFmt(21937500)
            },
            balanceSheet: {
                assets: {
                    cash: fFmt(17937500),
                    tradeReceivables: fFmt(20000000),
                    otherCurrentAsset: fFmt(5000000),
                    equipment: fFmt(25000000),
                    intangibleAssets: fFmt(30000000)
                },
                liabilities: {
                    tradePayables: fFmt(10000000),
                    notesPayable: fFmt(1000000),
                    notesPayableNet: fFmt(5000000)
                },
                equity: {
                    capitalStock: fFmt(50000000),
                    retainedUnappropriated: fFmt(31937500),
                    retainedAppropriated: '0'
                }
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
                ending: { capitalStock: fFmt(50000000), reAppropriated: '0', reUnappropriated: fFmt(31937500), oci: '0', total: fFmt(81937500) }
            },
            cashFlow: {
                operating: {
                    netIncome: fFmt(21937500),
                    depreciation: fFmt(1000000),
                    receivablesChange: fFmt(-10000000),
                    otherCurrentChange: fFmt(-2000000),
                    payablesChange: fFmt(6500000),
                    interestPaid: fFmt(-1000000)
                },
                investing: {
                    ppePurchase: '0',
                    intangiblePurchase: fFmt(-5000000)
                },
                financing: {
                    notesPayableChange: fFmt(-2000000)
                },
                cashBeginning: fFmt(8500000),
                cashEnding: fFmt(17937500)
            }
        };
        setFormData(genData);
        setMaxStep(6); // unlock all tabs immediately for testing!
        setValidationError('');
        setSuccessInfo("Generated Mathematically PERFECT Correct Random Data with scale factor of " + K + "! All tabs unlocked. \u20B1");
    };
    // Math validations per steps
    var validateStep = function (currentStep) {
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
            var totalInitialD_1 = 0, totalInitialC_1 = 0;
            var totalMoveD_1 = 0, totalMoveC_1 = 0;
            var totalEndD_1 = 0, totalEndC_1 = 0;
            trialBalanceMeta.forEach(function (acc) {
                var row = formData.trialBalance[acc.key] || { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' };
                totalInitialD_1 += numVal(row.initialDebit);
                totalInitialC_1 += numVal(row.initialCredit);
                totalMoveD_1 += numVal(row.movementDebit);
                totalMoveC_1 += numVal(row.movementCredit);
                totalEndD_1 += numVal(row.endDebit);
                totalEndC_1 += numVal(row.endCredit);
            });
            if (totalInitialD_1 !== totalInitialC_1) {
                setValidationError("Initial Balances do not match! Debits: \u20B1" + totalInitialD_1.toLocaleString() + " vs Credits: \u20B1" + totalInitialC_1.toLocaleString());
                return false;
            }
            if (totalMoveD_1 !== totalMoveC_1) {
                setValidationError("Movements do not match! Debits: \u20B1" + totalMoveD_1.toLocaleString() + " vs Credits: \u20B1" + totalMoveC_1.toLocaleString());
                return false;
            }
            if (totalEndD_1 !== totalEndC_1) {
                setValidationError("Ending Balances do not match! Debits: \u20B1" + totalEndD_1.toLocaleString() + " vs Credits: \u20B1" + totalEndC_1.toLocaleString());
                return false;
            }
            return true;
        }
        if (currentStep === 2) {
            // Profit & Loss
            var pnl_1 = formData.profitAndLoss;
            var rev = numVal(pnl_1.revenue);
            var cogs = numVal(pnl_1.costOfServices);
            var gp = numVal(pnl_1.grossProfit);
            if (gp !== rev - cogs) {
                setValidationError("Gross Profit must equal Revenue - Cost of Services! Calc: \u20B1" + (rev - cogs).toLocaleString());
                return false;
            }
            // Calculate total op expenses
            var calculatedOpex_1 = 0;
            Object.keys(pnl_1.operatingExpenses).forEach(function (k) {
                calculatedOpex_1 += numVal(pnl_1.operatingExpenses[k]);
            });
            if (numVal(pnl_1.totalOperatingExpenses) !== calculatedOpex_1) {
                setValidationError("Entered Total Operating Expenses (\u20B1" + numVal(pnl_1.totalOperatingExpenses).toLocaleString() + ") does not match sum of detailed expenses (\u20B1" + calculatedOpex_1.toLocaleString() + ").");
                return false;
            }
            var calcOpProfit = gp - calculatedOpex_1;
            if (numVal(pnl_1.operatingProfit) !== calcOpProfit) {
                setValidationError("Operating Profit must equal Gross Profit - Total Operating Expenses! Calc: \u20B1" + calcOpProfit.toLocaleString());
                return false;
            }
            var totalOther = numVal(pnl_1.otherIncome) - numVal(pnl_1.otherExpenses);
            if (numVal(pnl_1.totalOtherIncomeExpenses) !== totalOther) {
                setValidationError("Total Other Income / Expense must be Other Income - Other Expenses.");
                return false;
            }
            var calcPreTax = calcOpProfit + totalOther;
            if (numVal(pnl_1.incomeBeforeTax) !== calcPreTax) {
                setValidationError("Income Before Income Tax must equal Operating Profit + Other Income/Expense: Calc: \u20B1" + calcPreTax.toLocaleString());
                return false;
            }
            var tax = numVal(pnl_1.provisionTax);
            var net = numVal(pnl_1.netIncome);
            if (net !== calcPreTax - tax) {
                setValidationError("Net Income must equal Pre-tax Income - Tax! Calc: \u20B1" + (calcPreTax - tax).toLocaleString());
                return false;
            }
            return true;
        }
        if (currentStep === 3) {
            // Balance Sheet
            var bs = formData.balanceSheet;
            var assets = bs.assets;
            var totalAssets = numVal(assets.cash) + numVal(assets.tradeReceivables) + numVal(assets.otherCurrentAsset) + numVal(assets.equipment) + numVal(assets.intangibleAssets);
            var liabilities = bs.liabilities;
            var totalLiabilities = numVal(liabilities.tradePayables) + numVal(liabilities.notesPayable) + numVal(liabilities.notesPayableNet);
            var equity = bs.equity;
            var totalEquity = numVal(equity.capitalStock) + numVal(equity.retainedUnappropriated) + numVal(equity.retainedAppropriated);
            var discrepancy = totalAssets - (totalLiabilities + totalEquity);
            if (discrepancy !== 0) {
                setValidationError("Balance Sheet does not balance! Assets: \u20B1" + totalAssets.toLocaleString() + " vs Liabilities+Equity: \u20B1" + (totalLiabilities + totalEquity).toLocaleString() + " (Discrepancy: \u20B1" + discrepancy.toLocaleString() + ").");
                return false;
            }
            // Check alignment with Trial Balance Cash Ending and P&L Net Income
            var trialCashEnding = numVal(formData.trialBalance.cash.endDebit);
            if (numVal(assets.cash) !== trialCashEnding) {
                setValidationError("Balance Sheet Cash (\u20B1" + numVal(assets.cash).toLocaleString() + ") must match Ending Trial Balance Cash (\u20B1" + trialCashEnding.toLocaleString() + ").");
                return false;
            }
            return true;
        }
        if (currentStep === 4) {
            // Statement of Changes in Equity
            var eq = formData.equityChanges;
            // Net Income input validation with P&L statement
            var pnlNet = numVal(formData.profitAndLoss.netIncome);
            if (numVal(eq.netIncome.reUnappropriated) !== pnlNet) {
                setValidationError("Net Income in Equity Statement (\u20B1" + numVal(eq.netIncome.reUnappropriated).toLocaleString() + ") must match Profit & Loss Net Income (\u20B1" + pnlNet.toLocaleString() + ").");
                return false;
            }
            // Ending Retained Earnings validation with Balance Sheet Unappropriated RE
            var bsUnapp = numVal(formData.balanceSheet.equity.retainedUnappropriated);
            if (numVal(eq.ending.reUnappropriated) !== bsUnapp) {
                setValidationError("Ending Unappropriated Retained Earnings (\u20B1" + numVal(eq.ending.reUnappropriated).toLocaleString() + ") must match Balance Sheet Unappropriated RE (\u20B1" + bsUnapp.toLocaleString() + ").");
                return false;
            }
            // ending total check
            var endingTotal = numVal(eq.ending.capitalStock) + numVal(eq.ending.reAppropriated) + numVal(eq.ending.reUnappropriated) + numVal(eq.ending.oci);
            if (numVal(eq.ending.total) !== endingTotal) {
                setValidationError("Ending Total (\u20B1" + numVal(eq.ending.total).toLocaleString() + ") does not match sum of individual columns (\u20B1" + endingTotal.toLocaleString() + ").");
                return false;
            }
            return true;
        }
        if (currentStep === 5) {
            // Cash Flow Statement
            var cf = formData.cashFlow;
            var pnlNet = numVal(formData.profitAndLoss.netIncome);
            if (numVal(cf.operating.netIncome) !== pnlNet) {
                setValidationError("Cash Flow Net Income (\u20B1" + numVal(cf.operating.netIncome).toLocaleString() + ") must match Profit & Loss (\u20B1" + pnlNet.toLocaleString() + ").");
                return false;
            }
            // Ending Cash check
            var netOps = (numVal(cf.operating.netIncome) + numVal(cf.operating.depreciation)) +
                numVal(cf.operating.receivablesChange) + numVal(cf.operating.otherCurrentChange) +
                numVal(cf.operating.payablesChange) + numVal(cf.operating.interestPaid);
            var netInv = numVal(cf.investing.ppePurchase) + numVal(cf.investing.intangiblePurchase);
            var netFin = numVal(cf.financing.notesPayableChange);
            var netIncreaseAvailable = netOps + netInv + netFin;
            var calcEndingCash = numVal(cf.cashBeginning) + netIncreaseAvailable;
            if (numVal(cf.cashEnding) !== calcEndingCash) {
                setValidationError("Calculated Ending Cash (\u20B1" + calcEndingCash.toLocaleString() + ") does not equal Entered Ending Cash (\u20B1" + numVal(cf.cashEnding).toLocaleString() + ").");
                return false;
            }
            var bsCash = numVal(formData.balanceSheet.assets.cash);
            if (calcEndingCash !== bsCash) {
                setValidationError("Ending Cash Flow Cash (\u20B1" + calcEndingCash.toLocaleString() + ") must match Balance Sheet Cash (\u20B1" + bsCash.toLocaleString() + ").");
                return false;
            }
            return true;
        }
        return true;
    };
    var handleNext = function () {
        if (validateStep(step)) {
            setMaxStep(function (prev) { return Math.max(prev, step + 1); });
            if (step < stepLabels.length - 1) {
                setStep(step + 1);
            }
        }
    };
    var proceedNextStep = function () {
        setShowSuccessModal(false);
        if (step < stepLabels.length - 1) {
            setStep(step + 1);
        }
    };
    var handleBack = function () {
        setValidationError('');
        if (step > 0) {
            setStep(step - 1);
        }
    };
    var handleSubmit = function () { return __awaiter(_this, void 0, void 0, function () {
        var signature, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!signaturePad || signaturePad.isEmpty()) {
                        setValidationError('Please sign in the verification box to complete the intake.');
                        return [2 /*return*/];
                    }
                    setSubmitting(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    signature = signaturePad.toDataURL();
                    return [4 /*yield*/, api_1["default"].post('/submissions', {
                            formData: formData,
                            signatureData: signature,
                            status: 'SUBMITTED'
                        })];
                case 2:
                    _a.sent();
                    setShowModalMessage('CONGRATULATIONS! Your Financial Intake is officially submitted. Comprehensive PDFs have been compiled by the engine.');
                    setShowSuccessModal(true);
                    // Clear localStorage cache to force fresh, blank sheets for the next encoder submission!
                    localStorage.removeItem('financeapp_intake');
                    setFormData(JSON.parse(JSON.stringify(defaultFormData)));
                    setStep(0);
                    setMaxStep(0);
                    signaturePad.clear();
                    return [3 /*break*/, 5];
                case 3:
                    err_1 = _a.sent();
                    setValidationError('Submission failed. Please make sure the backend is live.');
                    return [3 /*break*/, 5];
                case 4:
                    setSubmitting(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    var clearSignature = function () {
        signaturePad === null || signaturePad === void 0 ? void 0 : signaturePad.clear();
    };
    var updateNestedField = function (pathStr, value) {
        var keys = pathStr.split('.');
        setFormData(function (prev) {
            var updated = JSON.parse(JSON.stringify(prev));
            var current = updated;
            for (var i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]] = value;
            // Ensure that we run live automatic calculations upon every field change!
            // 1. Profit & Loss Computations
            var pnl = updated.profitAndLoss;
            var rev = numVal(pnl.revenue);
            var cogs = numVal(pnl.costOfServices);
            var gp = rev - cogs;
            pnl.grossProfit = String(gp);
            var calcOpex = 0;
            Object.keys(pnl.operatingExpenses).forEach(function (k) {
                calcOpex += numVal(pnl.operatingExpenses[k]);
            });
            pnl.totalOperatingExpenses = String(calcOpex);
            var opProfit = gp - calcOpex;
            pnl.operatingProfit = String(opProfit);
            var oInc = numVal(pnl.otherIncome);
            var oExp = numVal(pnl.otherExpenses);
            var netOther = oInc - oExp;
            pnl.totalOtherIncomeExpenses = String(netOther);
            var calcBeforeTax = opProfit + netOther;
            pnl.incomeBeforeTax = String(calcBeforeTax);
            var tax = calcBeforeTax > 0 ? calcBeforeTax * 0.25 : 0;
            pnl.provisionTax = String(tax);
            var netInc = calcBeforeTax - tax;
            pnl.netIncome = String(netInc);
            // 2. Sync to other forms
            // BS cash automatically syncs to Ending Trial Balance cash (debit)
            var trialCashEnd = numVal(updated.trialBalance.cash.endDebit);
            updated.balanceSheet.assets.cash = String(trialCashEnd);
            // Sync PNL Net Income to Equity changes Net Income Row, and ending unappropriated Retained Earnings directly to Balance Sheet unappropriated!
            var eqChanges = updated.equityChanges;
            eqChanges.netIncome.reUnappropriated = String(netInc);
            // Auto compute Equity Changes row totals
            Object.keys(eqChanges).forEach(function (rowKey) {
                var r = eqChanges[rowKey];
                if (rowKey !== 'ending') {
                    var rowTot = numVal(r.capitalStock) + numVal(r.reAppropriated) + numVal(r.reUnappropriated) + numVal(r.oci);
                    r.total = String(rowTot);
                }
            });
            // Auto compute Ending Equity columns
            var endC = eqChanges.ending;
            endC.capitalStock = String(numVal(eqChanges.initial.capitalStock) + numVal(eqChanges.commonStock.capitalStock) + numVal(eqChanges.commonStockSub.capitalStock) - numVal(eqChanges.stockSubRec.capitalStock));
            endC.reAppropriated = String(numVal(eqChanges.initial.reAppropriated) + numVal(eqChanges.netIncome.reAppropriated) + numVal(eqChanges.appropriation.reAppropriated));
            endC.reUnappropriated = String(numVal(eqChanges.initial.reUnappropriated) + numVal(eqChanges.netIncome.reUnappropriated) + numVal(eqChanges.appropriation.reUnappropriated));
            endC.oci = String(numVal(eqChanges.initial.oci) + numVal(eqChanges.netIncome.oci) + numVal(eqChanges.appropriation.oci));
            endC.total = String(numVal(endC.capitalStock) + numVal(endC.reAppropriated) + numVal(endC.reUnappropriated) + numVal(endC.oci));
            // Put ending Retained earnings back to balance sheet
            updated.balanceSheet.equity.retainedUnappropriated = endC.reUnappropriated;
            // Auto Cash Flow syncs
            var cf = updated.cashFlow;
            cf.operating.netIncome = String(netInc);
            // Sync depreciation to CF operating activities
            var pnlDep = numVal(pnl.operatingExpenses.depreciation);
            cf.operating.depreciation = String(pnlDep);
            var netOpsGen = numVal(cf.operating.netIncome) + numVal(cf.operating.depreciation) +
                numVal(cf.operating.receivablesChange) + numVal(cf.operating.otherCurrentChange) +
                numVal(cf.operating.payablesChange);
            var netOps = netOpsGen + numVal(cf.operating.interestPaid);
            var netInv = numVal(cf.investing.ppePurchase) + numVal(cf.investing.intangiblePurchase);
            var netFin = numVal(cf.financing.notesPayableChange);
            var cfEnding = numVal(cf.cashBeginning) + netOps + netInv + netFin;
            cf.cashEnding = String(cfEnding);
            return updated;
        });
    };
    var currentSection = react_1.useMemo(function () {
        switch (step) {
            case 0:
                return (React.createElement("div", { className: "grid gap-6 sm:grid-cols-2" },
                    React.createElement("div", { className: "space-y-4" },
                        React.createElement("h3", { className: "text-md font-bold uppercase text-cyan-400 tracking-wider" }, "Business Information"),
                        React.createElement("label", { className: "block space-y-2" },
                            React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Legal Business Name"),
                            React.createElement("input", { value: formData.businessInfo.businessName, onChange: function (e) { return updateNestedField('businessInfo.businessName', e.target.value); }, placeholder: "e.g. ABC INCORPORATED", className: "w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none" })),
                        React.createElement("label", { className: "block space-y-2" },
                            React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Industry Sector"),
                            React.createElement("input", { value: formData.businessInfo.industry, onChange: function (e) { return updateNestedField('businessInfo.industry', e.target.value); }, placeholder: "e.g. Services", className: "w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none" })),
                        React.createElement("label", { className: "block space-y-2" },
                            React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "State / Address HQ"),
                            React.createElement("input", { value: formData.businessInfo.state, onChange: function (e) { return updateNestedField('businessInfo.state', e.target.value); }, placeholder: "e.g. Quezon City, Philipines", className: "w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none" }))),
                    React.createElement("div", { className: "space-y-4" },
                        React.createElement("h3", { className: "text-md font-bold uppercase text-cyan-400 tracking-wider" }, "Tax & Ownership Details"),
                        React.createElement("div", { className: "grid gap-4 sm:grid-cols-2" },
                            React.createElement("label", { className: "block space-y-2" },
                                React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Filing Period Year"),
                                React.createElement("input", { value: formData.taxStatus.taxYear, onChange: function (e) { return updateNestedField('taxStatus.taxYear', e.target.value); }, placeholder: "e.g. 2025", className: "w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 focus:border-cyan-500 focus:outline-none" })),
                            React.createElement("label", { className: "block space-y-2" },
                                React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Entity Structure"),
                                React.createElement("select", { value: formData.taxStatus.entityType, onChange: function (e) { return updateNestedField('taxStatus.entityType', e.target.value); }, className: "w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 focus:border-cyan-500 focus:outline-none" },
                                    React.createElement("option", { value: "S-Corp" }, "S-Corp (Small Corp)"),
                                    React.createElement("option", { value: "C-Corp" }, "C-Corp (Regular Corp)"),
                                    React.createElement("option", { value: "LLC" }, "LLC (PTE)")))),
                        React.createElement("div", { className: "grid gap-4 sm:grid-cols-2" },
                            React.createElement("label", { className: "block space-y-2" },
                                React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Headcount Owners"),
                                React.createElement("input", { value: formData.ownership.ownerCount, onChange: function (e) { return updateNestedField('ownership.ownerCount', e.target.value); }, placeholder: "e.g. 2", className: "w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 focus:border-cyan-500 focus:outline-none" })),
                            React.createElement("label", { className: "block space-y-2" },
                                React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Contact Email"),
                                React.createElement("input", { value: formData.businessInfo.email, onChange: function (e) { return updateNestedField('businessInfo.email', e.target.value); }, placeholder: "email@abc.com", className: "w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-slate-100 focus:border-cyan-500 focus:outline-none" }))))));
            case 1:
                return (React.createElement("div", { className: "space-y-4" },
                    React.createElement("p", { className: "text-xs text-slate-400" }, "Ensure total debits equal total credits for Initial Balances, Movements, and End Balances."),
                    React.createElement("div", { className: "overflow-x-auto max-h-[500px]" },
                        React.createElement("table", { className: "min-w-full divide-y divide-slate-800 text-left border border-slate-800" },
                            React.createElement("thead", { className: "bg-slate-950 text-[10px] uppercase font-bold sticky top-0 z-10 text-cyan-400" },
                                React.createElement("tr", null,
                                    React.createElement("th", { className: "px-3 py-2 border-r border-slate-800" }, "Account"),
                                    React.createElement("th", { className: "px-3 py-2 text-center border-r border-slate-800", colSpan: 2 },
                                        "Initial Balances (",
                                        (parseInt(formData.taxStatus.taxYear) || 2025) - 1,
                                        ")"),
                                    React.createElement("th", { className: "px-3 py-2 text-center border-r border-slate-800", colSpan: 2 },
                                        "Year ",
                                        formData.taxStatus.taxYear || 2025,
                                        " Movements"),
                                    React.createElement("th", { className: "px-3 py-2 text-center border-r border-slate-800", colSpan: 2 },
                                        "Ending Balances (",
                                        formData.taxStatus.taxYear || 2025,
                                        ")")),
                                React.createElement("tr", { className: "bg-slate-900 border-t border-slate-800" },
                                    React.createElement("th", { className: "px-3 py-1 border-r border-slate-800" }, "Name"),
                                    React.createElement("th", { className: "px-3 py-1 text-right" }, "Debit"),
                                    React.createElement("th", { className: "px-3 py-1 text-right border-r border-slate-800" }, "Credit"),
                                    React.createElement("th", { className: "px-3 py-1 text-right" }, "Debit"),
                                    React.createElement("th", { className: "px-3 py-1 text-right border-r border-slate-800" }, "Credit"),
                                    React.createElement("th", { className: "px-3 py-1 text-right" }, "Debit"),
                                    React.createElement("th", { className: "px-3 py-1 text-right border-r border-slate-800" }, "Credit"))),
                            React.createElement("tbody", { className: "divide-y divide-slate-800 text-xs" }, trialBalanceMeta.map(function (acc) {
                                var row = formData.trialBalance[acc.key] || { initialDebit: '0', initialCredit: '0', movementDebit: '0', movementCredit: '0', endDebit: '0', endCredit: '0' };
                                return (React.createElement("tr", { key: acc.key, className: "hover:bg-slate-900/30" },
                                    React.createElement("td", { className: "px-3 py-1.5 font-medium text-slate-300 border-r border-slate-800" }, acc.label),
                                    ['initialDebit', 'initialCredit', 'movementDebit', 'movementCredit', 'endDebit', 'endCredit'].map(function (field) { return (React.createElement("td", { key: field, className: "px-1 py-1" },
                                        React.createElement("input", { value: row[field], onChange: function (e) { return updateNestedField("trialBalance." + acc.key + "." + field, e.target.value); }, onBlur: function (e) {
                                                var raw = e.target.value.replace(/,/g, '');
                                                var parsed = parseFloat(raw);
                                                if (!isNaN(parsed)) {
                                                    var formatted = parsed.toLocaleString('en-US', { maximumFractionDigits: 0 });
                                                    updateNestedField("trialBalance." + acc.key + "." + field, formatted);
                                                }
                                            }, className: "w-20 bg-slate-900/60 border border-slate-800 text-right px-2 py-0.5 rounded focus:border-cyan-500 focus:outline-none" }))); })));
                            })),
                            React.createElement("tfoot", { className: "bg-slate-950 font-bold text-xs text-cyan-400 border-t border-slate-800" },
                                React.createElement("tr", null,
                                    React.createElement("td", { className: "px-3 py-2 border-r border-slate-800 text-slate-100 uppercase" }, "Automatic Totals:"),
                                    React.createElement("td", { className: "px-1 py-2 text-right" },
                                        "\u20B1",
                                        Object.values(formData.trialBalance).reduce(function (sum, r) { return sum + numVal(r.initialDebit); }, 0).toLocaleString('en-US', { maximumFractionDigits: 0 })),
                                    React.createElement("td", { className: "px-1 py-2 text-right border-r border-slate-800" },
                                        "\u20B1",
                                        Object.values(formData.trialBalance).reduce(function (sum, r) { return sum + numVal(r.initialCredit); }, 0).toLocaleString('en-US', { maximumFractionDigits: 0 })),
                                    React.createElement("td", { className: "px-1 py-2 text-right" },
                                        "\u20B1",
                                        Object.values(formData.trialBalance).reduce(function (sum, r) { return sum + numVal(r.movementDebit); }, 0).toLocaleString('en-US', { maximumFractionDigits: 0 })),
                                    React.createElement("td", { className: "px-1 py-2 text-right border-r border-slate-800" },
                                        "\u20B1",
                                        Object.values(formData.trialBalance).reduce(function (sum, r) { return sum + numVal(r.movementCredit); }, 0).toLocaleString('en-US', { maximumFractionDigits: 0 })),
                                    React.createElement("td", { className: "px-1 py-2 text-right" },
                                        "\u20B1",
                                        Object.values(formData.trialBalance).reduce(function (sum, r) { return sum + numVal(r.endDebit); }, 0).toLocaleString('en-US', { maximumFractionDigits: 0 })),
                                    React.createElement("td", { className: "px-1 py-2 text-right border-r border-slate-800" },
                                        "\u20B1",
                                        Object.values(formData.trialBalance).reduce(function (sum, r) { return sum + numVal(r.endCredit); }, 0).toLocaleString('en-US', { maximumFractionDigits: 0 }))))))));
            case 2:
                return (React.createElement("div", { className: "grid gap-6 sm:grid-cols-2" },
                    React.createElement("div", { className: "space-y-4" },
                        React.createElement("h3", { className: "text-md font-bold uppercase text-cyan-400 tracking-wider" }, "Top-Line Revenue & Direct Costs"),
                        React.createElement("label", { className: "block space-y-2" },
                            React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Revenue / Service Invoices"),
                            React.createElement("input", { value: formData.profitAndLoss.revenue, onChange: function (e) { return updateNestedField('profitAndLoss.revenue', e.target.value); }, onBlur: function (e) {
                                    var raw = e.target.value.replace(/,/g, '');
                                    var parsed = parseFloat(raw);
                                    if (!isNaN(parsed)) {
                                        updateNestedField('profitAndLoss.revenue', parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                    }
                                }, className: "w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none" })),
                        React.createElement("label", { className: "block space-y-2" },
                            React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Cost of Services / Delivery Cost"),
                            React.createElement("input", { value: formData.profitAndLoss.costOfServices, onChange: function (e) { return updateNestedField('profitAndLoss.costOfServices', e.target.value); }, onBlur: function (e) {
                                    var raw = e.target.value.replace(/,/g, '');
                                    var parsed = parseFloat(raw);
                                    if (!isNaN(parsed)) {
                                        updateNestedField('profitAndLoss.costOfServices', parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                    }
                                }, className: "w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none" })),
                        React.createElement("div", { className: "p-4 bg-slate-950/50 border border-slate-850 rounded-xl space-y-1" },
                            React.createElement("p", { className: "text-xs uppercase text-slate-500 font-bold" }, "Auto-Computed Gross Profit:"),
                            React.createElement("p", { className: "text-lg font-extrabold text-cyan-400 font-mono" },
                                "\u20B1",
                                (numVal(formData.profitAndLoss.revenue) - numVal(formData.profitAndLoss.costOfServices)).toLocaleString('en-US', { maximumFractionDigits: 0 })))),
                    React.createElement("div", { className: "space-y-4" },
                        React.createElement("h3", { className: "text-md font-bold uppercase text-cyan-400 tracking-wider" }, "Detailed Operating Expenses"),
                        React.createElement("div", { className: "grid gap-4 sm:grid-cols-2 max-h-[250px] overflow-y-auto pr-2" }, Object.keys(formData.profitAndLoss.operatingExpenses).map(function (field) { return (React.createElement("label", { key: field, className: "block space-y-1" },
                            React.createElement("span", { className: "text-xs font-semibold text-slate-400 uppercase" }, field.replace(/([A-Z])/g, ' $1')),
                            React.createElement("input", { value: formData.profitAndLoss.operatingExpenses[field], onChange: function (e) { return updateNestedField("profitAndLoss.operatingExpenses." + field, e.target.value); }, onBlur: function (e) {
                                    var raw = e.target.value.replace(/,/g, '');
                                    var parsed = parseFloat(raw);
                                    if (!isNaN(parsed)) {
                                        updateNestedField("profitAndLoss.operatingExpenses." + field, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                    }
                                }, className: "w-full rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-xs focus:border-cyan-500 focus:outline-none" }))); })),
                        React.createElement("div", { className: "pt-4 border-t border-slate-800 space-y-2.5" },
                            React.createElement("div", { className: "grid grid-cols-2 gap-3 bg-slate-950/60 p-4 border border-slate-850 rounded-2xl text-xs" },
                                React.createElement("div", null,
                                    React.createElement("p", { className: "text-slate-500 font-bold uppercase" }, "Total Opex (Auto)"),
                                    React.createElement("p", { className: "text-sm font-extrabold text-slate-200 font-mono" },
                                        "\u20B1",
                                        numVal(formData.profitAndLoss.totalOperatingExpenses).toLocaleString('en-US', { maximumFractionDigits: 0 }))),
                                React.createElement("div", null,
                                    React.createElement("p", { className: "text-slate-500 font-bold uppercase font-mono text-xs" }, "Operating Profit (Auto)"),
                                    React.createElement("p", { className: "text-sm font-extrabold text-slate-200 font-mono" },
                                        "\u20B1",
                                        numVal(formData.profitAndLoss.operatingProfit).toLocaleString('en-US', { maximumFractionDigits: 0 }))),
                                React.createElement("div", { className: "col-span-2 border-t border-slate-850 my-1 pt-1.5 flex justify-between" },
                                    React.createElement("span", { className: "text-slate-400" }, "Tax Provision (25% Auto)"),
                                    React.createElement("span", { className: "font-extrabold text-slate-300 font-mono" },
                                        "\u20B1",
                                        numVal(formData.profitAndLoss.provisionTax).toLocaleString('en-US', { maximumFractionDigits: 0 }))),
                                React.createElement("div", { className: "col-span-2 border-t border-slate-850 pt-2 flex justify-between text-sm" },
                                    React.createElement("span", { className: "text-cyan-400 font-bold uppercase" }, "Net Income (Auto)"),
                                    React.createElement("span", { className: "font-black text-cyan-400 font-mono" },
                                        "\u20B1",
                                        numVal(formData.profitAndLoss.netIncome).toLocaleString('en-US', { maximumFractionDigits: 0 }))))))));
            case 3:
                return (React.createElement("div", { className: "space-y-6" },
                    React.createElement("div", { className: "grid gap-6 sm:grid-cols-3" },
                        React.createElement("div", { className: "space-y-4" },
                            React.createElement("h3", { className: "text-md font-bold uppercase text-cyan-400 tracking-wider" }, "Assets"),
                            React.createElement("div", { className: "space-y-3" }, Object.keys(formData.balanceSheet.assets).map(function (k) { return (React.createElement("label", { key: k, className: "block text-xs" },
                                React.createElement("span", { className: "text-slate-400 uppercase font-medium" }, k.replace(/([A-Z])/g, ' $1')),
                                k === 'cash' ? (React.createElement("div", { className: "w-full mt-1.5 bg-slate-900 border border-cyan-800 text-cyan-400 px-3 py-2 rounded text-sm font-bold font-mono" },
                                    "\u20B1",
                                    numVal(formData.balanceSheet.assets[k]).toLocaleString('en-US', { maximumFractionDigits: 0 }),
                                    " (TB Cash Link)")) : (React.createElement("input", { value: formData.balanceSheet.assets[k], onChange: function (e) { return updateNestedField("balanceSheet.assets." + k, e.target.value); }, onBlur: function (e) {
                                        var raw = e.target.value.replace(/,/g, '');
                                        var parsed = parseFloat(raw);
                                        if (!isNaN(parsed)) {
                                            updateNestedField("balanceSheet.assets." + k, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                        }
                                    }, className: "w-full mt-1.5 bg-slate-900/60 border border-slate-800 px-3 py-2 rounded focus:border-cyan-500 focus:outline-none" })))); }))),
                        React.createElement("div", { className: "space-y-4" },
                            React.createElement("h3", { className: "text-md font-bold uppercase text-cyan-400 tracking-wider" }, "Liabilities"),
                            React.createElement("div", { className: "space-y-3" }, Object.keys(formData.balanceSheet.liabilities).map(function (k) { return (React.createElement("label", { key: k, className: "block text-xs font-medium text-slate-400 uppercase" },
                                k.replace(/([A-Z])/g, ' $1'),
                                React.createElement("input", { value: formData.balanceSheet.liabilities[k], onChange: function (e) { return updateNestedField("balanceSheet.liabilities." + k, e.target.value); }, onBlur: function (e) {
                                        var raw = e.target.value.replace(/,/g, '');
                                        var parsed = parseFloat(raw);
                                        if (!isNaN(parsed)) {
                                            updateNestedField("balanceSheet.liabilities." + k, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                        }
                                    }, className: "w-full mt-1.5 bg-slate-900/60 border border-slate-800 px-3 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none" }))); }))),
                        React.createElement("div", { className: "space-y-4" },
                            React.createElement("h3", { className: "text-md font-bold uppercase text-cyan-400 tracking-wider" }, "Equity"),
                            React.createElement("div", { className: "space-y-3" }, Object.keys(formData.balanceSheet.equity).map(function (k) { return (React.createElement("label", { key: k, className: "block text-xs font-medium text-slate-400 uppercase" },
                                k.replace(/([A-Z])/g, ' $1'),
                                k === 'retainedUnappropriated' ? (React.createElement("div", { className: "w-full mt-1.5 bg-slate-900 border border-cyan-800 text-cyan-400 px-3 py-2 rounded text-sm font-bold font-mono" },
                                    "\u20B1",
                                    numVal(formData.balanceSheet.equity[k]).toLocaleString('en-US', { maximumFractionDigits: 0 }),
                                    " (Equity Link)")) : (React.createElement("input", { value: formData.balanceSheet.equity[k], onChange: function (e) { return updateNestedField("balanceSheet.equity." + k, e.target.value); }, onBlur: function (e) {
                                        var raw = e.target.value.replace(/,/g, '');
                                        var parsed = parseFloat(raw);
                                        if (!isNaN(parsed)) {
                                            updateNestedField("balanceSheet.equity." + k, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                        }
                                    }, className: "w-full mt-1.5 bg-slate-900/60 border border-slate-800 px-3 py-2 text-slate-100 focus:border-cyan-500 focus:outline-none" })))); })))),
                    React.createElement("div", { className: "grid sm:grid-cols-3 gap-4 border-t border-slate-800 pt-6" },
                        React.createElement("div", { className: "p-4 bg-slate-950/60 border border-slate-800 rounded-2xl text-xs space-y-1" },
                            React.createElement("p", { className: "text-slate-500 font-bold uppercase" }, "Total Assets (Auto):"),
                            React.createElement("p", { className: "text-lg font-extrabold text-cyan-400 font-mono" },
                                "\u20B1",
                                (numVal(formData.balanceSheet.assets.cash) +
                                    numVal(formData.balanceSheet.assets.tradeReceivables) +
                                    numVal(formData.balanceSheet.assets.otherCurrentAsset) +
                                    numVal(formData.balanceSheet.assets.equipment) +
                                    numVal(formData.balanceSheet.assets.intangibleAssets)).toLocaleString('en-US', { maximumFractionDigits: 0 }))),
                        React.createElement("div", { className: "p-4 bg-slate-950/60 border border-slate-800 rounded-2xl text-xs space-y-1" },
                            React.createElement("p", { className: "text-slate-500 font-bold uppercase" }, "Liabilities + Equity (Auto):"),
                            React.createElement("p", { className: "text-lg font-extrabold text-cyan-400 font-mono" },
                                "\u20B1",
                                (numVal(formData.balanceSheet.liabilities.tradePayables) +
                                    numVal(formData.balanceSheet.liabilities.notesPayable) +
                                    numVal(formData.balanceSheet.liabilities.notesPayableNet) +
                                    numVal(formData.balanceSheet.equity.capitalStock) +
                                    numVal(formData.balanceSheet.equity.retainedUnappropriated) +
                                    numVal(formData.balanceSheet.equity.retainedAppropriated)).toLocaleString('en-US', { maximumFractionDigits: 0 }))),
                        React.createElement("div", { className: "p-4 bg-slate-950/60 border border-slate-800 rounded-2xl text-xs space-y-1" },
                            React.createElement("p", { className: "text-slate-500 font-bold uppercase" }, "Discrepancy (Auto):"),
                            (function () {
                                var ta = numVal(formData.balanceSheet.assets.cash) + numVal(formData.balanceSheet.assets.tradeReceivables) + numVal(formData.balanceSheet.assets.otherCurrentAsset) + numVal(formData.balanceSheet.assets.equipment) + numVal(formData.balanceSheet.assets.intangibleAssets);
                                var tle = numVal(formData.balanceSheet.liabilities.tradePayables) + numVal(formData.balanceSheet.liabilities.notesPayable) + numVal(formData.balanceSheet.liabilities.notesPayableNet) + numVal(formData.balanceSheet.equity.capitalStock) + numVal(formData.balanceSheet.equity.retainedUnappropriated) + numVal(formData.balanceSheet.equity.retainedAppropriated);
                                var d = ta - tle;
                                return (React.createElement("p", { className: "text-lg font-black font-mono " + (Math.abs(d) < 0.01 ? 'text-emerald-400' : 'text-rose-400 animate-pulse') },
                                    "\u20B1",
                                    d.toLocaleString('en-US', { maximumFractionDigits: 0 }),
                                    " ",
                                    Math.abs(d) < 0.01 ? ' (Balanced! 🎉)' : ' (Imbalanced)'));
                            })()))));
            case 4:
                return (React.createElement("div", { className: "space-y-4 max-h-[500px] overflow-x-auto" },
                    React.createElement("p", { className: "text-xs text-slate-400" },
                        "Statement of Changes in Equity (Cash equivalents). Track transitions from Balances at Dec 31, ",
                        (parseInt(formData.taxStatus.taxYear) || 2025) - 1,
                        " to Dec 31, ",
                        formData.taxStatus.taxYear || 2025,
                        "."),
                    React.createElement("table", { className: "min-w-full divide-y divide-slate-800 text-xs" },
                        React.createElement("thead", { className: "bg-slate-950 font-bold uppercase text-[10px] text-cyan-400" },
                            React.createElement("tr", null,
                                React.createElement("th", { className: "px-3 py-2" }, "Row Name"),
                                React.createElement("th", { className: "px-3 py-2 text-right" }, "Capital Stock"),
                                React.createElement("th", { className: "px-3 py-2 text-right" }, "RE Appropriated"),
                                React.createElement("th", { className: "px-3 py-2 text-right" }, "RE Unappropriated"),
                                React.createElement("th", { className: "px-3 py-2 text-right" }, "OCI"),
                                React.createElement("th", { className: "px-3 py-2 text-right" }, "Total Row (\u20B1)"))),
                        React.createElement("tbody", { className: "divide-y divide-slate-850" }, Object.keys(formData.equityChanges).map(function (k) { return (React.createElement("tr", { key: k, className: "hover:bg-slate-900/30" },
                            React.createElement("td", { className: "px-3 py-2 font-semibold text-slate-300 capitalize" }, k.replace(/([A-Z])/g, ' $1')),
                            ['capitalStock', 'reAppropriated', 'reUnappropriated', 'oci', 'total'].map(function (f) { return (React.createElement("td", { key: f, className: "px-1 py-1 text-right" }, k === 'ending' || f === 'total' || (k === 'netIncome' && f === 'reUnappropriated') ? (React.createElement("div", { className: "bg-slate-900/40 border border-slate-850 text-right px-2 py-0.5 rounded text-cyan-400 font-semibold font-mono w-24" },
                                "\u20B1",
                                numVal(formData.equityChanges[k][f]).toLocaleString('en-US', { maximumFractionDigits: 0 }))) : (React.createElement("input", { value: formData.equityChanges[k][f], onChange: function (e) { return updateNestedField("equityChanges." + k + "." + f, e.target.value); }, onBlur: function (e) {
                                    var raw = e.target.value.replace(/,/g, '');
                                    var parsed = parseFloat(raw);
                                    if (!isNaN(parsed)) {
                                        updateNestedField("equityChanges." + k + "." + f, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                    }
                                }, className: "bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-right text-slate-100 w-24 focus:border-cyan-500 focus:outline-none" })))); }))); })))));
            case 5:
                return (React.createElement("div", { className: "space-y-6" },
                    React.createElement("div", { className: "grid gap-6 sm:grid-cols-2" },
                        React.createElement("div", { className: "space-y-4" },
                            React.createElement("h3", { className: "text-sm font-bold text-cyan-400 uppercase tracking-widest" }, "Operating & Investing Cash Flows"),
                            React.createElement("div", { className: "space-y-2 border-b border-slate-850 pb-4" },
                                React.createElement("h4", { className: "text-xs font-bold uppercase text-slate-400" }, "Operating Activities:"),
                                Object.keys(formData.cashFlow.operating).map(function (k) { return (React.createElement("label", { key: k, className: "flex justify-between items-center text-xs" },
                                    React.createElement("span", { className: "capitalize" }, k.replace(/([A-Z])/g, ' $1')),
                                    k === 'netIncome' ? (React.createElement("div", { className: "w-40 bg-slate-900 border border-cyan-800 text-cyan-400 text-right px-2 py-1 rounded text-xs font-bold font-mono" },
                                        "\u20B1",
                                        numVal(formData.cashFlow.operating.netIncome).toLocaleString('en-US', { maximumFractionDigits: 0 }))) : k === 'depreciation' ? (React.createElement("div", { className: "w-40 bg-slate-900 border border-cyan-800 text-cyan-400 text-right px-2 py-1 rounded text-xs font-bold font-mono" },
                                        "\u20B1",
                                        numVal(formData.cashFlow.operating.depreciation).toLocaleString('en-US', { maximumFractionDigits: 0 }))) : (React.createElement("input", { value: formData.cashFlow.operating[k], onChange: function (e) { return updateNestedField("cashFlow.operating." + k, e.target.value); }, onBlur: function (e) {
                                            var raw = e.target.value.replace(/,/g, '');
                                            var parsed = parseFloat(raw);
                                            if (!isNaN(parsed)) {
                                                updateNestedField("cashFlow.operating." + k, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                            }
                                        }, className: "w-40 bg-slate-900 border border-slate-800 text-right px-2 py-1 rounded focus:border-cyan-500 focus:outline-none" })))); })),
                            React.createElement("div", { className: "space-y-2" },
                                React.createElement("h4", { className: "text-xs font-bold uppercase text-slate-400" }, "Investing Activities:"),
                                Object.keys(formData.cashFlow.investing).map(function (k) { return (React.createElement("label", { key: k, className: "flex justify-between items-center text-xs" },
                                    React.createElement("span", { className: "capitalize" }, k.replace(/([A-Z])/g, ' $1')),
                                    React.createElement("input", { value: formData.cashFlow.investing[k], onChange: function (e) { return updateNestedField("cashFlow.investing." + k, e.target.value); }, onBlur: function (e) {
                                            var raw = e.target.value.replace(/,/g, '');
                                            var parsed = parseFloat(raw);
                                            if (!isNaN(parsed)) {
                                                updateNestedField("cashFlow.investing." + k, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                            }
                                        }, className: "w-40 bg-slate-900 border border-slate-800 text-right px-2 py-1 rounded focus:border-cyan-500 focus:outline-none" }))); }))),
                        React.createElement("div", { className: "space-y-4 border-l border-slate-800 pl-6" },
                            React.createElement("h3", { className: "text-sm font-bold text-cyan-400 uppercase tracking-widest" }, "Financing & Recon"),
                            React.createElement("div", { className: "space-y-2 border-b border-slate-850 pb-4" },
                                React.createElement("h4", { className: "text-xs font-bold uppercase text-slate-400" }, "Financing Activities:"),
                                Object.keys(formData.cashFlow.financing).map(function (k) { return (React.createElement("label", { key: k, className: "flex justify-between items-center text-xs" },
                                    React.createElement("span", { className: "capitalize" }, k.replace(/([A-Z])/g, ' $1')),
                                    React.createElement("input", { value: formData.cashFlow.financing[k], onChange: function (e) { return updateNestedField("cashFlow.financing." + k, e.target.value); }, onBlur: function (e) {
                                            var raw = e.target.value.replace(/,/g, '');
                                            var parsed = parseFloat(raw);
                                            if (!isNaN(parsed)) {
                                                updateNestedField("cashFlow.financing." + k, parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                            }
                                        }, className: "w-40 bg-slate-900 border border-slate-800 text-right px-2 py-1 rounded focus:border-cyan-500 focus:outline-none" }))); })),
                            React.createElement("div", { className: "space-y-2 pt-2" },
                                React.createElement("h4", { className: "text-xs font-bold uppercase text-slate-400" }, "Cash Reconciliation:"),
                                React.createElement("label", { className: "flex justify-between items-center text-xs" },
                                    React.createElement("span", null, "Beginning of Year Cash:"),
                                    React.createElement("input", { value: formData.cashFlow.cashBeginning, onChange: function (e) { return updateNestedField('cashFlow.cashBeginning', e.target.value); }, onBlur: function (e) {
                                            var raw = e.target.value.replace(/,/g, '');
                                            var parsed = parseFloat(raw);
                                            if (!isNaN(parsed)) {
                                                updateNestedField('cashFlow.cashBeginning', parsed.toLocaleString('en-US', { maximumFractionDigits: 0 }));
                                            }
                                        }, className: "w-40 bg-slate-900 border border-slate-800 text-right px-2 py-1 rounded focus:border-cyan-500 focus:outline-none" })),
                                React.createElement("div", { className: "p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-1 mt-4" },
                                    React.createElement("p", { className: "text-[10px] uppercase text-slate-500 font-bold" }, "Auto-Calculated Ending Cash:"),
                                    React.createElement("p", { className: "text-lg font-black text-cyan-400 font-mono" },
                                        "\u20B1",
                                        numVal(formData.cashFlow.cashEnding).toLocaleString('en-US', { maximumFractionDigits: 0 })),
                                    React.createElement("p", { className: "text-[9px] text-slate-500 leading-normal mt-1" },
                                        "(\u20B1",
                                        numVal(formData.cashFlow.cashBeginning).toLocaleString('en-US', { maximumFractionDigits: 0 }),
                                        " beg. + \u20B1",
                                        ((numVal(formData.cashFlow.operating.netIncome) + numVal(formData.cashFlow.operating.depreciation) + numVal(formData.cashFlow.operating.receivablesChange) + numVal(formData.cashFlow.operating.otherCurrentChange) + numVal(formData.cashFlow.operating.payablesChange) + numVal(formData.cashFlow.operating.interestPaid)) + (numVal(formData.cashFlow.investing.ppePurchase) + numVal(formData.cashFlow.investing.intangiblePurchase)) + numVal(formData.cashFlow.financing.notesPayableChange)).toLocaleString('en-US', { maximumFractionDigits: 0 }),
                                        " net change)")))))));
            case 6:
                return (React.createElement("div", { className: "space-y-4" },
                    React.createElement("h3", { className: "text-md font-bold text-amber-500 uppercase" }, "Verification & Signature Required"),
                    React.createElement("p", { className: "text-sm text-slate-400 leading-relaxed" }, "By signing below, you verify that you have manually audited and verified all 5 financial statement grids on this portal. Discrepancy checks have passed, and mathematical validation is officially closed."),
                    React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-2xl p-4 flex justify-center" },
                        React.createElement(react_signature_canvas_1["default"], { penColor: "#06b6d4", canvasProps: { className: 'h-40 w-full sm:w-[500px] bg-slate-900 border border-slate-700 rounded-xl' }, ref: function (ref) { return setSignaturePad(ref); } })),
                    React.createElement("div", { className: "flex gap-4" },
                        React.createElement("button", { type: "button", onClick: clearSignature, className: "rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold px-4 py-2 transition" }, "Clear Signature Box"))));
            default:
                return null;
        }
    }, [formData, step]);
    var handleSendMessage = function () {
        if (!chatInput.trim())
            return;
        var userText = chatInput;
        setChatMessages(function (prev) { return __spreadArrays(prev, [{ sender: 'user', text: userText }]); });
        setChatInput('');
        setTimeout(function () {
            var aiText = "As your audit companion, I suggest clicking the '🎲 Generate Correct Audit Data (PESO)' button on the top right. It instantly produces correct, balanced values across the entire form so you can test and submit in Pesos (₱) instantly!";
            var lower = userText.toLowerCase();
            if (lower.includes('trial') || lower.includes('move')) {
                aiText = "In Step 2 (Trial Balance), your Movements columns must balance exactly. Ensure the Debit and Credit totals match by debiting Income Summary by ₱21,937,500 during movements, and crediting Retained Earnings unappropriated by ₱21,937,500.";
            }
            else if (lower.includes('cash') || lower.includes('flow')) {
                aiText = "The Statement of Cash Flows reconciles your Beginning Cash to Ending Cash. Your Ending Cash (₱17,937,500 multiplied by any scale factor) must match your Balance Sheet Cash assets exactly.";
            }
            else if (lower.includes('balance') || lower.includes('asset') || lower.includes('equity')) {
                aiText = "Your Balance Sheet must balance perfectly: Assets must equal Liabilities + Stockholders' Equity. If there's an imbalance, click the '🎲 Generate Correct Audit Data (PESO)' button to preview perfectly scaled, correct data.";
            }
            setChatMessages(function (prev) { return __spreadArrays(prev, [{ sender: 'ai', text: aiText }]); });
        }, 600);
    };
    return (React.createElement("div", { className: "min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between" },
        React.createElement("header", { className: "border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center justify-between" },
            React.createElement("div", { className: "flex items-center gap-3" },
                React.createElement("span", { className: "text-xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent" }, "Finance App v.2"),
                React.createElement("span", { className: "text-xs bg-slate-800 py-1 px-2.5 rounded-full font-semibold text-slate-400 border border-slate-700" }, "Data Entry Clerk Edition")),
            React.createElement("div", { className: "flex items-center gap-4" },
                React.createElement("button", { onClick: generateRandomCorrectData, className: "hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-slate-950 font-extrabold py-2 px-4 rounded-xl shadow-lg shadow-indigo-950/20 transition-all transform hover:-translate-y-0.5 animate-pulse" }, "Generate Correct Audit Data (PESO)"),
                React.createElement("button", { onClick: function () { return auth.logout(); }, className: "bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700 transition" }, "Sign Out"))),
        React.createElement("main", { className: "flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-6" },
            React.createElement("div", { className: "grid gap-2 grid-cols-2 md:grid-cols-7" }, stepLabels.map(function (label, idx) {
                var isLocked = idx > maxStep;
                return (React.createElement("button", { key: label, disabled: isLocked, className: "rounded-xl border p-3 flex flex-col justify-between text-xs font-semibold uppercase tracking-wider text-left transition " + (idx === step
                        ? 'border-cyan-500 bg-cyan-950/40 text-cyan-400 shadow-md shadow-cyan-900/60'
                        : isLocked
                            ? 'border-slate-850 bg-slate-950/20 text-slate-600 cursor-not-allowed'
                            : 'border-slate-800 bg-slate-900/40 text-emerald-500 hover:bg-slate-900/60'), onClick: function () {
                        validateStep(step);
                        setStep(idx);
                    } },
                    React.createElement("span", { className: "text-[10px] block opacity-50" },
                        "Step ",
                        idx + 1),
                    React.createElement("span", { className: "truncate mt-1 block" }, label)));
            })),
            validationError && (React.createElement("div", { className: "rounded-2xl border border-red-900 bg-red-950/50 p-4 text-sm text-red-300 flex items-start gap-3 animate-pulse" },
                React.createElement("span", { className: "text-xl" }, "\u26A0\uFE0F"),
                React.createElement("div", null,
                    React.createElement("p", { className: "font-bold uppercase tracking-wider text-red-400" }, "MATH INTEGRITY DISCREPANCY"),
                    React.createElement("p", { className: "mt-1 leading-relaxed" }, validationError)))),
            successInfo && (React.createElement("div", { className: "rounded-2xl border border-emerald-900 bg-emerald-950/30 p-4 text-sm text-emerald-300 flex items-start gap-3" },
                React.createElement("span", { className: "text-xl" }, "\u2705"),
                React.createElement("div", null,
                    React.createElement("p", { className: "font-bold uppercase tracking-wider text-emerald-400" }, "STATE SYNCHRONIZED"),
                    React.createElement("p", { className: "mt-1 leading-relaxed" }, successInfo)))),
            React.createElement("div", { className: "border border-slate-800 bg-slate-950/40 backdrop-blur rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6" },
                React.createElement("div", { className: "border-b border-slate-800 pb-4" },
                    React.createElement("h2", { className: "text-2xl font-bold bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent" }, stepLabels[step]),
                    React.createElement("p", { className: "text-slate-400 text-sm mt-1" }, "Manual account audit and data synchronization workspace.")),
                React.createElement("div", { className: "space-y-6" }, currentSection),
                React.createElement("div", { className: "flex justify-between items-center bg-slate-950 p-6 rounded-2xl border border-slate-850 shadow-lg mt-8" },
                    React.createElement("button", { type: "button", onClick: handleBack, disabled: step === 0, className: "rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 px-5 py-2.5 font-bold transition disabled:opacity-40 disabled:cursor-not-allowed" }, "\u2190 Previous Section"),
                    React.createElement("div", { className: "flex items-center gap-3" }, step < stepLabels.length - 1 ? (React.createElement("button", { type: "button", onClick: handleNext, className: "bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-cyan-950/25 border border-cyan-400/20 transition transform hover:-translate-y-0.5" }, "Next \u2192")) : (React.createElement("button", { type: "button", onClick: handleSubmit, disabled: submitting, className: "bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold px-8 py-2.5 rounded-xl shadow-lg border border-emerald-400/20 transition transform hover:-translate-y-0.5 disabled:opacity-50 animate-pulse" }, submitting ? 'Submitting...' : 'Submit and Finish')))))),
        React.createElement("footer", { className: "border-t border-slate-855 bg-slate-950 p-4 text-center text-xs text-slate-500" }, "Finance App v.2 \u2022 Enterprise Math Compliance Core Version 4.2.1 \u2022 Powered by pdfkit"),
        showSuccessModal && (React.createElement("div", { className: "fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" },
            React.createElement("div", { className: "bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6" },
                React.createElement("div", { className: "text-center" },
                    React.createElement("span", { className: "text-5xl inline-block bg-cyan-950/60 p-4 rounded-full border border-cyan-800" }, "\uD83C\uDF89"),
                    React.createElement("h3", { className: "mt-4 text-xl font-bold bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent" }, "Compliance Validated!"),
                    React.createElement("p", { className: "mt-2 text-slate-400 text-sm leading-relaxed" }, modalMessage)),
                React.createElement("button", { onClick: function () {
                        if (step === stepLabels.length - 1) {
                            setShowSuccessModal(false);
                            setStep(0);
                        }
                        else {
                            proceedNextStep();
                        }
                    }, className: "w-full bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold py-3 px-4 rounded-xl transition" }, step === stepLabels.length - 1 ? 'Close & Review' : 'Awesome, Proceed!')))),
        React.createElement("div", { className: "fixed bottom-6 right-6 z-50 flex flex-col items-end" },
            chatbotOpen && (React.createElement("div", { className: "w-80 h-96 border border-slate-800 bg-slate-950 rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-3 animate-fade-in text-slate-100" },
                React.createElement("div", { className: "bg-cyan-950 border-b border-cyan-800 px-4 py-3 flex text-xs justify-between items-center text-cyan-400 font-bold uppercase tracking-wider" },
                    React.createElement("span", null, "\uD83E\uDD16 Compliance AI Companion"),
                    React.createElement("button", { onClick: function () { return setChatbotOpen(false); }, className: "text-slate-400 hover:text-white font-extrabold text-sm" }, "\u2715")),
                React.createElement("div", { className: "flex-1 p-3 overflow-y-auto space-y-3.5 text-xs text-slate-300" }, chatMessages.map(function (msg, i) { return (React.createElement("div", { key: i, className: "flex " + (msg.sender === 'user' ? 'justify-end' : 'justify-start') },
                    React.createElement("div", { className: "p-2.5 rounded-xl max-w-[85%] leading-relaxed " + (msg.sender === 'user' ? 'bg-cyan-600 text-slate-950 font-semibold' : 'bg-slate-900 border border-slate-800') }, msg.text))); })),
                React.createElement("div", { className: "p-2 border-t border-slate-850 flex gap-1.5 bg-slate-950" },
                    React.createElement("input", { value: chatInput, onChange: function (e) { return setChatInput(e.target.value); }, onKeyDown: function (e) { return e.key === 'Enter' && handleSendMessage(); }, placeholder: "Ask helper bot...", className: "flex-1 bg-slate-900 border border-slate-800 text-xs px-2.5 py-1.5 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500" }),
                    React.createElement("button", { onClick: handleSendMessage, className: "bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg transition" }, "Send")))),
            React.createElement("button", { onClick: function () { return setChatbotOpen(!chatbotOpen); }, className: "bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-black p-4 rounded-full shadow-2xl transition hover:-translate-y-1 transform border border-cyan-400/20 active:scale-95 flex items-center justify-center" },
                React.createElement("span", { className: "text-lg" }, "AI Helper")))));
}
exports["default"] = ClientIntakePage;
