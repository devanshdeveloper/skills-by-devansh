# Gate 0: Scope & Parameter Resolution

## Purpose
Parse invocation flags strictly, confirm missing selections interactively, and establish the exact tool, artifact, and mode boundary before touching or inspecting the repository.

---

## Step 1: Strict Parameter Parsing
Inspect trailing arguments from the invoking `/onboard ...` message. Reject any unrecognized flag or invalid value immediately:

* **Valid Flags**: `--tools`, `--only`, `--skip`, `--scope`, `--mode`, `--interview`, `--existing`, `--resume`.
* **Unknown Flag / Value Rule**: Stop immediately, print the table of valid flags and allowed values from `SKILL.md`, and wait for a corrected command. Never guess or coerce typos.
* **Mutual Exclusion**: If `--only` and `--skip` share any artifact token, stop and ask the user to resolve the conflict.

### Allowed Enumerations
* **`--tools`**: non-empty comma-separated subset of `claude-code`, `codex`, `antigravity`.
* **`--only` / `--skip`**: subset of `agents-md`, `claude-md`, `rules`, `skills`, `skill-discovery`, `subagents`, `hooks`, `mcp-servers`, `settings`.
* **`--scope`**: `project` (default) or `user`.
* **`--mode`**: `audit`, `plan` (default), or `apply`.
* **`--interview`**: `grill` (default) or `recommend`.
* **`--existing`**: `keep` (default), `merge`, or `replace`.

---

## Step 2: Resolve Omitted Parameters
Ask only for missing decisions. Never ask about artifacts excluded by `--only` or `--skip`.

1. **Tools**: If `--tools` was omitted, ask which tools to target (`claude-code`, `codex`, `antigravity`, or any combination).
2. **Artifacts**:
   - If `--only` is present, lock scope strictly to those artifacts. Never propose, mention, or install anything outside `--only`.
   - If `--only` is omitted and `--mode` is not `audit`, ask which artifacts from the 9-token vocabulary (minus any `--skip` tokens) the user wants to consider.
3. **Scope**: Confirm `project` vs `user`. Warn that any `user`-scope file (`~/.claude/...`, `~/.codex/...`, `~/.gemini/...`, `~/.agents/...`) will require its own explicit per-path confirmation at Gate 4.
4. **Mode / Interview / Existing**: State active defaults (`--mode plan`, `--interview grill`, `--existing keep`) unless overridden.
5. **Resume (`--resume`)**: If passed, check whether a previously approved checkpoint exists in chat or in an explicit user-approved checkpoint file; never write a resume checkpoint file unless explicitly approved.

---

## Gate 0 Approval Barrier
Present the resolved Scope Summary:
* Active tools
* Exact artifact allowlist (and explicit exclusions)
* Target scope (`project` or `user`)
* Execution mode (`audit | plan | apply`), interview style (`grill | recommend`), existing-file policy (`keep | merge | replace`)

Print the context handover reminder ([agent-tools.md](agent-tools.md)) and **STOP**. Require explicit `approve`, `reject`, or `revise` before entering Gate 1.
