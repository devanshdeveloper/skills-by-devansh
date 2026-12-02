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
1. **`(a)` `AGENTS.md` multi-agent section**: ~40-line compact block from [protocol-and-changelog.md](protocol-and-changelog.md), matching strictly the worktree workflow(s) selected in Gate 2 Batch 2 (or omitting tool-specific worktree notes if the user chose `Leave out / skip`). If `(f)` was also chosen, reference `@.agents/multi-agent-protocol.md` (otherwise keep `(a)` 100% self-contained).
2. **`(e)` `CLAUDE.md` import** *(only if selected)*: Append or insert `@AGENTS.md` cleanly while keeping `CLAUDE.md` under ~200 lines.
3. **`(b)` Lane map** *(only if selected)*: `.agents/multi-agent-lanes.json` + `.agent-lane` entry in `.gitignore` (+ `.claude/worktrees/` if Claude Code is active). Include `.config/wt.toml` in `reserved` if `(g1)` is selected or `.config/wt.toml` exists.
4. **`(c)` Changelog fragments** *(only if selected)*: `.agents/changelog/pending/.gitkeep` (+ fragment spec and integration protocol inside `(a)` or `.agents/multi-agent-protocol.md`).
5. **`(f)` Worktree helper notes** *(only if selected)*: `.agents/multi-agent-protocol.md` tailored strictly to the chosen worktree tool(s) + optional `.worktreeinclude` suggestion (never create `.env` files).
6. **`(d)` Hooks across coding tools** *(only if selected)*: `.agents/hooks/multi-agent-guard.mjs` (copied from `assets/multi-agent-guard.mjs`) + project configs for **all** approved coding tools (`.agents/hooks.json`, `.claude/settings.json`, `.codex/hooks.json`) from [hooks-adapter-configs.md](hooks-adapter-configs.md). Never modify `~/.claude/`, `~/.codex/`, or `~/.gemini/config/` global hooks.
7. **`(g)` Worktrunk integration** *(strictly ONLY if user chose **Worktrunk** in Gate 2 Batch 2)*: Load [worktrunk.md](worktrunk.md) and preview **only** approved `(g1)`–`(g4)` items:
   - `(g1)` `.config/wt.toml` + copy `.agents/hooks/multi-agent-guard.mjs` (so committed `.config/wt.toml` never uses machine-local skill paths).
   - `(g2)` `AGENTS.md` Worktrunk worktree-creation note (using detected `<wt-bin>` and explicit `--base` default-branch warning).
   - `(g3)` Full-word `[aliases]` (`start-agent-session`, `finish-agent-session`) in `.config/wt.toml`.
   - `(g4)` Opt-in `{{ branch | hash_port }}` dev-server port snippet (only if repo runs a local dev server).
   - Never run Worktrunk installers, never touch user-level Worktrunk config or `approvals.toml`, and never emit `--yes`.

---

## Gate 4 Approval Barrier
Display every file path, size estimate, action (`create | update | merge`), and exact diff.
Print the context handover reminder and **STOP** for explicit **`approve`**, **`reject`**, or **`revise`**.
Once `approve` is received, apply **only** the approved files using native file editor tools, halting immediately on any error, then proceed to Gate 5.
