# Gate 4: Exact Diff Preview & Idempotent Apply

## Pre-Conditions
Nothing has been written to the target repository yet. Present exact diffs for **only** the components approved in Gates 2 and 3.

---

## Step 1: Idempotent `AGENTS.md` Merge Rules
* Locate `AGENTS.md` at the repository root (create only if missing and approved).
* Check for `<!-- multi-agent:start -->` and `<!-- multi-agent:end -->`:
  - **Both present**: Replace strictly the text between (and including) those two markers. Preserve every byte outside the markers untouched.
  - **Absent**: Append the marker-wrapped block at the end of `AGENTS.md` without rewriting or reordering existing sections.
* Re-check total `AGENTS.md` byte size against **Antigravity's `24,000`-byte per-file limit** and **Codex's `32,768`-byte (`32 KiB`) combined `project_doc_max_bytes` limit**.

---

## Step 2: Component-Scoped File Preview
Preview exact diffs **only** for chosen components:
1. **`(a)` `AGENTS.md` multi-agent section**: ~40-line compact block from [protocol-and-changelog.md](protocol-and-changelog.md). If `(f)` was also chosen, reference `@.agents/multi-agent-protocol.md` (otherwise keep `(a)` 100% self-contained).
2. **`(e)` `CLAUDE.md` import** *(only if selected)*: Append or insert `@AGENTS.md` cleanly while keeping `CLAUDE.md` under ~200 lines.
3. **`(b)` Lane map** *(only if selected)*: `.agents/multi-agent-lanes.json` + `.agent-lane` entry in `.gitignore` (+ `.claude/worktrees/` if Claude Code is active).
4. **`(c)` Changelog fragments** *(only if selected)*: `.agents/changelog/pending/.gitkeep` (+ fragment spec and integration protocol inside `(a)` or `.agents/multi-agent-protocol.md`).
5. **`(f)` Per-tool worktree helper notes** *(only if selected)*: `.agents/multi-agent-protocol.md` + optional `.worktreeinclude` suggestion (never create `.env` files).
6. **`(d)` Hooks per tool** *(only if selected)*: `.agents/hooks/multi-agent-guard.mjs` (copied from `assets/multi-agent-guard.mjs`) + chosen project configs only (`.agents/hooks.json`, `.claude/settings.json`, `.codex/hooks.json`) from [hooks-adapter-configs.md](hooks-adapter-configs.md). Never modify `~/.claude/`, `~/.codex/`, or `~/.gemini/config/` global hooks.

---

## Gate 4 Approval Barrier
Display every file path, size estimate, action (`create | update | merge`), and exact diff.
Print the `/compact` tip and **STOP** for explicit **`approve`**, **`reject`**, or **`revise`**.
Once `approve` is received, apply **only** the approved files using IDE editor tools (`write_file` / `edit_file`), halting immediately on any error, then proceed to Gate 5.
