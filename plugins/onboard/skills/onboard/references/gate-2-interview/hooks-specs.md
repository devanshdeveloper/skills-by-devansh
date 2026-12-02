# Artifact Reference: `hooks` Cross-Tool Matrix & Safety Rules

## Opt-In Only Invariant
Hooks run shell commands automatically on agent lifecycle events. **Never** write any hook configuration or script without explicit human approval showing:
1. Target tool(s) and exact config file path
2. Exact lifecycle event and matcher regex
3. Full command string and script content

---

## Verified Hook Formats Per Tool

| Aspect | Antigravity | Claude Code | Codex |
| :--- | :--- | :--- | :--- |
| **Project Config Path** | `.agents/hooks.json` | `.claude/settings.json` or `.claude/settings.local.json` | `.codex/hooks.json` (or `[hooks]` in `.codex/config.toml`; trusted project only) |
| **User Config Path** | `~/.gemini/config/hooks.json` | `~/.claude/settings.json` | `~/.codex/hooks.json` (or `~/.codex/config.toml`) |
| **JSON Root Schema** | Top-level keys are **hook names**: `{"edit-guard": {"PreToolUse": [...]}}` | Nested under **`"hooks"`**: `{"hooks": {"PreToolUse": [...]}}` | Nested under **`"hooks"`**: `{"hooks": {"PreToolUse": [...]}}` |
| **Supported Handlers** | `type: "command"` only (`SessionStart`, `PreInvocation`, `PostInvocation`, `Stop` use flat handler list without `matcher`) | `command`, `http`, `prompt`, `agent` (`matcher` applies on tool/event filters) | `command` (`commandWindows` on Win), `mcp_tool` (`Stop`, `UserPromptSubmit`, `Interrupt` ignore `matcher`) |
| **Tool Matcher Names** | Lowercase step types: `run_command`, `write_to_file`, `replace_file_content`, `multi_replace_file_content`, `view_file` | `Bash`, `Edit`, `Write`, `Read`, `MultiEdit`, MCP names | `Bash`, `apply_patch` (also matches `Edit\|Write`), MCP names, `spawn_agent` (`Agent`) |
| **Working Directory (`cwd`)** | Directory containing `hooks.json` (e.g. `.agents/`) | Session working directory (`cwd` in stdin) | Session working directory (`cwd` in stdin; resolve script paths from git root) |
| **Stdin Case & Fields** | **camelCase**: `hookEventName`, `toolCall.name`, `toolCall.args.CommandLine`, `fullyIdle`, `continuationActive` | **snake_case**: `hook_event_name`, `tool_name`, `tool_input`, `session_id` | **snake_case**: `hook_event_name`, `tool_name`, `tool_input`, `session_id`, `turn_id`, `permission_mode` |
| **PreToolUse Allow/Deny Output** | `{"decision": "allow" \| "deny" \| "ask" \| "force_ask", "reason": "..."}` | `{"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "allow" \| "deny" \| "ask", "permissionDecisionReason": "..."}}` or exit `2` + stderr | `{"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "allow" \| "deny", "permissionDecisionReason": "..."}}` or exit `2` + stderr |
| **Stop Hook Output** | `{"decision": "continue", "reason": "..."}` or `{"decision": "allow"}` | `{"decision": "block", "reason": "..."}` or `{}` / exit `0` | `{"continue": true \| false, "stopReason": "..."}` or exit `0` |
| **Trust / Approval Requirement** | Standard workspace trust / plugin enable | Project settings / workspace trust for subagent hooks | **Hash-Based Review Required**: Codex skips non-managed hooks until reviewed and trusted via `/hooks` (re-trust required after any script edit) |

---

## Script Robustness Requirements (Mandatory for Every Hook Script)
1. **Cross-Platform Runtime**: Write scripts in Node.js (`.mjs`) using Node built-ins only (`node:fs`, `node:path`)—zero external npm dependencies.
2. **Real JSON Stdin Parser**: Read all of `stdin` and parse with `JSON.parse(raw)` inside `try/catch`. Never parse stdin with regex or string slicing.
3. **Guaranteed Valid JSON Stdout**: Always print **exactly one valid JSON object** on `stdout` (or follow tool-specific fail-safe output).
   - On malformed stdin or unexpected internal error: Antigravity hooks print `{"decision":"ask","reason":"..."}`; Claude/Codex `PreToolUse` hooks print valid JSON asking/blocking cleanly or exit `2` with diagnostic message—never crash silently or print non-JSON noise to `stdout`.
4. **Loop Protection for `Stop` Hooks**: Track loop count / continuation flag (`continuationActive` or bounded temp-dir state) so a `Stop` verifier can never trap the agent in an infinite retry loop.
5. **Opt-In Catalog Options** (offer individually, never install without explicit approval; `"leave out"` always available):
   - **`edit-guard`** (`PreToolUse`): Flags/blocks scripted file mutations (`sed -i`, `perl -pi`, redirections, heredocs) and prompts on destructive commands (`rm -rf`, `git reset --hard`, `git push --force`).
   - **`secret-guard`** (`PreToolUse`): Blocks reads/writes targeting `.env*` (allowing `.env.example`) and credential files.
   - **`verify-gate`** (`Stop`, created disabled by default `"enabled": false` on Antigravity or explicitly opt-in on Claude/Codex): Runs fast repo lint/typecheck on source changes with max retry cap.
