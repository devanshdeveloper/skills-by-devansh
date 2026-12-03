# Statement of Work (SOW): `<Application Name>`

> **Status:** Draft | Frozen (`APPROVED` on `<YYYY-MM-DD>`)
> **Host ERP Portal (`targetErpModule`):** `<e.g. Campus (Admin) | BillDesk (Business) | Website | Agency>`
> **Application Slug:** `<application-slug>`
> **Deploy Target:** `test` *(default via `node scripts/deploy.js`; specify `--prod` only if explicitly requested)*

---

## 1. Problem & Target Outcome
- **Problem:** `<Concise problem statement from ideation.md>`
- **Target Outcome:** `<Measurable operational outcome>`
- **Target Roles (`UserTypes`):** `<e.g. Admin, AdminUser, Teacher>`

## 2. Scope Boundaries
### In Scope
- `<Bullet list of included capabilities>`

### Out of Scope (Explicit Non-Goals)
- `<Bullet list of excluded capabilities and deferred features>`

## 3. Ordered Application-Module Plan (Sequential Phases)

| Phase | Module Slug | Module Key (`*Modules`) | Dependencies | PDF Required? |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `<module-1-slug>` | `<ModuleKey1>` | None | Yes (`<pdf-name>`) / No |
| 2 | `<module-2-slug>` | `<ModuleKey2>` | Phase 1 | Yes (`<pdf-name>`) / No |

---

## 4. Per-Module Specifications

### Phase 1: `<Module 1 Name>` (`<module-1-slug>`)
- **Entities (High Level):** `<Primary Mongoose model(s) and key relationships>`
- **Screens:** `<List, Create, Edit, Detail View, Report (if any)>`
- **Roles & Permissions:** `<UserTypes + Operations: CREATE, READ, UPDATE, DELETE>`
- **PDF Requirement:** `<No | Yes — document name, who prints/downloads, filters if any>`
- **Manual Acceptance Criteria:**
  - [ ] `<Observable check 1 for manual testing>`
  - [ ] `<Observable check 2 for manual testing>`

*(Repeat Section 4 subsection for each ordered application module.)*

---

## 5. Integrations, Assumptions & Risks
- **Integrations:** `<Internal ERP hooks such as Notifications, Reports, PDF Service, or None>`
- **Assumptions:** `<Explicit technical and operational assumptions>`
- **Risks & Mitigations:** `<Identified risks and fallback/mitigation steps>`

---

## 6. Scope Freeze & Change Control
- Approving this SOW with `APPROVED` freezes the module list, phase order, and acceptance criteria.
- Any post-approval scope addition or module reorder requires a documented Change Request returning to **Gate 2** and invalidating Gates 3–5 until re-approved.
