# Artifact Reference: `rules` & `subagents`

## 1. `rules` Verified Tool Matrix

| Tool | Project Path | User Path | Format & Frontmatter | Limits & Load Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **Antigravity** | `.agents/rules/*.md` (flat only) | `~/.gemini/config/rules/*.md` | Markdown + **required** `trigger: always_on \| model_decision \| glob \| manual`; `description` (req for `model_decision`); `globs` (quoted if starting with `*`) | Max 24,000 B/file; shares 20,000-token rules budget. Nested subfolders ignored unless registered in `.agents/rules.json`. Invalid `trigger` silently dropped. |
| **Claude Code** | `.claude/rules/**/*.md` (recursive) | `~/.claude/rules/**/*.md` | Markdown + optional YAML `paths:` glob array | Budget: 1,000 expanded patterns & 4 MiB per `paths` list. Without `paths:`, loads at startup; with `paths:`, lazy-loads on matching file read/write/edit. |
| **Codex** | `.codex/rules/*.rules` (trusted project only) | `~/.codex/rules/*.rules` | **Starlark-like `prefix_rule()`** (NOT Markdown!) | Experimental. Controls commands allowed outside sandbox (`allow` \| `prompt` \| `forbidden`). Scoped Markdown rules must use nested `AGENTS.md` / `AGENTS.override.md`. |

### Interview Decisions (`rules`)
Walk candidate rule topics only where Gate 1 found real evidence (always include `"leave out"`):
* **Scoped Style / Architecture Rules** (e.g., frontend components, database/migrations, API handlers) -> Antigravity `.agents/rules/<topic>.md` (`glob` or `model_decision`) and/or Claude `.claude/rules/<topic>.md` (`paths`).
* **Codex Outside-Sandbox Command Rules** (`.codex/rules/*.rules`) -> opt-in `prefix_rule(pattern=[...], decision="prompt"|"forbidden", justification="...", match=[...], not_match=[...])`. Never propose Markdown files inside `.codex/rules/`.
* **Manual Checklist Rules** (e.g., release checklist) -> Antigravity `trigger: manual` or skip in favor of a skill.

---

## 2. `subagents` Verified Tool Matrix

| Tool | Project Path | User Path | Format & Required Fields | Key Constraints |
| :--- | :--- | :--- | :--- | :--- |
| **Antigravity** | `.agents/agents/<name>.md` or `<name>/agent.md` | `~/.gemini/config/agents/<name>.md` | Markdown + YAML: `name`, `description`, `tools`, `model`, `commandExecutionPolicy`, `subagent`, `mainAgent` | Double-check exact Antigravity tool names (`read_file`, `edit_file`, `write_file`, `run_command`); misspelled tool names can hang the subagent. Built-ins (`research`, `browser`, `self`) cover most simple needs. |
| **Claude Code** | `.claude/agents/**/*.md` (recursive) | `~/.claude/agents/**/*.md` | Markdown + YAML: `name`, `description`, optional `tools`, `disallowedTools`, `model`, `permissionMode`, `maxTurns`, `isolation`, `omitClaudeMd`, `memory`, `effort` | Project subagent `hooks` require workspace trust. Inherits `CLAUDE.md` unless `omitClaudeMd: true`. Built-ins (`Explore`, `Plan`) cover basic tasks. |
| **Codex** | `.codex/agents/<name>.toml` (trusted project only) | `~/.codex/agents/<name>.toml` | **Standalone TOML**: required `name`, `description`, `developer_instructions`; optional `model`, `model_reasoning_effort`, feature disables | Built-ins: `default`, `worker`, `explorer`. Inherits parent permissions and MCP servers (cannot override them in agent TOML). |

### Interview Decisions (`subagents`)
Offer custom subagents **only when repository size or workflow isolation justifies them** (always offer `"leave out"`):
* **Read-Only Reviewer / Auditor** (e.g., `code-reviewer`) -> restricted to read-only tools per tool format above.
* **Domain Specialist** (e.g., test runner or migration verifier) -> only if explicitly requested by user.
