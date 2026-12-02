# Agent Tool Mappings (`multi-agent-upgrade`)

Map each neutral execution action to your active coding environment (target-repo outputs continue to cover Claude Code, Codex, Antigravity, and generic `AGENTS.md` / worktree tools as chosen by the user):

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke explicitly** | `/multi-agent-upgrade` | `/multi-agent-upgrade:multi-agent-upgrade` | `$multi-agent-upgrade` or `/skills` | `/multi-agent-upgrade` | Request `multi-agent-upgrade` in chat |
| **Batch interviews (Gate 2)** | `/grill-me` / `ask_question` | Plain chat batch questions | Plain chat batch questions | Plain chat batch questions | Ask numbered options one batch at a time |
| **Create/edit target files** | `write_file` / `edit_file` | `Write` / `Edit` | `apply_patch` | Native editor tool | Present exact file diff for manual apply |
| **Read-only shell inspection** | `run_command` | `Bash` | Shell command | Terminal tool | Ask user to paste command output |
| **Compact context between gates** | `/compact` | `/compact` | Start fresh chat from Gate summary | Start fresh chat from Gate summary | Re-anchor on last approved Gate recap |
