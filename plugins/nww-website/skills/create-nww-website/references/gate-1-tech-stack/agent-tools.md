# Agent Tool Mappings (`create-nww-website`)

Map each neutral workflow action in `SKILL.md` and gate runbooks to your active coding environment:

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke skill** | `/create-nww-website` | `/nww-website:create-nww-website` | `$create-nww-website` or `/skills` | `/create-nww-website` | Mention `create-nww-website` in prompt |
| **Create/edit files** | `write_file` / `edit_file` | `Write` / `Edit` | `apply_patch` | Native editor tool | Output complete file changes in chat |
| **Run companion CLI scripts** | `node scripts/<tool>/index.js` from this skill root | `node scripts/<tool>/index.js` from this skill root | `node scripts/<tool>/index.js` from this skill root | `node scripts/<tool>/index.js` from this skill root | Print command for user execution |
| **Compact context between gates** | `/compact` | `/compact` | Start fresh session reading `project-docs/router-state.md` | Start fresh chat reading `project-docs/router-state.md` | Summarize gate state in `router-state.md` |
| **Live browser check (only if asked/permitted)** | `/browser` | `agent-browser` *(only with permission)* | `agent-browser` *(only with permission)* | `agent-browser` *(only with permission)* | Ask user to check browser preview manually |
| **Repo rule file outputs** | `.agents/rules/` or scoped `AGENTS.md` | `.claude/rules/` or scoped `AGENTS.md` | Scoped `AGENTS.md` | `.cursor/rules/` or scoped `AGENTS.md` | Include rules inside project `AGENTS.md` |
