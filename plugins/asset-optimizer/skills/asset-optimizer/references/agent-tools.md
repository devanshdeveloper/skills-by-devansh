# Agent Tool Mappings (`asset-optimizer`)

Map each neutral workflow action to your active coding environment:

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke skill** | `/asset-optimizer` | `/asset-optimizer:asset-optimizer` | `$asset-optimizer` or `/skills` | `/asset-optimizer` | Ask assistant to run `asset-optimizer` |
| **Run CLI utility** | `node scripts/assets-optimizer/index.js` from skill directory | `node scripts/assets-optimizer/index.js` from skill directory | `node scripts/assets-optimizer/index.js` from skill directory | `node scripts/assets-optimizer/index.js` from skill directory | Print exact CLI command for user execution |
