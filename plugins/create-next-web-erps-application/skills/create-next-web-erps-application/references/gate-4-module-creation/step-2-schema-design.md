# Gate 4 Step 2: Schema Design

## Purpose
Design and approve the data schema following Next Web ERPs's detected data layer, then write ONLY the approved model files.

## Hard Guardrails
- **Detect, Never Assume**: Inspect `next-web-erps-be/src/models.js` and the reference module's `*.model.js` first. Next Web ERPs uses **Mongoose 8** (`Schema`, `mongoose.model`) wrapped with `ModelHelper` (which injects `timestamps: true`, `versionKey: false`, `toJSON`/`toObject` transforms). Do not introduce Prisma, Drizzle, or SQL migrations.
- **Proposal Before Edits**: Present the schema proposal first and wait for `APPROVED` **before** writing any `.model.js` or editing `models.js`.
- **Database Safety**: **NEVER** run database migrations, `db push`, `npm run seed*`, or any database write/seed command without a separate explicit approval from the user.

## Sub-Step A — Propose Schema
1. Read `next-web-erps-be/src/models.js` and 1–2 sibling `*.model.js` files from Step 1.
2. Write the proposal to `erp-applications/<application-slug>/modules/<module-slug>/schema-design.md` covering:
   - Model name(s), file path (`next-web-erps-be/src/features/<module-slug>/<module-slug>.model.js`), and `models.js` key.
   - Fields, Mongoose types, `name` display labels, `required` / `trim` / `min` / `max` / `enum` constraints, defaults.
   - Relations (`ObjectId` `ref` + `resolveBy` if used in sibling models) and embedded sub-schemas (`{ _id: false }`).
   - Indexes (compound tenant-unique partial indexes, status/date query indexes).
   - Tenant scoping & audit/soft-delete fields matching the host portal (e.g., `user`, `business` / `institute` / `website` / `agency`, `createdBy`/`updatedBy` if used, `isDeleted: { type: Boolean, default: false }`, `timestamps: true`).
3. Update `state.json`: set `steps.step-2-schema-design.status = "awaiting_approval"`.
4. Show the full schema proposal, state next step (**Write approved Mongoose model & register in `models.js`**, then **Step 3 — Routes Addition**), add `/compact` reminder, and **STOP** for **`APPROVED`**.

## Sub-Step B — Write Approved Schema (After `APPROVED`)
1. Using native editor tools only:
   - Create `next-web-erps-be/src/features/<module-slug>/<module-slug>.model.js` (CommonJS `require`/`module.exports`).
   - Add targeted registration in `next-web-erps-be/src/models.js` via `new ModelHelper(require(...))` (never overwrite `models.js` wholesale; preserve all existing entries).
2. Re-read written files to verify exact CommonJS syntax and field alignment with `schema-design.md`.
3. Advance `state.json`: mark `step-2-schema-design` `"approved"` with timestamp and set `currentStep = "step-3-routes-addition"`.
4. Proceed to Step 3 (or pause if user requested review after writing; otherwise present written model summary + `/compact` reminder + proceed only after Step 2 `APPROVED` covers writing, or wait — note: if Sub-Step A stops for `APPROVED` and Sub-Step B writes the schema, confirm clearly in Sub-Step A that `APPROVED` authorizes writing the exact proposed model files and advancing to Step 3, OR stop after writing if any discrepancy arises).
