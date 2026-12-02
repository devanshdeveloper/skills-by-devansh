# nww-website

Bundles `create-nww-website` and its shortcut alias `nww` into one self-contained 10-stage website creation plugin with optional NWW CMS integration and Node.js CLI utilities (`site-fetch`, `content-pipeline`, `assets-optimizer`, `stock-fetch`, `client-review`, `client-notify`, `structure-audit`, `reference-capture`, `seo`).

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| `create-nww-website` & `nww` Skills | Supported (`24 KB` truncation warning on `SKILL.md` unless trimmed) | Supported | Supported | Supported |
| Companion Node.js Scripts | Supported | Supported | Supported | Supported |
| Context Compaction | Native (`/compact`) | Native (`/compact`) | Degraded (`router-state.md` resume) | Degraded (`router-state.md` resume) |

## Invocation

- **Claude Code:** `/nww-website:nww` or `/nww-website:create-nww-website`
- **Antigravity:** `/nww` or `/create-nww-website`
- **Cursor:** `/nww` or `/create-nww-website`
- **Codex:** `$nww` or `$create-nww-website` (or `/skills`; `[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/nww-website` | `~/.gemini/config/plugins/nww-website` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install nww-website@skills-by-devansh` (or `claude --plugin-dir ./plugins/nww-website`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill create-nww-website` / `--skill nww` | User agent skill folders |

## Known Gaps

- `create-nww-website/SKILL.md` exceeds Antigravity's `24,000`-byte per-file body ceiling (truncation warning under `agy plugin validate --strict`).
- Several pre-existing internal subdirectories under `skills/create-nww-website/` (`references/`, `references/cms/`, `scripts/`, etc.) contain more than `10` entries.
- Helper scripts inside `skills/create-nww-website/scripts/` must be invoked relative to the installed `create-nww-website` skill directory.
