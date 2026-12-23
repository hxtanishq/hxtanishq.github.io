// Stops a release if a private name or a held-back phrase appears anywhere in this repository.
// This repository is public, so the lists live outside it and are never committed.
// Usage: node scripts/check-private.mjs          checks every file git would publish
//        node scripts/check-private.mjs --dist   checks the built site
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir } from 'node:os';

const dir = process.env.PRIVATE_LISTS_DIR || join(homedir(), '.config/portfolio');
const lists = ['private-names.txt', 'held-phrases.txt'].map((f) => join(dir, f));
const missing = lists.filter((f) => !existsSync(f));
if (missing.length) {
  if (process.env.CI) { console.log('check-private: lists are not available in CI. Run this check before pushing.'); process.exit(0); }
  console.error(`check-private: missing ${missing.join(', ')}. Refusing to continue without them.`);
  process.exit(1);
}
const terms = lists.flatMap((f) => readFileSync(f, 'utf8').split('\n')).map((s) => s.trim().toLowerCase()).filter((s) => s && !s.startsWith('#'));
const text = /\.(md|mdx|astro|ts|js|mjs|json|css|svg|txt|html|xml|yml|yaml|webmanifest)$|^LICENSE$|\/LICENSE$/;
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = (process.argv.includes('--dist') ? walk('dist') : execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' }).split('\n'))
  .filter((f) => f && text.test(f) && f !== 'package-lock.json' && existsSync(f));
// Cloudflare API keys and tokens start with cfk_, cfut_, cfat_ or cfoat_. None of them belongs in a public repository.
const credential = /\bcf(k|ut|at|oat)_[A-Za-z0-9]{20,}/;
let hits = 0;
for (const file of files) {
  readFileSync(file, 'utf8').toLowerCase().split('\n').forEach((line, i) => {
    // The line number is reported, never the term, so the output is safe to paste anywhere.
    if (terms.some((t) => line.includes(t))) { hits++; console.error(`check-private: held-back wording at ${file}:${i + 1}`); }
  });
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (credential.test(line)) { hits++; console.error(`check-private: API credential at ${file}:${i + 1}`); }
  });
}
if (hits) { console.error(`check-private: ${hits} problem(s). Stopped.`); process.exit(1); }
console.log(`check-private: ${files.length} files clean against ${terms.length} terms.`);
