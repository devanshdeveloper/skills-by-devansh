# Gate 2: Artifact Interview & Specification Assembly

## Purpose
Let the human decide the exact content, scope, and opt-in status of each approved artifact—one artifact at a time—strictly grounded in Gate 1 discovery facts.

---

## Sub-Reference Loading Rules
Read **only** the sub-reference files under `references/gate-2-interview/` matching the artifacts approved in Gate 0:
* `agents-md` or `claude-md` -> [agents-claude-md.md](agents-claude-md.md)
* `rules` or `subagents` -> [rules-and-subagents.md](rules-and-subagents.md)
* `skills`, `mcp-servers`, or `settings` -> [skills-and-mcp-settings.md](skills-and-mcp-settings.md)
* `hooks` -> [hooks-specs.md](hooks-specs.md)

Never read sub-references for unselected artifacts. Never bring up unselected artifacts in chat.

---

## Interview Modes (`--interview`)

### Mode A: `grill` (Default)
Walk through decisions **one item at a time**:
1. State the decision point (e.g., an `AGENTS.md` section, a rule file, a subagent, or a single hook).
2. Provide a concise **Recommended** option backed by Gate 1 evidence, **1-2 concrete alternatives**, and an explicit **"leave out"** option.
3. Wait for the user's choice before moving to the next item.

### Mode B: `recommend`
For the active artifact:
1. Present the complete proposed set of sections/entries once, tagged with `[Recommended]` and byte/line estimates.
2. Invite the user to **accept**, **edit**, or **remove (`leave out`)** per item in one pass.
3. Confirm the resulting item-by-item selection before advancing to the next artifact or Gate 3.

---

## Strict Grounding Rules
* Every path, script, dependency version, or architectural claim must come from Gate 1 verified reads or explicit user answers.
* Never invent CLI commands, npm scripts, test frameworks, or deploy commands. Commands are written only if verified in `package.json`, CI configs, or lockfiles (run commands to double-check only if the user explicitly approves running them).
* Never embed examples, templates, or brand names from external projects.

---

## Gate 2 Approval Barrier
Once all selected artifacts have completed interview decisions:
Present the compiled decision summary per artifact (including every `"leave out"` choice and `--existing` policy impact), print the context handover reminder, and **STOP**. Require explicit `approve`, `reject`, or `revise`.
