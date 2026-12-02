# Gate 5: Verify & Deliver Manual Test Checklist

## Step 1: Post-Apply Verification (Zero Automated Tests Added)
Re-read every file written or modified in Gate 4 once and verify:
1. **`AGENTS.md` Integrity**: Markers `<!-- multi-agent:start -->` and `<!-- multi-agent:end -->` match; surrounding content is untouched; total bytes remain below `24,000 B` (Antigravity) and `32,768 B` (Codex cumulative).
2. **File Scope**: Confirm only Gate 2 / Gate 4 approved files were created or modified (check `git status --short`).
3. **JSON & Syntax Validation**: If `.agents/multi-agent-lanes.json` or any hook config (`.agents/hooks.json`, `.claude/settings.json`, `.codex/hooks.json`) was written, validate with `JSON.parse` and run `node --check .agents/hooks/multi-agent-guard.mjs`.
4. **Honest Ledger**: Explicitly list any hook configs as **untested at runtime** and mark Antigravity worktree rule/subagent inheritance as **UNVERIFIED**.

---

## Step 2: Deliver Target-Repo Manual Test Checklist
Present this checklist tailored to the components actually installed:

* [ ] **Only Chosen Components Exist**: `git status` shows only the files approved at Gate 4; re-running `/multi-agent-upgrade` updates strictly inside `<!-- multi-agent:start -->`...`<!-- multi-agent:end -->` without duplicating text or altering other `AGENTS.md` sections.
* [ ] **Worktree & Branch Isolation**: Creating two separate worktrees (`agent/<lane-a>/<slug>` and `agent/<lane-b>/<slug>`) keeps `HEAD` and index isolated while preventing either branch from being checked out twice.
* [ ] **Shared-Directory Conflict Check (If Claude Code Active)**: Confirm `AGENTS.md` loads in Claude Code (either via no `CLAUDE.md` present, or via `@AGENTS.md` inside `CLAUDE.md`).
* [ ] **Changelog Fragment Workflow**: Finish a mock session in one worktree, confirm `.agents/changelog/pending/<UTC-timestamp>_<lane>_<tool>_<task-slug>.md` lists `git diff --name-only <base>...HEAD`, and test the human integration step keeping pending files $\le 10$.
* [ ] **Hook Smoke Tests *(only if `(d)` hooks installed)***:
  - Without `.agent-lane`, a simulated write returns `ask` (never silent `allow`).
  - With `.agent-lane` set to a valid lane, a write inside `allowed` returns `allow`; a write outside `allowed` or inside `reserved` returns `deny`.
  - A `run_command` / `Bash` payload containing `git reset --hard` or `git push --force` returns `deny`.
  - In **Codex**, open `/hooks`, review, and approve the script hash; test `apply_patch` interception in a real worktree.
  - In **Antigravity**, test a real `write_file` / `edit_file` inside a worktree and verify whether `.agents/rules/*.md` and `.agents/hooks.json` fire inside `New worktree mode` and `branch` subagent worktrees (currently **UNVERIFIED** in official docs).
  - Test `Stop` hook once with no pending fragment (confirm block/continue) and once with fragment or `stop_hook_active`/`continuationActive: true` (confirm exit without infinite loop).

---

## Step 3: Present Walkthrough
Deliver a concise summary listing:
* Files created or updated (with byte/line counts)
* Components skipped
* What was verified (exact checks)
* What was NOT verified (runtime hook tests, UNVERIFIED tool behaviors)
