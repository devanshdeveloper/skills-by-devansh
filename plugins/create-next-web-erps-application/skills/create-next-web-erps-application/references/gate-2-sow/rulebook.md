# Gate 2: Statement of Work (SOW) Rulebook

## Purpose
Convert the approved `ideation.md` into a frozen, phase-ordered `sow.md` using [sow-template.md](../../resources/sow-template.md) so every module, entity, screen, permission, PDF, and manual acceptance criterion is agreed before code changes begin.

## Entry Conditions
- `state.json` shows `gates.gate-1-ideation.status === "approved"` and `currentGate === 2`.
- Read `erp-applications/<application-slug>/ideation.md` and `resources/sow-template.md`.

## Execution Steps
1. Set `gates.gate-2-sow.status` to `"in_progress"` in `state.json`.
2. Draft `erp-applications/<application-slug>/sow.md` following `resources/sow-template.md` strictly, ensuring:
   - **In Scope** and **Out of Scope** boundaries match `ideation.md`.
   - **Ordered Application-Module List** lists every module in exact Gate 4 Phase order (`1..N`) with explicit dependencies.
   - **Per-Module Spec** defines for every module:
     - High-level entities and tenant scoping (`business` / `institute` / `website` / `agency` / `user`).
     - Screens (List, Create, Edit, Detail View, Report if applicable).
     - Roles (`UserTypes`) and CRUD permissions (`CREATE`, `READ`, `UPDATE`, `DELETE`).
     - PDF (`Yes` with document name, audience, and filters, or `No`).
     - Manual acceptance criteria written as observable `PASS` / `FAIL` checks.
   - **Assumptions, Risks & Deploy Target** (`test` default or `--prod`).
3. Update `state.json`:
   - Sync the ordered `modules` array (`phase`, `slug`, `moduleKey`, `status: "pending"`, `pdfRequired`, `pdfStatus`).
   - Set `gates.gate-2-sow.status` to `"awaiting_approval"` and `updatedAt`.

## Scope Freeze & Change Control
- **Scope freezes upon `APPROVED`.**
- If the user later requests adding/removing/reordering modules or changing PDF requirements, record a short **Change Request** section at the bottom of `sow.md`, return `currentGate` to `2`, and reset `gate-3`, `gate-4`, and `gate-5` statuses (and affected modules) to `"pending"` until re-approved.

## Gate Exit & Stop Protocol
1. Show `sow.md` summary (module table, per-module specs, out-of-scope, risks).
2. State the next step: **Gate 3 — Application Setup (Step A: read-only registration detection)**.
3. Add reminder:
   > **Context Compaction:** Run `/compact` (or start a fresh chat reading `erp-applications/<application-slug>/state.json`) before Gate 3.
4. **STOP** and wait for the exact word **`APPROVED`**.
   - Any other reply is feedback: revise `sow.md` and `state.json` in place, re-present, and stop again.
   - On `APPROVED`: mark `gates.gate-2-sow.status = "approved"` (`approvedAt` timestamp) and advance `currentGate = 3`, `currentStep = "step-a"`.
