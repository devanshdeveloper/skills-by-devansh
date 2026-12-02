# Gate 1: Detect & Report (Read-Only)

## Purpose
Audit the target repository and its agent configurations without writing, modifying, or deleting any file.

---

## Step 1: Repository & Git Readiness Checks
Run read-only inspection commands (no mutations):
1. **Git & Worktree State**:
   - Check whether the repo has commits (`git rev-parse --verify HEAD`) and whether the working tree is clean (`git status --porcelain`).
   - Check existing worktrees (`git worktree list`), `.worktreeinclude`, `.config/wt.toml`, and `.gitignore` rules (e.g., `.agent-lane`, `.claude/worktrees/`).
   - **Optional Worktrunk Binary Probe (Read-Only)**: Check whether `git-wt` or `wt` is installed by verifying `--version` output (`git-wt --version` / `wt --version`) so Windows Terminal `wt.exe` is never misidentified as Worktrunk. Record `git-wt`, `wt`, or `none`. **Never** install Worktrunk or touch user-level Worktrunk config.
2. **Folder & Monorepo Structure**:
   - List top-level directories and inspect root manifests (`package.json`, `pnpm-workspace.yaml`, `pyproject.toml`, `Cargo.toml`, `go.mod`, CI configs) to identify functional areas/packages for lane derivation in Gate 3.

---

## Step 2: Existing Agent Files & Size Limits
Check which tool layers and files exist:
* **Instruction Files**: `AGENTS.md`, `AGENTS.override.md`, `CLAUDE.md`, `.claude/CLAUDE.md`, `CLAUDE.local.md`, `GEMINI.md`, `.agents/AGENTS.md`.
* **Tool Directories & Hooks**: `.agents/` (`rules/*.md`, `skills/`, `hooks.json`), `.claude/` (`settings.json`, `settings.local.json`, `rules/`, `agents/`), `.codex/` (`config.toml`, `hooks.json`, `rules/*.rules`, `agents/*.toml`).
* **Tools in Use**: Identify which of **Claude Code**, **Codex**, and **Antigravity** appear configured or requested.
* **Size & Precedence Check**:
  - Measure byte size and line count of existing `AGENTS.md` (and `AGENTS.override.md` if present) against **Antigravity's `24,000`-byte per-file ceiling** (`20,000`-token always-on rules budget) and **Codex's `32,768`-byte (`32 KiB`) combined `project_doc_max_bytes` limit**.
  - Check whether `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md` exists in or above the working directory: if yes, report explicitly that **Claude Code ignores `AGENTS.md` by default** unless `CLAUDE.md` imports `@AGENTS.md` or `claude-md-and-agents-md` is enabled.
  - Check whether `<!-- multi-agent:start -->` and `<!-- multi-agent:end -->` markers already exist in `AGENTS.md`.

---

## Gate 1 Approval Barrier
Present a structured detection report covering every item above, print the context handover reminder ([agent-tools.md](agent-tools.md)), and **STOP**.
Require an explicit full-word reply (`approve`, `reject`, or `revise`) before entering Gate 2.
