/**
 * Prerender every registered route to static HTML and write sitemap.xml.
 *
 * Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx --outDir dist-ssr` (see package.json).
 * Output, served by Vercel with `cleanUrls`:
 *   dist/index.html             -> /
 *   dist/services.html          -> /services
 *   dist/hackathon.html         -> /hackathon
 *   dist/hackathon/register.html -> /hackathon/register
 *   dist/404.html               -> any unknown URL, with HTTP 404
 *   dist/sitemap.xml
 * The build fails if a page renders without a title, canonical or <h1>, so a broken page can't ship silently.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const dist = join(root, 'dist');
const server = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, routes, notFound, SITE } = server;

const template = await readFile(join(dist, 'index.html'), 'utf8');
const ROOT = '<div id="root"><!--app--></div>';
if (!template.includes('<!--seo-->') || !template.includes(ROOT)) {
  throw new Error('index.html is missing the <!--seo--> marker or <div id="root"><!--app--></div>');
}

/** `path` is stamped on #root so main.tsx hydrates only the route this HTML was rendered for (not the shared 404). */
function page(head, html, path) {
  const rootDiv = path ? `<div id="root" data-path="${path}">${html}</div>` : `<div id="root">${html}</div>`;
  return template.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head).replace(ROOT, rootDiv);
}

function fileFor(path) {
  return path === '/' ? join(dist, 'index.html') : join(dist, `${path.slice(1)}.html`);
}

const problems = [];
for (const route of routes) {
  const { html, head } = await render(route.path);
  const canonical = route.path === '/' ? `${SITE}/` : `${SITE}${route.path}`;
  if (!/<title[^>]*>[^<]+<\/title>/.test(head)) problems.push(`${route.path}: no <title>`);
  if (!head.includes(`href="${canonical}"`)) problems.push(`${route.path}: canonical is not ${canonical}`);
  if (route.index && !head.includes('application/ld+json')) problems.push(`${route.path}: no JSON-LD`);
  if (!/<h1[\s>]/.test(html)) problems.push(`${route.path}: no <h1> in the prerendered HTML`);
  const out = fileFor(route.path);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, page(head, html, route.path));
}

{
  const { html, head } = await render('/this-page-does-not-exist');
  await writeFile(join(dist, '404.html'), page(head, html));
  if (!head.includes('noindex')) problems.push('404: not noindex');
}

if (problems.length) {
  console.error(`Prerender checks failed:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

const urls = routes
  .filter((r) => r.index)
  .map((r) => `  <url><loc>${r.path === '/' ? `${SITE}/` : `${SITE}${r.path}`}</loc></url>`)
  .join('\n');
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

console.log(`Prerendered ${routes.length} routes + 404.html; sitemap.xml lists ${routes.filter((r) => r.index).length} URLs. (${notFound.title})`);
