#!/usr/bin/env node
// Installs the SixPanel agent skill (skills/sixpanel) into the folder an AI coding agent reads skills from.
// Dependency-free. It only copies files that ship inside this package: it never downloads,
// never runs another program and never touches anything outside the destination folder it prints.
//
//   npx sixpanel-skill --agent claude --project      # ./.claude/skills/sixpanel
//   npx sixpanel-skill --agent codex --global        # ~/.agents/skills/sixpanel
//   npx sixpanel-skill --agent cursor --project --dry-run
//   npx sixpanel-skill --dest ./some/folder          # any other agent: copy to an exact folder
//
// Folders checked against each agent's official skills documentation on 14 Nov 2026 (Codex reads
// .agents/skills, not .codex/skills). Check them again before each release: these paths change.

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL_NAME = 'sixpanel';
const PKG_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = join(PKG_ROOT, 'skills', SKILL_NAME);

// Where each agent looks for skills. `project` is relative to the current folder, `global` to the home folder.
const AGENT_DIRS = {
  claude: { project: '.claude/skills', global: '.claude/skills' },
  codex: { project: '.agents/skills', global: '.agents/skills' },
  cursor: { project: '.cursor/skills', global: '.cursor/skills' },
  gemini: { project: '.gemini/skills', global: '.gemini/skills' },
  opencode: { project: '.opencode/skills', global: '.config/opencode/skills' },
};

function usage(code) {
  const agents = Object.keys(AGENT_DIRS).join('|');
  const text = `Install the SixPanel agent skill.

Usage:
  install --agent ${agents} [--project | --global] [--dry-run] [--force]
  install --dest <folder> [--dry-run] [--force]

  --agent    which AI agent will use the skill
  --project  install into this folder's agent config (default)
  --global   install into your home folder, for every project
  --dest     install into exactly <folder>/${SKILL_NAME} (for an agent not listed)
  --dry-run  print what would be copied and change nothing
  --force    replace an existing ${SKILL_NAME} skill folder at the destination
  --help     this text
`;
  (code === 0 ? process.stdout : process.stderr).write(text);
  process.exit(code);
}

function parseArgs(argv) {
  const opts = { agent: null, scope: 'project', dest: null, dryRun: false, force: false };
  let scopeSet = false;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') usage(0);
    else if (a === '--agent') opts.agent = argv[++i];
    else if (a.startsWith('--agent=')) opts.agent = a.slice(8);
    else if (a === '--dest') opts.dest = argv[++i];
    else if (a.startsWith('--dest=')) opts.dest = a.slice(7);
    else if (a === '--project' || a === '--global') {
      const s = a.slice(2);
      if (scopeSet && opts.scope !== s) fail('choose one of --project or --global, not both');
      opts.scope = s;
      scopeSet = true;
    } else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--force') opts.force = true;
    else fail(`unknown option: ${a}`);
  }
  if (opts.dest === undefined || opts.dest === '') fail('--dest needs a folder');
  if (typeof opts.dest === 'string' && opts.dest.startsWith('-')) fail('--dest needs a folder');
  if (opts.agent === undefined || opts.agent === '') fail('--agent needs a name');
  if (opts.dest && opts.agent) fail('use --agent or --dest, not both');
  if (!opts.dest && !opts.agent) usage(1);
  if (opts.agent && !Object.hasOwn(AGENT_DIRS, opts.agent)) fail(`unknown agent "${opts.agent}"; known: ${Object.keys(AGENT_DIRS).join(', ')}`);
  return opts;
}

function fail(msg) {
  process.stderr.write(`error: ${msg}\n`);
  process.exit(1);
}

function listFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...listFiles(p));
    else out.push(p);
  }
  return out;
}

// lstat, never stat: a link at the target (even a dangling one) is there, and is never followed
const present = (p) => {
  try { lstatSync(p); return true; } catch (e) {
    if (e.code === 'ENOENT') return false;
    fail(`could not read ${p}: ${e.code} ${e.message}`);
  }
};

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!existsSync(join(SOURCE, 'SKILL.md'))) fail(`skill files not found at ${SOURCE}`);

  const base = opts.dest
    ? resolve(opts.dest)
    : resolve(opts.scope === 'global' ? homedir() : process.cwd(), AGENT_DIRS[opts.agent][opts.scope]);
  const target = join(base, SKILL_NAME);
  const files = listFiles(SOURCE);

  const label = opts.dest ? `folder ${base}` : `${opts.agent} (${opts.scope})`;
  process.stdout.write(`${opts.dryRun ? '[dry run] ' : ''}Installing the SixPanel skill for ${label}\n`);
  process.stdout.write(`  from: ${SOURCE}\n  to:   ${target}\n`);

  if (present(target) && !opts.force) {
    fail(`${target} already exists. Re-run with --force to replace it (only that folder is replaced).`);
  }

  for (const f of files) process.stdout.write(`  ${opts.dryRun ? 'would copy' : 'copy'} ${relative(SOURCE, f)}\n`);

  if (opts.dryRun) {
    process.stdout.write(`[dry run] ${files.length} files; nothing was written.\n`);
    return;
  }

  try {
    if (present(target)) rmSync(target, { recursive: true, force: true }); // a link: the link itself goes
    mkdirSync(base, { recursive: true });
    cpSync(SOURCE, target, { recursive: true, errorOnExist: false });
  } catch (err) {
    fail(`could not write ${target}: ${err.code || ''} ${err.message}`.replace(/\s+/g, ' ').trim());
  }

  process.stdout.write(`Done: ${files.length} files in ${target}\n`);
  process.stdout.write('Restart your agent (or open a new session) so it picks up the skill, then ask it about your SixPanel server.\n');
}

main();
