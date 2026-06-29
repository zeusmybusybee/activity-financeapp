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

function createToken(userId: string, role: string) {
  return jwt.sign({ userId, role }, jwtSecret, { expiresIn: '8h' });
}

function authMiddleware(req: express.Request, res: express.Response, next: express.NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization required.' });
  }

  const token = header.replace('Bearer ', '');
  try {
    const payload = jwt.verify(token, jwtSecret) as { userId: string; role: string };
    (req as any).user = payload;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid token.' });
  }
}

function adminOnly(req: express.Request, res: express.Response, next: express.NextFunction) {
  const user = (req as any).user as { role: string };
  if (!user || user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Admin access required.' });
  }
  next();
}

function getReportBaseUrl() {
  return process.env.REPORTS_BASE_URL || 'http://localhost:4000';
}

function generateTrialBalanceReport(submission: any) {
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
  const colWidth = 150;
  const colDebitCredit = 90;

  doc.fontSize(10).font('Helvetica-Bold');
  doc.text('Account', 40, tableTop);
  doc.text('Debit', 190, tableTop, { width: colDebitCredit, align: 'right' });
  doc.text('Credit', 280, tableTop, { width: colDebitCredit, align: 'right' });

  doc.moveTo(40, tableTop + 15).lineTo(370, tableTop + 15).stroke();

  doc.font('Helvetica');
  let y = tableTop + 25;
  let totalDebit = 0, totalCredit = 0;

  accounts.forEach((account) => {
    doc.fontSize(9).text(account.name, 40, y);
    doc.text(account.debit > 0 ? `$${account.debit.toLocaleString()}` : '', 190, y, { width: colDebitCredit, align: 'right' });
    doc.text(account.credit > 0 ? `$${account.credit.toLocaleString()}` : '', 280, y, { width: colDebitCredit, align: 'right' });
    totalDebit += account.debit;
    totalCredit += account.credit;
    y += 20;
  });

  doc.moveTo(40, y).lineTo(370, y).stroke();
  doc.fontSize(10).font('Helvetica-Bold');
  doc.text('TOTALS', 40, y + 10);
  doc.text(`$${totalDebit.toLocaleString()}`, 190, y + 10, { width: colDebitCredit, align: 'right' });
  doc.text(`$${totalCredit.toLocaleString()}`, 280, y + 10, { width: colDebitCredit, align: 'right' });
  doc.moveTo(40, y + 25).lineTo(370, y + 25).stroke();

  if (submission.signatureData) {
    doc.addPage();
    doc.fontSize(14).text('Signature', { underline: true });
    doc.moveDown();
    const signatureBuffer = Buffer.from(submission.signatureData.split(',')[1], 'base64');
    doc.image(signatureBuffer, { fit: [450, 200], align: 'center' });
  }

  doc.end();
  return `${getReportBaseUrl()}/reports/${filename}`;
}

function generateProfitAndLossReport(submission: any) {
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

  if (submission.signatureData) {
    doc.addPage();
    doc.fontSize(14).text('Signature', { underline: true });
    doc.moveDown();
    const signatureBuffer = Buffer.from(submission.signatureData.split(',')[1], 'base64');
    doc.image(signatureBuffer, { fit: [450, 200], align: 'center' });
  }

  doc.end();
  return `${getReportBaseUrl()}/reports/${filename}`;
}

function generateBalanceSheetReport(submission: any) {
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

  if (submission.signatureData) {
    doc.addPage();
    doc.fontSize(14).text('Signature', { underline: true });
    doc.moveDown();
    const signatureBuffer = Buffer.from(submission.signatureData.split(',')[1], 'base64');
    doc.image(signatureBuffer, { fit: [450, 200], align: 'center' });
  }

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
}

app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };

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
  const { email, password, role } = req.body as { email?: string; password?: string; role?: string };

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
  const user = (req as any).user as { userId: string; role: string };
  const { formData, signatureData, status } = req.body as {
    formData?: unknown;
    signatureData?: string;
    status?: string;
  };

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
      
      await prisma.intakeSubmission.update({
        where: { id: submission.id },
        data: { 
          pdfTrialBalance,
          pdfProfitLoss,
          pdfBalanceSheet,
        },
      });
      return res.status(201).json({ 
        ...submission, 
        pdfTrialBalance,
        pdfProfitLoss,
        pdfBalanceSheet,
      });
    }
  }

  res.status(201).json(submission);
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
