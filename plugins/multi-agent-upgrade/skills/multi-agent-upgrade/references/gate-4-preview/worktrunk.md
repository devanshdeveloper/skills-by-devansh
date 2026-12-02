# Worktrunk Integration Reference (`v0.83.0`)

> [!NOTE]
> **Verified Documentation Baseline:** Facts below were verified on `2026-12-02` against Worktrunk **`v0.83.0`** (`worktrunk.dev` and upstream release `v0.83.0`). Worktrunk is pre-1.0, so CLI flags, hook schema, and template variables may change across minor releases.
>
> **Strict User Control:** Emit Worktrunk artifacts **only** when the user explicitly selects **Worktrunk** as their worktree workflow in Gate 2 and approves sub-options `(g1)`–`(g4)` individually. Never install Worktrunk, never edit user-level Worktrunk config or `approvals.toml`, and never pass `--yes`.

---

## 1. Binary Detection, Windows Caveats & Safety Boundaries

* **Windows binary collision:** On Windows, `wt.exe` is normally Windows Terminal. Installing via `winget install max-sixty.worktrunk` creates **`git-wt`** instead of `wt` (`https://worktrunk.dev/`).
* **Gate 1 detection rule:** Probe `git-wt --version` and `wt --version` (verifying `--version` output so Windows Terminal is never mistaken for Worktrunk). Record the detected binary as `<wt-bin>` (`git-wt`, `wt`, or `none`). Missing binary does **not** block the skill or plain `git worktree` workflows.
* **Git for Windows requirement:** Even when invoked from PowerShell, Worktrunk hooks use bash syntax and execute via **Git Bash**, so Git for Windows must be present on Windows (`https://worktrunk.dev/faq.md`).
* **Never auto-approve or write user config:**
  * User config lives at `~/.config/worktrunk/config.toml` (Linux/macOS) or `%APPDATA%\worktrunk\config.toml` (Windows); project approvals live in `approvals.toml` in the same directory (`https://worktrunk.dev/config.md`, `https://worktrunk.dev/faq.md`).
  * Worktrunk prompts interactively on first run of any project hook/alias in `.config/wt.toml` and re-prompts whenever the command changes (`https://worktrunk.dev/hook.md`). Leave interactive approval to the human; **never** pass `--yes` or pre-populate `approvals.toml`.

---

## 2. Verified Command & Hook Mechanics (`v0.83.0`)

* **Default `--base` pitfall (`https://worktrunk.dev/switch.md`):**
  `<wt-bin> switch --create <branch>` defaults `--base` to the **default branch** (`main`/`master`), **not** current `HEAD`. Uncommitted or unmerged upgrades (including `AGENTS.md` or `.agents/multi-agent-lanes.json`) will **not** appear in the new worktree unless committed to the base branch or explicitly passed via `--base @`.
* **Creation hook order (`https://worktrunk.dev/hook.md`, `https://worktrunk.dev/switch.md`):**
  `pre-switch` (blocking, source worktree) -> create worktree -> `pre-start` (blocking, new worktree; completes **before** `post-start` and `-x <program>`) -> `post-start` / `post-switch` (background). No `post-create` hook exists.
* **`merge` pipeline (`https://worktrunk.dev/merge.md`):**
  `pre-commit` -> squash uncommitted/committed work since target (sweeping working tree into `refs/wt-backup/<branch>`) -> rebase onto `{{ target }}` (conflicts leave rebase open in worktree) -> **`pre-merge`** (blocking, runs in source worktree after rebase) -> fast-forward merge into **local** target (never fetches/pushes) -> `pre-remove` -> remove worktree/branch (unless `--no-remove`) -> `post-remove` + `post-merge`.
  * **Guard consequence:** Because commit/squash runs *before* `pre-merge`, `git status --porcelain` is clean when `pre-merge` executes. Checking `.agents/changelog/pending/*.md` and lane ownership at `pre-merge` MUST inspect `git diff --name-only {{ target }}..HEAD`.
* **`step copy-ignored` & `.worktreeinclude` (`https://worktrunk.dev/step.md`):**
  `<wt-bin> step copy-ignored` copies gitignored files from the primary worktree into the current worktree by default (`--from`/`--to` optional). Passing `--require-include` makes it a safe no-op when `.worktreeinclude` is absent; when present, files must match **both** `.gitignore` and `.worktreeinclude`.
* **Template engine & ports (`https://worktrunk.dev/hook.md`, `https://worktrunk.dev/extending.md`):**
  Undefined template variables raise an error unless guarded (`{% if branch %}`). `{{ branch | hash_port }}` maps deterministically to port `10000-19999`. In `[aliases]`, `{{ args }}` renders shell-escaped positional args; `--KEY=VALUE` binds `KEY` if referenced or forwards to `{{ args }}`; tokens after `--` forward verbatim; `{% raw %}...{% endraw %}` defers template evaluation.

---

## 3. Approved Component Templates (`(g1)`–`(g4)`)

Include **only** the subsections explicitly approved in Gate 2:

### `(g1)` Project `.config/wt.toml` (requires `.agents/hooks/multi-agent-guard.mjs`)
Wait to inspect if `.worktreeinclude` exists or is selected; omit `copy-ignored` if `.worktreeinclude` workflows are unused.

```toml
# .config/wt.toml — committed Worktrunk hooks (requires interactive human approval on first run)
[pre-start]
guard = "node .agents/hooks/multi-agent-guard.mjs --worktrunk=pre-start"
# Include next line only if .worktreeinclude / step copy-ignored is desired:
# copy-ignored = "wt step copy-ignored --require-include"

[pre-merge]
guard = "node .agents/hooks/multi-agent-guard.mjs --worktrunk=pre-merge {% if target %}--target={{ target }}{% endif %}"
```

### `(g2)` `AGENTS.md` Worktree Creation Block
Interpolate the detected binary (`git-wt` or `wt`, or note `git-wt` on Windows / `wt` on POSIX):
* Create isolated worktree before editing: `<wt-bin> switch --create <branch>` (pass `--base @` if upgrading from an unmerged current `HEAD` instead of the default branch).
* Verify `.agent-lane` matches a lane in `.agents/multi-agent-lanes.json` and review `AGENTS.md` rules before writing files.

### `(g3)` Optional Full-Word `[aliases]` in `.config/wt.toml`
Uses portable POSIX/Git Bash lookup so Windows `git-wt`-only installs and POSIX `wt` installs both resolve cleanly:

```toml
[aliases]
start-agent-session = "if command -v git-wt >/dev/null 2>&1; then git-wt switch --create {{ args }}; else wt switch --create {{ args }}; fi"
finish-agent-session = "if command -v git-wt >/dev/null 2>&1; then git-wt merge {{ args }}; else wt merge {{ args }}; fi"
```

### `(g4)` Opt-In Per-Worktree Dev-Server Port Rule (Web/Server Repos Only)
Offer **only** if Gate 1 detected a dev server (`dev` / `start` script). Never invent framework flags not present in `package.json`:

```toml
[post-start]
# Port is deterministic per branch (10000-19999) via hash_port:
# dev = "<repo dev command referencing {{ branch | hash_port }}>"
```

---

## 4. Informational Plugin Commands (Never Run Automatically)

Present only in Gate 5 if Worktrunk `(g)` was selected (`https://worktrunk.dev/claude-code.md`):
* **Claude Code:** `<wt-bin> config plugins claude install` (config skill, `wt list` activity tracking, and Claude worktree-lifecycle isolation)
* **Codex:** `<wt-bin> config plugins codex install` (config skill + `wt list` markers; no worktree-isolation hook)
* **Antigravity:** `<wt-bin> config plugins antigravity install` or `agy plugin install https://github.com/max-sixty/worktrunk` (config skill + activity markers; Antigravity has no worktree-isolation or session-end hook, so `💬` persists after close)

---

## 5. `UNVERIFIED` Items (Disclose Honestly in Gate 5)

1. **`wt` self-invocation inside `[aliases]` on `git-wt`-only Windows:** `extending.md` demonstrates `wt switch {{ args }}` inside `[aliases]`; whether Worktrunk rewrites `wt` to `git-wt` automatically on Windows `winget` installs without the `command -v git-wt` guard above is `UNVERIFIED`.
2. **Live `v0.83.0` local execution:** If `<wt-bin>` is absent or unexecuted during Gate 5, `.config/wt.toml` runtime execution, first-run `approvals.toml` prompts, `step copy-ignored`, and `config plugins ... install` are `UNVERIFIED` against a live binary.
3. **Detached HEAD `{{ target }}` edge cases during `merge`:** Guarded with `{% if target %}` in `(g1)` because `hook.md` specifies undefined variables error at render time; live behavior on detached HEAD is `UNVERIFIED`.
