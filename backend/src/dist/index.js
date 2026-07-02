"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.__esModule = true;
var path_1 = require("path");
var fs_1 = require("fs");
var url_1 = require("url");
var express_1 = require("express");
var cors_1 = require("cors");
var jsonwebtoken_1 = require("jsonwebtoken");
var bcryptjs_1 = require("bcryptjs");
var pdfkit_1 = require("pdfkit");
var client_1 = require("@prisma/client");
var __filename = url_1.fileURLToPath(import.meta.url);
var __dirname = path_1["default"].dirname(__filename);
var app = express_1["default"]();
var prisma = new client_1.PrismaClient();
var port = process.env.PORT || 4000;
var jwtSecret = process.env.JWT_SECRET || 'dev-secret';
var reportsDir = path_1["default"].join(__dirname, '../public/reports');
if (!fs_1["default"].existsSync(reportsDir)) {
    fs_1["default"].mkdirSync(reportsDir, { recursive: true });
}
app.use(cors_1["default"]());
app.use(express_1["default"].json({ limit: '10mb' }));
app.use('/reports', express_1["default"].static(reportsDir));
function createToken(userId, role) {
    return jsonwebtoken_1["default"].sign({ userId: userId, role: role }, jwtSecret, { expiresIn: '8h' });
}
function authMiddleware(req, res, next) {
    var header = req.headers.authorization;
    if (!(header === null || header === void 0 ? void 0 : header.startsWith('Bearer '))) {
        return res.status(401).json({ message: 'Authorization required.' });
    }
    var token = header.replace('Bearer ', '');
    try {
        var payload = jsonwebtoken_1["default"].verify(token, jwtSecret);
        req.user = payload;
        next();
    }
    catch (_a) {
        return res.status(401).json({ message: 'Invalid token.' });
    }
}
function adminOnly(req, res, next) {
    var user = req.user;
    if (!user || user.role !== 'ADMIN') {
        return res.status(403).json({ message: 'Admin access required.' });
    }
    next();
}
function getReportBaseUrl() {
    return process.env.REPORTS_BASE_URL || 'http://localhost:4000';
}
var num = function (val) {
    if (val === undefined || val === null || val === '')
        return 0;
    var parsed = parseFloat(String(val).replace(/,/g, ''));
    return isNaN(parsed) ? 0 : parsed;
};
var fmt = function (v) {
    if (v === 0)
        return '-';
    // Use PHP as Peso symbol since PDFKit default Helvetica does not render unicode '₱' cleanly
    return 'PHP ' + Math.round(v).toLocaleString('en-US', { maximumFractionDigits: 0 });
};
var fmtBrackets = function (v) {
    if (v === 0)
        return '-';
    if (v < 0)
        return "(PHP " + Math.round(Math.abs(v)).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ")";
    return 'PHP ' + Math.round(v).toLocaleString('en-US', { maximumFractionDigits: 0 });
};
function drawHeaderAndFooter(doc, title, subtitle, businessName, state, year) {
    doc.fontSize(16).font('Helvetica-Bold').text(businessName.toUpperCase(), { align: 'center' });
    doc.fontSize(10).font('Helvetica').text(state, { align: 'center' });
    doc.fontSize(12).font('Helvetica-Bold').text(title, { align: 'center' });
    doc.fontSize(10).font('Helvetica-Oblique').text(subtitle + " " + year, { align: 'center' });
    doc.moveDown(1.5);
}
function drawSignature(doc, signatureData) {
    if (signatureData) {
        doc.addPage();
        doc.fontSize(14).font('Helvetica-Bold').text('Signature and Verification', { underline: true });
        doc.moveDown(1);
        doc.fontSize(10).font('Helvetica').text('I hereby certify that the financial information provided represents a true, accurate, and complete record of financial operations.', { align: 'left' });
        doc.moveDown(2);
        try {
            var signatureBuffer = Buffer.from(signatureData.split(',')[1], 'base64');
            doc.image(signatureBuffer, { fit: [400, 150], align: 'center' });
        }
        catch (err) {
            doc.text('[Drawn e-Signature Image]', { align: 'center' });
        }
    }
}
function generateTrialBalanceReport(submission) {
    var _a, _b, _c, _d, _e, _f, _g;
    var filename = submission.id + "_TB.pdf";
    var filePath = path_1["default"].join(reportsDir, filename);
    var stream = fs_1["default"].createWriteStream(filePath);
    var doc = new pdfkit_1["default"]({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    var businessName = ((_b = (_a = submission.formData) === null || _a === void 0 ? void 0 : _a.businessInfo) === null || _b === void 0 ? void 0 : _b.businessName) || 'ABC INCORPORATED';
    var state = ((_d = (_c = submission.formData) === null || _c === void 0 ? void 0 : _c.businessInfo) === null || _d === void 0 ? void 0 : _d.state) || 'ABC Building, Quezon City, Philipines';
    var taxYear = ((_f = (_e = submission.formData) === null || _e === void 0 ? void 0 : _e.taxStatus) === null || _f === void 0 ? void 0 : _f.taxYear) || '2025';
    drawHeaderAndFooter(doc, 'TRIAL BALANCE', 'As of December 31,', businessName, state, taxYear);
    // Accounts list based on Trial Balance PDF
    var accountsData = ((_g = submission.formData) === null || _g === void 0 ? void 0 : _g.trialBalance) || {};
    var accountList = [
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
    var tableTop = doc.y;
    // Headers
    doc.fontSize(8).font('Helvetica-Bold');
    doc.text('Account Name', 40, tableTop, { width: 150 });
    doc.text('Initial (Dec 31, 2024)', 190, tableTop - 5, { width: 110, align: 'center' });
    doc.text('Debit', 190, tableTop + 5, { width: 55, align: 'right' });
    doc.text('Credit', 245, tableTop + 5, { width: 55, align: 'right' });
    doc.text('Year 2025 Movements', 310, tableTop - 5, { width: 110, align: 'center' });
    doc.text('Debit', 310, tableTop + 5, { width: 55, align: 'right' });
    doc.text('Credit', 365, tableTop + 5, { width: 55, align: 'right' });
    doc.text('End Balance 2025', 430, tableTop - 5, { width: 110, align: 'center' });
    doc.text('Debit', 430, tableTop + 5, { width: 55, align: 'right' });
    doc.text('Credit', 485, tableTop + 5, { width: 55, align: 'right' });
    tableTop += 18;
    doc.moveTo(40, tableTop).lineTo(550, tableTop).lineWidth(1).stroke();
    tableTop += 8;
    doc.font('Helvetica');
    var totalInitDebit = 0;
    var totalInitCredit = 0;
    var totalMoveDebit = 0;
    var totalMoveCredit = 0;
    var totalEndDebit = 0;
    var totalEndCredit = 0;
    accountList.forEach(function (acc) {
        // If the list goes beyond the page height, add page
        if (tableTop > 730) {
            doc.addPage();
            tableTop = 40;
            doc.fontSize(8).font('Helvetica-Bold');
            doc.text('Account Name', 40, tableTop, { width: 150 });
            doc.text('Initial Debit', 190, tableTop, { width: 55, align: 'right' });
            doc.text('Initial Credit', 245, tableTop, { width: 55, align: 'right' });
            doc.text('Move Debit', 310, tableTop, { width: 55, align: 'right' });
            doc.text('Move Credit', 365, tableTop, { width: 55, align: 'right' });
            doc.text('End Debit', 430, tableTop, { width: 55, align: 'right' });
            doc.text('End Credit', 485, tableTop, { width: 55, align: 'right' });
            tableTop += 15;
            doc.moveTo(40, tableTop).lineTo(550, tableTop).stroke();
            tableTop += 8;
            doc.font('Helvetica');
        }
        var row = accountsData[acc.key] || {};
        var initD = num(row.initialDebit);
        var initC = num(row.initialCredit);
        var moveD = num(row.movementDebit);
        var moveC = num(row.movementCredit);
        var endD = num(row.endDebit);
        var endC = num(row.endCredit);
        totalInitDebit += initD;
        totalInitCredit += initC;
        totalMoveDebit += moveD;
        totalMoveCredit += moveC;
        totalEndDebit += endD;
        totalEndCredit += endC;
        doc.fontSize(7.5).text(acc.label, 40, tableTop, { width: 145 });
        doc.text(fmt(initD), 190, tableTop, { width: 55, align: 'right' });
        doc.text(fmt(initC), 245, tableTop, { width: 55, align: 'right' });
        doc.text(fmt(moveD), 310, tableTop, { width: 55, align: 'right' });
        doc.text(fmt(moveC), 365, tableTop, { width: 55, align: 'right' });
        doc.text(fmt(endD), 430, tableTop, { width: 55, align: 'right' });
        doc.text(fmt(endC), 485, tableTop, { width: 55, align: 'right' });
        tableTop += 16;
    });
    doc.moveTo(40, tableTop).lineTo(550, tableTop).lineWidth(1).stroke();
    tableTop += 6;
    doc.fontSize(8).font('Helvetica-Bold');
    doc.text('TOTALS', 40, tableTop);
    doc.text(fmt(totalInitDebit), 190, tableTop, { width: 55, align: 'right' });
    doc.text(fmt(totalInitCredit), 245, tableTop, { width: 55, align: 'right' });
    doc.text(fmt(totalMoveDebit), 310, tableTop, { width: 55, align: 'right' });
    doc.text(fmt(totalMoveCredit), 365, tableTop, { width: 55, align: 'right' });
    doc.text(fmt(totalEndDebit), 430, tableTop, { width: 55, align: 'right' });
    doc.text(fmt(totalEndCredit), 485, tableTop, { width: 55, align: 'right' });
    tableTop += 14;
    doc.moveTo(40, tableTop).lineTo(550, tableTop).lineWidth(1.5).stroke();
    doc.fontSize(8).font('Helvetica-Oblique');
    doc.text('Note: At year-end, Revenue and Expense accounts are closed to the Income Summary account.', 40, tableTop + 15, { width: 500 });
    drawSignature(doc, submission.signatureData);
    doc.end();
    return getReportBaseUrl() + "/reports/" + filename;
}
function generateProfitAndLossReport(submission) {
    var _a, _b, _c, _d, _e, _f, _g;
    var filename = submission.id + "_PL.pdf";
    var filePath = path_1["default"].join(reportsDir, filename);
    var stream = fs_1["default"].createWriteStream(filePath);
    var doc = new pdfkit_1["default"]({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    var businessName = ((_b = (_a = submission.formData) === null || _a === void 0 ? void 0 : _a.businessInfo) === null || _b === void 0 ? void 0 : _b.businessName) || 'ABC INCORPORATED';
    var state = ((_d = (_c = submission.formData) === null || _c === void 0 ? void 0 : _c.businessInfo) === null || _d === void 0 ? void 0 : _d.state) || 'ABC Building, Quezon City, Philipines';
    var taxYear = ((_f = (_e = submission.formData) === null || _e === void 0 ? void 0 : _e.taxStatus) === null || _f === void 0 ? void 0 : _f.taxYear) || '2025';
    drawHeaderAndFooter(doc, 'STATEMENT OF COMPREHENSIVE INCOME', 'For the Year Ended December 31,', businessName, state, taxYear);
    var pl = ((_g = submission.formData) === null || _g === void 0 ? void 0 : _g.profitAndLoss) || {};
    var revenue = num(pl.revenue);
    var costOfServices = num(pl.costOfServices);
    var grossProfit = num(pl.grossProfit);
    var opExpenses = pl.operatingExpenses || {};
    var expenseFields = [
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
        { key: 'depreciation', label: 'Depreciation Expense' }
    ];
    var y = doc.y;
    doc.fontSize(10).font('Helvetica-Bold').text('Revenue', 40, y);
    doc.font('Helvetica').text(fmt(revenue), 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.fontSize(10).font('Helvetica').text('Cost of Services', 55, y);
    doc.font('Helvetica').text("(" + fmt(costOfServices) + ")", 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(10).font('Helvetica-Bold').text('Gross Profit', 40, y);
    doc.text(fmt(grossProfit), 380, y, { width: 120, align: 'right' });
    y += 24;
    doc.fontSize(10).font('Helvetica-Bold').text('Operating Expenses', 40, y);
    y += 18;
    var totalExpensesSum = 0;
    doc.font('Helvetica');
    expenseFields.forEach(function (field) {
        var val = num(opExpenses[field.key]);
        totalExpensesSum += val;
        doc.fontSize(9).text(field.label, 55, y);
        doc.text(fmt(val), 380, y, { width: 120, align: 'right' });
        y += 16;
    });
    doc.moveTo(45, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(10).font('Helvetica-Bold').text('Total Operating Expenses', 55, y);
    doc.text("(" + fmt(num(pl.totalOperatingExpenses || totalExpensesSum)) + ")", 380, y, { width: 120, align: 'right' });
    y += 24;
    var operatingProfit = num(pl.operatingProfit || (grossProfit - totalExpensesSum));
    doc.fontSize(10).font('Helvetica-Bold').text('Operating Profit', 40, y);
    doc.text(fmt(operatingProfit), 380, y, { width: 120, align: 'right' });
    y += 24;
    doc.fontSize(10).font('Helvetica-Bold').text('Other Income / (Expenses)', 40, y);
    y += 16;
    var otherIncome = num(pl.otherIncome);
    var otherExpenses = num(pl.otherExpenses);
    doc.fontSize(9).font('Helvetica').text('Other Income', 55, y);
    doc.text(fmt(otherIncome), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.text('Other Expenses', 55, y);
    doc.text("(" + fmt(otherExpenses) + ")", 380, y, { width: 120, align: 'right' });
    y += 18;
    var totalOtherIncExp = num(pl.totalOtherIncomeExpenses || (otherIncome - otherExpenses));
    doc.moveTo(45, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(9).font('Helvetica-Bold').text('Total Other Income / Expense', 55, y);
    doc.text(fmtBrackets(totalOtherIncExp), 380, y, { width: 120, align: 'right' });
    y += 24;
    var incomeBeforeTax = num(pl.incomeBeforeTax || (operatingProfit + totalOtherIncExp));
    doc.fontSize(10).font('Helvetica-Bold').text('INCOME (LOSS) BEFORE INCOME TAX', 40, y);
    doc.text(fmt(incomeBeforeTax), 380, y, { width: 120, align: 'right' });
    y += 18;
    var provisionTax = num(pl.provisionTax || (incomeBeforeTax * 0.25));
    doc.fontSize(9).font('Helvetica').text('PROVISION FOR INCOME TAX (25%)', 55, y);
    doc.text("(" + fmt(provisionTax) + ")", 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1.5).stroke();
    y += 8;
    var netIncome = num(pl.netIncome || (incomeBeforeTax - provisionTax));
    doc.fontSize(11).font('Helvetica-Bold').text('NET INCOME (LOSS)', 40, y);
    doc.text(fmt(netIncome), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1).stroke();
    y += 2;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1).stroke();
    drawSignature(doc, submission.signatureData);
    doc.end();
    return getReportBaseUrl() + "/reports/" + filename;
}
function generateBalanceSheetReport(submission) {
    var _a, _b, _c, _d, _e, _f, _g;
    var filename = submission.id + "_BS.pdf";
    var filePath = path_1["default"].join(reportsDir, filename);
    var stream = fs_1["default"].createWriteStream(filePath);
    var doc = new pdfkit_1["default"]({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    var businessName = ((_b = (_a = submission.formData) === null || _a === void 0 ? void 0 : _a.businessInfo) === null || _b === void 0 ? void 0 : _b.businessName) || 'ABC INCORPORATED';
    var state = ((_d = (_c = submission.formData) === null || _c === void 0 ? void 0 : _c.businessInfo) === null || _d === void 0 ? void 0 : _d.state) || 'ABC Building, Quezon City, Philipines';
    var taxYear = ((_f = (_e = submission.formData) === null || _e === void 0 ? void 0 : _e.taxStatus) === null || _f === void 0 ? void 0 : _f.taxYear) || '2025';
    drawHeaderAndFooter(doc, 'STATEMENT OF FINANCIAL POSITION', 'As of December 31,', businessName, state, taxYear);
    var bs = ((_g = submission.formData) === null || _g === void 0 ? void 0 : _g.balanceSheet) || {};
    var assets = bs.assets || {};
    var liabilities = bs.liabilities || {};
    var equity = bs.equity || {};
    var cash = num(assets.cash);
    var receivables = num(assets.tradeReceivables);
    var otherCurrent = num(assets.otherCurrentAsset);
    var totalCurrentAssets = cash + receivables + otherCurrent;
    var ppe = num(assets.equipment);
    var intangibles = num(assets.intangibleAssets);
    var totalNonCurrentAssets = ppe + intangibles;
    var totalAssets = totalCurrentAssets + totalNonCurrentAssets;
    var tradePayables = num(liabilities.tradePayables);
    var notesPayable = num(liabilities.notesPayable);
    var totalCurrentLiabilities = tradePayables + notesPayable;
    var notesPayableNet = num(liabilities.notesPayableNet);
    var totalNonCurrentLiabilities = notesPayableNet;
    var totalLiabilities = totalCurrentLiabilities + totalNonCurrentLiabilities;
    var capitalStock = num(equity.capitalStock);
    var retainedUnappropriated = num(equity.retainedUnappropriated);
    var retainedAppropriated = num(equity.retainedAppropriated);
    var totalRetained = retainedUnappropriated + retainedAppropriated;
    var totalEquity = capitalStock + totalRetained;
    var y = doc.y;
    // -- ASSETS --
    doc.fontSize(11).font('Helvetica-Bold').text('ASSETS', 40, y);
    y += 18;
    doc.fontSize(10).font('Helvetica-Bold').text('Current Assets:', 55, y);
    y += 15;
    doc.fontSize(9.5).font('Helvetica').text('Cash', 70, y);
    doc.text(fmt(cash), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Trade and Other Receivables', 70, y);
    doc.text(fmt(receivables), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Other Current Assets', 70, y);
    doc.text(fmt(otherCurrent), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(70, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(10).font('Helvetica-Bold').text('Total Current Assets', 80, y);
    doc.text(fmt(totalCurrentAssets), 380, y, { width: 120, align: 'right' });
    y += 20;
    // Non current
    doc.fontSize(10).font('Helvetica-Bold').text('Non-Current Assets:', 55, y);
    y += 15;
    doc.fontSize(9.5).font('Helvetica').text('Property, Plant and Equipment', 70, y);
    doc.text(fmt(ppe), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Intangible Assets', 70, y);
    doc.text(fmt(intangibles), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(70, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(10).font('Helvetica-Bold').text('Total Non-Current Assets', 80, y);
    doc.text(fmt(totalNonCurrentAssets), 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1.5).stroke();
    y += 6;
    doc.fontSize(10.5).font('Helvetica-Bold').text('TOTAL ASSETS', 40, y);
    doc.text(fmt(totalAssets), 380, y, { width: 120, align: 'right' });
    y += 24;
    // -- LIABILITIES & EQUITY --
    doc.fontSize(11).font('Helvetica-Bold').text('LIABILITIES & STOCKHOLDERS EQUITY', 40, y);
    y += 18;
    doc.fontSize(10).font('Helvetica-Bold').text('Current Liabilities:', 55, y);
    y += 15;
    doc.fontSize(9.5).font('Helvetica').text('Trade and Other Payables', 70, y);
    doc.text(fmt(tradePayables), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Notes Payable', 70, y);
    doc.text(fmt(notesPayable), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(70, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(10).font('Helvetica-Bold').text('Total Current Liabilities', 80, y);
    doc.text(fmt(totalCurrentLiabilities), 380, y, { width: 120, align: 'right' });
    y += 20;
    // Non current liab
    doc.fontSize(10).font('Helvetica-Bold').text('Non-Current Liabilities:', 55, y);
    y += 15;
    doc.fontSize(9.5).font('Helvetica').text('Notes Payable - net of current portion', 70, y);
    doc.text(fmt(notesPayableNet), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(70, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(10).font('Helvetica-Bold').text('Total Non-Current Liabilities', 80, y);
    doc.text(fmt(totalNonCurrentLiabilities), 380, y, { width: 120, align: 'right' });
    y += 20;
    doc.font('Helvetica-Bold');
    doc.text('Total Liabilities', 55, y);
    doc.text(fmt(totalLiabilities), 380, y, { width: 120, align: 'right' });
    y += 24;
    // -- EQUITY --
    doc.fontSize(10).font('Helvetica-Bold').text('Equity:', 55, y);
    y += 15;
    doc.fontSize(9.5).font('Helvetica').text('Capital Stock - ₱100 par value', 70, y);
    doc.text(fmt(capitalStock), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Retained Earnings - Unappropriated', 70, y);
    doc.text(fmt(retainedUnappropriated), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Retained Earnings - Appropriated', 70, y);
    doc.text(fmt(retainedAppropriated), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(70, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(10).font('Helvetica-Bold').text('Total Equity', 80, y);
    doc.text(fmt(totalEquity), 380, y, { width: 120, align: 'right' });
    y += 20;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1.5).stroke();
    y += 6;
    doc.fontSize(10.5).font('Helvetica-Bold').text('TOTAL LIABILITIES & STOCKHOLDERS EQUITY', 40, y);
    doc.text(fmt(totalLiabilities + totalEquity), 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1).stroke();
    y += 2;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1).stroke();
    doc.fontSize(8.5).font('Helvetica-Oblique').text('Note: Asset - Liabilities & Equity should always be ZERO.', 40, y + 12);
    drawSignature(doc, submission.signatureData);
    doc.end();
    return getReportBaseUrl() + "/reports/" + filename;
}
function generateEquityReport(submission) {
    var _a, _b, _c, _d, _e, _f, _g;
    var filename = submission.id + "_EQ.pdf";
    var filePath = path_1["default"].join(reportsDir, filename);
    var stream = fs_1["default"].createWriteStream(filePath);
    var doc = new pdfkit_1["default"]({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    var businessName = ((_b = (_a = submission.formData) === null || _a === void 0 ? void 0 : _a.businessInfo) === null || _b === void 0 ? void 0 : _b.businessName) || 'ABC INCORPORATED';
    var state = ((_d = (_c = submission.formData) === null || _c === void 0 ? void 0 : _c.businessInfo) === null || _d === void 0 ? void 0 : _d.state) || 'ABC Building, Quezon City, Philipines';
    var taxYear = ((_f = (_e = submission.formData) === null || _e === void 0 ? void 0 : _e.taxStatus) === null || _f === void 0 ? void 0 : _f.taxYear) || '2025';
    drawHeaderAndFooter(doc, 'STATEMENT OF CHANGES IN EQUITY', 'For the Year Ended December 31,', businessName, state, taxYear);
    var eq = ((_g = submission.formData) === null || _g === void 0 ? void 0 : _g.equityChanges) || {};
    var colWidths = [120, 80, 80, 80, 70, 80]; // Account, Capital Stock, Appropriated, Unappropriated, OCI, Total
    var tableTop = doc.y;
    doc.fontSize(8).font('Helvetica-Bold');
    doc.text('Particulars', 40, tableTop, { width: colWidths[0] });
    doc.text('Capital Stock', 40 + colWidths[0], tableTop, { width: colWidths[1], align: 'right' });
    doc.text('RE Appropriated', 40 + colWidths[0] + colWidths[1], tableTop, { width: colWidths[2], align: 'right' });
    doc.text('RE Unappropriated', 40 + colWidths[0] + colWidths[1] + colWidths[2], tableTop, { width: colWidths[3], align: 'right' });
    doc.text('OCI', 40 + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3], tableTop, { width: colWidths[4], align: 'right' });
    doc.text('Total', 40 + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3] + colWidths[4], tableTop, { width: colWidths[5], align: 'right' });
    tableTop += 15;
    doc.moveTo(40, tableTop).lineTo(550, tableTop).lineWidth(1).stroke();
    tableTop += 8;
    var rows = [
        { label: 'Balances at December 31, 2024', key: 'initial' },
        { label: 'Common Stock issued', key: 'commonStock' },
        { label: 'Common Stock Subscribed', key: 'commonStockSub' },
        { label: 'Stock Subscription Receivable', key: 'stockSubRec' },
        { label: 'Net Income for the year', key: 'netIncome' },
        { label: 'Stock Dividends Declared', key: 'stockDividends' },
        { label: 'Cash Dividends Declared', key: 'cashDividends' },
        { label: 'Appropriation of Retained Earnings', key: 'appropriation' },
        { label: 'Balances at December 31, 2025', key: 'ending' }
    ];
    doc.font('Helvetica');
    rows.forEach(function (r) {
        var data = eq[r.key] || {};
        var cap = num(data.capitalStock);
        var app = num(data.reAppropriated);
        var unapp = num(data.reUnappropriated);
        var oci = num(data.oci);
        var tot = num(data.total || (cap + app + unapp + oci));
        if (r.key === 'ending') {
            doc.moveTo(40, tableTop - 2).lineTo(550, tableTop - 2).lineWidth(1).stroke();
            doc.font('Helvetica-Bold');
        }
        doc.fontSize(8).text(r.label, 40, tableTop, { width: colWidths[0] });
        doc.text(fmt(cap), 40 + colWidths[0], tableTop, { width: colWidths[1], align: 'right' });
        doc.text(fmt(app), 40 + colWidths[0] + colWidths[1], tableTop, { width: colWidths[2], align: 'right' });
        doc.text(fmt(unapp), 40 + colWidths[0] + colWidths[1] + colWidths[2], tableTop, { width: colWidths[3], align: 'right' });
        doc.text(fmt(oci), 40 + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3], tableTop, { width: colWidths[4], align: 'right' });
        doc.text(fmt(tot), 40 + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3] + colWidths[4], tableTop, { width: colWidths[5], align: 'right' });
        tableTop += 16;
    });
    tableTop += 4;
    doc.moveTo(40, tableTop).lineTo(550, tableTop).lineWidth(1).stroke();
    doc.moveTo(40, tableTop + 2).lineTo(550, tableTop + 2).lineWidth(1).stroke();
    drawSignature(doc, submission.signatureData);
    doc.end();
    return getReportBaseUrl() + "/reports/" + filename;
}
function generateCashFlowReport(submission) {
    var _a, _b, _c, _d, _e, _f, _g;
    var filename = submission.id + "_CF.pdf";
    var filePath = path_1["default"].join(reportsDir, filename);
    var stream = fs_1["default"].createWriteStream(filePath);
    var doc = new pdfkit_1["default"]({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    var businessName = ((_b = (_a = submission.formData) === null || _a === void 0 ? void 0 : _a.businessInfo) === null || _b === void 0 ? void 0 : _b.businessName) || 'ABC INCORPORATED';
    var state = ((_d = (_c = submission.formData) === null || _c === void 0 ? void 0 : _c.businessInfo) === null || _d === void 0 ? void 0 : _d.state) || 'ABC Building, Quezon City, Philipines';
    var taxYear = ((_f = (_e = submission.formData) === null || _e === void 0 ? void 0 : _e.taxStatus) === null || _f === void 0 ? void 0 : _f.taxYear) || '2025';
    drawHeaderAndFooter(doc, 'STATEMENT OF CASH FLOW', 'For the Year Ended December 31,', businessName, state, taxYear);
    var cf = ((_g = submission.formData) === null || _g === void 0 ? void 0 : _g.cashFlow) || {};
    var op = cf.operating || {};
    var inv = cf.investing || {};
    var fin = cf.financing || {};
    var netIncome = num(op.netIncome);
    var depreciation = num(op.depreciation);
    var opBeforeWC = netIncome + depreciation;
    var decRec = num(op.receivablesChange);
    var decOther = num(op.otherCurrentChange);
    var incPay = num(op.payablesChange);
    var netOpsGen = opBeforeWC + decRec + decOther + incPay;
    var interestPaid = num(op.interestPaid);
    var netOps = netOpsGen + interestPaid;
    var ppePurchase = num(inv.ppePurchase);
    var intangiblePurchase = num(inv.intangiblePurchase);
    var netInvesting = ppePurchase + intangiblePurchase;
    var notesPayableChange = num(fin.notesPayableChange);
    var netFinancing = notesPayableChange;
    var netCashIncrease = netOps + netInvesting + netFinancing;
    var cashBeginning = num(cf.cashBeginning);
    var cashEnding = cashBeginning + netCashIncrease;
    var y = doc.y;
    // -- OPERATING --
    doc.fontSize(10).font('Helvetica-Bold').text('CASH FLOWS FROM OPERATING ACTIVITIES', 40, y);
    y += 16;
    doc.fontSize(9.5).font('Helvetica').text('Net Income', 55, y);
    doc.text(fmt(netIncome), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Adjustments for: Depreciation', 55, y);
    doc.text(fmt(depreciation), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(55, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.font('Helvetica-Bold').text('Operating Income before working capital changes', 55, y);
    doc.text(fmt(opBeforeWC), 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.fontSize(9.5).font('Helvetica');
    doc.text('Decrease (increase) in Trade and Other Receivables', 55, y);
    doc.text(fmtBrackets(decRec), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Decrease (increase) in Other Current Assets', 55, y);
    doc.text(fmtBrackets(decOther), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Increase (decrease) in Trade and Other Payables', 55, y);
    doc.text(fmtBrackets(incPay), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(55, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.font('Helvetica-Bold').text('Net cash generated from operations', 55, y);
    doc.text(fmt(netOpsGen), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.font('Helvetica').text('Interest Paid', 55, y);
    doc.text("(" + fmt(Math.abs(interestPaid)) + ")", 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(55, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.font('Helvetica-Bold').text('Net cash flows from operating activities', 55, y);
    doc.text(fmt(netOps), 380, y, { width: 120, align: 'right' });
    y += 24;
    // -- INVESTING --
    doc.fontSize(10).font('Helvetica-Bold').text('CASH FLOWS FROM INVESTING ACTIVITIES', 40, y);
    y += 16;
    doc.fontSize(9.5).font('Helvetica').text('Purchase of Property, Plant & Equipment', 55, y);
    doc.text(fmtBrackets(ppePurchase), 380, y, { width: 120, align: 'right' });
    y += 15;
    doc.text('Increase in Intangible Asset', 55, y);
    doc.text(fmtBrackets(intangiblePurchase), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(55, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.font('Helvetica-Bold').text('Net Cash flows used in Investing Activities', 55, y);
    doc.text(fmtBrackets(netInvesting), 380, y, { width: 120, align: 'right' });
    y += 24;
    // -- FINANCING --
    doc.fontSize(10).font('Helvetica-Bold').text('CASH FLOWS FROM FINANCING ACTIVITIES', 40, y);
    y += 16;
    doc.fontSize(9.5).font('Helvetica').text('Net increase (decrease) in Notes Payable', 55, y);
    doc.text(fmtBrackets(notesPayableChange), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(55, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.font('Helvetica-Bold').text('Net cash provided by (used in) financing activities', 55, y);
    doc.text(fmtBrackets(netFinancing), 380, y, { width: 120, align: 'right' });
    y += 24;
    // -- SUMMARY --
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1.5).stroke();
    y += 8;
    doc.fontSize(10).font('Helvetica-Bold').text('NET INCREASE (DECREASE) IN CASH', 40, y);
    doc.text(fmtBrackets(netCashIncrease), 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.font('Helvetica').text('CASH AT THE BEGINNING OF THE YEAR', 45, y);
    doc.text(fmt(cashBeginning), 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.font('Helvetica-Bold').text('CASH AT END OF THE YEAR', 45, y);
    doc.text(fmt(cashEnding), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1.5).stroke();
    drawSignature(doc, submission.signatureData);
    doc.end();
    return getReportBaseUrl() + "/reports/" + filename;
}
app.get('/health', function (_req, res) {
    res.json({ ok: true });
});
function ensureDefaultUsers() {
    return __awaiter(this, void 0, void 0, function () {
        var adminEmail, adminPassword, clientEmail, clientPassword, existingAdmin, passwordHash, existingClient, passwordHash, encoders, _i, encoders_1, enc, existingEncoder, passwordHash;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    adminEmail = process.env.ADMIN_EMAIL || 'admin@financeapp.local';
                    adminPassword = process.env.ADMIN_PASSWORD || 'Admin123!';
                    clientEmail = process.env.CLIENT_EMAIL || 'client@financeapp.local';
                    clientPassword = process.env.CLIENT_PASSWORD || 'Client123!';
                    return [4 /*yield*/, prisma.user.findUnique({ where: { email: adminEmail } })];
                case 1:
                    existingAdmin = _a.sent();
                    if (!!existingAdmin) return [3 /*break*/, 4];
                    return [4 /*yield*/, bcryptjs_1["default"].hash(adminPassword, 10)];
                case 2:
                    passwordHash = _a.sent();
                    return [4 /*yield*/, prisma.user.create({
                            data: {
                                email: adminEmail,
                                passwordHash: passwordHash,
                                role: 'ADMIN'
                            }
                        })];
                case 3:
                    _a.sent();
                    console.log("Created admin user: " + adminEmail);
                    _a.label = 4;
                case 4: return [4 /*yield*/, prisma.user.findUnique({ where: { email: clientEmail } })];
                case 5:
                    existingClient = _a.sent();
                    if (!!existingClient) return [3 /*break*/, 8];
                    return [4 /*yield*/, bcryptjs_1["default"].hash(clientPassword, 10)];
                case 6:
                    passwordHash = _a.sent();
                    return [4 /*yield*/, prisma.user.create({
                            data: {
                                email: clientEmail,
                                passwordHash: passwordHash,
                                role: 'CLIENT'
                            }
                        })];
                case 7:
                    _a.sent();
                    console.log("Created client user: " + clientEmail);
                    _a.label = 8;
                case 8:
                    encoders = [
                        { email: 'encoder1@financeapp.local', password: 'Encoder123!' },
                        { email: 'encoder2@financeapp.local', password: 'Encoder123!' },
                    ];
                    _i = 0, encoders_1 = encoders;
                    _a.label = 9;
                case 9:
                    if (!(_i < encoders_1.length)) return [3 /*break*/, 14];
                    enc = encoders_1[_i];
                    return [4 /*yield*/, prisma.user.findUnique({ where: { email: enc.email } })];
                case 10:
                    existingEncoder = _a.sent();
                    if (!!existingEncoder) return [3 /*break*/, 13];
                    return [4 /*yield*/, bcryptjs_1["default"].hash(enc.password, 10)];
                case 11:
                    passwordHash = _a.sent();
                    return [4 /*yield*/, prisma.user.create({
                            data: {
                                email: enc.email,
                                passwordHash: passwordHash,
                                role: 'CLIENT'
                            }
                        })];
                case 12:
                    _a.sent();
                    console.log("Created financial encoder user: " + enc.email);
                    _a.label = 13;
                case 13:
                    _i++;
                    return [3 /*break*/, 9];
                case 14: return [2 /*return*/];
            }
        });
    });
}
app.post('/auth/login', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, email, password, user, validPassword, token;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = req.body, email = _a.email, password = _a.password;
                if (!email || !password) {
                    return [2 /*return*/, res.status(400).json({ message: 'Email and password are required.' })];
                }
                return [4 /*yield*/, prisma.user.findUnique({ where: { email: email } })];
            case 1:
                user = _b.sent();
                if (!user) {
                    return [2 /*return*/, res.status(401).json({ message: 'Invalid credentials.' })];
                }
                return [4 /*yield*/, bcryptjs_1["default"].compare(password, user.passwordHash)];
            case 2:
                validPassword = _b.sent();
                if (!validPassword) {
                    return [2 /*return*/, res.status(401).json({ message: 'Invalid credentials.' })];
                }
                token = createToken(user.id, user.role);
                return [2 /*return*/, res.json({ token: token, user: { id: user.id, email: user.email, role: user.role } })];
        }
    });
}); });
app.post('/auth/register', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, email, password, role, existing, passwordHash, user, token;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = req.body, email = _a.email, password = _a.password, role = _a.role;
                if (!email || !password) {
                    return [2 /*return*/, res.status(400).json({ message: 'Email and password are required.' })];
                }
                return [4 /*yield*/, prisma.user.findUnique({ where: { email: email } })];
            case 1:
                existing = _b.sent();
                if (existing) {
                    return [2 /*return*/, res.status(409).json({ message: 'User already exists.' })];
                }
                return [4 /*yield*/, bcryptjs_1["default"].hash(password, 10)];
            case 2:
                passwordHash = _b.sent();
                return [4 /*yield*/, prisma.user.create({
                        data: {
                            email: email,
                            passwordHash: passwordHash,
                            role: role === 'ADMIN' ? 'ADMIN' : 'CLIENT'
                        }
                    })];
            case 3:
                user = _b.sent();
                token = createToken(user.id, user.role);
                return [2 /*return*/, res.json({ token: token, user: { id: user.id, email: user.email, role: user.role } })];
        }
    });
}); });
app.get('/submissions', authMiddleware, adminOnly, function (_req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var submissions;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.intakeSubmission.findMany({
                    include: { client: { select: { email: true } } },
                    orderBy: { createdAt: 'desc' }
                })];
            case 1:
                submissions = _a.sent();
                res.json(submissions);
                return [2 /*return*/];
        }
    });
}); });
app.post('/submissions', authMiddleware, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var user, _a, formData, signatureData, status, submission, populated, pdfTrialBalance, pdfProfitLoss, pdfBalanceSheet, pdfEquity, pdfCashFlow;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                user = req.user;
                _a = req.body, formData = _a.formData, signatureData = _a.signatureData, status = _a.status;
                if (user.role !== 'CLIENT') {
                    return [2 /*return*/, res.status(403).json({ message: 'Only clients may submit intake forms.' })];
                }
                return [4 /*yield*/, prisma.intakeSubmission.create({
                        data: {
                            clientId: user.userId,
                            formData: formData !== null && formData !== void 0 ? formData : {},
                            signatureData: signatureData,
                            status: status === 'SUBMITTED' ? 'SUBMITTED' : 'DRAFT',
                            submittedAt: status === 'SUBMITTED' ? new Date() : null
                        }
                    })];
            case 1:
                submission = _b.sent();
                if (!(submission.status === 'SUBMITTED')) return [3 /*break*/, 4];
                return [4 /*yield*/, prisma.intakeSubmission.findUnique({
                        where: { id: submission.id },
                        include: { client: { select: { email: true } } }
                    })];
            case 2:
                populated = _b.sent();
                if (!populated) return [3 /*break*/, 4];
                pdfTrialBalance = generateTrialBalanceReport(populated);
                pdfProfitLoss = generateProfitAndLossReport(populated);
                pdfBalanceSheet = generateBalanceSheetReport(populated);
                pdfEquity = generateEquityReport(populated);
                pdfCashFlow = generateCashFlowReport(populated);
                return [4 /*yield*/, prisma.intakeSubmission.update({
                        where: { id: submission.id },
                        data: {
                            pdfTrialBalance: pdfTrialBalance,
                            pdfProfitLoss: pdfProfitLoss,
                            pdfBalanceSheet: pdfBalanceSheet,
                            pdfEquity: pdfEquity,
                            pdfCashFlow: pdfCashFlow
                        }
                    })];
            case 3:
                _b.sent();
                return [2 /*return*/, res.status(201).json(__assign(__assign({}, submission), { pdfTrialBalance: pdfTrialBalance,
                        pdfProfitLoss: pdfProfitLoss,
                        pdfBalanceSheet: pdfBalanceSheet,
                        pdfEquity: pdfEquity,
                        pdfCashFlow: pdfCashFlow }))];
            case 4:
                res.status(201).json(submission);
                return [2 /*return*/];
        }
    });
}); });
// Admin endpoint to delete single or multiple submissions recursively
app["delete"]('/submissions', authMiddleware, adminOnly, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var ids, targets, _i, targets_1, sub, tbFile, plFile, bsFile, eqFile, cfFile, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                ids = req.body.ids;
                if (!ids || !Array.isArray(ids) || ids.length === 0) {
                    return [2 /*return*/, res.status(400).json({ message: 'Valid submission ids are required for deletion.' })];
                }
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, prisma.intakeSubmission.findMany({
                        where: { id: { "in": ids } }
                    })];
            case 2:
                targets = _a.sent();
                for (_i = 0, targets_1 = targets; _i < targets_1.length; _i++) {
                    sub = targets_1[_i];
                    tbFile = sub.id + "_TB.pdf";
                    plFile = sub.id + "_PL.pdf";
                    bsFile = sub.id + "_BS.pdf";
                    eqFile = sub.id + "_EQ.pdf";
                    cfFile = sub.id + "_CF.pdf";
                    [tbFile, plFile, bsFile, eqFile, cfFile].forEach(function (filename) {
                        var fullPath = path_1["default"].join(reportsDir, filename);
                        if (fs_1["default"].existsSync(fullPath)) {
                            try {
                                fs_1["default"].unlinkSync(fullPath);
                            }
                            catch (_a) {
                                // ignore if lock held
                            }
                        }
                    });
                }
                // Delete records from database
                return [4 /*yield*/, prisma.intakeSubmission.deleteMany({
                        where: { id: { "in": ids } }
                    })];
            case 3:
                // Delete records from database
                _a.sent();
                return [2 /*return*/, res.json({ success: true, count: targets.length })];
            case 4:
                error_1 = _a.sent();
                console.error('Failed to perform admin deletion:', error_1);
                return [2 /*return*/, res.status(500).json({ message: 'Internal server error during deletion operations.' })];
            case 5: return [2 /*return*/];
        }
    });
}); });
ensureDefaultUsers()
    .then(function () {
    app.listen(port, function () {
        console.log("Server listening on port " + port);
    });
})["catch"](function (error) {
    console.error('Failed to initialize backend:', error);
    process.exit(1);
});
