# Gate 2: Choose Components (Interactive Batches)

## Purpose
Let the human choose exactly which multi-agent components to generate. Only chosen components are produced in Gates 3–4. If `/grill-me` style questioning is available in the session, present one decision batch at a time with a clear recommendation and an option to leave out.

---

## Component Menu (One Batch at a Time)

### Batch 1 — Core Instruction Layer
* **(a) `AGENTS.md` multi-agent section** `[Recommended / Default]`:
  Adds a compact (~40-line), idempotent section wrapped in `<!-- multi-agent:start -->` and `<!-- multi-agent:end -->` markers. If **only `(a)`** is chosen, zero extra files are created.
* **(e) `CLAUDE.md` `@AGENTS.md` import** `[Recommended if CLAUDE.md exists and Claude Code is in use]`:
  Adds `@AGENTS.md` to `CLAUDE.md` (or creates a minimal `CLAUDE.md` importing `@AGENTS.md` if needed) so Claude Code loads the shared rules alongside project instructions. *(Skip if no `CLAUDE.md` exists and user prefers Claude Code's native `AGENTS.md` fallback.)*

### Batch 2 — Coordination, Changelog & Helper Notes
* **(b) Lane map** (`.agents/multi-agent-lanes.json`):
  Formalizes named ownership lanes, allowed path globs, and the reserved shared-files list derived in Gate 3. Required if hooks `(d)` are selected.
* **(c) Changelog fragments**:
  Creates `.agents/changelog/pending/.gitkeep` and documents the per-session fragment format (`.agents/changelog/pending/<UTC-timestamp>_<lane>_<tool>_<task-slug>.md`) plus the 10-file integration workflow.
* **(f) Per-tool worktree helper notes & referenced protocol** (`.agents/multi-agent-protocol.md` + optional `.worktreeinclude` check):
  Stores detailed worktree workflows (`claude --worktree`, Codex `$CODEX_HOME/worktrees`, Antigravity New worktree mode + Local degraded fallback) so `AGENTS.md` stays compact.

### Batch 3 — Hard Enforcement Hooks (Optional)
* **(d) Hooks per tool (`claude-code`, `codex`, `antigravity`)**:
  Installs ONE cross-platform Node.js guard script (`.agents/hooks/multi-agent-guard.mjs`) wired into selected project hook configs (`.agents/hooks.json`, `.claude/settings.json`, `.codex/hooks.json`), enforcing `.agent-lane` paths, reserved files, forbidden git commands (heuristic regex), and optional `Stop` changelog checks. Never modifies user global hook files.

---

## Gate 2 Approval Barrier
Summarize chosen components vs skipped components explicitly. Confirm which tools (`claude-code`, `codex`, `antigravity`) are targeted for `(d)` and `(f)` if selected. Print the `/compact` tip and **STOP** for `approve | reject | revise`.
