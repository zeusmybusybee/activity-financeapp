import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import 'dotenv/config';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import PDFDocument from 'pdfkit';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const prisma = new PrismaClient();
const reportsDir = path.join(__dirname, '../public/reports');
if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
}
function getReportBaseUrl() {
    return process.env.REPORTS_BASE_URL || 'http://localhost:4000';
}
function generateTrialBalanceReport(submission) {
    const filename = `${submission.id}_TB.pdf`;
    const filePath = path.join(reportsDir, filename);
    const stream = fs.createWriteStream(filePath);
    const doc = new PDFDocument({ margin: 40 });
    doc.pipe(stream);
    doc.fontSize(18).text('Trial Balance', { underline: true, align: 'center' });
    doc.moveDown();
    const businessName = submission.formData?.businessInfo?.businessName || 'Business';
    const taxYear = submission.formData?.taxStatus?.taxYear || new Date().getFullYear();
    doc.fontSize(12).text(`${businessName}`, { align: 'center' });
    doc.fontSize(10).text(`As of December 31, ${taxYear}`, { align: 'center' });
    doc.moveDown(2);
    const accounts = [
        { name: 'Cash', debit: submission.formData?.assets?.cash || 0, credit: 0 },
        { name: 'Accounts Receivable', debit: submission.formData?.assets?.accountsReceivable || 0, credit: 0 },
        { name: 'Equipment', debit: submission.formData?.assets?.equipment || 0, credit: 0 },
        { name: 'Accounts Payable', debit: 0, credit: submission.formData?.liabilities?.accountsPayable || 0 },
        { name: 'Short-term Debt', debit: 0, credit: submission.formData?.liabilities?.shortTermDebt || 0 },
        { name: 'Long-term Debt', debit: 0, credit: submission.formData?.liabilities?.longTermDebt || 0 },
        { name: 'Owner Capital', debit: 0, credit: submission.formData?.equity?.ownerCapital || 0 },
        { name: 'Retained Earnings', debit: 0, credit: submission.formData?.equity?.retainedEarnings || 0 },
    ];
    const tableTop = doc.y;
    doc.fontSize(10).font('Helvetica-Bold');
    doc.text('Account', 40, tableTop);
    doc.text('Debit', 190, tableTop, { width: 90, align: 'right' });
    doc.text('Credit', 280, tableTop, { width: 90, align: 'right' });
    doc.moveTo(40, tableTop + 15).lineTo(370, tableTop + 15).stroke();
    doc.font('Helvetica');
    let y = tableTop + 25;
    let totalDebit = 0, totalCredit = 0;
    accounts.forEach((account) => {
        doc.fontSize(9).text(account.name, 40, y);
        doc.text(account.debit > 0 ? `$${account.debit.toLocaleString()}` : '', 190, y, { width: 90, align: 'right' });
        doc.text(account.credit > 0 ? `$${account.credit.toLocaleString()}` : '', 280, y, { width: 90, align: 'right' });
        totalDebit += account.debit;
        totalCredit += account.credit;
        y += 20;
    });
    doc.moveTo(40, y).lineTo(370, y).stroke();
    doc.fontSize(10).font('Helvetica-Bold');
    doc.text('TOTALS', 40, y + 10);
    doc.text(`$${totalDebit.toLocaleString()}`, 190, y + 10, { width: 90, align: 'right' });
    doc.text(`$${totalCredit.toLocaleString()}`, 280, y + 10, { width: 90, align: 'right' });
    doc.moveTo(40, y + 25).lineTo(370, y + 25).stroke();
    doc.end();
    return new Promise((resolve) => {
        stream.on('finish', () => resolve(`${getReportBaseUrl()}/reports/${filename}`));
    });
}
function generateProfitAndLossReport(submission) {
    const filename = `${submission.id}_PL.pdf`;
    const filePath = path.join(reportsDir, filename);
    const stream = fs.createWriteStream(filePath);
    const doc = new PDFDocument({ margin: 40 });
    doc.pipe(stream);
    doc.fontSize(18).text('Profit & Loss Statement', { underline: true, align: 'center' });
    doc.moveDown();
    const businessName = submission.formData?.businessInfo?.businessName || 'Business';
    const taxYear = submission.formData?.taxStatus?.taxYear || new Date().getFullYear();
    doc.fontSize(12).text(`${businessName}`, { align: 'center' });
    doc.fontSize(10).text(`For the Year Ended December 31, ${taxYear}`, { align: 'center' });
    doc.moveDown(2);
    const pl = submission.formData?.profitAndLoss || {};
    const revenue = pl.revenue || 0;
    const cogs = pl.costOfGoodsSold || 0;
    const grossProfit = pl.grossProfit || 0;
    const opex = pl.operatingExpenses || 0;
    const netIncome = pl.netIncome || 0;
    const startY = doc.y;
    doc.fontSize(11).font('Helvetica-Bold');
    doc.text('Revenue', 40, startY);
    doc.font('Helvetica').text(`$${revenue.toLocaleString()}`, 280, startY, { align: 'right' });
    doc.fontSize(10).text('Cost of Goods Sold', 60, startY + 25);
    doc.text(`($${cogs.toLocaleString()})`, 280, startY + 25, { align: 'right' });
    doc.fontSize(11).font('Helvetica-Bold');
    doc.moveTo(40, startY + 40).lineTo(370, startY + 40).stroke();
    doc.text('Gross Profit', 40, startY + 50);
    doc.text(`$${grossProfit.toLocaleString()}`, 280, startY + 50, { align: 'right' });
    doc.moveTo(40, startY + 65).lineTo(370, startY + 65).stroke();
    doc.fontSize(10).font('Helvetica');
    doc.text('Operating Expenses', 60, startY + 75);
    doc.text(`($${opex.toLocaleString()})`, 280, startY + 75, { align: 'right' });
    doc.fontSize(11).font('Helvetica-Bold');
    doc.moveTo(40, startY + 90).lineTo(370, startY + 90).stroke();
    doc.text('Net Income', 40, startY + 100);
    doc.text(`$${netIncome.toLocaleString()}`, 280, startY + 100, { align: 'right' });
    doc.moveTo(40, startY + 115).lineTo(370, startY + 115).stroke();
    doc.end();
    return new Promise((resolve) => {
        stream.on('finish', () => resolve(`${getReportBaseUrl()}/reports/${filename}`));
    });
}
function generateBalanceSheetReport(submission) {
    const filename = `${submission.id}_BS.pdf`;
    const filePath = path.join(reportsDir, filename);
    const stream = fs.createWriteStream(filePath);
    const doc = new PDFDocument({ margin: 40 });
    doc.pipe(stream);
    doc.fontSize(18).text('Balance Sheet', { underline: true, align: 'center' });
    doc.moveDown();
    const businessName = submission.formData?.businessInfo?.businessName || 'Business';
    const taxYear = submission.formData?.taxStatus?.taxYear || new Date().getFullYear();
    doc.fontSize(12).text(`${businessName}`, { align: 'center' });
    doc.fontSize(10).text(`As of December 31, ${taxYear}`, { align: 'center' });
    doc.moveDown(2);
    const assets = submission.formData?.assets || {};
    const liabilities = submission.formData?.liabilities || {};
    const equity = submission.formData?.equity || {};
    const totalAssets = assets.totalAssets || 0;
    const totalLiabilities = liabilities.totalLiabilities || 0;
    const totalEquity = equity.totalEquity || 0;
    let y = doc.y;
    doc.fontSize(11).font('Helvetica-Bold');
    doc.text('ASSETS', 40, y);
    y += 20;
    doc.fontSize(10).font('Helvetica');
    doc.text('Current Assets:', 60, y);
    y += 15;
    doc.text(`Cash: $${(assets.cash || 0).toLocaleString()}`, 80, y);
    y += 15;
    doc.text(`Accounts Receivable: $${(assets.accountsReceivable || 0).toLocaleString()}`, 80, y);
    y += 15;
    doc.text(`Equipment: $${(assets.equipment || 0).toLocaleString()}`, 80, y);
    y += 20;
    doc.font('Helvetica-Bold');
    doc.text(`Total Assets: $${totalAssets.toLocaleString()}`, 40, y);
    y += 30;
    doc.text('LIABILITIES', 40, y);
    y += 20;
    doc.font('Helvetica');
    doc.text('Current Liabilities:', 60, y);
    y += 15;
    doc.text(`Accounts Payable: $${(liabilities.accountsPayable || 0).toLocaleString()}`, 80, y);
    y += 15;
    doc.text(`Short-term Debt: $${(liabilities.shortTermDebt || 0).toLocaleString()}`, 80, y);
    y += 15;
    doc.text(`Long-term Debt: $${(liabilities.longTermDebt || 0).toLocaleString()}`, 80, y);
    y += 20;
    doc.font('Helvetica-Bold');
    doc.text(`Total Liabilities: $${totalLiabilities.toLocaleString()}`, 40, y);
    y += 30;
    doc.text('EQUITY', 40, y);
    y += 20;
    doc.font('Helvetica');
    doc.text(`Owner Capital: $${(equity.ownerCapital || 0).toLocaleString()}`, 60, y);
    y += 15;
    doc.text(`Retained Earnings: $${(equity.retainedEarnings || 0).toLocaleString()}`, 60, y);
    y += 20;
    doc.font('Helvetica-Bold');
    doc.text(`Total Equity: $${totalEquity.toLocaleString()}`, 40, y);
    y += 20;
    doc.text(`Total Liabilities + Equity: $${(totalLiabilities + totalEquity).toLocaleString()}`, 40, y);
    doc.end();
    return new Promise((resolve) => {
        stream.on('finish', () => resolve(`${getReportBaseUrl()}/reports/${filename}`));
    });
}
const dummyClients = [
    'john.smith@company.com',
    'sarah.johnson@company.com',
    'michael.chen@company.com',
    'emily.davis@company.com',
    'david.wilson@company.com',
    'jessica.brown@company.com',
    'robert.martinez@company.com',
    'lisa.anderson@company.com',
    'james.taylor@company.com',
    'jennifer.garcia@company.com',
];
const generateFormData = (baseIncome) => ({
    taxStatus: {
        filingStatus: 'Single',
        businessStructure: 'LLC',
        taxYear: 2025,
    },
    businessInfo: {
        businessName: `Business ${Math.floor(Math.random() * 1000)}`,
        businessType: 'Consulting',
        yearStarted: 2020,
    },
    ownership: {
        ownerPercentage: 100,
        numberOfOwners: 1,
    },
    assets: {
        cash: Math.floor(baseIncome * 0.2),
        accountsReceivable: Math.floor(baseIncome * 0.15),
        equipment: Math.floor(baseIncome * 0.3),
        totalAssets: Math.floor(baseIncome * 0.65),
    },
    liabilities: {
        accountsPayable: Math.floor(baseIncome * 0.1),
        shortTermDebt: Math.floor(baseIncome * 0.05),
        longTermDebt: Math.floor(baseIncome * 0.15),
        totalLiabilities: Math.floor(baseIncome * 0.3),
    },
    equity: {
        ownerCapital: Math.floor(baseIncome * 0.35),
        retainedEarnings: Math.floor(baseIncome * 0.25),
        totalEquity: Math.floor(baseIncome * 0.6),
    },
    profitAndLoss: {
        revenue: baseIncome,
        costOfGoodsSold: Math.floor(baseIncome * 0.3),
        grossProfit: Math.floor(baseIncome * 0.7),
        operatingExpenses: Math.floor(baseIncome * 0.35),
        netIncome: Math.floor(baseIncome * 0.35),
    },
});
async function main() {
    console.log('Starting seed...');
    // Clear existing submissions
    await prisma.intakeSubmission.deleteMany({});
    console.log('Cleared existing submissions');
    // Get or create client users
    const clients = [];
    for (const email of dummyClients) {
        let user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            const passwordHash = await bcrypt.hash('Password123!', 10);
            user = await prisma.user.create({
                data: {
                    email,
                    passwordHash,
                    role: 'CLIENT',
                },
            });
            console.log(`Created client user: ${email}`);
        }
        clients.push(user);
    }
    // Create 10 dummy submissions with varied income levels
    const incomeRanges = [45000, 62000, 78500, 95000, 125000, 150000, 175000, 210000, 250000, 320000];
    for (let i = 0; i < clients.length; i++) {
        const daysAgo = Math.floor(Math.random() * 90) + 1; // Random submission date in last 90 days
        const submittedAt = new Date();
        submittedAt.setDate(submittedAt.getDate() - daysAgo);
        const submission = await prisma.intakeSubmission.create({
            data: {
                clientId: clients[i].id,
                status: 'SUBMITTED',
                formData: generateFormData(incomeRanges[i]),
                submittedAt,
                createdAt: new Date(submittedAt.getTime() - 24 * 60 * 60 * 1000),
            },
        });
        // Fetch the full submission with client details
        const fullSubmission = await prisma.intakeSubmission.findUnique({
            where: { id: submission.id },
            include: { client: { select: { email: true } } },
        });
        if (fullSubmission) {
            // Generate all 3 PDFs
            const pdfTrialBalance = await generateTrialBalanceReport(fullSubmission);
            const pdfProfitLoss = await generateProfitAndLossReport(fullSubmission);
            const pdfBalanceSheet = await generateBalanceSheetReport(fullSubmission);
            // Update submission with PDF paths
            await prisma.intakeSubmission.update({
                where: { id: submission.id },
                data: {
                    pdfTrialBalance,
                    pdfProfitLoss,
                    pdfBalanceSheet,
                },
            });
        }
        console.log(`Created submission ${i + 1}/10 for ${clients[i].email} with net income: $${Math.floor(incomeRanges[i] * 0.35).toLocaleString()}`);
    }
    console.log('\n✅ Seed completed successfully!');
    console.log(`Total submissions created: 10`);
    await prisma.$disconnect();
}
main().catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
});
