# sales-pipeline

Executes a 7-stage, zero-send human-gated agency sales pipeline tracked in `pipeline/<prospect>/state.json` from prospecting and outreach through conversion and customer success.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| 7-Stage Pipeline Skill | Supported | Supported | Supported | Supported |
| Context Compaction | Native (`/compact`) | Native (`/compact`) | Degraded (`state.json` resume) | Degraded (`state.json` resume) |
| Follow-Up Reminders | Native (`/schedule`) | Manual / reminders | Manual / automations | Manual / automations |

## Invocation

- **Claude Code:** `/sales-pipeline:sales-pipeline`
- **Antigravity:** `/sales-pipeline`
- **Cursor:** `/sales-pipeline`
- **Codex:** `$sales-pipeline` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/sales-pipeline` | `~/.gemini/config/plugins/sales-pipeline` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install sales-pipeline@skills-by-devansh` (or `claude --plugin-dir ./plugins/sales-pipeline`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill sales-pipeline` | User agent skill folders |

## Known Gaps

- Scheduling recurring reminders (`/schedule` in Gate 7) falls back to printed reminder dates when running in hosts without native cron scheduling.
