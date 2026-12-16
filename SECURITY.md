# Security

## What this package does

`sixpanel-skill` is text: a `SKILL.md` and reference files that tell an AI coding agent how to operate a
SixPanel server, plus `bin/install.mjs`, which copies those files into one folder on your computer. The
installer has no dependencies, opens no network connection, runs no other program and writes only inside the
destination folder it prints first (`--dry-run` shows it without writing).

## What the skill tells an agent never to do

- run a destructive or outward-facing step (a delete, a restore over live data, a firewall, SSH, DNS or
  Cloudflare change, an email send, a purchase, an update or reboot) before the owner says yes to that exact step;
- get around a typed confirmation in any way, or use `--yes` / `--force` before the owner agreed;
- print, log, commit or ask for a password, token, API key or private key.

## Reporting a problem

A defect in the skill that could make an agent do something unsafe on a server, or in the installer: open a
private report through GitHub's **Security → Report a vulnerability** on
https://github.com/allswebtech/sixpanel-skill. A problem in SixPanel itself: https://www.allsweb.com/support.
Please do not open a public issue for either.
