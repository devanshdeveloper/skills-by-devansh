# Agent Tool Mappings (`create-nextjs-website`)

Map each neutral workflow action to your active coding environment:

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke skill** | `/create-nextjs-website` | `/create-nextjs-website:create-nextjs-website` | `$create-nextjs-website` or `/skills` | `/create-nextjs-website` | Ask assistant to scaffold Next.js app |
| **Create/edit files** | Native file editor | `Write` / `Edit` | `apply_patch` | Native editor tool | Output file contents in chat |
| **Run CLI / build commands** | Shell execution tool | `Bash` | Shell command | Terminal tool | Print shell commands for user run |
