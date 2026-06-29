import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 4000;
const jwtSecret = process.env.JWT_SECRET || 'dev-secret';
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.get('/health', (_req, res) => {
    res.json({ ok: true });
});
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
    const token = jwt.sign({ userId: user.id, role: user.role }, jwtSecret, { expiresIn: '8h' });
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
    const token = jwt.sign({ userId: user.id, role: user.role }, jwtSecret, { expiresIn: '8h' });
    return res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});
app.get('/submissions', async (_req, res) => {
    const submissions = await prisma.intakeSubmission.findMany({
        include: { client: { select: { email: true, role: true } } },
        orderBy: { createdAt: 'desc' },
    });
    res.json(submissions);
});
app.post('/submissions', async (req, res) => {
    const { clientId, formData, signatureData, status } = req.body;
    if (!clientId) {
        return res.status(400).json({ message: 'clientId is required.' });
    }
    const submission = await prisma.intakeSubmission.create({
        data: {
            clientId,
            formData: formData ?? {},
            signatureData,
            status: status ?? 'DRAFT',
        },
    });
    res.status(201).json(submission);
});
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
