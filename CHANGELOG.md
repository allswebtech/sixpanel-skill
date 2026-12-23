# Changelog

Each version of sixpanel-skill matches the SixPanel release of the same number.

## 1.7.1

- What the skill teaches is unchanged in 1.7.1; this version matches the SixPanel release of the same number. The repository's own workflows run actions/setup-node v7.2.0, pinned by its commit.

## 1.7.0

- AI agent connections: the four permission levels carry the panel's names everywhere (**Look only**, **Changes that can be undone**, **Change, with your OK**, **Full access**); the references no longer say "everything Tia can".
- 6amMart shops in accounts: a reseller or a user whose package has **May hold 6amMart projects** makes its own shop from **Projects**, within the new **6amMart projects** number; the account's **Projects** tab lists shops beside websites with one hand-over list; an account points its shop's name at the server itself, and HTTPS follows once it points there; an account deletes only a shop it made. Suspending an account stops its shops too (the skill said they kept running).

## 1.6.1

- Compact connections run the other tools through `run_read`, `run_change` and `run_danger` since SixPanel 1.6.1; `find_tools` names which one runs each tool. The skill now says that the compact list is the default (it named every tool before).
- Connecting Hoprig starts with **Make a link code** on the project's AI agent page; **Connect Hoprig** and its pasted block stay below it. A connection linked by code may ask for a promote to production, which waits each time for the owner's approval in the panel.

## 1.6.0

- MCP needs no SixPanel Pro since SixPanel 1.6.0: MCP connections, the yes to what an agent asked, `sixpanel mcp` and a project account's `sixpanel` command work on every panel. The skill says where a server on 1.5.8 still needs Pro, and that a tool reaching a Pro feature (Create with AI, an automation) answers so.
- Code locally in Hoprig, live on SixPanel: connecting Hoprig from a project's AI agent page, with a link code or a pasted block, reading whether a project is `live`, and the staging-first loop (staging site, checks, promote on the owner's approval in the panel) in `references/staging-and-test-copies.md`.
- AI Coding is gone from the skill, as from SixPanel 1.6.0: the skill no longer teaches it, says where its archive is, and that a Claude or ChatGPT subscription can no longer be added.
- A shorter skill description, under 300 characters.

## 1.5.8

- First public release of the SixPanel agent skill: installing SixPanel, deploying every website kind, domains and HTTPS, Cloudflare and DNS, databases, backups and restore, staging copies, email, firewall and SSH, caching, accounts and resellers, the API, MCP and the AI assistant, updates, moving from another panel, and troubleshooting.
- Every `sixpanel` command line in the skill is checked against SixPanel 1.5.8's command line before release.
- Installer for Claude Code, Codex, Cursor, Gemini CLI and OpenCode, project or global, with `--dry-run` and `--force`.
