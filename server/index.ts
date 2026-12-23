import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { z } from 'zod';

const app = express();
const PORT = Number(process.env.PORT || 3001);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.jsonl');

app.use(express.json({ limit: '64kb' }));

const inquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z.string().trim().min(6, 'Please enter a valid phone number.').max(40),
  countryState: z.string().trim().min(2, 'Please enter your country or state.').max(120),
  inquiryCategory: z.enum([
    'Inheritance Claim',
    'Estate or Property Claim',
    'Beneficiary Rights',
    'Will-Related Matter',
    'Family Inheritance Dispute',
    'Other',
  ]),
  description: z
    .string()
    .trim()
    .min(15, 'Please provide at least a brief description of your situation (15+ characters).')
    .max(4000),
  preferredContact: z.enum(['Email', 'Phone']),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: 'You must consent to the Privacy Policy to submit an inquiry.' }),
  }),
  // Honeypot field for spam protection
  companyWebsite: z.string().max(0).optional().default(''),
});

// Basic in-memory rate limit: 5 requests per 15 minutes per IP
const rateBuckets = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

async function sendNotificationEmail(record: z.infer<typeof inquirySchema> & { referenceId: string }) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL || 'Info@patrickbrunolawfirm.com';

  if (!host || !user || !pass) {
    return { deliveredViaEmail: false };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || `"Patrick Bruno Law Firm Website" <${user}>`,
    to: recipient,
    replyTo: record.email,
    subject: `[New Inquiry ${record.referenceId}] ${record.inquiryCategory} — ${record.fullName}`,
    text: [
      `Reference ID: ${record.referenceId}`,
      `Full Name: ${record.fullName}`,
      `Email: ${record.email}`,
      `Phone: ${record.phone}`,
      `Country/State: ${record.countryState}`,
      `Nature of Inquiry: ${record.inquiryCategory}`,
      `Preferred Contact Method: ${record.preferredContact}`,
      '',
      'Brief Description:',
      record.description,
    ].join('\n'),
  });

  return { deliveredViaEmail: true };
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'patrick-bruno-law-firm-api' });
});

app.post('/api/contact', async (req, res) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many submissions from your connection. Please wait a few minutes or call our office directly.',
    });
  }

  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return res.status(400).json({
      ok: false,
      error: firstIssue?.message || 'Please check the form fields and try again.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
  }

  const referenceId = `PB-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  const entry = {
    referenceId,
    submittedAt: new Date().toISOString(),
    ...parsed.data,
  };

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.appendFile(INQUIRIES_FILE, `${JSON.stringify(entry)}\n`, 'utf8');

    let emailStatus = { deliveredViaEmail: false };
    try {
      emailStatus = await sendNotificationEmail(entry);
    } catch (emailErr) {
      console.error('Email notification failed after persistence:', emailErr);
    }

    return res.status(200).json({
      ok: true,
      referenceId,
      emailDelivered: emailStatus.deliveredViaEmail,
      message:
        'Your inquiry has been received by Patrick Bruno Law Firm. A member of our team will review your information and respond using your preferred contact method.',
    });
  } catch (err) {
    console.error('Failed to persist inquiry:', err);
    return res.status(500).json({
      ok: false,
      error:
        'We were unable to process your inquiry at this moment. Please call +1 (971) 482-6718 or email Info@patrickbrunolawfirm.com directly.',
    });
  }
});

// Serve production build if present
const distDir = path.resolve(process.cwd(), 'dist');
app.use(express.static(distDir));
app.get('/{*splat}', async (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  try {
    const indexHtml = path.join(distDir, 'index.html');
    await fs.access(indexHtml);
    return res.sendFile(indexHtml);
  } catch {
    return next();
  }
});

app.listen(PORT, () => {
  console.log(`Patrick Bruno Law Firm API server listening on http://localhost:${PORT}`);
});
