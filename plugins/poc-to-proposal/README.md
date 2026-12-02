# poc-to-proposal

Guides a completed Proof-of-Concept through an 8-gate commercialization workflow (`state.json` tracked under `poc/<project>/`) from scope freeze to walkthrough video, case study, and executive proposal PDF.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| 8-Gate Checklist + `poc-state.mjs` | Supported | Supported | Supported | Supported |
| Isolated Subagent Delegation | Native (`invoke_subagent`) | Native (`Agent` / subagents) | Native / single-agent fallback | Native / single-agent fallback |
| Context Compaction | Native (`/compact`) | Native (`/compact`) | Degraded (`state.json` resume) | Degraded (`state.json` resume) |

## Invocation

- **Claude Code:** `/poc-to-proposal:poc-to-proposal`
- **Antigravity:** `/poc-to-proposal`
- **Cursor:** `/poc-to-proposal`
- **Codex:** `$poc-to-proposal` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/poc-to-proposal` | `~/.gemini/config/plugins/poc-to-proposal` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install poc-to-proposal@skills-by-devansh` (or `claude --plugin-dir ./plugins/poc-to-proposal`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill poc-to-proposal` | User agent skill folders |

## Known Gaps

- Subagent delegation degrades gracefully to single-agent sequential execution on hosts without subagent tooling.
- Host-repo `.agents/rules/` compliance in Gate 4/7 still depends on whatever host repo conventions exist (`AGENTS.md` / `.agents/rules/`).
