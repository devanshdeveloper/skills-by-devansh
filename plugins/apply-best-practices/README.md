# apply-best-practices

Detects repository technology stack, discovers and security-vets official best-practice skills via `skills.sh`, and applies vetted changes behind per-skill human approval gates.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| Gated Audit & Apply Skill | Supported | Supported | Supported | Supported |
| Explicit-Only Mode | Supported | Supported | Supported (`openai.yaml`) | Supported |
| Context Compaction | Native (`/compact`) | Native (`/compact`) | Degraded (manual new session) | Degraded (manual new chat) |
| Post-Run Rule Distillation | `.agents/rules/` | `.claude/rules/` | `AGENTS.md` | `.cursor/rules/*.mdc` |

## Invocation

- **Claude Code:** `/apply-best-practices:apply-best-practices`
- **Antigravity:** `/apply-best-practices`
- **Cursor:** `/apply-best-practices`
- **Codex:** `$apply-best-practices` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/apply-best-practices` | `~/.gemini/config/plugins/apply-best-practices` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install apply-best-practices@skills-by-devansh` (or `claude --plugin-dir ./plugins/apply-best-practices`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill apply-best-practices` | User agent skill folders |

## Known Gaps

- Requires `npx skills find` (`find-skills` workflow) and explicit user confirmation before installing any candidate skill.
- Codex / Cursor session compaction falls back to summarizing state into `best-practices/state.json`.
