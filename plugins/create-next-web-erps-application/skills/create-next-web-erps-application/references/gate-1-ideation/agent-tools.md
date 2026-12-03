# Agent Tool Mappings (`create-next-web-erps-application`)

Map each neutral workflow action to your active coding environment:

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke explicitly** | `/create-next-web-erps-application` | `/create-next-web-erps-application:create-next-web-erps-application` | `$create-next-web-erps-application` or `/skills` | `/create-next-web-erps-application` | Request `create-next-web-erps-application` in chat |
| **One-by-one interview (Gate 1)** | `/grill-me` style or `ask_question` | Plain chat one question at a time | Plain chat one question at a time | Plain chat one question at a time | Ask one numbered question with `(Recommended)` option |
| **Create/edit files** | `write_file` / `edit_file` | `Write` / `Edit` | `apply_patch` | Native editor tool | Present exact file diff for manual apply |
| **Read-only inspection & checks** | `run_command` | `Bash` | Shell command | Terminal tool | Ask user to run command and paste output |
| **Compact context between gates** | `/compact` | `/compact` | Start fresh chat reading `state.json` | Start fresh chat reading `state.json` | Re-anchor on `state.json` and last approved gate |
