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

function generatePdfReport(submission: any) {
  const filename = `${submission.id}.pdf`;
  const filePath = path.join(reportsDir, filename);
  const stream = fs.createWriteStream(filePath);
  const doc = new PDFDocument({ margin: 40 });

  doc.pipe(stream);
  doc.fontSize(20).text('Financial Intake Submission', { underline: true });
  doc.moveDown();
  doc.fontSize(12).fillColor('#1f2937');

  doc.text(`Client: ${submission.client.email}`);
  doc.text(`Status: ${submission.status}`);
  doc.text(`Submitted: ${submission.submittedAt?.toISOString() ?? 'n/a'}`);
  doc.moveDown();

  doc.fontSize(14).text('Form Data', { underline: true });
  doc.moveDown(0.5);

  const formData = submission.formData || {};
  const writeSection = (title: string, values: Record<string, unknown>) => {
    doc.fontSize(12).fillColor('#111827').text(title);
    Object.entries(values).forEach(([key, value]) => {
      doc.fontSize(11).fillColor('#374151').text(`${key.replace(/([A-Z])/g, ' $1')}: ${value ?? ''}`);
    });
    doc.moveDown();
  };

  writeSection('Tax Status', formData.taxStatus || {});
  writeSection('Business Info', formData.businessInfo || {});
  writeSection('Ownership', formData.ownership || {});
  writeSection('Assets', formData.assets || {});
  writeSection('Liabilities', formData.liabilities || {});
  writeSection('Equity', formData.equity || {});
  writeSection('Profit & Loss', formData.profitAndLoss || {});

  if (submission.signatureData) {
    doc.addPage();
    doc.fontSize(14).text('Signature', { underline: true });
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
      const pdfPath = generatePdfReport(populated);
      await prisma.intakeSubmission.update({
        where: { id: submission.id },
        data: { pdfPath },
      });
      return res.status(201).json({ ...submission, pdfPath });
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
