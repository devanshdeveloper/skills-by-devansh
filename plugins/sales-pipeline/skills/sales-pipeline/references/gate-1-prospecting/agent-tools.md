# Agent Tool Mappings (`sales-pipeline`)

Map each neutral workflow action to your active coding environment:

| Neutral Action | Antigravity | Claude Code | Codex | Cursor | Plain-Chat Fallback |
| --- | --- | --- | --- | --- | --- |
| **Invoke skill** | `/sales-pipeline` | `/sales-pipeline:sales-pipeline` | `$sales-pipeline` or `/skills` | `/sales-pipeline` | Ask assistant to run `sales-pipeline` |
| **Create/edit state & deliverables** | Native file editor | `Write` / `Edit` | `apply_patch` | Native editor tool | Output deliverables in chat |
| **Compact context between gates** | `/compact` | `/compact` | Fresh chat reading `pipeline/<prospect>/state.json` | Fresh chat reading `pipeline/<prospect>/state.json` | Persist progress in `state.json` |
| **Follow-up scheduling (Gate 7)** | `/schedule` | Reminder/task list | Scheduled automation or reminder list | Automation or reminder list | Print dated follow-up checklist |
