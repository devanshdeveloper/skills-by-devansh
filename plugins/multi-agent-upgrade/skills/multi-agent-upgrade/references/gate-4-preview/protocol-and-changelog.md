# `AGENTS.md` Template, Changelog Fragments & Worktree Notes

## 1. Compact `AGENTS.md` Multi-Agent Section (~40 Lines)
*(Wrap verbatim inside `AGENTS.md`. Tailor the **Worktree Workflow & Tool Notes** bullets strictly to what the user chose in Gate 2 Batch 2: emit only plain `git worktree`, Claude `--worktree`, Codex/Antigravity, Worktrunk `(g2)` from [worktrunk.md](worktrunk.md), custom user instructions, or omit tool-specific worktree bullets if the user chose `Leave out / skip`. If `(c)` is NOT chosen, omit the changelog fragment bullets unless approved.)*

```markdown
<!-- multi-agent:start -->
## Multi-Agent Parallel Work Protocol
- **Worktree & Branch Isolation**: Work in your own dedicated Git worktree on an assigned branch `agent/<lane>/<task-slug>` chosen by the human or orchestrator using the project's approved worktree workflow. Never choose, switch, delete, or force-move branches. If you are not in a dedicated worktree or have no assigned lane, **stop and ask**.
- **Ownership Lanes & Reserved Files**: Edit only files inside your assigned lane (see `.agents/multi-agent-lanes.json` / `.agent-lane` if present). Never edit reserved shared files (lockfiles, manifests, schemas, migrations, routes/configs, CI, `.env*`, root `CHANGELOG.md`); post a **Shared Change Request** in your changelog fragment instead.
- **Stale-Read Rule**: Re-read every target file immediately before editing. Use targeted exact-match edits; never overwrite an existing file wholesale. If a file changed since your last read, stop and re-plan.
- **Git Boundary**: Forbidden: `git reset --hard`, `git branch -D`, `git push --force`, `git checkout`/`git switch` to another branch, `git stash` (shared across worktrees), `git gc`, `git worktree remove`/`prune` from inside a worktree, `git add -A`, `git add .`, `git commit -a`, `git rebase`/`git merge` onto the base branch, and pushing to `main`/`master`. Stage **only** files you changed. Integration is a separate human-approved step.
- **Edit Rule**: Edit only with native editor tools; never use scripts, shell redirection, `sed`, `perl`, `awk`, or codemods.
- **Completion & Changelog Fragment**: Before finishing, write `.agents/changelog/pending/<UTC-timestamp>_<lane>_<tool>_<task-slug>.md` using `git diff --name-only <base>...HEAD`, then report.
- **Selected Worktree Workflow & Tool Notes** *(keep ONLY bullets matching Gate 2 selections)*:
  - **Plain Git Worktree** *(if chosen)*: `git worktree add -b agent/<lane>/<task-slug> ../<repo>-<lane>-<task-slug> <base>`; set git-ignored `.agent-lane` before editing.
  - **Claude Code** *(if active / chosen)*: `claude --worktree <name>` uses `.claude/worktrees/<name>` (`worktree-<name>`); `.worktreeinclude` copies ignored setup files; subagent `isolation: worktree` does not load worktree `CLAUDE.md`/rules; hook `cwd` follows worktree while `${CLAUDE_PROJECT_DIR}` stays at main checkout. Reads `AGENTS.md` only if no `CLAUDE.md`/`CLAUDE.local.md` exists (otherwise keep `@AGENTS.md`).
  - **Codex** *(if active / chosen)*: Managed worktrees in `$CODEX_HOME/worktrees` start in detached `HEAD` (`Create branch here` makes a branch); `AGENTS.md` chain truncates at `project_doc_max_bytes` (`32 KiB` default); `.codex/hooks.json` requires trusted project + `/hooks` review per hook hash.
  - **Antigravity** *(if active / chosen)*: `AGENTS.md` has no frontmatter (`24,000 B` max, `20,000`-token shared rules budget); `.agents/rules/*.md` requires valid `trigger` and flat directory; App `New worktree mode` isolates sessions (`branch` subagent worktree rule/merge behavior is UNVERIFIED).
  - **Worktrunk** *(ONLY if `(g2)` chosen; see [worktrunk.md](worktrunk.md))*: `<wt-bin> switch --create <branch>` (`git-wt` on `winget` Windows, `wt` on POSIX); branches from default branch unless `--base @` is passed; project hooks prompt interactively on first run (`--yes` never automated).
- **Same-Directory Fallback (Degraded Mode)**: Running multiple agents in one shared directory (e.g., Antigravity Local mode or without worktrees) is strictly weaker than worktrees and relies solely on strict non-overlapping lanes, the stale-read rule, and hooks; concurrent edits to shared paths will collide.
<!-- multi-agent:end -->
```

---

## 2. Lane Map JSON Schema (`.agents/multi-agent-lanes.json`)
```json
{
  "reserved": [
    "package.json",
    "*-lock.yaml",
    "package-lock.json",
    "AGENTS.md",
    "CLAUDE.md",
    "CHANGELOG.md",
    ".github/**",
    ".env*"
  ],
  "lanes": {
    "<lane-name>": {
      "allowed": ["<verified-dir>/**"]
    }
  }
}
```
Each active worktree holds a git-ignored `.agent-lane` file containing the single `<lane-name>` string.

---

## 3. Changelog Fragment Specification (`.agents/changelog/pending/`)
* **File Path**: `.agents/changelog/pending/<UTC-timestamp>_<lane>_<tool>_<task-slug>.md` (one new file per session; e.g., `2026-12-02T091500Z_frontend_claude-code_navbar-fix.md`).
* **Hard 10-File Cap**: Before creating a fragment, count files in `.agents/changelog/pending/`. If writing one would exceed **10 files**, **STOP and ask the human to run the integration step** first.
* **Required Fields**:
  - `Tool & Model`
  - `Lane`, `Branch`, `Worktree Path`, `Base Commit`
  - `Start Time (UTC)`, `End Time (UTC)`
  - `Summary`
  - `Files Changed` *(generated strictly from `git diff --name-only <base>...HEAD`, never from memory)*
  - `Decisions Made`
  - `Shared-File Change Requests` *(exact paths + requested edits to reserved files)*
  - `What Was NOT Done`
  - `Manual Verification Steps`

### Integration Step (Human-Approved Only)
Never run automatically by worker agents:
1. Review all `.md` files in `.agents/changelog/pending/` and any **Shared-File Change Requests**.
2. Apply approved shared-file changes on an integration branch/checkout.
3. Fold pending fragments into the root `CHANGELOG.md` and bump the app/plugin version once per integrated change set.
4. Remove consumed pending fragments so `.agents/changelog/pending/` stays empty/under 10 files.
