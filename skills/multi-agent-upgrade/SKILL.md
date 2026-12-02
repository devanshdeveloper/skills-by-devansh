---
name: multi-agent-upgrade
description: >-
  Upgrades a repository's AGENTS.md and optional parallel-work guardrails across Claude Code,
  Codex, and Antigravity behind strict human-approved gates so concurrent agents work safely
  in isolated worktrees and write per-session changelog fragments. Use when explicitly invoked
  via /multi-agent-upgrade or when asked to prepare a repo for parallel AI agents.
disable_model_invocation: true
user_invocable: true
---

# Multi-Agent Upgrade (`multi-agent-upgrade`)

> [!IMPORTANT]
> **Human Approval Barrier (5 Gates, Zero Early Writes):**
> Nothing is written to the target repository before Gate 4 explicit approval. Every gate pauses for an explicit full-word reply: **`approve`**, **`reject`**, or **`revise`** (never use letter codes). Silence or ambiguity means **not approved**.
>
> **Component Isolation Invariant:**
> Produce **only** the components chosen at Gate 2. If the user selects only `(a) AGENTS.md multi-agent section`, write strictly the marker-wrapped section in `AGENTS.md` and create zero extra files.
>
> **Idempotent Marker Rule:**
> Inside `AGENTS.md`, place or update content strictly between `<!-- multi-agent:start -->` and `<!-- multi-agent:end -->`. Preserve all existing `AGENTS.md` content outside those markers verbatim.
>
> **Zero External Context & Grounding:**
> Derive all lanes, reserved paths, and tool notes strictly from verified facts in the target repository and verified official tool behaviors. Mark any unverified runtime behavior as `UNVERIFIED`. Never touch `.env*` files, secrets, or dependencies, and never touch global user hook files.
>
> **Context Compaction Rule:**
> At every gate transition, presentation, or pause for approval, print:
> `> [!TIP]`
> `> **Context Compaction:** You can run \`/compact\` to compact conversation history and maintain context window headroom for the next gate.`

---

## 5-Gate Execution Flow

Execute strictly in order, loading only the active gate's rulebook:

1. **Gate 1 — Detect & Report (Read-Only)** ([references/gate-1-detect/rulebook.md](references/gate-1-detect/rulebook.md)):
   Inspect existing `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.agents/`, `.claude/`, `.codex/`, active tools, git commit/clean-tree status, folder layout, existing hooks, byte limits (`24 KB` Antigravity / `32 KiB` Codex), and whether `CLAUDE.md` currently shadows `AGENTS.md`. Present report + `/compact` tip and **STOP** for `approve | reject | revise`.
2. **Gate 2 — Choose Components** ([references/gate-2-components/rulebook.md](references/gate-2-components/rulebook.md)):
   Interview one batch at a time (use `/grill-me` style where available) to select `(a)` AGENTS.md multi-agent section [default], `(b)` lane map, `(c)` changelog fragments, `(d)` optional per-tool hooks, `(e)` `CLAUDE.md` `@AGENTS.md` import, `(f)` per-tool worktree helper notes. Present selections + `/compact` tip and **STOP** for `approve | reject | revise`.
3. **Gate 3 — Lane Map & Reserved Shared Files** ([references/gate-3-lane-map/rulebook.md](references/gate-3-lane-map/rulebook.md)):
   Run if `(b)` or `(d)` is selected (otherwise confirm minimal lane note inline and continue). Propose named lanes with allowed path globs plus reserved shared files (lockfiles, manifests, migrations, schemas, routes/configs, CI, env templates) that agents request rather than edit directly. Let the human edit and **STOP** for `approve | reject | revise`.
4. **Gate 4 — Preview & Apply Approved Changes** ([references/gate-4-preview/rulebook.md](references/gate-4-preview/rulebook.md)):
   Load templates from [protocol-and-changelog.md](references/gate-4-preview/protocol-and-changelog.md) and (only if `(d)` chosen) [hooks-adapter-configs.md](references/gate-4-preview/hooks-adapter-configs.md). Show exact diffs for every file to create or update. Wait for `approve`, apply **only** approved files using IDE editor tools, print `/compact` tip, and advance to Gate 5.
5. **Gate 5 — Verify & Deliver Manual Checklist** ([references/gate-5-finish/rulebook.md](references/gate-5-finish/rulebook.md)):
   Re-read written files, validate JSON/frontmatter/links, deliver the target-repo manual test checklist (add zero automated tests), and present the final Walkthrough separating verified facts from `UNVERIFIED` items.
