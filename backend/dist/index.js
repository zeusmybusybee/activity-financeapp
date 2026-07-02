import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import PDFDocument from 'pdfkit';
import { PrismaClient } from '@prisma/client';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 4000;
const jwtSecret = process.env.JWT_SECRET || 'dev-secret';
const reportsDir = path.join(__dirname, '../public/reports');
if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
}
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/reports', express.static(reportsDir));
function createToken(userId, role) {
    return jwt.sign({ userId, role }, jwtSecret, { expiresIn: '8h' });
}
function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authorization required.' });
    }
    const token = header.replace('Bearer ', '');
    try {
        const payload = jwt.verify(token, jwtSecret);
        req.user = payload;
        next();
    }
    catch {
        return res.status(401).json({ message: 'Invalid token.' });
    }
}
function adminOnly(req, res, next) {
    const user = req.user;
    if (!user || user.role !== 'ADMIN') {
        return res.status(403).json({ message: 'Admin access required.' });
    }
    next();
}
function getReportBaseUrl() {
    return process.env.REPORTS_BASE_URL || 'http://localhost:4000';
}
const num = (val) => {
    if (val === undefined || val === null || val === '')
        return 0;
    const parsed = parseFloat(String(val).replace(/,/g, ''));
    return isNaN(parsed) ? 0 : parsed;
};
const fmt = (v) => {
    if (v === 0)
        return '-';
    return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};
const fmtBrackets = (v) => {
    if (v === 0)
        return '-';
    if (v < 0)
        return `(${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })})`;
    return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};
function drawHeaderAndFooter(doc, title, subtitle, businessName, state, year) {
    doc.fontSize(16).font('Helvetica-Bold').text(businessName.toUpperCase(), { align: 'center' });
    doc.fontSize(10).font('Helvetica').text(state, { align: 'center' });
    doc.fontSize(12).font('Helvetica-Bold').text(title, { align: 'center' });
    doc.fontSize(10).font('Helvetica-Oblique').text(subtitle + ` ${year}`, { align: 'center' });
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
            const signatureBuffer = Buffer.from(signatureData.split(',')[1], 'base64');
            doc.image(signatureBuffer, { fit: [400, 150], align: 'center' });
        }
        catch (err) {
            doc.text('[Drawn e-Signature Image]', { align: 'center' });
        }
    }
}
function generateTrialBalanceReport(submission) {
    const filename = `${submission.id}_TB.pdf`;
    const filePath = path.join(reportsDir, filename);
    const stream = fs.createWriteStream(filePath);
    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    const businessName = submission.formData?.businessInfo?.businessName || 'ABC INCORPORATED';
    const state = submission.formData?.businessInfo?.state || 'ABC Building, Quezon City, Philipines';
    const taxYear = submission.formData?.taxStatus?.taxYear || '2025';
    drawHeaderAndFooter(doc, 'TRIAL BALANCE', 'As of December 31,', businessName, state, taxYear);
    // Accounts list based on Trial Balance PDF
    const accountsData = submission.formData?.trialBalance || {};
    const accountList = [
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
    let tableTop = doc.y;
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
    let totalInitDebit = 0;
    let totalInitCredit = 0;
    let totalMoveDebit = 0;
    let totalMoveCredit = 0;
    let totalEndDebit = 0;
    let totalEndCredit = 0;
    accountList.forEach((acc) => {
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
        const row = accountsData[acc.key] || {};
        const initD = num(row.initialDebit);
        const initC = num(row.initialCredit);
        const moveD = num(row.movementDebit);
        const moveC = num(row.movementCredit);
        const endD = num(row.endDebit);
        const endC = num(row.endCredit);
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
    return `${getReportBaseUrl()}/reports/${filename}`;
}
function generateProfitAndLossReport(submission) {
    const filename = `${submission.id}_PL.pdf`;
    const filePath = path.join(reportsDir, filename);
    const stream = fs.createWriteStream(filePath);
    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    const businessName = submission.formData?.businessInfo?.businessName || 'ABC INCORPORATED';
    const state = submission.formData?.businessInfo?.state || 'ABC Building, Quezon City, Philipines';
    const taxYear = submission.formData?.taxStatus?.taxYear || '2025';
    drawHeaderAndFooter(doc, 'STATEMENT OF COMPREHENSIVE INCOME', 'For the Year Ended December 31,', businessName, state, taxYear);
    const pl = submission.formData?.profitAndLoss || {};
    const revenue = num(pl.revenue);
    const costOfServices = num(pl.costOfServices);
    const grossProfit = num(pl.grossProfit);
    const opExpenses = pl.operatingExpenses || {};
    const expenseFields = [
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
    let y = doc.y;
    doc.fontSize(10).font('Helvetica-Bold').text('Revenue', 40, y);
    doc.font('Helvetica').text(fmt(revenue), 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.fontSize(10).font('Helvetica').text('Cost of Services', 55, y);
    doc.font('Helvetica').text(`(${fmt(costOfServices)})`, 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(10).font('Helvetica-Bold').text('Gross Profit', 40, y);
    doc.text(fmt(grossProfit), 380, y, { width: 120, align: 'right' });
    y += 24;
    doc.fontSize(10).font('Helvetica-Bold').text('Operating Expenses', 40, y);
    y += 18;
    let totalExpensesSum = 0;
    doc.font('Helvetica');
    expenseFields.forEach((field) => {
        const val = num(opExpenses[field.key]);
        totalExpensesSum += val;
        doc.fontSize(9).text(field.label, 55, y);
        doc.text(fmt(val), 380, y, { width: 120, align: 'right' });
        y += 16;
    });
    doc.moveTo(45, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(10).font('Helvetica-Bold').text('Total Operating Expenses', 55, y);
    doc.text(`(${fmt(num(pl.totalOperatingExpenses || totalExpensesSum))})`, 380, y, { width: 120, align: 'right' });
    y += 24;
    const operatingProfit = num(pl.operatingProfit || (grossProfit - totalExpensesSum));
    doc.fontSize(10).font('Helvetica-Bold').text('Operating Profit', 40, y);
    doc.text(fmt(operatingProfit), 380, y, { width: 120, align: 'right' });
    y += 24;
    doc.fontSize(10).font('Helvetica-Bold').text('Other Income / (Expenses)', 40, y);
    y += 16;
    const otherIncome = num(pl.otherIncome);
    const otherExpenses = num(pl.otherExpenses);
    doc.fontSize(9).font('Helvetica').text('Other Income', 55, y);
    doc.text(fmt(otherIncome), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.text('Other Expenses', 55, y);
    doc.text(`(${fmt(otherExpenses)})`, 380, y, { width: 120, align: 'right' });
    y += 18;
    const totalOtherIncExp = num(pl.totalOtherIncomeExpenses || (otherIncome - otherExpenses));
    doc.moveTo(45, y).lineTo(500, y).lineWidth(1).stroke();
    y += 6;
    doc.fontSize(9).font('Helvetica-Bold').text('Total Other Income / Expense', 55, y);
    doc.text(fmtBrackets(totalOtherIncExp), 380, y, { width: 120, align: 'right' });
    y += 24;
    const incomeBeforeTax = num(pl.incomeBeforeTax || (operatingProfit + totalOtherIncExp));
    doc.fontSize(10).font('Helvetica-Bold').text('INCOME (LOSS) BEFORE INCOME TAX', 40, y);
    doc.text(fmt(incomeBeforeTax), 380, y, { width: 120, align: 'right' });
    y += 18;
    const provisionTax = num(pl.provisionTax || (incomeBeforeTax * 0.25));
    doc.fontSize(9).font('Helvetica').text('PROVISION FOR INCOME TAX (25%)', 55, y);
    doc.text(`(${fmt(provisionTax)})`, 380, y, { width: 120, align: 'right' });
    y += 18;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1.5).stroke();
    y += 8;
    const netIncome = num(pl.netIncome || (incomeBeforeTax - provisionTax));
    doc.fontSize(11).font('Helvetica-Bold').text('NET INCOME (LOSS)', 40, y);
    doc.text(fmt(netIncome), 380, y, { width: 120, align: 'right' });
    y += 16;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1).stroke();
    y += 2;
    doc.moveTo(40, y).lineTo(500, y).lineWidth(1).stroke();
    drawSignature(doc, submission.signatureData);
    doc.end();
    return `${getReportBaseUrl()}/reports/${filename}`;
}
function generateBalanceSheetReport(submission) {
    const filename = `${submission.id}_BS.pdf`;
    const filePath = path.join(reportsDir, filename);
    const stream = fs.createWriteStream(filePath);
    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    const businessName = submission.formData?.businessInfo?.businessName || 'ABC INCORPORATED';
    const state = submission.formData?.businessInfo?.state || 'ABC Building, Quezon City, Philipines';
    const taxYear = submission.formData?.taxStatus?.taxYear || '2025';
    drawHeaderAndFooter(doc, 'STATEMENT OF FINANCIAL POSITION', 'As of December 31,', businessName, state, taxYear);
    const bs = submission.formData?.balanceSheet || {};
    const assets = bs.assets || {};
    const liabilities = bs.liabilities || {};
    const equity = bs.equity || {};
    const cash = num(assets.cash);
    const receivables = num(assets.tradeReceivables);
    const otherCurrent = num(assets.otherCurrentAsset);
    const totalCurrentAssets = cash + receivables + otherCurrent;
    const ppe = num(assets.equipment);
    const intangibles = num(assets.intangibleAssets);
    const totalNonCurrentAssets = ppe + intangibles;
    const totalAssets = totalCurrentAssets + totalNonCurrentAssets;
    const tradePayables = num(liabilities.tradePayables);
    const notesPayable = num(liabilities.notesPayable);
    const totalCurrentLiabilities = tradePayables + notesPayable;
    const notesPayableNet = num(liabilities.notesPayableNet);
    const totalNonCurrentLiabilities = notesPayableNet;
    const totalLiabilities = totalCurrentLiabilities + totalNonCurrentLiabilities;
    const capitalStock = num(equity.capitalStock);
    const retainedUnappropriated = num(equity.retainedUnappropriated);
    const retainedAppropriated = num(equity.retainedAppropriated);
    const totalRetained = retainedUnappropriated + retainedAppropriated;
    const totalEquity = capitalStock + totalRetained;
    let y = doc.y;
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
    return `${getReportBaseUrl()}/reports/${filename}`;
}
function generateEquityReport(submission) {
    const filename = `${submission.id}_EQ.pdf`;
    const filePath = path.join(reportsDir, filename);
    const stream = fs.createWriteStream(filePath);
    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    const businessName = submission.formData?.businessInfo?.businessName || 'ABC INCORPORATED';
    const state = submission.formData?.businessInfo?.state || 'ABC Building, Quezon City, Philipines';
    const taxYear = submission.formData?.taxStatus?.taxYear || '2025';
    drawHeaderAndFooter(doc, 'STATEMENT OF CHANGES IN EQUITY', 'For the Year Ended December 31,', businessName, state, taxYear);
    const eq = submission.formData?.equityChanges || {};
    const colWidths = [120, 80, 80, 80, 70, 80]; // Account, Capital Stock, Appropriated, Unappropriated, OCI, Total
    let tableTop = doc.y;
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
    const rows = [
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
    rows.forEach((r) => {
        const data = eq[r.key] || {};
        const cap = num(data.capitalStock);
        const app = num(data.reAppropriated);
        const unapp = num(data.reUnappropriated);
        const oci = num(data.oci);
        const tot = num(data.total || (cap + app + unapp + oci));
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
    return `${getReportBaseUrl()}/reports/${filename}`;
}
function generateCashFlowReport(submission) {
    const filename = `${submission.id}_CF.pdf`;
    const filePath = path.join(reportsDir, filename);
    const stream = fs.createWriteStream(filePath);
    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    doc.pipe(stream);
    const businessName = submission.formData?.businessInfo?.businessName || 'ABC INCORPORATED';
    const state = submission.formData?.businessInfo?.state || 'ABC Building, Quezon City, Philipines';
    const taxYear = submission.formData?.taxStatus?.taxYear || '2025';
    drawHeaderAndFooter(doc, 'STATEMENT OF CASH FLOW', 'For the Year Ended December 31,', businessName, state, taxYear);
    const cf = submission.formData?.cashFlow || {};
    const op = cf.operating || {};
    const inv = cf.investing || {};
    const fin = cf.financing || {};
    const netIncome = num(op.netIncome);
    const depreciation = num(op.depreciation);
    const opBeforeWC = netIncome + depreciation;
    const decRec = num(op.receivablesChange);
    const decOther = num(op.otherCurrentChange);
    const incPay = num(op.payablesChange);
    const netOpsGen = opBeforeWC + decRec + decOther + incPay;
    const interestPaid = num(op.interestPaid);
    const netOps = netOpsGen + interestPaid;
    const ppePurchase = num(inv.ppePurchase);
    const intangiblePurchase = num(inv.intangiblePurchase);
    const netInvesting = ppePurchase + intangiblePurchase;
    const notesPayableChange = num(fin.notesPayableChange);
    const netFinancing = notesPayableChange;
    const netCashIncrease = netOps + netInvesting + netFinancing;
    const cashBeginning = num(cf.cashBeginning);
    const cashEnding = cashBeginning + netCashIncrease;
    let y = doc.y;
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
    doc.text(`(${fmt(Math.abs(interestPaid))})`, 380, y, { width: 120, align: 'right' });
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
    return `${getReportBaseUrl()}/reports/${filename}`;
}
app.get('/health', (_req, res) => {
    res.json({ ok: true });
});
async function ensureDefaultUsers() {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@financeapp.local';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin123!';
    const clientEmail = process.env.CLIENT_EMAIL || 'client@financeapp.local';
    const clientPassword = process.env.CLIENT_PASSWORD || 'Client123!';
    const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
    if (!existingAdmin) {
        const passwordHash = await bcrypt.hash(adminPassword, 10);
        await prisma.user.create({
            data: {
                email: adminEmail,
                passwordHash,
                role: 'ADMIN',
            },
        });
        console.log(`Created admin user: ${adminEmail}`);
    }
    const existingClient = await prisma.user.findUnique({ where: { email: clientEmail } });
    if (!existingClient) {
        const passwordHash = await bcrypt.hash(clientPassword, 10);
        await prisma.user.create({
            data: {
                email: clientEmail,
                passwordHash,
                role: 'CLIENT',
            },
        });
        console.log(`Created client user: ${clientEmail}`);
    }
    // Create 2 default Financial Encoder accounts
    const encoders = [
        { email: 'encoder1@financeapp.local', password: 'Encoder123!' },
        { email: 'encoder2@financeapp.local', password: 'Encoder123!' },
    ];
    for (const enc of encoders) {
        const existingEncoder = await prisma.user.findUnique({ where: { email: enc.email } });
        if (!existingEncoder) {
            const passwordHash = await bcrypt.hash(enc.password, 10);
            await prisma.user.create({
                data: {
                    email: enc.email,
                    passwordHash,
                    role: 'CLIENT',
                },
            });
            console.log(`Created financial encoder user: ${enc.email}`);
        }
    }
}
app.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials.' });
    }
    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
        return res.status(401).json({ message: 'Invalid credentials.' });
    }
    const token = createToken(user.id, user.role);
    return res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});
app.post('/auth/register', async (req, res) => {
    const { email, password, role } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        return res.status(409).json({ message: 'User already exists.' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            email,
            passwordHash,
            role: role === 'ADMIN' ? 'ADMIN' : 'CLIENT',
        },
    });
    const token = createToken(user.id, user.role);
    return res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});
app.get('/submissions', authMiddleware, adminOnly, async (_req, res) => {
    const submissions = await prisma.intakeSubmission.findMany({
        include: { client: { select: { email: true } } },
        orderBy: { createdAt: 'desc' },
    });
    res.json(submissions);
});
app.post('/submissions', authMiddleware, async (req, res) => {
    const user = req.user;
    const { formData, signatureData, status } = req.body;
    if (user.role !== 'CLIENT') {
        return res.status(403).json({ message: 'Only clients may submit intake forms.' });
    }
    const submission = await prisma.intakeSubmission.create({
        data: {
            clientId: user.userId,
            formData: formData ?? {},
            signatureData,
            status: status === 'SUBMITTED' ? 'SUBMITTED' : 'DRAFT',
            submittedAt: status === 'SUBMITTED' ? new Date() : null,
        },
    });
    if (submission.status === 'SUBMITTED') {
        const populated = await prisma.intakeSubmission.findUnique({
            where: { id: submission.id },
            include: { client: { select: { email: true } } },
        });
        if (populated) {
            const pdfTrialBalance = generateTrialBalanceReport(populated);
            const pdfProfitLoss = generateProfitAndLossReport(populated);
            const pdfBalanceSheet = generateBalanceSheetReport(populated);
            const pdfEquity = generateEquityReport(populated);
            const pdfCashFlow = generateCashFlowReport(populated);
            await prisma.intakeSubmission.update({
                where: { id: submission.id },
                data: {
                    pdfTrialBalance,
                    pdfProfitLoss,
                    pdfBalanceSheet,
                    pdfEquity,
                    pdfCashFlow,
                },
            });
            return res.status(201).json({
                ...submission,
                pdfTrialBalance,
                pdfProfitLoss,
                pdfBalanceSheet,
                pdfEquity,
                pdfCashFlow,
            });
        }
    }
    res.status(201).json(submission);
});
// Admin endpoint to delete single or multiple submissions recursively
app.delete('/submissions', authMiddleware, adminOnly, async (req, res) => {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ message: 'Valid submission ids are required for deletion.' });
    }
    try {
        // Delete files from storage folder for clean directory hygiene
        const targets = await prisma.intakeSubmission.findMany({
            where: { id: { in: ids } }
        });
        for (const sub of targets) {
            const tbFile = `${sub.id}_TB.pdf`;
            const plFile = `${sub.id}_PL.pdf`;
            const bsFile = `${sub.id}_BS.pdf`;
            const eqFile = `${sub.id}_EQ.pdf`;
            const cfFile = `${sub.id}_CF.pdf`;
            [tbFile, plFile, bsFile, eqFile, cfFile].forEach(filename => {
                const fullPath = path.join(reportsDir, filename);
                if (fs.existsSync(fullPath)) {
                    try {
                        fs.unlinkSync(fullPath);
                    }
                    catch {
                        // ignore if lock held
                    }
                }
            });
        }
        // Delete records from database
        await prisma.intakeSubmission.deleteMany({
            where: { id: { in: ids } },
        });
        return res.json({ success: true, count: targets.length });
    }
    catch (error) {
        console.error('Failed to perform admin deletion:', error);
        return res.status(500).json({ message: 'Internal server error during deletion operations.' });
    }
});
ensureDefaultUsers()
    .then(() => {
    app.listen(port, () => {
        console.log(`Server listening on port ${port}`);
    });
})
    .catch((error) => {
    console.error('Failed to initialize backend:', error);
    process.exit(1);
});
