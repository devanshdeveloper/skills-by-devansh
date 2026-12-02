---
name: multi-agent-upgrade
description: >-
  Upgrades a repository's AGENTS.md and optional parallel-work guardrails across Claude Code,
  Codex, Cursor, and Antigravity behind strict human-approved gates so concurrent agents work safely
  in isolated worktrees and write per-session changelog fragments. Use when explicitly invoked
  to prepare a repository for parallel AI agents.
disable-model-invocation: true
---

# Multi-Agent Upgrade (`multi-agent-upgrade`)

> [!IMPORTANT]
> **Human Approval Barrier (5 Gates, Zero Early Writes):**
> Nothing is written to the target repository before Gate 4 explicit approval. Every gate pauses for an explicit full-word reply: **`approve`**, **`reject`**, or **`revise`** (never use letter codes). Silence or ambiguity means **not approved**.
>
> **User-Controlled Worktree & Component Isolation:**
> Always ask the user **which git worktree workflow/tool** they want (`git worktree`, `claude --worktree`, `Codex / Antigravity`, optional `Worktrunk`, custom instructions, or leave out) and **strictly obey their choice**. Never assume or force Worktrunk or emit unchosen components. Produce **only** what was approved at Gate 2: if the user selects only `(a) AGENTS.md multi-agent section`, write strictly the marker-wrapped section in `AGENTS.md` and create zero extra files.
>
> **Idempotent Marker Rule:**
> Inside `AGENTS.md`, place or update content strictly between `<!-- multi-agent:start -->` and `<!-- multi-agent:end -->`. Preserve all existing `AGENTS.md` content outside those markers verbatim.
>
> **Zero External Context & Grounding:**
> Derive all lanes, reserved paths, and tool notes strictly from verified facts in the target repository and verified official tool behaviors. Mark any unverified runtime behavior as `UNVERIFIED`. Never touch `.env*` files, secrets, or dependencies, and never touch global user hook files.
>
> **Context Handover Rule:**
> At every gate transition, presentation, or pause for approval, include a brief reminder to compact conversation history (if supported) or start a fresh session anchored on the approved Gate summary (see [agent-tools.md](references/gate-1-detect/agent-tools.md)).

---

## 5-Gate Execution Flow

Execute strictly in order, loading only the active gate's rulebook ([agent-tools.md](references/gate-1-detect/agent-tools.md) maps tool actions across Antigravity, Claude Code, Codex, and Cursor):

1. **Gate 1 — Detect & Report (Read-Only)** ([references/gate-1-detect/rulebook.md](references/gate-1-detect/rulebook.md)):
   Inspect existing `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.agents/`, `.claude/`, `.codex/`, active tools, git commit/clean-tree status, folder layout, existing hooks, Worktrunk binary (`git-wt` vs `wt`) and `.config/wt.toml` (read-only), byte limits (`24 KB` Antigravity / `32 KiB` Codex), and whether `CLAUDE.md` shadows `AGENTS.md`. Present report + context handover reminder and **STOP** for `approve | reject | revise`.
2. **Gate 2 — Choose Worktree Tool & Components** ([references/gate-2-components/rulebook.md](references/gate-2-components/rulebook.md)):
   Interview the user one batch at a time: **always ask which worktree workflow/tool the user wants** (or leave out) and select `(a)` AGENTS.md multi-agent section [default], `(b)` lane map, `(c)` changelog fragments, `(d)` hooks across selected/all coding tools, `(e)` `CLAUDE.md` `@AGENTS.md` import, `(f)` worktree helper notes, and `(g)` optional Worktrunk (`(g1)`–`(g4)`, **only** if user chose Worktrunk). Present selections + context handover reminder and **STOP** for `approve | reject | revise`.
3. **Gate 3 — Lane Map & Reserved Shared Files** ([references/gate-3-lane-map/rulebook.md](references/gate-3-lane-map/rulebook.md)):
   Run if `(b)`, `(d)`, or `(g1)` is selected (otherwise confirm minimal lane note inline and continue). Propose named lanes with allowed path globs plus reserved shared files (including `.config/wt.toml` if `(g1)` is selected) that agents request rather than edit directly. Let the human edit and **STOP** for `approve | reject | revise`.
4. **Gate 4 — Preview & Apply Approved Changes** ([references/gate-4-preview/rulebook.md](references/gate-4-preview/rulebook.md)):
   Load templates from [protocol-and-changelog.md](references/gate-4-preview/protocol-and-changelog.md), (only if `(d)` chosen) [hooks-adapter-configs.md](references/gate-4-preview/hooks-adapter-configs.md), and (only if Worktrunk `(g)` chosen) [worktrunk.md](references/gate-4-preview/worktrunk.md). Show exact diffs for every file to create or update. Wait for `approve`, apply **only** approved files using native file editor tools, print context handover reminder, and advance to Gate 5.
5. **Gate 5 — Verify & Deliver Manual Checklist** ([references/gate-5-finish/rulebook.md](references/gate-5-finish/rulebook.md)):
   Re-read written files, validate JSON/frontmatter/links, deliver the target-repo manual test checklist (add zero automated tests), and present the final Walkthrough separating verified facts from `UNVERIFIED` items.
