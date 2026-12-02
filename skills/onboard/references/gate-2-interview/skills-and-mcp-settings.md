# Artifact Reference: `skills`, `mcp-servers` & `settings`

## 1. `skills` Verified Tool Matrix

| Tool | Project Path | User Path | Format & Invocation | Limits & Sharing Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Antigravity** | `.agents/skills/<name>/SKILL.md` | `~/.gemini/config/skills/<name>/SKILL.md` (`~/.gemini/skills/` CLI-only) | Markdown + YAML (`name`, third-person `description`, optional `disable_model_invocation`, `user_invocable`); `/skill-name [args]` | 800 lines / 46,080 B per read; 24,000 B preloaded body; shares 20,000-token customization budget. Trailing args arrive inline in prompt. |
| **Claude Code** | `.claude/skills/<name>/SKILL.md` | `~/.claude/skills/<name>/SKILL.md` | Markdown + YAML (`name`, `description`, `disable-model-invocation`, `user-invocable`, `allowed-tools`, `argument-hint`, `paths`, `context`); `/skill-name` | Target `< 500` lines; supports `$ARGUMENTS` / `$N` substitution; supports **symlinked skill folders** pointing to `.agents/skills/<name>`. |
| **Codex** | `.agents/skills/<name>/SKILL.md` (CWD to repo root) | `~/.agents/skills/<name>/SKILL.md` | Markdown + YAML (`name`, `description`) + optional `agents/openai.yaml`; invoked via `$<name>` or `/skills` | Discovery list capped at **2% of context window** (8,000 chars fallback; up to 10,000 tokens via `skills.max_context_tokens`). Supports symlinked folders. |

### Interview Decisions (`skills`)
* Offer only workflow skills backed by repo needs (e.g., `plan-first`, `verify`, `add-feature-in-repo-style`, or stack-specific workflows), each with `"leave out"`. Do **not** create deprecated `.agents/workflows/`.
* **Cross-Tool Single Source**: If targeting `claude-code` alongside `antigravity` or `codex`, store the canonical skill under `.agents/skills/<name>/` and ask the user whether to create a symlink `.claude/skills/<name>` -> `../../.agents/skills/<name>` (noting Windows symlink permission caveats) or duplicate only if symlink is unavailable.

---

## 2. `mcp-servers` Verified Tool Matrix

| Tool | Project Path | User Path | Format & Notes |
| :--- | :--- | :--- | :--- |
| **Antigravity** | Plugin `<plugin>/mcp_config.json` only | `~/.gemini/config/mcp_config.json` | JSON (`mcpServers` with stdio `command`/`args`/`env` or Streamable HTTP `url`; legacy SSE unsupported). No standalone workspace `.agents/mcp_config.json` documented. |
| **Claude Code** | `.mcp.json` | `~/.claude.json` | JSON (`mcpServers`); upfront tool desc cut at 4,096 chars (16,384 chars when tool-searched); prompts for interactive approval. |
| **Codex** | `.codex/config.toml` (trusted project) | `~/.codex/config.toml` | TOML (`[mcp_servers.<name>]`); keep server instructions concise (first 512 chars self-contained). |

### Interview Decisions (`mcp-servers`)
* Never configure credentials or `.env` values. Recommend servers only when Gate 1 shows clear stack integrations (e.g., framework or database MCP), state exact permission/credential risks, and let the human approve each server and config location (`leave out` always available).

---

## 3. `settings` Verified Tool Matrix

| Tool | Project Path | User Path | Format & Key Options |
| :--- | :--- | :--- | :--- |
| **Antigravity** | *(App/IDE UI project settings; no project JSON file documented)* | `~/.gemini/antigravity-cli/settings.json` | JSON (`$schema: antigravity.google/schemas/v1/settings.json`); note `hooks` key in CLI `settings.json` is ignored (use `hooks.json`). |
| **Claude Code** | `.claude/settings.json`, `.claude/settings.local.json` | `~/.claude/settings.json` | JSON (`permissions`, `hooks`, `env`, `model`, `enabledPlugins`). Precedence: Managed > CLI > `settings.local.json` > `settings.json` > user. |
| **Codex** | `.codex/config.toml` (trusted project only) | `~/.codex/config.toml` | TOML (`model`, `approval_policy`, `sandbox_mode`, `project_doc_max_bytes`, `[features]`, `[agents]`). |

### Interview Decisions (`settings`)
* Walk settings opt-in items one by one (e.g., Codex `project_doc_max_bytes`, permission allow/ask boundaries, `sandbox_mode`), always offering `"leave out"`. Highlight that project `.codex/config.toml` only loads in trusted projects.
