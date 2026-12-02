# integrate-nww-cms

Audits an existing Next.js website, maps routes to NWW CMS models, scaffolds a typed client, migrates pages safely behind `APPROVE GATE N` approvals, and sets up SEO and revalidation.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| 6-Gate Migration Skill + Scripts | Supported | Supported | Supported | Supported |
| Explicit-Only Mode | Supported | Supported | Supported (`openai.yaml`) | Supported |
| Context Compaction | Native (`/compact`) | Native (`/compact`) | Degraded (manual new session) | Degraded (manual new chat) |

## Invocation

- **Claude Code:** `/integrate-nww-cms:integrate-nww-cms`
- **Antigravity:** `/integrate-nww-cms`
- **Cursor:** `/integrate-nww-cms`
- **Codex:** `$integrate-nww-cms` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/integrate-nww-cms` | `~/.gemini/config/plugins/integrate-nww-cms` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install integrate-nww-cms@skills-by-devansh` (or `claude --plugin-dir ./plugins/integrate-nww-cms`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill integrate-nww-cms` | User agent skill folders |

## Known Gaps

- Codex / Cursor sessions without `/compact` persist progress in `.nww-cms/state.json` before starting a fresh chat.
