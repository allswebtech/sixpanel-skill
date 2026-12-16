#!/usr/bin/env node
// The installer puts the skill into each supported agent's folder, project and global, refuses to overwrite
// without --force, writes nothing on --dry-run, and --dest copies to an exact folder. Runs in a temp folder
// with a temp HOME: nothing outside it is touched.
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BIN = join(ROOT, 'bin', 'install.mjs');
const SKILL = join(ROOT, 'skills', 'sixpanel');
const AGENTS = {
  claude: { project: '.claude/skills', global: '.claude/skills' },
  codex: { project: '.agents/skills', global: '.agents/skills' },
  cursor: { project: '.cursor/skills', global: '.cursor/skills' },
  gemini: { project: '.gemini/skills', global: '.gemini/skills' },
  opencode: { project: '.opencode/skills', global: '.config/opencode/skills' },
};
let fail = 0; let pass = 0;
const ok = (c, what) => { if (c) pass += 1; else { fail += 1; console.log('FAIL ' + what); } };
const files = (d) => readdirSync(d).sort().flatMap((n) => (statSync(join(d, n)).isDirectory() ? files(join(d, n)).map((x) => `${n}/${x}`) : [n]));
const want = files(SKILL);
const same = (dir) => existsSync(dir) && JSON.stringify(files(dir)) === JSON.stringify(want)
  && want.every((f) => readFileSync(join(dir, f)).equals(readFileSync(join(SKILL, f))));
const run = (args, cwd, home) => {
  try { return { code: 0, out: execFileSync(process.execPath, [BIN, ...args], { cwd, env: { ...process.env, HOME: home, USERPROFILE: home }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) }; } catch (e) { return { code: e.status, out: `${e.stdout}${e.stderr}` }; }
};

const tmp = mkdtempSync(join(tmpdir(), 'sixpanel-skill-'));
try {
  for (const [agent, dirs] of Object.entries(AGENTS)) {
    for (const scope of ['project', 'global']) {
      const cwd = mkdtempSync(join(tmp, 'cwd-')); const home = mkdtempSync(join(tmp, 'home-'));
      const dest = join(scope === 'global' ? home : cwd, dirs[scope], 'sixpanel');
      const dry = run(['--agent', agent, `--${scope}`, '--dry-run'], cwd, home);
      ok(dry.code === 0 && !existsSync(dest), `${agent} ${scope}: --dry-run writes nothing`);
      const r = run(['--agent', agent, `--${scope}`], cwd, home);
      ok(r.code === 0 && same(dest), `${agent} ${scope}: every file lands byte for byte in ${dirs[scope]}/sixpanel`);
      ok(run(['--agent', agent, `--${scope}`], cwd, home).code === 1, `${agent} ${scope}: a second install without --force is refused`);
      ok(run(['--agent', agent, `--${scope}`, '--force'], cwd, home).code === 0 && same(dest), `${agent} ${scope}: --force replaces it`);
    }
  }
  const d = join(tmp, 'any');
  ok(run(['--dest', d], tmp, tmp).code === 0 && same(join(d, 'sixpanel')), '--dest copies to <folder>/sixpanel');
  ok(run(['--agent', 'nosuch'], tmp, tmp).code === 1, 'an unknown agent is refused');
  // a dangling link at the target: refused without --force, replaced by a real folder with --force, its target untouched
  const dl = join(tmp, 'dl'); mkdirSync(dl); const gone = join(tmp, 'gone-target');
  symlinkSync(gone, join(dl, 'sixpanel'));
  const r1 = run(['--dest', dl], tmp, tmp);
  ok(r1.code === 1 && lstatSync(join(dl, 'sixpanel')).isSymbolicLink(), 'a dangling link at the target is refused without --force (exit 1, not a crash)');
  const r2 = run(['--dest', dl, '--force'], tmp, tmp);
  ok(r2.code === 0 && !lstatSync(join(dl, 'sixpanel')).isSymbolicLink() && same(join(dl, 'sixpanel')) && !existsSync(gone), 'with --force the dangling link is replaced by a real folder and never followed');
  const r3 = run(['--dest', '--force'], tmp, tmp);
  ok(r3.code === 1 && !existsSync(join(tmp, '--force')), '--dest followed by a flag is refused (no ./--force folder)');
  if (process.getuid && process.getuid() !== 0) { // root writes anywhere: the check means nothing there
    const ro = join(tmp, 'ro'); mkdirSync(ro); chmodSync(ro, 0o555);
    const r4 = run(['--dest', ro], tmp, tmp);
    chmodSync(ro, 0o755);
    ok(r4.code === 1 && /could not write .*EACCES/.test(r4.out) && !/node:internal|at .*\(/.test(r4.out), 'a folder it may not write gives a plain error, exit 1');
    const ns = join(tmp, 'ns'); mkdirSync(ns); chmodSync(ns, 0o600); // not searchable: lstat of anything in it is EACCES
    const r5 = run(['--dest', join(ns, 'sub')], tmp, tmp);
    chmodSync(ns, 0o755);
    ok(r5.code === 1 && /could not read .*EACCES/.test(r5.out) && !/node:internal|at .*\(/.test(r5.out), 'a destination under a folder it may not search gives a plain error, exit 1');
  }
  ok(run(['--agent', 'claude', '--project', '--global'], tmp, tmp).code === 1, '--project with --global is refused');
  ok(run(['--help'], tmp, tmp).code === 0, '--help exits 0');
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(readFileSync(join(SKILL, 'SKILL.md'), 'utf8'));
  ok(fm && /^name: sixpanel$/m.test(fm[1]) && /^description: \S/m.test(fm[1]), 'SKILL.md has the name and description skills.sh reads');
} finally { rmSync(tmp, { recursive: true, force: true }); }
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
