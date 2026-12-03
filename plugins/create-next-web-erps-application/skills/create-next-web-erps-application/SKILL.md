---
name: create-next-web-erps-application
description: Builds one new sub-application inside one existing Next Web ERPs portal from ideation through SOW, shell setup, module-by-module implementation, and manual testing behind explicit human approval gates. Use when explicitly invoked via /create-next-web-erps-application to create a new application inside Next Web ERPs. Do not use for editing an existing application, building a standalone website, or work outside Next Web ERPs.
disable-model-invocation: true
---

# Create Next Web ERPs Application (`create-next-web-erps-application`)

Builds **one** sub-application inside **one** existing Next Web ERPs host portal (`Application` / `UserType` in `Application.jsx` and `Application.js`, such as `Campus`/`Admin`, `BillDesk`/`Business`, `Website`, or `Agency`), one approved gate and one module phase at a time.

## Token Economy & Progressive Disclosure

1. On every run, read `erp-applications/<application-slug>/state.json` (at the Next Web ERPs repo root) **first**. If no `state.json` exists yet, start at **Gate 1**.
2. Read **ONLY** the rulebook for the active gate (and ONLY the active step file inside Gate 4). Never preload future gate rulebooks or all step files.
3. Map IDE/agent actions using [agent-tools.md](references/gate-1-ideation/agent-tools.md) when needed.

## Gate Routing Table

| Gate | Name | Output Files (`erp-applications/<application-slug>/`) | Rulebook |
| :---: | :--- | :--- | :--- |
| **1** | **Ideation** | `ideation.md`, `state.json` | [Gate 1 Rulebook](references/gate-1-ideation/rulebook.md) |
| **2** | **SOW** | `sow.md` (via [sow-template.md](resources/sow-template.md)) | [Gate 2 Rulebook](references/gate-2-sow/rulebook.md) |
| **3** | **Application Setup** | `application-setup.md`, empty shell | [Gate 3 Rulebook](references/gate-3-application-setup/rulebook.md) |
| **4** | **Module Creation** | `modules/<module-slug>/{pattern-detection.md,schema-design.md,manual-test.md}` | [Gate 4 Rulebook](references/gate-4-module-creation/rulebook.md) |
| **5** | **Manual Testing** | `manual-test.md`, `output.md` | [Gate 5 Rulebook](references/gate-5-manual-testing/rulebook.md) |

## Approval Protocol

- At the end of every gate (and every Gate 4 step), show what you produced, state what the next step will be, remind the user to run `/compact` (or start a fresh chat reading `state.json`), and **stop**.
- **Only the exact word `APPROVED` from the user advances.** Anything else is feedback: revise in place, show again, and stop again.
- Going back to an earlier gate is allowed **only** when the user asks, and it invalidates all later gates (resetting them to `pending`) until re-approved.

## State Protocol

- Per-application state lives in `erp-applications/<application-slug>/state.json` at the Next Web ERPs repo root (see [state-example.json](resources/state-example.json)).
- Required fields: `applicationName`, `applicationSlug`, `targetErpModule` (host `Application` / `UserType`), `deployTarget` (`test` default or `--prod`), `currentGate`, `currentStep`, `gates` (`pending` | `awaiting_approval` | `approved` with ISO timestamps), and `modules` (ordered application-module list with per-phase `status`, `currentStep`, `pdfRequired`, `pdfStatus`, and timestamps).
- Re-invoking `/create-next-web-erps-application` resumes directly from `currentGate` and `currentStep` in `state.json`.

## Cross-Cutting Rules

1. **Read & Mirror First**: Read existing ERP files before proposing or writing code; mirror repo patterns; report before implementing. Edit source-of-truth files only, never generated outputs (`dist/`, `public/`, `publish/`, generated Postman files, runtime proxy wrappers).
2. **Native Editor Tools Only**: Perform all edits through native editor tools (`write_file`/`edit_file`, `Write`/`Edit`, `apply_patch`). Never use shell redirection, scripts, `sed`, `perl`, `awk`, or find-and-replace.
3. **No Automated Tests**: Never add unit tests, integration tests, test fixtures, or test dependencies. Deliver manual verification checklists instead.
4. **No Unapproved Browser Use**: Never launch or use a browser tool (`/browser` in Antigravity, `agent-browser` elsewhere) unless the user explicitly asks or you ask permission first.
5. **Explicit Approval for Sensitive Actions**: Never install dependencies, modify `.env*` or secrets, run destructive git/shell commands, or execute database migrations, `db push`, or `seed` scripts without separate explicit approval.
6. **Full Words Over Letter Codes**: Always use full words (`APPROVED`, `PASS`, `FAIL`, `approve`, `revise`) for anything the user must remember or type.
7. **Folder Size, Changelog & Versioning**: Keep every folder at **<= 10 files** (split into subfolders if needed). Every change set in Next Web ERPs must include a `.changeset/<lane>-<slug>.md` changelog entry and follow the repo's version/changeset workflow.
8. **Skill File Size Cap**: Keep every skill file under **500 lines**; move deep technical guidance into `references/`.
