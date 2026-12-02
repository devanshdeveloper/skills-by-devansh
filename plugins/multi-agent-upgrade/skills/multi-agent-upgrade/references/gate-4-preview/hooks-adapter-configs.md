# Hook Adapter Configs & Runtime Caveats

> [!WARNING]
> **Untested Hook Config Warning & Security Boundary**:
> 1. All hook configurations below **MUST be tested with a real run on the target repository before trusting**.
> 2. Regex command inspection is a **heuristic**: it detects common forbidden `git` commands but **cannot stop arbitrary scripted writes** such as `cp` or shell redirection (`>`, `>>`) inside shell commands.
> 3. **Never** write to user global hook files (`~/.gemini/config/hooks.json`, `~/.claude/settings.json`, `~/.codex/hooks.json`). Write only project-scoped configs explicitly approved at Gate 4.
> 4. Hooks read `.agent-lane` in the worktree root (`cwd`). Missing `.agent-lane` returns **`ask`**, never `allow`.

---

## 1. Antigravity (`.agents/hooks.json`)
* Uses top-level hook-name keys; `PreToolUse` matcher compares active tool names **verbatim** (`write_file`, `edit_file`, `run_command` — retired names like `write_to_file` do not match).
* **Note on `Stop`**: Verify live `Stop` behavior in target repo; omitted unless Stop fragment enforcement was explicitly opted in at Gate 2.

```json
{
  "multi-agent-pretool": {
    "PreToolUse": [
      {
        "matcher": "write_file|edit_file|run_command",
        "hooks": [
          {
            "type": "command",
            "command": "node ./hooks/multi-agent-guard.mjs --tool=antigravity --event=PreToolUse",
            "timeout": 10
          }
        ]
      }
    ]
  },
  "multi-agent-stop": {
    "enabled": false,
    "Stop": [
      {
        "type": "command",
        "command": "node ./hooks/multi-agent-guard.mjs --tool=antigravity --event=Stop",
        "timeout": 10
      }
    ]
  }
}
```
*(In Antigravity, hook `command` executes with working directory equal to `.agents/`, so `./hooks/multi-agent-guard.mjs` resolves to `.agents/hooks/multi-agent-guard.mjs`, while stdin `cwd` identifies the active worktree.)*

---

## 2. Claude Code (`.claude/settings.json`)
* Merge into `"hooks"` key; never overwrite existing settings/permissions.
* Note: In worktrees, `${CLAUDE_PROJECT_DIR}` points to the **main checkout**, while stdin `cwd` follows the **worktree**. Calling `node "${CLAUDE_PROJECT_DIR}/.agents/hooks/multi-agent-guard.mjs"` locates the shared script while the script resolves paths against stdin `cwd`.
* Include the optional `"Stop"` entry only if the user explicitly opted into Stop fragment blocking.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write|MultiEdit|NotebookEdit|Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node \"${CLAUDE_PROJECT_DIR}/.agents/hooks/multi-agent-guard.mjs\" --tool=claude-code --event=PreToolUse",
            "timeout": 10
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node \"${CLAUDE_PROJECT_DIR}/.agents/hooks/multi-agent-guard.mjs\" --tool=claude-code --event=Stop",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

---

## 3. Codex (`.codex/hooks.json`)
* Requires **trusted project** AND **interactive `/hooks` review and trust per hook hash** in Codex (re-review required after any edit to `.agents/hooks/multi-agent-guard.mjs`).
* Uses `PreToolUse` matching `Bash` and `apply_patch|Edit|Write` (note: stdin reports `tool_name: "apply_patch"` and patch text in `tool_input.command`).
* **Windows Path Note**: Command resolves from git root (`git rev-parse --show-toplevel`) or relative path depending on launch cwd; on Windows PowerShell, test `"command": "node .agents/hooks/multi-agent-guard.mjs --tool=codex --event=PreToolUse"` from repo root and worktree root during manual verification.

```json
{
  "description": "Multi-agent lane, reserved file, and git-boundary guard (untested until verified via /hooks)",
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "^(Bash|apply_patch|Edit|Write)$",
        "hooks": [
          {
            "type": "command",
            "command": "node .agents/hooks/multi-agent-guard.mjs --tool=codex --event=PreToolUse",
            "timeout": 10
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node .agents/hooks/multi-agent-guard.mjs --tool=codex --event=Stop",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```
