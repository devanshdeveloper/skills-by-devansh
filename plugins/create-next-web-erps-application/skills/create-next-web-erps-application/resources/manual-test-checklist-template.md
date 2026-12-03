# Manual Test Checklist: `<Scope Name>`

> **Application:** `<application-name>` (`<application-slug>`)
> **Host ERP Portal:** `<targetErpModule>`
> **Module / Gate:** `<Phase N: module-slug | Gate 5 Whole-Application>`
> **Instructions:** Test each item manually in the running app and reply with the item ID and **`PASS`** or **`FAIL`** (plus failure notes). Do not use letter codes.

---

## 1. Navigation & Permissions
| ID | Role (`UserType`) | Check Description | Expected Result | Status (`PASS` / `FAIL`) |
| :---: | :--- | :--- | :--- | :--- |
| T-01 | `<Role>` | Open sidebar item `<Menu Label>` | Navigates to `/app/<role>/<route>` without console/network errors | |
| T-02 | `<Restricted Role>` | Attempt direct URL access without permission | Blocked cleanly with permission guard (no crash or data leak) | |

## 2. Core CRUD & Business Flows
| ID | Role (`UserType`) | Check Description | Expected Result | Status (`PASS` / `FAIL`) |
| :---: | :--- | :--- | :--- | :--- |
| T-03 | `<Role>` | Open list screen with zero records | Renders empty state cleanly | |
| T-04 | `<Role>` | Submit invalid/incomplete form | Shows inline validation; prevents invalid API call | |
| T-05 | `<Role>` | Create new record with valid data | Saves, invalidates cache, appears in list and detail view | |
| T-06 | `<Role>` | Edit existing record | Updates persisted fields and refreshes UI | |
| T-07 | `<Role>` | Soft delete / restore / status action (if applicable) | Updates status/deleted state and respects tenant filter | |

## 3. Tenant Scoping, States & Responsiveness
| ID | Role (`UserType`) | Check Description | Expected Result | Status (`PASS` / `FAIL`) |
| :---: | :--- | :--- | :--- | :--- |
| T-08 | `<Other Tenant>` | Verify data isolation across tenants | Other tenant's records are never visible or editable | |
| T-09 | `<Role>` | Simulate slow/failed API response | Loading spinner and error state render cleanly without crash | |
| T-10 | `<Role>` | Resize viewport to mobile (`375px`) and tablet (`768px`) | Layout, tables/cards, and forms remain usable with no overflow | |

## 4. PDF & Print Verification *(Include if PDF is in SOW)*
| ID | Role (`UserType`) | Check Description | Expected Result | Status (`PASS` / `FAIL`) |
| :---: | :--- | :--- | :--- | :--- |
| T-11 | `<Role>` | Open `/print/<model>/<id>` from detail/list action | QuestPDF renders PDF preview, download filename, and print dialog cleanly | |
