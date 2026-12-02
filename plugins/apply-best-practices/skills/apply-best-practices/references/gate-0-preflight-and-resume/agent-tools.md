# Agent Tool Mappings (`apply-best-practices`)

Map each neutral workflow action to your active coding environment:

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke explicitly** | `/apply-best-practices` | `/apply-best-practices:apply-best-practices` | `$apply-best-practices` or `/skills` | `/apply-best-practices` | Mention `apply-best-practices` explicitly |
| **Edit files** | `write_file` / `edit_file` | `Write` / `Edit` | `apply_patch` | Native editor tool | Output exact patch |
| **Compact context between gates** | `/compact` | `/compact` | Start fresh chat reading `best-practices/state.json` | Start fresh chat reading `best-practices/state.json` | Summarize state into `best-practices/state.json` |
| **Verify runtime UI (optional)** | `/browser` *(only with explicit user request/permission)* | `agent-browser` *(only with permission)* | `agent-browser` *(only with permission)* | `agent-browser` *(only with permission)* | Run static build/lint only and ask user |
| **Distill repo rule (Gate 5)** | `.agents/rules/best-practices.md` | `.claude/rules/best-practices.md` | `AGENTS.md` | `.cursor/rules/best-practices.mdc` | Append concise note to project `README.md` |
