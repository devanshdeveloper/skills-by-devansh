# Agent Tool Mappings (`onboard`)

Map each neutral execution action to your active coding environment (generated onboarding artifacts continue to target Claude Code, Codex, and Antigravity as selected in `--tools`):

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke explicitly** | `/onboard` | `/onboard:onboard` | `$onboard` or `/skills` | `/onboard` | Reference `onboard` explicitly in chat |
| **Create/edit target files** | `write_to_file` / `edit_file` / `replace_file_content` | `Write` / `Edit` | `apply_patch` | Native editor tool | Print approved diffs for manual apply |
| **Read target files** | `read_file` / `view_file` | `Read` | File read tool | Native read tool | Ask user to share target snippets |
| **Run read-only audit/smoke checks** | `run_command` | `Bash` | Shell command | Terminal tool | Print commands for user execution |
| **Compact context between gates** | `/compact` | `/compact` | Start fresh chat at approved Gate recap | Start fresh chat at approved Gate recap | Re-read Gate recap before continuing |
