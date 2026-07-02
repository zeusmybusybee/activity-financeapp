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
var api_1 = require("../utils/api");
var auth_1 = require("../state/auth");
function AdminDashboardPage() {
    var _this = this;
    var auth = auth_1.useAuth();
    var _a = react_1.useState([]), submissions = _a[0], setSubmissions = _a[1];
    var _b = react_1.useState(''), filter = _b[0], setFilter = _b[1];
    var _c = react_1.useState([]), selectedIds = _c[0], setSelectedIds = _c[1];
    var filteredSubmissions = react_1.useMemo(function () { return submissions.filter(function (submission) { return submission.client.email.toLowerCase().includes(filter.toLowerCase()); }); }, [filter, submissions]);
    // Extract net income from formData cleanly without splitting at decimal commas!
    var getNetIncome = function (formData) {
        var _a;
        var val = (_a = formData === null || formData === void 0 ? void 0 : formData.profitAndLoss) === null || _a === void 0 ? void 0 : _a.netIncome;
        if (val === undefined || val === null || val === '')
            return 0;
        var clean = String(val).replace(/,/g, '');
        var num = parseFloat(clean);
        return isNaN(num) ? 0 : num;
    };
    // Calculate statistics
    var stats = react_1.useMemo(function () {
        var totalSubmissions = submissions.length;
        var aggregatedIncome = submissions.reduce(function (sum, sub) { return sum + getNetIncome(sub.formData); }, 0);
        var averageNetIncome = totalSubmissions > 0 ? aggregatedIncome / totalSubmissions : 0;
        return {
            totalSubmissions: totalSubmissions,
            aggregatedIncome: aggregatedIncome,
            averageNetIncome: averageNetIncome
        };
    }, [submissions]);
    var loadSubmissions = function () {
        api_1["default"].get('/submissions')
            .then(function (response) { return setSubmissions(response.data); })["catch"](function () { return setSubmissions([]); });
    };
    react_1.useEffect(function () {
        loadSubmissions();
    }, []);
    var handleSelectOne = function (id, checked) {
        if (checked) {
            setSelectedIds(function (prev) { return __spreadArrays(prev, [id]); });
        }
        else {
            setSelectedIds(function (prev) { return prev.filter(function (item) { return item !== id; }); });
        }
    };
    var handleSelectAll = function (checked) {
        if (checked) {
            setSelectedIds(filteredSubmissions.map(function (s) { return s.id; }));
        }
        else {
            setSelectedIds([]);
        }
    };
    var handleDeleteSelected = function () { return __awaiter(_this, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (selectedIds.length === 0)
                        return [2 /*return*/];
                    if (!window.confirm("Are you sure you want to permanently delete " + selectedIds.length + " submission(s)? This action is irreversible."))
                        return [2 /*return*/];
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, api_1["default"]["delete"]('/submissions', { data: { ids: selectedIds } })];
                case 2:
                    _b.sent();
                    setSelectedIds([]);
                    loadSubmissions();
                    return [3 /*break*/, 4];
                case 3:
                    _a = _b.sent();
                    alert('Delete operation failed.');
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    var handleDeleteOne = function (id) { return __awaiter(_this, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!window.confirm('Permanently delete this financial submission?'))
                        return [2 /*return*/];
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, api_1["default"]["delete"]('/submissions', { data: { ids: [id] } })];
                case 2:
                    _b.sent();
                    setSelectedIds(function (prev) { return prev.filter(function (item) { return item !== id; }); });
                    loadSubmissions();
                    return [3 /*break*/, 4];
                case 3:
                    _a = _b.sent();
                    alert('Delete operation failed.');
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return (React.createElement("div", { className: "min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between" },
        React.createElement("header", { className: "border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center justify-between" },
            React.createElement("div", { className: "flex items-center gap-3" },
                React.createElement("span", { className: "text-xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent" }, "Finance App v.2"),
                React.createElement("span", { className: "text-xs bg-slate-800 py-1 px-2.5 rounded-full font-semibold text-slate-400 border border-slate-700" }, "ADMIN CENTRAL")),
            React.createElement("button", { onClick: function () { return auth.logout(); }, className: "bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700 transition" }, "Sign Out")),
        React.createElement("main", { className: "flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-6" },
            React.createElement("div", null,
                React.createElement("p", { className: "text-xs uppercase tracking-[0.2em] text-cyan-400 font-bold" }, "Submissions Ledger"),
                React.createElement("h1", { className: "text-4xl font-extrabold text-white mt-1" }, "Audit Operations"),
                React.createElement("p", { className: "text-slate-400 text-sm mt-1" }, "Manually inspect, print, and verify generated statement PDF files.")),
            React.createElement("div", { className: "grid gap-6 sm:grid-cols-3" },
                React.createElement("div", { className: "border border-slate-800 bg-slate-950/40 backdrop-blur rounded-3xl p-6 shadow-xl space-y-2" },
                    React.createElement("p", { className: "text-xs uppercase tracking-[0.15em] text-slate-500 font-semibold" }, "Total Submissions"),
                    React.createElement("p", { className: "text-4xl font-extrabold text-cyan-400" }, stats.totalSubmissions),
                    React.createElement("p", { className: "text-xs text-slate-500" }, "Form entries generated by clients")),
                React.createElement("div", { className: "border border-slate-800 bg-slate-950/40 backdrop-blur rounded-3xl p-6 shadow-xl space-y-2" },
                    React.createElement("p", { className: "text-xs uppercase tracking-[0.15em] text-slate-500 font-semibold" }, "Aggregated Income"),
                    React.createElement("p", { className: "text-4xl font-extrabold text-cyan-400" },
                        "\u20B1",
                        stats.aggregatedIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })),
                    React.createElement("p", { className: "text-xs text-slate-500" }, "Gross sum of verified Net Income")),
                React.createElement("div", { className: "border border-slate-800 bg-slate-950/40 backdrop-blur rounded-3xl p-6 shadow-xl space-y-2" },
                    React.createElement("p", { className: "text-xs uppercase tracking-[0.15em] text-slate-500 font-semibold" }, "Average Net Income"),
                    React.createElement("p", { className: "text-4xl font-extrabold text-cyan-400" },
                        "\u20B1",
                        stats.averageNetIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })),
                    React.createElement("p", { className: "text-xs text-slate-500" }, "Mean margin average per audit"))),
            React.createElement("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-slate-950/30 p-4 border border-slate-800 rounded-2xl" },
                React.createElement("input", { type: "search", value: filter, onChange: function (event) { return setFilter(event.target.value); }, placeholder: "\uD83D\uDD0D Filter by email...", className: "w-full sm:w-80 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:border-cyan-500 focus:outline-none" }),
                selectedIds.length > 0 && (React.createElement("button", { onClick: handleDeleteSelected, className: "bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-xl shadow-lg shadow-red-950/20 text-sm transition" },
                    "\uD83D\uDDD1\uFE0F Delete Selected (",
                    selectedIds.length,
                    ")"))),
            React.createElement("div", { className: "overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/20 shadow-2xl" },
                React.createElement("div", { className: "overflow-x-auto" },
                    React.createElement("table", { className: "min-w-full divide-y divide-slate-800 text-left" },
                        React.createElement("thead", { className: "bg-slate-950/80 text-xs font-bold text-cyan-400 uppercase tracking-wider" },
                            React.createElement("tr", null,
                                React.createElement("th", { className: "px-4 py-4 w-12 text-center" },
                                    React.createElement("input", { type: "checkbox", checked: filteredSubmissions.length > 0 && selectedIds.length === filteredSubmissions.length, onChange: function (e) { return handleSelectAll(e.target.checked); }, className: "rounded border-slate-800 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer h-4 w-4" })),
                                React.createElement("th", { className: "px-6 py-4" }, "Email"),
                                React.createElement("th", { className: "px-6 py-4" }, "Submitted Period"),
                                React.createElement("th", { className: "px-6 py-4" }, "Income Margin"),
                                React.createElement("th", { className: "px-6 py-4 text-center" }, "Financial Reports"),
                                React.createElement("th", { className: "px-6 py-4 text-center" }, "Actions"))),
                        React.createElement("tbody", { className: "divide-y divide-slate-850 bg-slate-900/10 text-slate-300 text-sm" }, filteredSubmissions.length === 0 ? (React.createElement("tr", null,
                            React.createElement("td", { colSpan: 6, className: "px-6 py-8 text-center text-slate-500" }, "No matching verified submissions available."))) : (filteredSubmissions.map(function (submission) {
                            var _a, _b;
                            return (React.createElement("tr", { key: submission.id, className: "transition " + (selectedIds.includes(submission.id) ? 'bg-cyan-950/15' : 'hover:bg-slate-900/20') },
                                React.createElement("td", { className: "px-4 py-4 whitespace-nowrap text-center" },
                                    React.createElement("input", { type: "checkbox", checked: selectedIds.includes(submission.id), onChange: function (e) { return handleSelectOne(submission.id, e.target.checked); }, className: "rounded border-slate-800 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer h-4 w-4" })),
                                React.createElement("td", { className: "px-6 py-4 whitespace-nowrap font-medium text-slate-100" }, submission.client.email),
                                React.createElement("td", { className: "px-6 py-4 whitespace-nowrap text-slate-400 text-xs" },
                                    React.createElement("div", { className: "font-semibold text-slate-300" },
                                        "Period: ",
                                        ((_b = (_a = submission.formData) === null || _a === void 0 ? void 0 : _a.taxStatus) === null || _b === void 0 ? void 0 : _b.taxYear) || '2025'),
                                    React.createElement("div", { className: "mt-0.5 text-[11px] text-slate-500" }, submission.submittedAt
                                        ? new Date(submission.submittedAt).toLocaleDateString()
                                        : new Date(submission.createdAt).toLocaleDateString()),
                                    React.createElement("span", { className: "block mt-1 text-[10px] text-slate-600 font-mono select-all" },
                                        "ID: ",
                                        submission.id)),
                                React.createElement("td", { className: "px-6 py-4 whitespace-nowrap font-bold text-slate-100" },
                                    "\u20B1",
                                    getNetIncome(submission.formData).toLocaleString('en-US', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })),
                                React.createElement("td", { className: "px-6 py-4" },
                                    React.createElement("div", { className: "grid grid-cols-2 md:grid-cols-5 gap-2 text-center text-xs" },
                                        submission.pdfTrialBalance ? (React.createElement("a", { href: submission.pdfTrialBalance, target: "_blank", rel: "noreferrer", className: "font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition" }, "Trial Balance")) : null,
                                        submission.pdfProfitLoss ? (React.createElement("a", { href: submission.pdfProfitLoss, target: "_blank", rel: "noreferrer", className: "font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition" }, "P&L Statement")) : null,
                                        submission.pdfBalanceSheet ? (React.createElement("a", { href: submission.pdfBalanceSheet, target: "_blank", rel: "noreferrer", className: "font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition" }, "Balance Sheet")) : null,
                                        submission.pdfEquity ? (React.createElement("a", { href: submission.pdfEquity, target: "_blank", rel: "noreferrer", className: "font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition" }, "Equity Changes")) : null,
                                        submission.pdfCashFlow ? (React.createElement("a", { href: submission.pdfCashFlow, target: "_blank", rel: "noreferrer", className: "font-bold py-1.5 px-2 bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 text-slate-300 rounded border border-slate-700 transition" }, "Cash Flow")) : null,
                                        !submission.pdfTrialBalance &&
                                            !submission.pdfProfitLoss &&
                                            !submission.pdfBalanceSheet &&
                                            !submission.pdfEquity &&
                                            !submission.pdfCashFlow && (React.createElement("span", { className: "text-slate-600 block col-span-5 text-center" }, "Pending pdf generation...")))),
                                React.createElement("td", { className: "px-6 py-4 text-center" },
                                    React.createElement("button", { onClick: function () { return handleDeleteOne(submission.id); }, className: "bg-slate-800 hover:bg-red-950 text-slate-400 hover:text-red-300 font-bold py-1.5 px-3 rounded-lg border border-slate-700 hover:border-red-900 transition text-xs" }, "\uD83D\uDDD1\uFE0F Delete"))));
                        }))))))),
        React.createElement("footer", { className: "border-t border-slate-855 bg-slate-950 p-4 text-center text-xs text-slate-500" }, "Finance App v.2 \u2022 Admin Central Command v4.2.1 \u2022 Powered by pdfkit")));
}
exports["default"] = AdminDashboardPage;
