# multi-agent-upgrade

Upgrades a target repository's `AGENTS.md`, user-chosen Git worktree workflow, lane map, changelog fragment rules, and optional guard hooks behind 5 approval gates.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| 5-Gate Upgrade Skill | Supported | Supported | Supported | Supported |
| Explicit-Only Mode | Supported | Supported | Supported (`openai.yaml`) | Supported |
| Generated Target-Repo Hooks | Supported | Supported | Supported (requires `/hooks` trust) | Target instructions only (`hooks/hooks.json` manual) |
| Interactive Batch Questions & Compaction | Supported | Supported | Plain-chat questions | Plain-chat questions |

## Invocation

- **Claude Code:** `/multi-agent-upgrade:multi-agent-upgrade`
- **Antigravity:** `/multi-agent-upgrade`
- **Cursor:** `/multi-agent-upgrade`
- **Codex:** `$multi-agent-upgrade` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/multi-agent-upgrade` | `~/.gemini/config/plugins/multi-agent-upgrade` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install multi-agent-upgrade@skills-by-devansh` (or `claude --plugin-dir ./plugins/multi-agent-upgrade`) | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill multi-agent-upgrade` | User agent skill folders |

## Known Gaps

- Target-repository hook configs (`.agents/hooks.json`, `.claude/settings.json`, `.codex/hooks.json`, and optional `.config/wt.toml`) require live runtime testing in the target repo before trusting.
- Antigravity worktree rule inheritance and Worktrunk Windows `git-wt` alias resolution remain `[UNVERIFIED]`.
