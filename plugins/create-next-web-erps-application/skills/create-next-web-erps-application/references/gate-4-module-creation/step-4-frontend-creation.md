# Gate 4 Step 4: Frontend Creation

## Purpose
Build list, detail, and form screens (plus report views if specified in `sow.md`) using existing Next Web ERPs UI components, HeroUI primitives, hooks, and page-header/table patterns.

## Rules
- **Reuse First**: Use `TableView` / `useTableView`, `TableViews`, `TableCardsLayout`, `Actions`, `AppPageHeader`, `FormProvider`, `Controlled*` inputs, `ViewDetailField` / `ViewSectionCard`, `RenderSuspense`, `LoadingSpinner`, `withPermission`, `useAuth`, `useTitle`, `useInvalidateEndpoints`, and `ReportShell` / `ReportRenderer` (for reports).
- **Mandatory UI States**: Every screen must handle **loading**, **empty**, and **error** states cleanly.
- **Responsive & Accessible**: Use responsive grid/flex utilities (`grid-cols-1 md:grid-cols-2`, mobile card layouts, `useIsMobileViewport`), accessible labels, and JSX a11y rules matching `next-web-erps-fe/.eslintrc.json`.
- **Zero New Dependencies**: Do not add packages to `package.json` without separate explicit approval.
- **Image Placeholder Discipline**: **NEVER** pick, suggest, or assign real image URLs or stock assets autonomously. Keep any image slot in placeholder mode until the user explicitly approves images.
- **Folder Limit**: Keep `src/pages/app (<role>)/<module-slug>/` at **<= 10 files**; split subcomponents into `components/` or `view/` if needed.

## Procedure
1. Read `next-web-erps-fe/.eslintrc.json` import-order/formatting conventions and the Step 1 reference module files.
2. Create module files under `next-web-erps-fe/src/pages/app (<role>)/<module-slug>/` using native editor tools:
   - List page (`<Entity>Page.jsx`, `<Entity>Card.jsx`, `<Entity>Actions.jsx`) wrapped in `withPermission(Module, Operations.READ, ...)`.
   - Form & Create/Edit pages (`<Entity>Form.jsx`, `Create<Entity>.jsx`, `Edit<Entity>.jsx`) using `FormProvider` + `useInvalidateEndpoints` + `addToast`.
   - Detail view page (`<Entity>ViewPage.jsx`) using `AppPageHeader`, HeroUI `Card`/`Tabs`, `RenderSuspense`, and a Print button (`DomHelper.openInNewTab("/print/...")`) **only** if SOW includes a PDF for this module.
   - Report definition & page (`src/features/reports/definitions/<module>Report.js` + `ReportShell`) if a report is in SOW.
3. Verify all lazy import paths in `<Role>Routes.jsx` match the created filenames and `vite.config.js` `domainChunks()` pattern cleanly.
4. Update `state.json`: `steps.step-4-frontend-creation.status = "awaiting_approval"`.

## Stop Protocol
Show created/edited UI files, screens implemented, states covered, and placeholder confirmation, state next step (**Step 5 — PDF Creation**), add `/compact` reminder, and **STOP** for **`APPROVED`**.
- On `APPROVED`: mark `step-4-frontend-creation` `"approved"` with timestamp and set `currentStep = "step-5-pdf-creation"`.
