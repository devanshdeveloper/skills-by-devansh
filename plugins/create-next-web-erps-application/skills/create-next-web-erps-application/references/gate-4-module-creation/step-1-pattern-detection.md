# Gate 4 Step 1: Pattern Detection (Read-Only)

## Purpose
Find the closest existing modules in Next Web ERPs, inventory every reusable asset, and decide **reuse vs create** before designing schemas or code. **Zero code edits in this step.**

## Procedure
1. **Locate Closest Reference Modules** inside the target portal (`targetErpModule`):
   - Frontend pages: `next-web-erps-fe/src/pages/app (<role>)/` (for example, `case-study/` in Website, `work-order/` in Business, `lead/` in Admin).
   - Backend features: `next-web-erps-be/src/features/` matching those reference modules.
2. **Inventory Reusable Patterns** (check actual files, never guess):
   - **UI & Tables**: `TableView`, `useTableView`, `TableViews`, `TableCardsLayout`, `Actions`, `AppPageHeader`, `ViewDetailField`, `ViewSectionCard`, `LoadingSpinner`, `RenderSuspense`, `DeliveryHistoryPanel`.
   - **Forms & Inputs**: `FormProvider`, `ControlledInput`, `ControlledSelect`, `ControlledSwitch`, `ControlledSubmit`, `ControlledWrappedAnyFileUploader`, `components/inputs/` (`BaseSelect`, `DateRangePicker`).
   - **Hooks & Helpers**: `useTitle`, `useInvalidateEndpoints`, `useIsMobileViewport`, `useAuth`, `request`, `safeFormat`, `DomHelper`.
   - **Reports (if applicable)**: `next-web-erps-be/src/features/reports/reports.registry.js` + `next-web-erps-fe/src/features/reports/` (`ReportShell`, `ReportRenderer`).
   - **Backend Helpers & Middleware**: `ModelHelper`, `routeHandler`, `createQueryFilter`, `idValidatorMiddleware`, `validatorMiddleware`, `permissionMiddleware`, `SequenceGeneratorHelper`.
   - **Naming Conventions**: folder casing (kebab-case in BE features & routes; kebab-case or camelCase matching portal sibling folders in FE pages), component naming (`<Entity>Page.jsx`, `Create<Entity>.jsx`, `Edit<Entity>.jsx`, `<Entity>Form.jsx`, `<Entity>ViewPage.jsx`, `<Entity>Card.jsx`, `<Entity>Actions.jsx`).
3. **Compile Reuse vs Create Table**:
   - Explicitly prefer reusing existing helpers/components over creating duplicates.
4. **Write Output**:
   - Save findings to `erp-applications/<application-slug>/modules/<module-slug>/pattern-detection.md`.
   - Update `state.json`: `steps.step-1-pattern-detection.status = "awaiting_approval"`.

## Stop Protocol
Show `pattern-detection.md` summary (closest modules, reuse vs create table, naming conventions), state next step (**Step 2 — Schema Design**), add `/compact` reminder, and **STOP** for **`APPROVED`**.
- On `APPROVED`: mark `step-1-pattern-detection` `"approved"` with timestamp and set `currentStep = "step-2-schema-design"`.
