# Gate 1: Bounded Read-Only Detection

## Purpose
Gather verified repository facts and inventory existing tool configurations without reading entire directory trees, touching `.env*` values, or modifying any files.

---

## Step 1: Targeted Stack & Command Discovery
Read **only** top-level project descriptors (stop once verified facts are collected):
1. **Manifests & Lockfiles**: `package.json`, `pnpm-workspace.yaml`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `Makefile`, `tsconfig.json`. Infer exact package manager from lockfile (`pnpm-lock.yaml`, `package-lock.json`, `yarn.lock`, `bun.lockb`, `uv.lock`).
2. **Scripts & CI**: Extract verbatim script names from `package.json` (`scripts` object) and `.github/workflows/*.yml`. Never invent or normalize commands.
3. **Directory Layout**: Inspect top-level folders (1 level deep) and `README.md` / `docs/ARCHITECTURE.md` if present to map source directories, test folders, and git-ignored scratch folders.
4. **Monorepo Check**: If workspaces or multiple app packages (`apps/*`, `packages/*`, nested `package.json`) exist, list each package, its stack, and ask whether any sub-package needs its own scoped instruction file.
5. **Secret Hygiene**: Record only environment variable **names** from `.env.example` or `README.md`. Never open or inspect `.env`, `.env.local`, or credential files.

---

## Step 2: Existing Tool Configuration Audit
Inspect only paths relevant to the selected `--tools` (and `--scope`):

| Tool | Project Paths to Check | User Paths to Check (only if `--scope user`) |
| :--- | :--- | :--- |
| **Antigravity** | `AGENTS.md`, `GEMINI.md`, `.agents/AGENTS.md`, `.agents/rules/*.md`, `.agents/skills/*/SKILL.md`, `.agents/agents/*.md`, `.agents/hooks.json` | `~/.gemini/AGENTS.md`, `~/.gemini/GEMINI.md`, `~/.gemini/config/rules/*.md`, `~/.gemini/config/skills/`, `~/.gemini/config/hooks.json`, `~/.gemini/config/mcp_config.json`, `~/.gemini/antigravity-cli/settings.json` |
| **Claude Code** | `CLAUDE.md`, `.claude/CLAUDE.md`, `CLAUDE.local.md`, `AGENTS.md`, `.claude/rules/**/*.md`, `.claude/skills/*/SKILL.md`, `.claude/agents/**/*.md`, `.claude/settings.json`, `.claude/settings.local.json`, `.mcp.json` | `~/.claude/CLAUDE.md`, `~/.claude/rules/`, `~/.claude/skills/`, `~/.claude/agents/`, `~/.claude/settings.json`, `~/.claude.json` |
| **Codex** | `AGENTS.md`, `AGENTS.override.md`, `.codex/config.toml`, `.codex/hooks.json`, `.codex/rules/*.rules`, `.codex/agents/*.toml`, `.agents/skills/*/SKILL.md` | `~/.codex/AGENTS.md`, `~/.codex/AGENTS.override.md`, `~/.codex/config.toml`, `~/.codex/hooks.json`, `~/.codex/rules/`, `~/.codex/agents/`, `~/.agents/skills/*/SKILL.md` |

Check for cross-tool conflicts:
* Does `CLAUDE.md` already exist alongside `AGENTS.md`? (Remember: by default Claude Code skips `AGENTS.md` if `CLAUDE.md` exists unless `claude-md-and-agents-md` or `@AGENTS.md` import is configured.)
* Does `AGENTS.override.md` hide a sibling `AGENTS.md` in Codex?
* Do `.agents/hooks.json`, `.claude/settings.json`, or `.codex/hooks.json` already register hooks?

---

## Gate 1 Approval Barrier
Present concise findings:
1. Verified stack, package manager, and exact scripts.
2. Monorepo packages (if any) and recommendation on scoped instruction files.
3. Existing agent files per tool + byte/line counts + detected conflicts.
4. Notice if `--mode audit`: workflow ends cleanly here with zero edits.

Print the context handover reminder and **STOP**. Require explicit `approve`, `reject`, or `revise`.
