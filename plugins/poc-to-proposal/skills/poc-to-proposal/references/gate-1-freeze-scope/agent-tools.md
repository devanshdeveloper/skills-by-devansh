# Agent Tool Mappings (`poc-to-proposal`)

Map each neutral workflow action to your active coding environment:

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke skill** | `/poc-to-proposal` | `/poc-to-proposal:poc-to-proposal` | `$poc-to-proposal` or `/skills` | `/poc-to-proposal` | Reference `poc-to-proposal` in prompt |
| **Structured Gate 1 interview** | `/grill-me` / interactive questions | Plain-chat Q&A | Plain-chat Q&A | Plain-chat Q&A | Ask concise batch questions in chat |
| **Isolated gate execution** | `invoke_subagent` | Subagent (`Agent`) | Subagent or single-agent sequential | Subagent or single-agent sequential | Run sequentially in main thread reading one gate |
| **Create/edit deliverables** | `write_file` / `edit_file` | `Write` / `Edit` | `apply_patch` | Native editor tool | Output file updates for user apply |
| **Compact context between gates** | `/compact` | `/compact` | Fresh chat reading `poc/<project>/state.json` | Fresh chat reading `poc/<project>/state.json` | Checkpoint progress in `state.json` |
| **Host-repo rules check (Gates 4/7)** | Host `.agents/rules/` | Host `AGENTS.md` / `.claude/rules/` | Host `AGENTS.md` | Host `AGENTS.md` / `.cursor/rules/` | Follow host repo `AGENTS.md` |
