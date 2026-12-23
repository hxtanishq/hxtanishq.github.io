// Makes the icons, the link preview image and the resume PDF. Run it after a build: npm run assets.
// The PDF is printed from the built resume page, so it always matches the site.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createServer } from 'node:http';
import { mkdtempSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import sharp from 'sharp';

const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync('dist/resume/index.html')) { console.error('make-assets: build the site first (npm run build).'); process.exit(1); }

for (const [name, size] of [['favicon-32x32', 32], ['favicon-192x192', 192], ['favicon-512x512', 512], ['apple-touch-icon', 180]]) {
  await sharp('public/favicon.svg', { density: 384 }).resize(size, size).png().toFile(`public/${name}.png`);
}

const profile = mkdtempSync(join(tmpdir(), 'portfolio-chrome-'));
const run = (...args) => promisify(execFile)(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${profile}`, '--virtual-time-budget=4000', ...args], { timeout: 40000 });
const root = resolve('dist');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
// A small server inside this script, so nothing keeps running after it ends.
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = resolve(join(root, path.endsWith('/') ? `${path}index.html` : path));
  try {
    if (!file.startsWith(root + sep)) throw new Error('outside dist');
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(readFileSync(file));
  } catch { res.writeHead(404).end(); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
try {
  await run('--no-pdf-header-footer', `--print-to-pdf=${resolve('public/Tanishq-Gupta-Resume.pdf')}`, `http://127.0.0.1:${server.address().port}/resume/`);
  await run('--window-size=1200,630', '--hide-scrollbars', '--allow-file-access-from-files', `--screenshot=${resolve('public/og-image.png')}`, `file://${resolve('scripts/og.html')}`);
  console.log('make-assets: icons, og-image.png and the resume PDF written to public/.');
} finally { server.close(); server.closeAllConnections(); rmSync(profile, { recursive: true, force: true }); }
