# asset-optimizer

Optimizes images, videos, PDFs, and brand logos into lightweight, responsive WebP/MP4 assets with byte budget enforcement and manifest indexing.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| Skill + `assets-optimizer` CLI | Supported | Supported | Supported | Supported |

## Invocation

- **Claude Code:** `/asset-optimizer:asset-optimizer`
- **Antigravity:** `/asset-optimizer`
- **Cursor:** `/asset-optimizer`
- **Codex:** `$asset-optimizer` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/asset-optimizer` | `~/.gemini/config/plugins/asset-optimizer` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install asset-optimizer@skills-by-devansh` (or `claude --plugin-dir ./plugins/asset-optimizer`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill asset-optimizer` | User agent skill folders |

## Known Gaps

- Requires Node.js and the optional `sharp` / `ffmpeg` toolchain when running media transcoding locally.
