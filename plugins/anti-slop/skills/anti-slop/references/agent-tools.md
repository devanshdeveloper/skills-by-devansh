# Agent Tool Mappings (`anti-slop`)

Map each neutral workflow action in `SKILL.md` to your active coding environment, falling back to plain-chat collaboration when a native helper is unavailable:

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke explicitly** | `/anti-slop` | `/anti-slop:anti-slop` | `$anti-slop` or `/skills` | `/anti-slop` | Paste request mentioning `anti-slop` |
| **Source file edits** | `edit_file` / `replace_file_content` | `Edit` / `Write` | `apply_patch` | Native editor tool | Print exact diff for user apply |
| **Browser inspection** *(only when user explicitly asks or grants permission)* | `/browser` | Check/install `agent-browser` via web search **only** with user permission | Check/install `agent-browser` via web search **only** with user permission | Check/install `agent-browser` via web search **only** with user permission | Stop and ask user for rendered DOM text |
| **Keep / whitelist rules** | `.agents/rules/anti-slop.md` or `.agents/anti-slop-keep.md` | Target repo rule / whitelist file (`anti-slop-keep.md`) | Target repo rule / whitelist file | Target repo rule / `.cursor/rules/` | Inline kept patterns in prompt |
