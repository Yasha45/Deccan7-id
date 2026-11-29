#!/usr/bin/env node
// Local preview of ./public (clean URLs, 404 page). Not for production: nginx serves the real site.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('..', import.meta.url)), 'public');
const port = Number(process.env.PORT || 8080);
// Same security headers as production (deploy/security-headers.conf) so CSP problems show up locally.
const sec = {};
try {
  for (const m of (await readFile(join(root, '..', 'deploy', 'security-headers.conf'), 'utf8')).matchAll(/^add_header\s+(\S+)\s+"(.*)"\s+always;/gm)) sec[m[1]] = m[2];
} catch {}
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain' };

http.createServer(async (req, res) => {
  let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(root, p);
  try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); await stat(file); }
  catch { res.writeHead(404, { ...sec, 'Content-Type': types['.html'] }); return res.end(await readFile(join(root, '404.html'))); }
  res.writeHead(200, { ...sec, 'Content-Type': types[extname(file)] || 'application/octet-stream' });
  res.end(await readFile(file));
}).listen(port, () => console.log(`Preview: http://localhost:${port}`));
