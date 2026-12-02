# onboard

Audits a target repository and runs a 7-gate, parameter-driven onboarding workflow (`AGENTS.md`, rules, skills, subagents, hooks, MCP settings) behind strict item-by-item approvals.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| 7-Gate Onboarding Skill | Supported | Supported | Supported | Supported |
| Explicit-Only Mode | Supported | Supported | Supported (`openai.yaml`) | Supported |
| Interactive Batch / Grill Questions | Supported | Supported | Plain-chat questions | Plain-chat questions |
| Context Compaction | Native (`/compact`) | Native (`/compact`) | Degraded (manual resume) | Degraded (manual resume) |

## Invocation

- **Claude Code:** `/onboard:onboard` (e.g. `/onboard:onboard --only agents-md`)
- **Antigravity:** `/onboard` (e.g. `/onboard --only agents-md`)
- **Cursor:** `/onboard`
- **Codex:** `$onboard` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/onboard` | `~/.gemini/config/plugins/onboard` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install onboard@skills-by-devansh` (or `claude --plugin-dir ./plugins/onboard`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill onboard` | User agent skill folders |

## Known Gaps

- `--tools` parameter natively targets `claude-code`, `codex`, and `antigravity`; use `AGENTS.md` shared output when onboarding Cursor or other tools.
