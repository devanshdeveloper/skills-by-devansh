# Gate 4 Step 3: Routes, Endpoints, Navigation & Permissions

## Purpose
Wire backend Express routes, frontend endpoint constants, React Router routes, sidebar navigation, and synced FE+BE module permissions strictly in source-of-truth files.

## Source-of-Truth vs Generated Files
- **Edit ONLY source-of-truth files**:
  - BE module key: `next-web-erps-be/src/constants/modules/<Role>Modules.js` (automatically included in `ALL_MODULES_SET` via `Registry.js`).
  - BE Express router: `next-web-erps-be/src/features/<module-slug>/<module-slug>.route.js`.
  - BE router mount: `next-web-erps-be/src/routes/AuthenticalRoutes.js` (targeted single-line/block insert only).
  - FE module key: `next-web-erps-fe/src/constants/modules/<Role>Modules.js` (must match BE key **verbatim**).
  - FE endpoints: `next-web-erps-fe/src/constants/endpoints/domains/<domain>.js` (using `crud(slug, config)` / `ep()` from `generator.js`) and `src/constants/endpoints/index.js` (if adding a new domain file).
  - FE routes: `next-web-erps-fe/src/routes/roles/**/<Role>Routes.jsx` (using `crud()` / `route()` / `guardRoute()` from `src/routes/generator.js`).
  - FE sidebar: `next-web-erps-fe/src/layout-components/AppSidebar/constants/roles/**/<Role>Sidebar.jsx` (using `buildSidebar()` and `I` / `S`).
- **NEVER edit generated/runtime outputs**: generated Postman collections (`generate_postman.js`), `ApiEndpoints.js` dev proxy wrapper, `SidebarItems.jsx` loader, `AuthenticaledRoutes.jsx` `patchRoleRoutes`, or `dist/` / `public/`.

## Procedure
1. **Before-Implementation Route Table**:
   - Inspect `AuthenticalRoutes.js`, `<Role>Modules.js` (FE + BE), `<Role>Routes.jsx`, `<Role>Sidebar.jsx`, and `endpoints/domains/*.js`.
   - Draft the complete route table showing **Method**, **Path**, **Auth** (authenticated vs public), and **Permission (`UserTypes`, `Module`, `Operations`)** for every BE endpoint and FE route.
2. **Implement Source-of-Truth Registration** (using native editor tools only):
   - Add BE router with `permissionMiddleware`, `routeHandler`, `idValidatorMiddleware`, `createQueryFilter` (enforcing tenant scoping from SOW), and mount it in `AuthenticalRoutes.js`.
   - Sync FE + BE `*Modules.js` keys.
   - Add FE endpoint entries in `endpoints/domains/*.js`.
   - Register FE CRUD/view routes in `<Role>Routes.jsx` (even if page components are stubbed briefly or wired ahead of Step 4 — keep lazy imports aligned with Step 4 file paths, or list exact target paths) and sidebar link in `<Role>Sidebar.jsx`.
   - If the SOW specifies a report for this module, register the backend report definition in `next-web-erps-be/src/features/reports/definitions/` and `reports.registry.js` (reusing `/api/reports` without adding redundant routes).
3. **After-Implementation Verification**:
   - Print the verified **Method | Path | Auth | Permission** table matching the edited files.
   - Update `state.json`: `steps.step-3-routes-addition.status = "awaiting_approval"`.

## Stop Protocol
Show the before/after route & permission table and edited files, state next step (**Step 4 — Frontend Creation**), add `/compact` reminder, and **STOP** for **`APPROVED`**.
- On `APPROVED`: mark `step-3-routes-addition` `"approved"` with timestamp and set `currentStep = "step-4-frontend-creation"`.
