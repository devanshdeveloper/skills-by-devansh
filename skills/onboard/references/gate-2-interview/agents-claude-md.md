# Artifact Reference: `agents-md` & `claude-md`

## Verified Tool Specs

| Artifact | Tool | Path(s) | Format | Size / Budget Limits | Load Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `agents-md` | **Antigravity** | `./AGENTS.md` or `./.agents/AGENTS.md`; User: `~/.gemini/AGENTS.md` or `~/.gemini/config/AGENTS.md` | Plain Markdown (**no frontmatter**) | 24,000 B/file; shares 20,000-token rules budget | Cumulative from CWD up to `.git` root; never scans below CWD. |
| `agents-md` | **Claude Code** | `./AGENTS.md` or `./.claude/AGENTS.md` | Plain Markdown | Target `< 200 lines` | Fallback **only** if no `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md` exists in CWD or ancestors (unless `claude-md-and-agents-md` setting is active). Ignores `AGENTS.override.md` and `.agents/AGENTS.md`. |
| `agents-md` | **Codex** | `./AGENTS.md` / `./AGENTS.override.md`; User: `~/.codex/AGENTS.md` / `~/.codex/AGENTS.override.md` | Plain Markdown | Combined chain `project_doc_max_bytes` = **32 KiB (32,768 B)** | Walks repo root -> CWD (`AGENTS.override.md` replaces sibling `AGENTS.md` at that level). |
| `claude-md` | **Claude Code** | `./CLAUDE.md`, `./.claude/CLAUDE.md`, `./CLAUDE.local.md`; User: `~/.claude/CLAUDE.md` | Plain Markdown; supports `@path` imports (4-hop max) | Target `< 200 lines` (`MEMORY.md` capped at 200 lines / 25 KB) | Root -> CWD loaded at start; subdir `CLAUDE.md` lazy-loads on read/write/edit; HTML comments stripped. |

### Cross-Tool Consolidation Strategy
* Prefer **one `./AGENTS.md`** as single source of truth when serving multiple tools (`antigravity`, `codex`, `claude-code`).
* If `--tools` includes `claude-code` AND `./CLAUDE.md` does not exist AND `--only agents-md` was passed: write **only `./AGENTS.md`** (Claude Code `>= v2.1.277` loads it automatically).
* Only propose `./CLAUDE.md` (either standalone or thin `@AGENTS.md` import wrapper) if `claude-md` is selected or `./CLAUDE.md` already exists and `--existing merge|replace` is approved.

---

## `agents-md` / `claude-md` Candidate Sections Menu

Walk this menu (`grill` = one at a time; `recommend` = full menu once), always including **"leave out"**:

1. **Project Purpose**: 2-3 sentences describing what the repo is and its primary architecture.
2. **Stack & Runtime**: Verified language, framework, runtime version, and package manager from lockfile.
3. **Repo Map**: Top-level directories and off-limits/gitignored folders (never include local private folder paths unless verified as repo policy).
4. **Verified Commands**: Verbatim scripts from `package.json` / CI / manifests for install, dev, lint, typecheck, test, and build.
5. **Repo Conventions**: Folder naming, module boundaries, API/data patterns observed directly in code.
6. **Workflow Discipline**: Read-before-edit, mirror existing patterns, report-before-implementing, stay in scope.
7. **Editing Rules**: Editor tools only; prohibit shell redirects (`>`, `>>`), heredocs, `sed -i`, `awk`, `tee`, or codemods.
8. **Forbidden Actions Without Approval**: New dependencies, schema/migrations, production deploys, `.env`/credential edits, destructive git/file commands (`rm -rf`, `git reset --hard`, `git push --force`).
9. **Verification Definition**: Exact checks required before claiming done (e.g., lint, typecheck, tests, build).
10. **Definition of Done**: Concise closure checklist (scoped diff, verified command outputs, walkthrough).

Keep final file lean: under `< 150 lines` and well below `24,000 B` (Antigravity) / `32,768 B` (Codex cumulative).
