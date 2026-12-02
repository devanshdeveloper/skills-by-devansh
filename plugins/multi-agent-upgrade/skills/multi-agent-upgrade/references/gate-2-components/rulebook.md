# Gate 2: Choose Components (Interactive Batches)

## Purpose
Let the human choose exactly which multi-agent components to generate. Only chosen components are produced in Gates 3–4. Interview one decision batch at a time (see [agent-tools.md](../gate-1-detect/agent-tools.md)) with a clear recommendation and an option to leave out.

---

## Component Menu (One Batch at a Time)

### Batch 1 — Core Instruction Layer
* **(a) `AGENTS.md` multi-agent section** `[Recommended / Default]`:
  Adds a compact (~40-line), idempotent section wrapped in `<!-- multi-agent:start -->` and `<!-- multi-agent:end -->` markers. If **only `(a)`** is chosen, zero extra files are created.
* **(e) `CLAUDE.md` `@AGENTS.md` import** `[Recommended if CLAUDE.md exists and Claude Code is in use]`:
  Adds `@AGENTS.md` to `CLAUDE.md` (or creates a minimal `CLAUDE.md` importing `@AGENTS.md` if needed) so Claude Code loads the shared rules alongside project instructions. *(Skip if no `CLAUDE.md` exists and user prefers Claude Code's native `AGENTS.md` fallback.)*

### Batch 2 — Worktree Workflow Choice (Always Ask; Obey Strictly)
Always ask the user **which git worktree workflow/tool** this repository should target (never assume one automatically, and allow leaving worktree customization out):
1. **Plain Git worktree** (`git worktree add`)
2. **Claude Code worktree** (`claude --worktree <name>` / `.worktreeinclude`)
3. **Codex / Antigravity built-in worktrees**
4. **Worktrunk (`git-wt` / `wt`)** *(optional CLI wrapper)*
5. **Custom / user-specified worktree workflow** *(obey the user's exact instructions)*
6. **Leave out / skip** *(do not add tool-specific worktree instructions or files)*

Record the chosen worktree workflow(s). Offer **(g) Worktrunk sub-options** below **only** if the user explicitly chose **Worktrunk**.

### Batch 3 — Coordination, Changelog & Helper Notes
* **(b) Lane map** (`.agents/multi-agent-lanes.json`):
  Formalizes named ownership lanes, allowed path globs, and the reserved shared-files list derived in Gate 3. Required if hooks `(d)` are selected.
* **(c) Changelog fragments**:
  Creates `.agents/changelog/pending/.gitkeep` and documents the per-session fragment format (`.agents/changelog/pending/<UTC-timestamp>_<lane>_<tool>_<task-slug>.md`) plus the 10-file integration workflow.
* **(f) Worktree helper notes & referenced protocol** (`.agents/multi-agent-protocol.md` + optional `.worktreeinclude` check):
  Stores detailed workflows strictly for the worktree tool(s) selected in Batch 2 so `AGENTS.md` stays compact. Omit if user chose `Leave out / skip`.

### Batch 4 — Hard Enforcement Hooks Across Coding Tools (Optional)
* **(d) Hooks across coding tools** *(default recommendation when opted in: configure **all three** supported coding tools — **Antigravity, Claude Code, Codex** — or let user trim/choose a subset)*:
  Installs ONE cross-platform Node.js guard script (`.agents/hooks/multi-agent-guard.mjs`) wired into every selected tool's project hook config (`.agents/hooks.json`, `.claude/settings.json`, `.codex/hooks.json`), enforcing `.agent-lane` paths, reserved files, forbidden git commands (heuristic regex), and optional `Stop` changelog checks. Never modifies user global hook files. Note: tools without native `PreToolUse` configs still receive `AGENTS.md` rules and (if Worktrunk is chosen) tool-agnostic Worktrunk hooks.

### Batch 5 — Optional Worktrunk Components `(g)` *(Show ONLY If User Chose Worktrunk in Batch 2)*
* **(g1) Project `.config/wt.toml` hooks**: Adds blocking `[pre-start]` and `[pre-merge]` hooks running `node .agents/hooks/multi-agent-guard.mjs --worktrunk=...` (auto-includes copying `.agents/hooks/multi-agent-guard.mjs`; tool-agnostic across all coding tools). Never writes user config or `approvals.toml`.
* **(g2) `AGENTS.md` Worktrunk worktree-creation note**: Documents `<wt-bin> switch --create <branch>` and the default-branch `--base` pitfall (uncommitted/unmerged `AGENTS.md` upgrades need commit or `--base @`).
* **(g3) Optional full-word `[aliases]` in `.config/wt.toml`**: Adds `start-agent-session` and `finish-agent-session` using portable `git-wt` / `wt` detection.
* **(g4) Per-worktree dev-server port rule**: Adds `{{ branch | hash_port }}` guidance **only** if the repo runs a local dev server.

---

## Gate 2 Approval Barrier
Summarize chosen worktree workflow(s), chosen components, and skipped components explicitly. Confirm which coding tools (`antigravity`, `claude-code`, `codex`) are targeted for `(d)` hooks (defaulting to all three when `(d)` is opted in). Print the context handover reminder and **STOP** for `approve | reject | revise`.
