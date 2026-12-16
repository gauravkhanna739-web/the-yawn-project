import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, '.runtime-data');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'subscribers.json');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || 'info@theyawnseries.com';

interface SubscriberRecord {
  id: string;
  name: string;
  email: string;
  interest: string;
  consentAccepted: boolean;
  consentTimestamp: string;
  createdAt: string;
}

interface EnquiryRecord {
  id: string;
  type: 'general' | 'corporate';
  payload: Record<string, string>;
  emailDispatched: boolean;
  createdAt: string;
}

const VALID_ENQUIRY_CATEGORIES = new Set([
  'Book Enquiry',
  'Corporate Training',
  'Research & Collaboration',
  'Media & Speaking',
  'General Enquiry',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,24}$/;

// Simple serialized queue to prevent concurrent write corruption
let writeQueue: Promise<void> = Promise.resolve();
function enqueueWrite(task: () => Promise<void>): Promise<void> {
  const next = writeQueue.then(task, task);
  writeQueue = next.catch(() => {});
  return next;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonArray<T>(filePath: string): T[] {
  ensureDataDir();
  if (!fs.existsSync(filePath)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeJsonAtomic<T>(filePath: string, data: T[]): void {
  ensureDataDir();
  const tmpFile = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpFile, filePath);
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function cleanMultilineText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Sliding-window rate limiter per IP (max 12 submissions per 10 minutes)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 12;

function rateLimitSubmissions(req: Request, res: Response, next: NextFunction): void {
  const forwarded = req.headers['x-forwarded-for'];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0]) || req.ip || 'unknown';
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);

  if (timestamps.length >= RATE_MAX_REQUESTS) {
    res.status(429).json({
      ok: false,
      message: 'Too many requests from this network. Please wait a few minutes or connect directly via WhatsApp.',
    });
    return;
  }

  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  next();
}

async function sendNotificationEmail(subject: string, lines: Array<[string, string]>): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true';
  const from = process.env.SMTP_FROM || `THE YAWN SERIES <${RECIPIENT_EMAIL}>`;

  if (!host || !user || !pass) {
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const textBody = lines.map(([k, v]) => `${k}: ${v}`).join('\n');
    const htmlRows = lines
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 12px;border-bottom:1px solid #edeae5;font-weight:600;color:#111820;vertical-align:top;width:180px;">${escapeHtml(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #edeae5;color:#2c353d;white-space:pre-wrap;">${escapeHtml(v)}</td></tr>`,
      )
      .join('');

    await transporter.sendMail({
      from,
      to: RECIPIENT_EMAIL,
      subject,
      text: textBody,
      html: `
        <div style="font-family:Arial,sans-serif;background:#faf9f6;padding:24px;">
          <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #edeae5;">
            <div style="background:#07151d;padding:20px 24px;border-bottom:3px solid #f04b0a;">
              <p style="margin:0;color:#ff650d;font-size:11px;letter-spacing:2px;text-transform:uppercase;">THE YAWN SERIES</p>
              <h2 style="margin:6px 0 0;color:#ffffff;font-size:18px;font-weight:600;">${escapeHtml(subject)}</h2>
            </div>
            <table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>
          </div>
        </div>
      `,
    });
    return true;
  } catch (err) {
    console.error('[Email Dispatch Error]', err instanceof Error ? err.message : 'Unknown error');
    return false;
  }
}

async function createApp(): Promise<express.Application> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Pre-launch / Series Notification Subscription
  app.post('/api/newsletter', rateLimitSubmissions, async (req, res) => {
    const body = req.body as Record<string, unknown>;

    // Honeypot check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.json({ ok: true, status: 'subscribed', message: 'Thank you for registering your interest.' });
      return;
    }

    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 180).toLowerCase();
    const interest = cleanText(body.interest, 120) || 'Book 01 — THE YAWN';
    const consentAccepted = body.consent === true;

    if (!name || name.length < 2) {
      res.status(400).json({ ok: false, message: 'Please enter your full name.' });
      return;
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      res.status(400).json({ ok: false, message: 'Please provide a valid email address.' });
      return;
    }
    if (!consentAccepted) {
      res.status(400).json({ ok: false, message: 'Please confirm your privacy consent to receive updates.' });
      return;
    }

    let duplicate = false;
    await enqueueWrite(async () => {
      const existing = readJsonArray<SubscriberRecord>(SUBSCRIBERS_FILE);
      if (existing.some((item) => item.email === email)) {
        duplicate = true;
        return;
      }
      const now = new Date().toISOString();
      const record: SubscriberRecord = {
        id: crypto.randomUUID(),
        name,
        email,
        interest,
        consentAccepted: true,
        consentTimestamp: now,
        createdAt: now,
      };
      existing.push(record);
      writeJsonAtomic(SUBSCRIBERS_FILE, existing);
    });

    if (duplicate) {
      res.json({
        ok: true,
        status: 'already_subscribed',
        message: 'This email address is already registered for THE YAWN SERIES updates.',
      });
      return;
    }

    await sendNotificationEmail('New Pre-Launch Notification Subscriber', [
      ['Name', name],
      ['Email', email],
      ['Series Interest', interest],
      ['Consent Recorded', new Date().toISOString()],
    ]);

    res.status(201).json({
      ok: true,
      status: 'subscribed',
      message: 'Thank you. You are registered to receive launch updates and announcements from THE YAWN SERIES.',
    });
  });

  // Corporate Training Enquiry
  app.post('/api/corporate-enquiry', rateLimitSubmissions, async (req, res) => {
    const body = req.body as Record<string, unknown>;

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.json({ ok: true, message: 'Your corporate training enquiry has been received.' });
      return;
    }

    const fullName = cleanText(body.fullName, 120);
    const organisation = cleanText(body.organisation, 160);
    const designation = cleanText(body.designation, 120);
    const businessEmail = cleanText(body.businessEmail, 180).toLowerCase();
    const contactNumber = cleanText(body.contactNumber, 32);
    const industry = cleanText(body.industry, 120);
    const employeeCount = cleanText(body.employeeCount, 60);
    const trainingRequirements = cleanText(body.trainingRequirements, 240);
    const message = cleanMultilineText(body.message, 2500);

    if (!fullName || fullName.length < 2) {
      res.status(400).json({ ok: false, message: 'Please provide your full name.' });
      return;
    }
    if (!organisation) {
      res.status(400).json({ ok: false, message: 'Please provide your company or organisation name.' });
      return;
    }
    if (!designation) {
      res.status(400).json({ ok: false, message: 'Please provide your designation or role.' });
      return;
    }
    if (!businessEmail || !EMAIL_REGEX.test(businessEmail)) {
      res.status(400).json({ ok: false, message: 'Please provide a valid business email address.' });
      return;
    }
    if (!contactNumber || !PHONE_REGEX.test(contactNumber)) {
      res.status(400).json({ ok: false, message: 'Please provide a valid contact phone number.' });
      return;
    }
    if (!industry) {
      res.status(400).json({ ok: false, message: 'Please select or enter your industry.' });
      return;
    }
    if (!trainingRequirements) {
      res.status(400).json({ ok: false, message: 'Please specify your training focus or requirements.' });
      return;
    }
    if (!message || message.length < 10) {
      res.status(400).json({ ok: false, message: 'Please share a brief overview in your message (at least 10 characters).' });
      return;
    }

    const emailDispatched = await sendNotificationEmail(
      `Corporate Training Enquiry — ${organisation}`,
      [
        ['Full Name', fullName],
        ['Company / Organisation', organisation],
        ['Designation', designation],
        ['Business Email', businessEmail],
        ['Contact Number', contactNumber],
        ['Industry', industry],
        ['Number of Employees', employeeCount || 'Not specified'],
        ['Training Requirements', trainingRequirements],
        ['Message', message],
        ['Submitted At', new Date().toISOString()],
      ],
    );

    await enqueueWrite(async () => {
      const existing = readJsonArray<EnquiryRecord>(ENQUIRIES_FILE);
      existing.push({
        id: crypto.randomUUID(),
        type: 'corporate',
        payload: {
          fullName,
          organisation,
          designation,
          businessEmail,
          contactNumber,
          industry,
          employeeCount,
          trainingRequirements,
          message,
        },
        emailDispatched,
        createdAt: new Date().toISOString(),
      });
      writeJsonAtomic(ENQUIRIES_FILE, existing);
    });

    res.status(201).json({
      ok: true,
      message: 'Your corporate training discussion request has been received by THE YAWN SERIES team.',
    });
  });

  // General Contact Enquiry
  app.post('/api/contact', rateLimitSubmissions, async (req, res) => {
    const body = req.body as Record<string, unknown>;

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.json({ ok: true, message: 'Your enquiry has been sent.' });
      return;
    }

    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 180).toLowerCase();
    const phone = cleanText(body.phone, 32);
    const subject = cleanText(body.subject, 160);
    const enquiryType = cleanText(body.enquiryType, 80);
    const message = cleanMultilineText(body.message, 2500);

    if (!name || name.length < 2) {
      res.status(400).json({ ok: false, message: 'Please enter your name.' });
      return;
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      res.status(400).json({ ok: false, message: 'Please enter a valid email address.' });
      return;
    }
    if (phone && !PHONE_REGEX.test(phone)) {
      res.status(400).json({ ok: false, message: 'Please enter a valid phone number.' });
      return;
    }
    if (!subject || subject.length < 3) {
      res.status(400).json({ ok: false, message: 'Please enter an enquiry subject.' });
      return;
    }
    if (!VALID_ENQUIRY_CATEGORIES.has(enquiryType)) {
      res.status(400).json({ ok: false, message: 'Please choose a valid enquiry category.' });
      return;
    }
    if (!message || message.length < 10) {
      res.status(400).json({ ok: false, message: 'Please enter a message of at least 10 characters.' });
      return;
    }

    const emailDispatched = await sendNotificationEmail(
      `[${enquiryType}] ${subject}`,
      [
        ['Name', name],
        ['Email', email],
        ['Phone', phone || 'Not provided'],
        ['Enquiry Type', enquiryType],
        ['Subject', subject],
        ['Message', message],
        ['Submitted At', new Date().toISOString()],
      ],
    );

    await enqueueWrite(async () => {
      const existing = readJsonArray<EnquiryRecord>(ENQUIRIES_FILE);
      existing.push({
        id: crypto.randomUUID(),
        type: 'general',
        payload: { name, email, phone, subject, enquiryType, message },
        emailDispatched,
        createdAt: new Date().toISOString(),
      });
      writeJsonAtomic(ENQUIRIES_FILE, existing);
    });

    res.status(201).json({
      ok: true,
      message: 'Thank you for reaching out. Your enquiry has been sent to info@theyawnseries.com.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        index: false,
      }),
    );
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  return app;
}

createApp()
  .then((app) => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`THE YAWN SERIES server running on http://0.0.0.0:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
