# Changelog

Each version of sixpanel-skill matches the SixPanel release of the same number.

## 1.6.0

- MCP needs no SixPanel Pro since SixPanel 1.6.0: MCP connections, the yes to what an agent asked, `sixpanel mcp` and a project account's `sixpanel` command work on every panel. The skill says where a server on 1.5.8 still needs Pro, and that a tool reaching a Pro feature (Create with AI, an automation) answers so.
- Code locally in Hoprig, live on SixPanel: connecting Hoprig from a project's AI agent page, with a link code or a pasted block, reading whether a project is `live`, and the staging-first loop (staging site, checks, promote on the owner's approval in the panel) in `references/staging-and-test-copies.md`.
- AI Coding is gone from the skill, as from SixPanel 1.6.0: the skill no longer teaches it, says where its archive is, and that a Claude or ChatGPT subscription can no longer be added.
- A shorter skill description, under 300 characters.

## 1.5.8

- First public release of the SixPanel agent skill: installing SixPanel, deploying every website kind, domains and HTTPS, Cloudflare and DNS, databases, backups and restore, staging copies, email, firewall and SSH, caching, accounts and resellers, the API, MCP and the AI assistant, updates, moving from another panel, and troubleshooting.
- Every `sixpanel` command line in the skill is checked against SixPanel 1.5.8's command line before release.
- Installer for Claude Code, Codex, Cursor, Gemini CLI and OpenCode, project or global, with `--dry-run` and `--force`.
