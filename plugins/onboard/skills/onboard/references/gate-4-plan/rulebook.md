# Gate 4: Consolidated Write Plan & Per-File Approval

## Purpose
Consolidate all Gate 2 & Gate 3 approved items into the minimal, single-source-of-truth file list, validate sizes against official limits, surface diffs for existing files, and gather explicit per-file approval before any write.

---

## Step 1: Single-Source-of-Truth Consolidation
* Merge overlapping instructions across tools into shared paths first (`./AGENTS.md`, `./.agents/skills/<name>/SKILL.md`).
* Include tool-specific files (`./CLAUDE.md`, `.claude/settings.json`, `.codex/config.toml`, `.codex/hooks.json`, `.agents/hooks.json`, etc.) **only** when the verified matrix proves they are required and the human explicitly opted in at Gate 2.
* Verify **zero** files outside the Gate 0 scope (`--tools`, `--only`, `--skip`, `--scope`) appear in the plan.

---

## Step 2: Existing-File Handling (`--existing`)
* **`keep` (default)**: Exclude any path that already exists on disk from writes (list it as `SKIPPED (existing: keep)`). Never overwrite.
* **`merge`**: Present the exact unified diff or section-by-section additions preserving all existing user lines; merge happens only per approved section.
* **`replace`**: Present full before/after diff and require explicit per-file confirmation of overwrite.

---

## Step 3: Plan Table & User-Scope Separate Approval
Present the complete planned file table:

| # | Target Path | Tool(s) Served | Estimated Bytes / Lines | Tool Limit Check | Action (`new \| merge \| replace \| keep-skip`) | Approval Status |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |

* **User-Scope Barrier**: List every file under `~/.claude/`, `~/.codex/`, `~/.gemini/`, or `~/.agents/` separately with its **full resolved home path**, requiring individual explicit approval per user-level path.

---

## Gate 4 Approval Barrier
Require explicit per-file confirmation (e.g., `approve all listed` or explicit per-number decisions) and confirm final `approve | reject | revise`.
Print the context handover reminder and **STOP**.
* **If `--mode plan`**: Workflow ends cleanly here after Gate 4 plan review with zero files written.
