#!/usr/bin/env node
// node test/release-notes.mjs v<version> --out <file>: the tag is package.json's version, and CHANGELOG.md has a
// "## <version>" section, which is written to <file> as the release notes.
import { readFileSync, writeFileSync } from 'node:fs';
const [tag, flag, out] = process.argv.slice(2);
const die = (m) => { console.error(`error: ${m}`); process.exit(1); };
if (!/^v\d+\.\d+\.\d+$/.test(tag || '') || flag !== '--out' || !out) die('usage: release-notes.mjs v<version> --out <file>');
const v = tag.slice(1);
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
if (pkg.version !== v) die(`the tag ${tag} is not package.json's version ${pkg.version}`);
const m = new RegExp(`^## ${v.replace(/\./g, '\\.')}\\b[^\\n]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm').exec(readFileSync('CHANGELOG.md', 'utf8'));
if (!m || !m[1].trim()) die(`CHANGELOG.md has no section for ${v}`);
writeFileSync(out, m[1].trim() + '\n');
console.log(`release notes for ${v}: ${m[1].trim().split('\n').length} lines`);
