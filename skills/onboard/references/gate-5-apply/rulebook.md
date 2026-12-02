# Gate 5: Sequential Editor-Tool Apply

## Pre-Conditions
Enter Gate 5 **ONLY IF**:
1. `--mode apply` is active.
2. Gates 0, 1, 2, (3 if in scope), and 4 each received explicit `approve`.
3. Every target path in the Gate 4 table has explicit human approval (including individual approvals for any `user`-scope path).

---

## Step 1: One-at-a-Time Editor Execution
Write or edit **only** approved files, one file at a time, in exact plan order:
* Use **only** IDE editor tools (`write_to_file`, `edit_file` / `replace_file_content` / `multi_replace_file_content`).
* Never invoke shell scripts, `cat`, redirection (`>`, `>>`), heredocs, `sed`, `perl`, `awk`, `tee`, or codemods to create or modify files.
* Never modify `.env*`, credentials, or dependencies without separate explicit approval.

---

## Step 2: Stop-on-Rejection or Failure Rule
* If the human rejects any file write during step-by-step execution, or if any editor write fails, **halt Gate 5 immediately**. Do not proceed to remaining files; record what was written vs left untouched and route to Gate 6 walkthrough (or pause for user instruction).

---

## Step 3: Skill Discovery Installs (If Approved in Gate 3)
If external helper skills received per-skill approval in Gate 3:
* Install only approved packages pinned to approved refs into the approved tool scope(s) (`--project` vs global, or via approved `--skill` selection).
* Never run unapproved post-install scripts.

Print the `/compact` tip upon completing approved writes and proceed to Gate 6.
