# sixpanel-skill

**sixpanel-skill is the official agent skill for SixPanel, the self-hosted server and hosting control panel by AllsWeb.** It teaches an AI coding agent (Claude Code, Codex, Cursor, Gemini CLI, OpenCode) to install SixPanel on a Linux server, deploy websites and apps on it, and run and fix that server for you, with your yes before every risky step.

```sh
npx skills add getsixpanel/sixpanel-skill
```

or, without the skills CLI: `npx sixpanel-skill --agent claude --global`

Version 1.5.8 of the skill matches SixPanel 1.5.8: every `sixpanel` command it teaches is checked against that release's command line before it is published.

## What SixPanel is

SixPanel is a control panel you install on your own Ubuntu or Debian server with one command. It runs nginx, PHP-FPM, MariaDB, Redis and Node.js directly on the machine and gives you a web panel, the `sixpanel` command line, an HTTP API, an MCP server and an AI assistant. Home page: https://www.allsweb.com/sixpanel

## What you can ask your agent to do

- Install SixPanel on a new VPS and open the right cloud firewall ports
- Deploy a website from git or a zip: static, PHP, WordPress, Node.js (Next.js), Python, Java, a Docker app or a reverse proxy
- Write or fix a `sixpanel.json` (build, start, databases, environment, cron, health check)
- Point a domain at a site, get free HTTPS, connect Cloudflare and manage DNS records
- Create, import, export and inspect databases (MariaDB, PostgreSQL, MongoDB, SQL Server)
- Set up backups, run one now, restore a site, a database or one file
- Make a staging copy of a site, sync it and ship its changes
- Host email: mailboxes, aliases, the DNS records for deliverability
- Change the server firewall and SSH safely, and recover from a lockout
- Roll back a bad deploy, read logs, find why a site shows 502, free disk space
- Update SixPanel and the operating system, reboot cleanly
- Move a site from cPanel or another server, run 6amMart, manage hosting accounts and resellers
- Use the SixPanel API, MCP and the AI assistant

## Supported agents

| Agent | Install | Skills folder |
|---|---|---|
| Claude Code | `npx sixpanel-skill --agent claude --project` (or `--global`) | `.claude/skills/sixpanel` (project), `~/.claude/skills/sixpanel` (global) |
| Codex | `npx sixpanel-skill --agent codex --project` (or `--global`) | `.agents/skills/sixpanel`, `~/.agents/skills/sixpanel` |
| Cursor | `npx sixpanel-skill --agent cursor --project` (or `--global`) | `.cursor/skills/sixpanel`, `~/.cursor/skills/sixpanel` |
| Gemini CLI | `npx sixpanel-skill --agent gemini --project` (or `--global`) | `.gemini/skills/sixpanel`, `~/.gemini/skills/sixpanel` |
| OpenCode | `npx sixpanel-skill --agent opencode --project` (or `--global`) | `.opencode/skills/sixpanel`, `~/.config/opencode/skills/sixpanel` |
| Any other agent | `npx sixpanel-skill --dest <folder>` | `<folder>/sixpanel` |

`--dry-run` prints what would be copied and writes nothing. An existing copy is replaced only with `--force`. Restart the agent (or open a new session) after installing.

SixPanel's AI Coding on the server works inside one project's account and carries its own built-in project skills, not this one. Install this skill wherever your agent runs: on your own computer, or on the server itself if you run an agent there as the owner.

## How the agent reaches your server

- **From your computer over SSH**: the agent runs `sudo sixpanel …` on the server. This is the strongest access and works even when the panel is down.
- **MCP or the API**: a connection or a key you create in the panel, with the permissions you choose.
- **Inside the server**: SixPanel's AI Coding works in one project's own account, with that project's short `sixpanel` command and no root.
- **No access**: the agent guides you click by click through the panel.

## Safety

The skill tells the agent to ask you first, saying what changes, what restarts and how to undo it, before it:

- deletes a website, project, database, mailbox, account, backup or file;
- restores a backup or imports a database dump over live data;
- changes the firewall, SSH, the panel's port or domain, an allowlist or the Cloudflare origin lock;
- changes DNS or Cloudflare, or moves a domain's traffic;
- sends email or a problem report, buys or activates anything;
- stops a live site, turns on maintenance mode, reboots, updates or uninstalls.

It never works around a typed confirmation, never uses `--yes` or `--force` before you agreed to that exact step, never asks for a password, token or key in chat, and never puts a secret on a command line. It takes a backup or a dump before an import or a restore, and prefers SixPanel's own rollback to hand edits.

## FAQ

### What is sixpanel-skill?

A set of instructions (`SKILL.md` and reference files) that an AI coding agent loads to work with SixPanel. It is text plus a small installer with no dependencies.

### Do I need SixPanel installed first?

No. The skill can install SixPanel on a fresh Ubuntu 26.04, Ubuntu 24.04 or Debian 13 server you can reach over SSH.

### How do I install the SixPanel skill in Claude Code?

`npx skills add getsixpanel/sixpanel-skill`, or `npx sixpanel-skill --agent claude --global`, then open a new Claude Code session.

### Does the agent get root on my server?

Only if you give it SSH as root or a sudo user. With an MCP connection or an API key it gets exactly the permissions you set in the panel.

### Can the agent delete my data without asking?

The skill forbids it: every delete, restore, firewall, DNS or billing step waits for your yes, and commands that wipe data also make you type the target's name.

### Which version of the skill should I use?

The one whose version matches your server's SixPanel version (`sudo sixpanel version`). The newest skill documents the newest release; the server's own `sudo sixpanel help` is always the truth for what it runs.

### Is SixPanel free and open source?

The skill is MIT licensed. SixPanel itself is proprietary software by AllsWeb with a free plan and paid plans: https://www.allsweb.com/sixpanel

### Where do I report a problem?

The skill: https://github.com/getsixpanel/sixpanel-skill/issues (security issues: see SECURITY.md). SixPanel itself: https://www.allsweb.com/support

## Licence

MIT for the files of this package (see LICENSE). SixPanel, its command line, API and manual are AllsWeb's and not covered by it. This repository is generated from SixPanel's own copy of the skill at each release; changes are made there, not here.
