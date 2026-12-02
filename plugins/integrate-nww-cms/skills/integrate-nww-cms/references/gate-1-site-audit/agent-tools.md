# Agent Tool Mappings (`integrate-nww-cms`)

Map each neutral workflow action to your active coding environment:

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke explicitly** | `/integrate-nww-cms` | `/integrate-nww-cms:integrate-nww-cms` | `$integrate-nww-cms` or `/skills` | `/integrate-nww-cms` | Reference `integrate-nww-cms` in prompt |
| **Create/edit files** | Native file editor | `Write` / `Edit` | `apply_patch` | Native editor tool | Output exact diff |
| **Compact context between gates** | `/compact` | `/compact` | Start fresh chat reading `.nww-cms/state.json` | Start fresh chat reading `.nww-cms/state.json` | Rely on `.nww-cms/state.json` checkpoint |
| **Run companion scripts** | `node scripts/cms-state.mjs` from skill directory | `node scripts/cms-state.mjs` from skill directory | `node scripts/cms-state.mjs` from skill directory | `node scripts/cms-state.mjs` from skill directory | Print script invocation |
