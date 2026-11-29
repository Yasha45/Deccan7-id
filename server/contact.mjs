#!/usr/bin/env node
// Contact form service: receives the website form and emails the academy.
//   POST /api/contact  (application/x-www-form-urlencoded)  -> emails the academy, 303-redirects back.
// Runs on 127.0.0.1 behind nginx. Config via environment (see deploy/contact.env.example).
import http from 'node:http';
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import nodemailer from 'nodemailer';

const env = process.env;
const PORT = Number(env.PORT || 3001);
const HOST = env.HOST || '127.0.0.1';
const MAIL_TO = env.MAIL_TO;
const MAIL_FROM = env.MAIL_FROM || env.SMTP_USER;
const SITE_NAME = env.SITE_NAME || 'Deccan7 Sports Academy';
const LOG_FILE = env.LOG_FILE || './data/enquiries.jsonl';
const BACK = env.CONTACT_PAGE || '/contact-us/';
const MAX_BODY = 20 * 1024;
const RATE_LIMIT = 5; // submissions per IP per window
const RATE_WINDOW_MS = 10 * 60 * 1000;

const transport = env.SMTP_HOST
  ? nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT || 587),
      secure: env.SMTP_SECURE === 'true',
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    })
  : null;
if (!transport || !MAIL_TO) console.warn('WARNING: SMTP_HOST / MAIL_TO not set. Enquiries are logged but not emailed.');

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(k);
  return recent.length > RATE_LIMIT;
}

const clean = (v, max) => String(v ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
const cleanMultiline = (v, max) => String(v ?? '').replace(/\r\n/g, '\n').replace(/[^\S\n]+/g, ' ').trim().slice(0, max);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error('too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function done(req, res, status) {
  // Browsers get a redirect back to the form; fetch() callers (Accept: json) get JSON.
  if ((req.headers.accept || '').includes('application/json')) {
    res.writeHead(status === 'ok' ? 200 : 400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status }));
  }
  res.writeHead(303, { Location: `${BACK}?sent=${status}#form` });
  res.end();
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'GET' && url.pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('ok');
  }
  if (req.method !== 'POST' || url.pathname !== '/api/contact') {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Not found');
  }
  try {
    const ip = clean(req.headers['x-real-ip'] || req.socket.remoteAddress, 64);
    if (limited(ip)) { res.writeHead(429, { 'Content-Type': 'text/plain' }); return res.end('Too many requests'); }

    const f = new URLSearchParams(await readBody(req));
    if (f.get('website')) return done(req, res, 'ok'); // honeypot: pretend success

    const name = clean(f.get('name'), 100);
    const email = clean(f.get('email'), 120);
    const phone = clean(f.get('phone'), 30);
    const message = cleanMultiline(f.get('message'), 3000);
    if (!name || !EMAIL_RE.test(email)) return done(req, res, 'error');

    const record = { at: new Date().toISOString(), ip, name, email, phone, message };
    await mkdir(dirname(LOG_FILE), { recursive: true });
    await appendFile(LOG_FILE, JSON.stringify(record) + '\n'); // never lose a lead, even if SMTP is down

    if (transport && MAIL_TO) {
      await transport.sendMail({
        from: MAIL_FROM,
        to: MAIL_TO,
        replyTo: { name, address: email },
        subject: `[${SITE_NAME}] New enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}\n`,
      });
    }
    done(req, res, 'ok');
  } catch (err) {
    console.error('contact error:', err.message);
    done(req, res, 'error');
  }
});

server.listen(PORT, HOST, () => console.log(`contact service on http://${HOST}:${PORT}`));
