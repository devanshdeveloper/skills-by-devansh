# Gate 3: Lane Map & Reserved Shared Files

## Scope Check
If none of `(b) lane map`, `(d) hooks`, or `(g1) .config/wt.toml` was chosen at Gate 2, ask only whether the user wants lightweight inline lane guidance inside `(a) AGENTS.md` or wants to proceed straight to Gate 4. Otherwise execute Steps 1–2 below.

---

## Step 1: Propose Named Lanes from Gate 1 Structure
Derive candidate lanes strictly from the directories and packages observed in Gate 1 (never invent directory names):
* Assign each lane a lowercase hyphenated name (e.g., `frontend`, `backend`, `docs`, `scripts`, `infra`, or per monorepo package name).
* Define explicit `allowed` glob patterns per lane (non-overlapping wherever possible).
* Add `.agents/changelog/pending/*.md` as implicitly writable by any assigned lane so agents can always post their session changelog fragment.
* Note that `.agent-lane` at each worktree root must be git-ignored and holds only the assigned lane name (missing `.agent-lane` causes hooks to `ask`, never `allow`).

---

## Step 2: Propose Reserved Shared Files
List cross-cutting files that **no worker agent edits directly**:
* Dependency manifests & lockfiles (`package.json`, `pnpm-lock.yaml`, `package-lock.json`, `yarn.lock`, `bun.lockb`, `Cargo.lock`, etc.)
* Database schemas & migrations (`prisma/`, `drizzle/`, `migrations/`, `schema.*`)
* Shared entry/routing/config files (root layout/nav/router registries, `tsconfig.json`, `.github/workflows/**`, `.env*` / `.env.example`, root `CHANGELOG.md`)
* Existing agent & worktree customization files (`AGENTS.md`, `CLAUDE.md`, `.agents/hooks/**`, `.claude/**`, `.codex/**`, plus `.config/wt.toml` whenever `(g1)` is selected or `.config/wt.toml` exists)

Document the rule: when a task needs a change to any reserved shared file, the agent records a **Shared Change Request** inside its changelog fragment instead of editing the file.

---

## Gate 3 Approval Barrier
Present the proposed lanes table and reserved files list. Allow the human to add, split, rename, or remove lanes and reserved globs. Print the context handover reminder and **STOP** for `approve | reject | revise`.
