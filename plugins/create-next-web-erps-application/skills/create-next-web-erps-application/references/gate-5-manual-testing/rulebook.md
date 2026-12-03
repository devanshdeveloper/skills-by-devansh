# Gate 5: Manual Testing, Commit & Deploy Rulebook

## Purpose
Consolidate whole-application manual verification across all roles, modules, flows, and PDFs; iterate solely on reported failures until every item passes; then commit, push, and deploy after final `APPROVED`.

## Entry Conditions
- Every module phase in `state.json` (`modules[]`) has `status === "approved"`.
- `currentGate === 5`.
- Read `erp-applications/<application-slug>/sow.md` and all `erp-applications/<application-slug>/modules/*/manual-test.md` files.

## Execution Steps
1. **Consolidate Whole-Application Checklist**:
   - Using [manual-test-checklist-template.md](../../resources/manual-test-checklist-template.md), create `erp-applications/<application-slug>/manual-test.md` covering:
     - Every user role (`UserTypes` + sub-user `Role`/`Permission` combinations).
     - Cross-module navigation and end-to-end data flows.
     - Permission enforcement (allowed vs forbidden operations on FE and BE).
     - Loading, empty, and error states across every screen.
     - Multi-tenant data isolation (`user`, `business` / `institute` / `website` / `agency`).
     - Every PDF/print route (`/print/<model>/<id>`) and report export listed in `sow.md`.
     - Sidebar, breadcrumb/header back navigation, and responsive behavior (`375px`, `768px`, desktop).
2. **Manual Verification Loop (`PASS` / `FAIL`)**:
   - Set `gates.gate-5-manual-testing.status = "awaiting_approval"` in `state.json`.
   - Present the checklist to the user, remind them to run `/compact` if needed, and **STOP** for their `PASS` / `FAIL` report per item ID.
   - If any items are marked **`FAIL`**:
     - Fix **only** the failed items using native editor tools.
     - Run relevant lint/build checks once after fixing.
     - Update `erp-applications/<application-slug>/manual-test.md`, re-list **only** the previously failed items for re-testing, and **STOP** again.
   - Repeat until every item is **`PASS`**.
3. **Final Gate Approval**:
   - Once all items pass, ask the user for **`APPROVED`** to close Gate 5 and trigger commit, push, and deploy. **STOP**.

## Post-`APPROVED` Commit, Push & Deploy (Execute Immediately Without Asking Again)
Upon receiving the exact word **`APPROVED`**:
1. Inspect Next Web ERPs root `AGENTS.md`, `.changeset/README.md`, and `scripts/deploy.js`:
   - Confirm a `.changeset/<lane>-<application-slug>.md` entry covers the delivered packages (`next-web-erps-fe`, `next-web-erps-be`, `next-web-erps-pdf-service` as applicable).
   - Stage only the files belonging to this application and its changeset/state (`erp-applications/<application-slug>/`), commit, and push to the remote branch per repo git config. *(Note: `scripts/deploy.js` deploys `origin/main` via the VPS orchestrator; if not on `main` or if orchestrator is unavailable, report the exact status without inventing details.)*
   - Run deployment from Next Web ERPs repo root using `deployTarget` from `state.json` / `sow.md`:
     - Default (`test`): `node scripts/deploy.js` (or `node scripts/deploy.js be` / `pdf` matching touched services).
     - Production (only if `--prod` was approved in `sow.md`): `node scripts/deploy.js --prod`.
   - If deployment details/orchestrator are missing or unreachable, report that accurately and do **not** invent URLs or statuses.
2. Update `state.json`: set `gates.gate-5-manual-testing.status = "approved"` (`approvedAt` timestamp).
3. Write `erp-applications/<application-slug>/output.md` recording:
   - Application summary, host portal, delivered modules, PDFs, commit SHA, push status, and observed deployment/health-check output.
4. Present `output.md` summary as the final completion report.
