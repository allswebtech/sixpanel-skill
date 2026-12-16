#!/usr/bin/env node
// Reads `npm pack --dry-run --json` on stdin: the package carries exactly its files, and nothing else.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const walk = (d, p = '') => readdirSync(d).sort().flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n), `${p}${n}/`) : [`${p}${n}`]));
const packed = JSON.parse(readFileSync(0, 'utf8'))[0].files.map((f) => f.path).sort();
const want = ['CHANGELOG.md', 'LICENSE', 'README.md', 'SECURITY.md', 'bin/install.mjs', 'llms.txt', 'package.json',
  ...walk(join(ROOT, 'skills')).map((f) => `skills/${f}`)].sort();
const extra = packed.filter((f) => !want.includes(f)); const missing = want.filter((f) => !packed.includes(f));
if (extra.length || missing.length) { console.log('FAIL the package files', JSON.stringify({ extra, missing })); process.exit(1); }
console.log(`the package carries exactly its ${packed.length} files`);
