# Gate 4: Module Creation Rulebook

## Purpose
Build **one** application module per phase strictly in the SOW-approved order. **Phase N cannot start until Phase N-1 has status `"approved"` in `state.json`.**

## Entry Conditions
- `gates.gate-3-application-setup.status === "approved"` (for Phase 1), or previous module `phase - 1` has `status === "approved"` (for Phase N > 1).
- Read `erp-applications/<application-slug>/state.json` and `sow.md` to confirm `currentModuleSlug` and `currentStep`.
- Read **ONLY** the active step file below (`step-1` through `step-5`).

## 5-Step Sequential Loop (Stop for `APPROVED` After Every Step)

| Step | File | Focus |
| :---: | :--- | :--- |
| **1** | [step-1-pattern-detection.md](step-1-pattern-detection.md) | Read-only closest module scan; reuse vs create report |
| **2** | [step-2-schema-design.md](step-2-schema-design.md) | Propose Mongoose model, approve, write model & register |
| **3** | [step-3-routes-addition.md](step-3-routes-addition.md) | Add BE routes, FE endpoints, FE routes, sidebar, permissions |
| **4** | [step-4-frontend-creation.md](step-4-frontend-creation.md) | Build list, detail, form (and report) UI screens |
| **5** | [step-5-pdf-creation.md](step-5-pdf-creation.md) | Add QuestPDF + Print view if in SOW, or record skipped |

## Phase Close Protocol (After Step 5 Completes)
1. **Generate Module Manual Checklist**:
   - Write `erp-applications/<application-slug>/modules/<module-slug>/manual-test.md` from [manual-test-checklist-template.md](../../resources/manual-test-checklist-template.md), tailored to this module's screens, permissions, tenant scope, and PDF (if applicable).
2. **Single End-of-Phase Verification Run** *(run ONCE at phase close, never after individual edits)*:
   - Lint: `npm run lint --workspace=next-web-erps-fe` (or root `npm run lint`).
   - Typecheck: run `npm run typecheck` only if configured for touched packages (note `next-web-erps-fe` uses `tsconfig.json` / `eslint`, while `next-web-erps-be` is CommonJS JS; if no package `typecheck` script exists, run `npx tsc --noEmit` inside `next-web-erps-fe` or report skipped accurately).
   - Build once matching touched workspaces: `npm run build:web` (FE), `npm run build:be` (BE syntax/copy check — note `next-web-erps-be` `build` runs `copy-dist.js`, `copy-pdf.js`, `node -c`), and `npm run build:pdf` (only if `next-web-erps-pdf-service` was edited). Do **not** run `npm test` to add tests; do not write any unit/integration tests.
3. **Changelog & App Version Note**:
   - Create or update `.changeset/<lane>-<application-slug>-<module-slug>.md` naming affected packages (`next-web-erps-fe`, `next-web-erps-be`, `next-web-erps-pdf-service`) with bump level (`minor` or `patch`) and a user-facing summary line per `.changeset/README.md`.
   - Record the target version bump note in `state.json` (do not run `npm run release:version` unless explicitly approved as a release step).
4. **Folder File-Count Audit (`<= 10` files)**:
   - Verify every new or modified folder in the ERP repo contains **<= 10 files**. If any folder exceeds 10 files, split subcomponents into subfolders (`components/`, `view/`, etc.).
5. **Pause for Human Manual Testing**:
   - Update `state.json`: set module `status = "awaiting_approval"`, `currentStep = "phase-close"`.
   - Present verification command outputs, created/edited file list, `.changeset/` entry, and `modules/<module-slug>/manual-test.md`.
   - State next step (next SOW module Phase N+1 Step 1, or **Gate 5 — Manual Testing** if final module), add `/compact` reminder, and **STOP** for **`APPROVED`**.
   - On `APPROVED`: mark module `status = "approved"` (`approvedAt` timestamp). Advance `currentModuleSlug` to the next module (`currentStep = "step-1-pattern-detection"`), or if all modules are approved, advance `currentGate = 5` and `gates.gate-4-module-creation.status = "approved"`.
