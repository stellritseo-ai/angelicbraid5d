import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true }));

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanStr(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function createTransporter() {
  const host = process.env.SMTP_HOST || 'smtppro.zoho.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = String(process.env.SMTP_SECURE ?? 'true').toLowerCase() === 'true';
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error('Missing SMTP_USER or SMTP_PASS in .env configuration.');
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

function buildEmailContent(formType, data) {
  const fullName =
    cleanStr(data.fullName) ||
    [cleanStr(data.firstName), cleanStr(data.lastName)].filter(Boolean).join(' ');
  const phone = cleanStr(data.phone);
  const altPhone = cleanStr(data.cell);
  const email = cleanStr(data.email);
  const address = cleanStr(data.address);
  const servicesName = cleanStr(data.servicesName);
  const price = cleanStr(data.price);
  const date = cleanStr(data.date);
  const time = cleanStr(data.time);
  const message = cleanStr(data.message);

  const formLabels = {
    booking: 'Service Booking Request',
    appointment: 'Appointment / Free Estimate Request',
    'home-contact': 'Home Page Inquiry',
    contact: 'Contact Page Message',
  };

  const label = formLabels[formType] || 'Website Form Submission';
  const subject = servicesName
    ? `${label}: ${servicesName} — Angelic Braids 5D`
    : `${label} from ${fullName || 'Website Visitor'} — Angelic Braids 5D`;

  const rows = [
    ['Form Source', label],
    ['Full Name', fullName],
    ['Phone', phone],
    ['Alternate Phone', altPhone],
    ['Email', email],
    ['Address', address],
    ['Selected Service', servicesName],
    ['Estimated Price', price],
    ['Preferred Date', date],
    ['Arrival Time', time],
  ].filter(([, val]) => Boolean(val));

  const tableRowsHtml = rows
    .map(
      ([key, val]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #f0e4ef;font-weight:600;color:#5c4a5d;width:36%;font-size:14px;">${escapeHtml(key)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #f0e4ef;color:#1e1620;font-size:14px;">${escapeHtml(val)}</td>
      </tr>`
    )
    .join('');

  const messageHtml = message
    ? `
      <div style="margin-top:20px;padding:16px 18px;background:#fdf7fb;border-left:4px solid #b30f91;border-radius:8px;">
        <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#b30f91;margin-bottom:6px;">Message / Notes</div>
        <div style="font-size:14px;line-height:1.65;color:#2b212c;white-space:pre-wrap;">${escapeHtml(message)}</div>
      </div>`
    : '';

  const html = `
  <!doctype html>
  <html>
    <body style="margin:0;padding:24px;background:#f7f1f6;font-family:Arial,Helvetica,sans-serif;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 28px rgba(24,10,22,0.1);border:1px solid #ecdce9;">
        <div style="background:linear-gradient(135deg,#8c0a72 0%,#b30f91 60%,#d81ca8 100%);padding:26px 28px;color:#ffffff;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#ffd2ee;margin-bottom:6px;">Angelic Braids 5D</div>
          <h1 style="margin:0;font-size:22px;line-height:1.25;font-weight:700;">${escapeHtml(label)}</h1>
        </div>
        <div style="padding:24px 28px;">
          <table style="width:100%;border-collapse:collapse;">
            ${tableRowsHtml}
          </table>
          ${messageHtml}
          <p style="margin:24px 0 0;font-size:12px;color:#8c7c8e;">
            Submitted from the Angelic Braids 5D website on ${new Date().toLocaleString('en-US', {
              timeZone: 'America/New_York',
              dateStyle: 'medium',
              timeStyle: 'short',
            })} EST.
          </p>
        </div>
      </div>
    </body>
  </html>`;

  const textLines = [
    `Angelic Braids 5D — ${label}`,
    '====================================',
    ...rows.map(([k, v]) => `${k}: ${v}`),
  ];
  if (message) {
    textLines.push('', 'Message / Notes:', message);
  }

  return {
    subject,
    html,
    text: textLines.join('\n'),
    replyTo: isValidEmail(email) ? email : undefined,
    fullName,
    phone,
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/send-email', async (req, res) => {
  try {
    const { formType = 'contact', ...fields } = req.body || {};
    const built = buildEmailContent(formType, fields);

    if (!built.fullName) {
      return res.status(400).json({ ok: false, message: 'Please enter your name.' });
    }
    if (!built.phone) {
      return res.status(400).json({ ok: false, message: 'Please enter your phone number.' });
    }

    const transporter = createTransporter();
    const fromName = process.env.MAIL_FROM_NAME || 'Angelic Braids 5D Website';
    const fromUser = process.env.SMTP_USER;
    const toAddress = process.env.MAIL_TO || fromUser;

    await transporter.sendMail({
      from: `"${fromName}" <${fromUser}>`,
      to: toAddress,
      replyTo: built.replyTo,
      subject: built.subject,
      text: built.text,
      html: built.html,
    });

    return res.json({
      ok: true,
      message: 'Thank you! Your request has been sent. We will get back to you shortly.',
    });
  } catch (error) {
    console.error('[Mail Error]', error?.message || error);
    return res.status(500).json({
      ok: false,
      message: 'Unable to send your request right now. Please try again or call (410) 598-6572.',
    });
  }
});

// Serve built React app in production
const distDir = path.resolve(__dirname, '../dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Angelic Braids 5D mail server listening on http://localhost:${PORT}`);
});
