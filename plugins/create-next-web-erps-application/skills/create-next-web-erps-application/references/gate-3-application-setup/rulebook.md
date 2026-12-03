# Gate 3: Application Setup Rulebook

## Purpose
Detect exact registration mechanics inside the chosen Next Web ERPs host portal (`targetErpModule`), then create **only** the empty application shell (zero data models yet) in two approved steps.

## Entry Conditions
- `state.json` has `gates.gate-2-sow.status === "approved"` and `currentGate === 3`.
- Read `erp-applications/<application-slug>/sow.md`.

---

## Step A — Read-Only Registration Detection
1. Inspect the **real** files for the chosen host portal (`targetErpModule`) across FE and BE without editing anything:
   - **FE Module & App Config**: `next-web-erps-fe/src/constants/Application.jsx`, `src/constants/modules/<Role>Modules.js`, `src/constants/modules/Registry.js`.
   - **BE Module & App Config**: `next-web-erps-be/src/constants/Application.js`, `src/constants/modules/<Role>Modules.js`, `src/constants/modules/Registry.js` (note Zod `PermissionTupleSchema` validates against `ALL_MODULES_SET`).
   - **FE Routes**: `next-web-erps-fe/src/routes/AuthenticaledRoutes.jsx`, `src/routes/generator.js`, and the role route file (`src/routes/roles/**/<Role>Routes.jsx`).
   - **FE Sidebar**: `next-web-erps-fe/src/layout-components/AppSidebar/constants/SidebarItems.jsx`, `generator.js`, and `<Role>Sidebar.jsx`.
   - **FE Chunking & Endpoints**: `next-web-erps-fe/vite.config.js` (`domainChunks()`), `src/constants/endpoints/index.js`.
   - **Generated / Runtime Wrappers (Never Hand-Edit)**: `next-web-erps-fe/dist/`, `next-web-erps-be/public/`, `ApiEndpoints.js` dev proxy, `SidebarItems.jsx` loader, `AuthenticaledRoutes.jsx` `patchRoleRoutes`, generated Postman files.
2. Write the detection findings into `erp-applications/<application-slug>/application-setup.md` listing:
   - **Files to Reuse** (layouts, `AppPageHeader`, `EmptyPage` / empty-state UI, `guardRoute`, `buildSidebar`).
   - **Source-of-Truth Files to Touch** in Step B.
   - **Generated/Runtime Files to Never Edit Directly**.
3. Set `gates.gate-3-application-setup.stepAStatus = "awaiting_approval"` in `state.json`.
4. Show the report, state next step (**Gate 3 Step B — Create empty application shell**), add `/compact` reminder, and **STOP** for **`APPROVED`**.
   - On `APPROVED`: set `stepAStatus = "approved"` and `currentStep = "step-b"`.

---

## Step B — Create Application Shell Only (No Data Models)
1. Using native editor tools only, create **only** the shell for `<application-slug>`:
   - Add initial module/landing key(s) if required for the shell in FE & BE `<Role>Modules.js` (so `Registry.js` stays synced across FE and BE).
   - Register the shell route group and empty landing page (`pages/app (<role>)/<application-slug>/`) using `route()` / `dashboardRoutes()` + `guardRoute()` in `<Role>Routes.jsx`.
   - Register the sidebar Title (`T`) and landing Item (`I`) in `<Role>Sidebar.jsx` using `buildSidebar()`.
   - Include clean loading, empty, and permission-denied states on the empty landing screen.
   - **Forbidden in Gate 3**: Do NOT create Mongoose schemas, `models.js` entries, API endpoints, or module CRUD pages yet.
2. Append to `erp-applications/<application-slug>/application-setup.md`:
   - Exact list of created/edited files.
   - A short **Manual Check List** verifying navigation, sidebar visibility, landing route, empty state, and permission guard.
3. Update `state.json`: `gates.gate-3-application-setup.stepBStatus = "awaiting_approval"`, `gates.gate-3-application-setup.status = "awaiting_approval"`.
4. Show what was produced + manual checklist, state next step (**Gate 4 Phase 1 Step 1 — Pattern Detection**), add `/compact` reminder, and **STOP** for **`APPROVED`**.
   - On `APPROVED`: mark `stepBStatus = "approved"`, `gates.gate-3-application-setup.status = "approved"` (`approvedAt` timestamp), and advance `currentGate = 4`, `currentModuleSlug` to Phase 1 module, `currentStep = "step-1-pattern-detection"`.
