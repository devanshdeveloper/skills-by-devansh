# anti-slop

Scans website source files and strips AI-generated visual, copy, structural, and code leftovers via pure deletion without adding replacement content or styles.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| Skill + `slop-scan` Script | Supported | Supported | Supported | Supported |
| Explicit-Only Mode | Supported | Supported | Supported (`openai.yaml`) | Supported |
| Browser Inspection Mode | Supported (`/browser`) | Degraded (`agent-browser` on permission) | Degraded (`agent-browser` on permission) | Degraded (`agent-browser` on permission) |

## Invocation

- **Claude Code:** `/anti-slop:anti-slop` (or `/anti-slop:anti-slop browser`)
- **Antigravity:** `/anti-slop` (or `/anti-slop browser`)
- **Cursor:** `/anti-slop` (or `/anti-slop browser`)
- **Codex:** `$anti-slop` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/anti-slop` | `~/.gemini/config/plugins/anti-slop` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install anti-slop@skills-by-devansh` (or `claude --plugin-dir ./plugins/anti-slop`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill anti-slop` | User agent skill folders |

## Known Gaps

- Browser inspection outside Antigravity requires user permission before running `agent-browser`.
- Remote Antigravity subfolder installs (`https://github.com/devanshdeveloper/skills-by-devansh/tree/main/plugins/anti-slop`) are `[UNVERIFIED]` against live remote install.
