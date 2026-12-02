# create-nextjs-website

Scaffolds modern Next.js App Router web applications with TypeScript and clean component structure.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| Skill Instructions | Supported | Supported | Supported | Supported |

## Invocation

- **Claude Code:** `/create-nextjs-website:create-nextjs-website`
- **Antigravity:** `/create-nextjs-website`
- **Cursor:** `/create-nextjs-website`
- **Codex:** `$create-nextjs-website` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/create-nextjs-website` | `~/.gemini/config/plugins/create-nextjs-website` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install create-nextjs-website@skills-by-devansh` (or `claude --plugin-dir ./plugins/create-nextjs-website`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill create-nextjs-website` | User agent skill folders |

## Known Gaps

- None beyond requiring Node.js (`>=20.9.0`) and `npx create-next-app` network access during initial project scaffolding.
