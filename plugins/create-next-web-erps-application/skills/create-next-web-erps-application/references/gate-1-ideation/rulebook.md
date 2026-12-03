# Gate 1: Ideation Rulebook

## Purpose
Interview the user one question at a time to define a single new sub-application inside one existing Next Web ERPs host portal (`Application` / `UserType`), then write `ideation.md` and initialize `state.json`.

## Entry Conditions
- No `erp-applications/<application-slug>/state.json` exists yet, OR the user explicitly asked to return to Gate 1 (invalidating Gates 2–5 back to `pending`).
- Run a quick read-only scan of `next-web-erps-fe/src/constants/Application.jsx` and `next-web-erps-fe/src/constants/modules/` so your `(Recommended)` answers match real host portals and existing modules.

## One-Question-at-a-Time Interview Protocol
Ask **strictly one question per turn**, each with a **`(Recommended)`** answer (`/grill-me` style in Antigravity, or plain-chat one-by-one in Claude Code, Codex, and Cursor per [agent-tools.md](agent-tools.md)). Wait for the user's answer before asking the next question.

Cover all 10 topics in sequence (skip only topics the user already answered unambiguously in their initial prompt):
1. **Problem & Outcome**: What operational problem does this application solve, and what measurable outcome defines success?
2. **Host ERP Portal (`targetErpModule`)**: Which existing `Application` / `UserType` portal in `Application.jsx` hosts it (e.g., `Campus`/`Admin`, `BillDesk`/`Business`, `Website`, `Agency`, `DistrictOperator`, `Partner`, `Show`/`TicketingAdmin`)?
3. **Application Name & Slug**: Proposed human name and kebab-case `<application-slug>` (verify no collision with existing route prefixes or module names).
4. **Users & Roles (`UserTypes`)**: Which `UserTypes` inside that portal (and sub-roles via `Role`/`Permission`) will access it?
5. **Similar Existing Applications / Modules**: Which existing ERP features or modules (e.g., `WorkOrder`, `Lead`, `CaseStudy`, `reports`) should be reused or explicitly avoided/not duplicated?
6. **Ordered Application Modules**: Rough ordered list of application modules (each becomes one sequential Phase in Gate 4), including dependencies between them.
7. **Data & Reports Needed**: Core records/entities and whether analytical reports (`next-web-erps-be/src/features/reports/` + `next-web-erps-fe/src/features/reports/`) are needed.
8. **PDFs**: Which modules require printable/downloadable PDFs (via `next-web-erps-pdf-service` + `/print/:model/:id`), and which roles print or download them?
9. **Integrations & Deploy Target**: Internal integrations (e.g., Notifications, WhatsApp/Email, Upload/S3) and Gate 5 deploy target (`test` default via `node scripts/deploy.js`, or `--prod`).
10. **Explicit Non-Goals**: What is strictly out of scope for this application?

## Output Files (`erp-applications/<application-slug>/`)
1. `ideation.md`: Structured summary covering all 10 topics above.
2. `state.json`: Initialized with `currentGate: 1`, `currentStep: "gate-1-ideation"`, `gates.gate-1-ideation.status: "awaiting_approval"`, timestamps, and the rough `modules` list.

## Gate Exit & Stop Protocol
1. Show the generated `ideation.md` summary and confirm `state.json` path.
2. State the next step: **Gate 2 — SOW** (drafting `sow.md` from `ideation.md`).
3. Add reminder:
   > **Context Compaction:** Run `/compact` (or start a fresh chat reading `erp-applications/<application-slug>/state.json`) before Gate 2.
4. **STOP** and wait for the user's exact word **`APPROVED`**.
   - Any other reply is feedback: update `ideation.md` and `state.json` in place, re-present, and stop again.
   - On `APPROVED`: set `gates.gate-1-ideation.status` to `"approved"` with `approvedAt` timestamp and set `currentGate: 2`.
