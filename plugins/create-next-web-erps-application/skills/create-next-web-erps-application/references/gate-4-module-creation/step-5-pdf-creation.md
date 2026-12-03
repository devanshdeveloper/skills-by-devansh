# Gate 4 Step 5: PDF Creation

## Purpose
If the frozen `sow.md` specifies a PDF for the current module, implement it by reusing Next Web ERPs's existing `next-web-erps-pdf-service` (QuestPDF) and frontend `/print/:model/:id` (`PrintPDFService.jsx`) architecture. Otherwise skip cleanly.

## Case 1 — No PDF Listed in SOW
1. Update `state.json` for the current module:
   - `pdfStatus`: `"skipped: no PDF in SOW"`
   - `steps.step-5-pdf-creation.status`: `"skipped"`
   - `steps.step-5-pdf-creation.note`: `"skipped: no PDF in SOW"`
2. Proceed directly to **Phase Close** in [rulebook.md](rulebook.md) (which compiles `manual-test.md`, runs single lint/build verification, adds `.changeset/`, and stops for `APPROVED`).

## Case 2 — PDF Listed in SOW
Reuse existing ERP patterns across the three touchpoints (read a reference renderer such as `WorkOrderStandardRenderer.cs` and `PrintPDFService.jsx` first):
1. **Backend Data / Print Payload (`next-web-erps-be`)**:
   - Ensure the document's `read-one/:id` (or report `buildPrintPayload` in `reports.service.js` if it is a report PDF) returns all fields, business/institution details, currency, and line items needed by `next-web-erps-pdf-service`.
2. **PDF Service Renderer (`next-web-erps-pdf-service`)**:
   - Respect the 6-project layering (`Api` -> `Infrastructure` -> `Renderers` -> `Engine`/`Domain`/`Application`).
   - Add DTO/model types if needed in `Application/Models/` and QuestPDF renderer in `NextWeb.DocumentPlatform.Renderers/Templates/<DocumentType>StandardRenderer.cs` reusing `Design/` helpers (`PdfPageSetup`, `PdfPrimitives`, `PdfTable`, `PdfFormat`, `PdfTheme`/`PdfThemes`).
   - Register the renderer in `NextWeb.DocumentPlatform.Api/Program.cs` (`AddTransient<IDocumentRenderer, ...>()`).
   - Register the template config in `NextWeb.DocumentPlatform.Api/appsettings.json` (`DocumentRegistry:<DocumentType>:<Template>: { IsEnabled: true, SchemaVersion: "1.0", FallbackTemplate: "" }`).
   - Reuse existing `RenderController.cs` (`/render/{model}/{id}` and `/render/{model}/batch`) — do not duplicate controller boilerplate.
3. **Frontend Print Trigger & Filters (`next-web-erps-fe`)**:
   - Trigger via existing `/print/:model/:id` route (`PrintPage.jsx` -> `PrintPDFService.jsx`) using `DomHelper.openInNewTab(...)` from the module's view/list actions.
   - If the PDF requires user-selected filters before rendering, register them in `PrintFilterConfig` inside `src/components/inputs/FilterInputRegistry.jsx`.
4. Update `state.json`: `pdfStatus = "awaiting_approval"`, `steps.step-5-pdf-creation.status = "awaiting_approval"`.

## Stop Protocol (Case 2 Only)
Show the created/updated PDF renderer, config entry, BE payload endpoint, and FE `/print/<model>/<id>` trigger, state next step (**Gate 4 Phase Close** — single lint/build run, `.changeset/`, and module `manual-test.md`), add `/compact` reminder, and **STOP** for **`APPROVED`**.
- On `APPROVED`: mark `step-5-pdf-creation` `"approved"` with timestamp, set `pdfStatus = "approved"`, and execute **Phase Close** in [rulebook.md](rulebook.md).
