import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import compression from 'compression';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import nodemailer, { type Transporter } from 'nodemailer';
import { JOB_OPENINGS } from './server/jobs';

/* -------------------------------------------------------------------------- */
/*                                   Config                                   */
/* -------------------------------------------------------------------------- */

const PORT = Number(process.env.PORT) || 3000;
// Production unless explicitly running `npm run dev` — so a host that doesn't set NODE_ENV still serves the built site.
const IS_PROD = process.env.NODE_ENV !== 'development';
const ROOT_DIR = path.resolve(process.cwd());
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

// Store submissions OUTSIDE the deployed app folder in production (set DATA_DIR in hPanel),
// so redeploys from Git never wipe enquiries or uploaded resumes.
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT_DIR, 'data'));
const RESUMES_DIR = path.resolve(DATA_DIR, 'resumes');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');
const APPLICATIONS_FILE = path.resolve(DATA_DIR, 'applications.json');

fs.mkdirSync(RESUMES_DIR, { recursive: true });

const MAIL_TO = process.env.MAIL_TO || '';
const MAIL_FROM = process.env.MAIL_FROM || process.env.SMTP_USER || '';

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B-\u001F\u007F<>]/g, ' ').trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s+\-()]/g, '');
  return /^\d{8,15}$/.test(digits);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function assertInDataDir(filePath: string): string {
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

async function readJsonArray<T>(filePath: string): Promise<T[]> {
  const resolved = assertInDataDir(filePath);
  try {
    const parsed = JSON.parse(await fsp.readFile(resolved, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Serialise writes so two simultaneous submissions can't overwrite each other,
// and write via temp file + rename so a crash never leaves a half-written JSON file.
let writeQueue: Promise<unknown> = Promise.resolve();
function appendJsonRecord<T>(filePath: string, record: T): Promise<void> {
  const task = writeQueue.then(async () => {
    const resolved = assertInDataDir(filePath);
    const existing = await readJsonArray<T>(resolved);
    existing.unshift(record);
    const tmp = `${resolved}.${process.pid}.tmp`;
    await fsp.writeFile(tmp, JSON.stringify(existing, null, 2), 'utf8');
    await fsp.rename(tmp, resolved);
  });
  writeQueue = task.catch(() => undefined);
  return task;
}

function newReference(prefix: string): string {
  return `${prefix}-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

/* -------------------------------------------------------------------------- */
/*                               Notifications                                */
/* -------------------------------------------------------------------------- */

let mailer: Transporter | null = null;
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && MAIL_TO) {
  const port = Number(process.env.SMTP_PORT) || 465;
  mailer = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  mailer.verify().then(
    () => console.log('[mail] SMTP connection verified'),
    (err) => console.error('[mail] SMTP verification failed:', err instanceof Error ? err.message : err),
  );
} else {
  console.warn('[mail] SMTP not configured — submissions will only be saved to disk.');
}

function recordToHtmlTable(title: string, rows: Record<string, unknown>): string {
  const body = Object.entries(rows)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600">${escapeHtml(
          k,
        )}</td><td style="padding:6px 12px;border:1px solid #e2e8f0;white-space:pre-wrap">${escapeHtml(
          String(v ?? ''),
        )}</td></tr>`,
    )
    .join('');
  return `<div style="font-family:Arial,sans-serif;color:#172B45"><h2 style="color:#092B5B">${escapeHtml(
    title,
  )}</h2><table style="border-collapse:collapse;font-size:14px">${body}</table></div>`;
}

async function sendNotification(options: {
  subject: string;
  title: string;
  record: Record<string, unknown>;
  replyTo?: string;
  attachment?: { filename: string; path: string };
}): Promise<void> {
  if (!mailer) return;
  try {
    await mailer.sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: options.replyTo,
      subject: options.subject,
      text: Object.entries(options.record)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n'),
      html: recordToHtmlTable(options.title, options.record),
      attachments: options.attachment ? [options.attachment] : undefined,
    });
  } catch (err) {
    console.error('[mail] Failed to send notification:', err instanceof Error ? err.message : err);
  }
}

async function forwardWebhook(payload: Record<string, unknown>): Promise<void> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhookUrl) return;
  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
    await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    });
  } catch (err) {
    console.error('[webhook] Forwarding failed:', err instanceof Error ? err.message : err);
  }
}

/** Fire-and-forget: the visitor gets their confirmation without waiting on SMTP/webhooks. */
function notifyInBackground(...tasks: Promise<void>[]): void {
  Promise.allSettled(tasks).catch(() => undefined);
}

/* -------------------------------------------------------------------------- */
/*                                Resume upload                               */
/* -------------------------------------------------------------------------- */

const allowedExtensions = new Set(['.pdf', '.doc', '.docx']);
const allowedMimeTypes = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream',
]);

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, RESUMES_DIR),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const safeExt = allowedExtensions.has(ext) ? ext : '.pdf';
      cb(null, `resume_${Date.now()}_${crypto.randomUUID()}${safeExt}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 20 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedExtensions.has(ext) || !allowedMimeTypes.has(file.mimetype)) {
      cb(new Error('Only PDF, DOC, and DOCX resume files under 5 MB are accepted.'));
      return;
    }
    cb(null, true);
  },
});

/** Checks the file's first bytes really are a PDF / DOC / DOCX, not just renamed. */
async function hasValidResumeSignature(filePath: string): Promise<boolean> {
  const handle = await fsp.open(filePath, 'r');
  try {
    const buf = Buffer.alloc(8);
    await handle.read(buf, 0, 8, 0);
    const isPdf = buf.subarray(0, 4).toString('latin1') === '%PDF';
    const isZip = buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04; // DOCX
    const isOle = buf.equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])); // DOC
    return isPdf || isZip || isOle;
  } finally {
    await handle.close();
  }
}

async function removeUpload(file?: Express.Multer.File): Promise<void> {
  if (!file) return;
  const uploadedPath = path.resolve(RESUMES_DIR, file.filename);
  if (uploadedPath.startsWith(RESUMES_DIR + path.sep)) {
    await fsp.rm(uploadedPath, { force: true });
  }
}

/* -------------------------------------------------------------------------- */
/*                                   Server                                   */
/* -------------------------------------------------------------------------- */

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  // Hostinger (and most hosts) sit behind a reverse proxy; needed for correct client IPs in rate limiting.
  app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 1));

  app.use(
    helmet({
      contentSecurityPolicy: IS_PROD
        ? {
            directives: {
              defaultSrc: ["'self'"],
              scriptSrc: ["'self'"],
              styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
              fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
              imgSrc: ["'self'", 'data:', 'blob:'],
              connectSrc: ["'self'"],
              frameAncestors: ["'self'"],
              formAction: ["'self'"],
              objectSrc: ["'none'"],
              upgradeInsecureRequests: [],
            },
          }
        : false,
      crossOriginEmbedderPolicy: false,
    }),
  );
  app.use(compression());

  // Optional: redirect www → apex (or vice versa) so search engines see one canonical host.
  const canonicalHost = process.env.CANONICAL_HOST;
  if (IS_PROD && canonicalHost) {
    app.use((req, res, next) => {
      if (req.hostname && req.hostname !== canonicalHost && req.hostname === `www.${canonicalHost}`) {
        res.redirect(301, `https://${canonicalHost}${req.originalUrl}`);
        return;
      }
      next();
    });
  }

  const api = express.Router();
  api.use(express.json({ limit: '100kb' }));
  api.use(express.urlencoded({ extended: true, limit: '100kb' }));

  const formLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20, // per IP across both forms, per 15 minutes
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message: 'Too many submissions. Please try again in a few minutes.' },
  });

  api.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'captrion-corporation-web', mail: Boolean(mailer) });
  });

  api.get('/jobs', (req, res) => {
    const department = sanitizeText(req.query.department, 80);
    const filtered =
      department && department !== 'All'
        ? JOB_OPENINGS.filter((job) => job.department === department)
        : JOB_OPENINGS;
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ jobs: filtered });
  });

  api.post('/enquiries', formLimiter, async (req, res) => {
    const fullName = sanitizeText(req.body?.fullName, 120);
    const companyName = sanitizeText(req.body?.companyName, 160);
    const businessEmail = sanitizeText(req.body?.businessEmail, 160);
    const contactNumber = sanitizeText(req.body?.contactNumber, 30);
    const industry = sanitizeText(req.body?.industry, 120);
    const requiredService = sanitizeText(req.body?.requiredService, 120);
    const resourceCount = sanitizeText(req.body?.resourceCount, 60);
    const location = sanitizeText(req.body?.location, 140);
    const message = sanitizeText(req.body?.message, 2000);
    const sourcePage = sanitizeText(req.body?.sourcePage, 120) || 'Website';

    const errors: Record<string, string> = {};
    if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
    if (!isValidEmail(businessEmail)) errors.businessEmail = 'Please enter a valid business email address.';
    if (!isValidPhone(contactNumber)) errors.contactNumber = 'Please enter a valid 8–15 digit phone number.';
    if (!requiredService) errors.requiredService = 'Please select a required service.';
    if (!location) errors.location = 'Please enter your deployment city or region.';

    if (Object.keys(errors).length > 0) {
      res.status(400).json({ success: false, message: 'Please review the highlighted fields.', errors });
      return;
    }

    const record = {
      referenceId: newReference('CAP'),
      fullName,
      companyName: companyName || 'Not specified',
      businessEmail,
      contactNumber,
      industry: industry || 'General / Cross-Industry',
      requiredService,
      resourceCount: resourceCount || 'To be discussed',
      location,
      message,
      sourcePage,
      submittedAt: new Date().toISOString(),
    };

    await appendJsonRecord(ENQUIRIES_FILE, record);
    notifyInBackground(
      sendNotification({
        subject: `New enquiry ${record.referenceId} — ${record.requiredService} (${record.fullName})`,
        title: 'New Client Enquiry',
        record,
        replyTo: businessEmail,
      }),
      forwardWebhook({ type: 'client_enquiry', ...record }),
    );

    res.status(201).json({
      success: true,
      referenceId: record.referenceId,
      submittedAt: record.submittedAt,
      message: 'Your workforce requirement has been logged with our client solutions desk.',
    });
  });

  api.post('/careers/apply', formLimiter, (req, res, next) => {
    upload.single('resume')(req, res, async (err) => {
      try {
        if (err) {
          res.status(400).json({
            success: false,
            message:
              err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE'
                ? 'Resume must be under 5 MB.'
                : err instanceof Error
                  ? err.message
                  : 'Invalid resume upload.',
          });
          return;
        }

        const fullName = sanitizeText(req.body?.fullName, 120);
        const email = sanitizeText(req.body?.email, 160);
        const phone = sanitizeText(req.body?.phone, 30);
        const city = sanitizeText(req.body?.city, 100);
        const roleApplied = sanitizeText(req.body?.roleApplied, 140);
        const experienceYears = sanitizeText(req.body?.experienceYears, 40);
        const currentCompany = sanitizeText(req.body?.currentCompany, 140);
        const noticePeriod = sanitizeText(req.body?.noticePeriod, 60);
        const coverNote = sanitizeText(req.body?.coverNote, 2000);

        const errors: Record<string, string> = {};
        if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
        if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
        if (!isValidPhone(phone)) errors.phone = 'Please enter a valid contact number.';
        if (!city) errors.city = 'Please enter your current city.';
        if (!roleApplied) errors.roleApplied = 'Please select or enter the position applied for.';
        if (!req.file) {
          errors.resume = 'Please upload your resume in PDF, DOC, or DOCX format.';
        } else if (!(await hasValidResumeSignature(req.file.path))) {
          errors.resume = 'The uploaded file does not appear to be a valid PDF, DOC, or DOCX document.';
        }

        if (Object.keys(errors).length > 0) {
          await removeUpload(req.file);
          res.status(400).json({
            success: false,
            message: 'Please complete all required application fields and attach your resume.',
            errors,
          });
          return;
        }

        const file = req.file!;
        const record = {
          applicationId: newReference('APP'),
          fullName,
          email,
          phone,
          city,
          roleApplied,
          experienceYears: experienceYears || 'Not specified',
          currentCompany: currentCompany || 'Not specified',
          noticePeriod: noticePeriod || 'Immediate / Negotiable',
          coverNote,
          originalFileName: sanitizeText(file.originalname, 180),
          storedFileName: file.filename,
          fileSizeBytes: file.size,
          submittedAt: new Date().toISOString(),
        };

        await appendJsonRecord(APPLICATIONS_FILE, record);
        notifyInBackground(
          sendNotification({
            subject: `New application ${record.applicationId} — ${record.roleApplied} (${record.fullName})`,
            title: 'New Career Application',
            record,
            replyTo: email,
            attachment: {
              filename: `${fullName.replace(/[^\w.-]+/g, '_')}${path.extname(file.filename)}`,
              path: file.path,
            },
          }),
          forwardWebhook({ type: 'career_application', ...record }),
        );

        res.status(201).json({
          success: true,
          applicationId: record.applicationId,
          submittedAt: record.submittedAt,
          resumeFileName: record.originalFileName,
          message: 'Application and resume received by Captrion HR.',
        });
      } catch (e) {
        await removeUpload(req.file).catch(() => undefined);
        next(e);
      }
    });
  });

  api.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Not found.' });
  });

  app.use('/api', api);

  if (!IS_PROD) {
    // Vite is only loaded in development so production doesn't need it at runtime.
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.use(vite.middlewares);
  } else {
    if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
      console.error('dist/index.html not found — run "npm run build" before starting in production.');
      process.exit(1);
    }

    // Vite fingerprints files in /assets, so they can be cached for a year.
    app.use(
      '/assets',
      express.static(path.join(DIST_DIR, 'assets'), { immutable: true, maxAge: '1y', fallthrough: false }),
    );
    app.use(
      express.static(DIST_DIR, {
        index: false,
        maxAge: '7d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
        },
      }),
    );
    // Single-page app fallback — but don't serve HTML for missing files like /foo.png.
    app.get('*', (req, res, next) => {
      if (path.extname(req.path)) {
        next();
        return;
      }
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
    console.error(`[error] ${req.method} ${req.originalUrl}:`, err);
    if (res.headersSent) return;
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again shortly.' });
  });

  const server = app.listen(PORT, () => {
    console.log(`Captrion Corporation server (${IS_PROD ? 'production' : 'development'}) on port ${PORT}`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 5000).unref();
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

process.on('unhandledRejection', (reason) => console.error('[unhandledRejection]', reason));

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
