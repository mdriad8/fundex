/**
 * Local check of the production build with Vercel's routing rules from vercel.json:
 * cleanUrls (/hackathon -> hackathon.html), trailingSlash: false (308 to the slashless URL), the permanent redirects,
 * and dist/404.html with status 404 for anything else. Usage: node scripts/serve-dist.mjs [port]
 * Not used in production; Vercel applies vercel.json itself.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist');
const config = JSON.parse(await readFile(resolve(fileURLToPath(new URL('.', import.meta.url)), '..', 'vercel.json'), 'utf8'));
const port = Number(process.argv[2] ?? 4321);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.woff2': 'font/woff2' };

async function file(p) {
  const full = normalize(join(dist, p));
  if (!full.startsWith(dist)) return null;
  try {
    return (await stat(full)).isFile() ? full : null;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let path = decodeURIComponent(url.pathname);
  const send = async (full, status = 200) => {
    res.writeHead(status, { 'content-type': types[extname(full)] ?? 'application/octet-stream' });
    res.end(await readFile(full));
  };
  if (path.length > 1 && path.endsWith('/')) {
    res.writeHead(308, { location: path.replace(/\/+$/, '') + url.search });
    return res.end();
  }
  const redirect = config.redirects.find((r) => !r.has && r.source === path);
  if (redirect) {
    res.writeHead(redirect.permanent ? 308 : 307, { location: redirect.destination });
    return res.end();
  }
  if (path.endsWith('.html')) {
    res.writeHead(308, { location: path.replace(/(index)?\.html$/, '') || '/' });
    return res.end();
  }
  const hit = (await file(path)) ?? (await file(path === '/' ? 'index.html' : `${path}.html`));
  if (hit) return send(hit);
  return send(join(dist, '404.html'), 404);
}).listen(port, () => console.log(`dist on http://localhost:${port}`));
