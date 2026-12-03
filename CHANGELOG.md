# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.1.0] - 2026-12-04

### Added
- **Create Next Web ERPs Application Skill (`create-next-web-erps-application`)**:
  - Added self-contained cross-tool plugin `plugins/create-next-web-erps-application/` (`.antigravity-plugin/`, `.claude-plugin/`, `.codex-plugin/`, `.cursor-plugin/`, `README.md`, `agents/openai.yaml`) with explicit-only invocation (`disable-model-invocation: true`, `allow_implicit_invocation: false`).
  - Implemented 5-gate progressive-disclosure workflow under `plugins/create-next-web-erps-application/skills/create-next-web-erps-application/`:
    - **Gate 1 (`gate-1-ideation`)**: One-question-at-a-time interview with `(Recommended)` answers and cross-agent `agent-tools.md` mappings, outputting `ideation.md` and `state.json`.
    - **Gate 2 (`gate-2-sow`)**: Scope-frozen `sow.md` authored from `resources/sow-template.md` with ordered module phases and manual acceptance criteria.
    - **Gate 3 (`gate-3-application-setup`)**: Two-step shell setup (Step A read-only registration detection across `Application.jsx`/`Application.js`, `*Modules.js`, `Registry.js`, routes, and sidebar; Step B empty shell only with manual checklist).
    - **Gate 4 (`gate-4-module-creation`)**: One module per phase across 5 explicit-approval steps (`step-1-pattern-detection.md`, `step-2-schema-design.md`, `step-3-routes-addition.md`, `step-4-frontend-creation.md`, `step-5-pdf-creation.md`), ending with `modules/<module-slug>/manual-test.md`, single lint/build run, `.changeset/` note, and `<= 10` files/folder check.
    - **Gate 5 (`gate-5-manual-testing`)**: Whole-application checklist (`manual-test.md`), `PASS`/`FAIL` fix loop, and post-`APPROVED` commit, push, `scripts/deploy.js`, and `output.md` generation.
  - Added `resources/sow-template.md`, `resources/manual-test-checklist-template.md`, and `resources/state-example.json`.
  - Registered `create-next-web-erps-application` in `skills.manifest.json`, `.claude-plugin/marketplace.json`, `.agents/plugins/marketplace.json`, `.cursor-plugin/marketplace.json`, and `README.md`.

## [2.0.0] - 2026-12-02

### Changed (Breaking Repository Layout — Cross-Tool Plugin Architecture)
- **Self-Contained Cross-Tool Plugins (`plugins/<plugin>/`)**:
  - Reorganized all `11` public skills from `skills/<name>/` into `10` self-contained plugins under `plugins/` (bundling `nww` and `create-nww-website` inside `plugins/nww-website/` so `nww`'s relative link stays inside the plugin root with zero external `../` escapes or symlinks; maintainer-only `publish` remains at `skills/publish/`).
  - Removed root `plugin.json` to prevent shadowing and added four per-tool manifests inside every plugin (`.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.cursor-plugin/plugin.json`, and strict-schema `.antigravity-plugin/plugin.json`) with matching `name`, `version: "2.0.0"`, and `description`, plus a concise per-plugin `README.md` with support matrix, tool invocation, and install locations.
  - Added three repo-root marketplaces: `.claude-plugin/marketplace.json`, `.agents/plugins/marketplace.json` (tracked via `!.agents/plugins/` in `.gitignore`), and `.cursor-plugin/marketplace.json`.
  - Standardized explicit-only `SKILL.md` frontmatter (`disable-model-invocation: true`) and added `agents/openai.yaml` (`policy.allow_implicit_invocation: false`) for Codex explicit-only parity across `anti-slop`, `apply-best-practices`, `integrate-nww-cms`, `multi-agent-upgrade`, and `onboard`.
  - Neutralized Antigravity-specific command and tool wording across all `11` public skills, resolved `47` hardcoded `skills/<name>/` path references to skill-root relative paths, and added `agent-tools.md` mappings with plain-chat fallbacks inside each skill.
  - Updated `scripts/publish/lib/spec-audit.mjs` and `scripts/publish/lib/gates.mjs` (`G3`, `G4`, `G6`) to audit both `plugins/*/skills/*/` and `skills/publish/`.

## [1.17.0] - 2026-12-02

### Changed
- **Multi-Agent Upgrade Skill (`multi-agent-upgrade`) — User-Selected Worktrees, Cross-Tool Hooks & Optional Worktrunk**:
  - Updated Gate 2 (`references/gate-2-components/rulebook.md`) to always ask which git worktree workflow the user wants (`git worktree`, `claude --worktree`, Codex/Antigravity, optional `Worktrunk`, custom, or leave out) and obey their choice strictly.
  - Updated Batch 4 (`(d)` hooks) to target **all three** supported coding tools (Antigravity, Claude Code, Codex) together by default using the shared `.agents/hooks/multi-agent-guard.mjs` script (while still allowing per-tool selection).
  - Added optional Batch 5 Worktrunk component `(g)` (`(g1)` `.config/wt.toml` blocking `pre-start` / `pre-merge` hooks, `(g2)` `AGENTS.md` `--base` pitfall note, `(g3)` full-word aliases `start-agent-session` / `finish-agent-session`, `(g4)` opt-in `hash_port` dev-server port rule) — shown and emitted **only** when the user selects Worktrunk.
  - Added `skills/multi-agent-upgrade/references/gate-4-preview/worktrunk.md` documenting verified `v0.83.0` behavior (`worktrunk.dev`), Windows `git-wt` / Git Bash requirements, and explicit `UNVERIFIED` items; extended `assets/multi-agent-guard.mjs` with `--worktrunk=pre-start` and `--worktrunk=pre-merge` inspection over `git diff --name-only <target>..HEAD`; bumped `plugin.json` to `1.17.0`.

## [1.16.0] - 2026-12-02

### Added
- **Multi-Agent Upgrade Skill (`multi-agent-upgrade`)**:
  - Added `/multi-agent-upgrade` 5-gate, approval-gated skill (`skills/multi-agent-upgrade/SKILL.md` and `references/gate-[1-5]-*/`) to prepare any repository for concurrent multi-agent development across Claude Code, Codex, and Antigravity.
  - Gate 1 detects instruction files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`), tool directories (`.agents/`, `.claude/`, `.codex/`), git commit/clean-tree status, existing hooks, `24,000 B` / `32 KiB` byte ceilings, and whether `CLAUDE.md` currently shadows `AGENTS.md`.
  - Gate 2 offers modular opt-in components (`AGENTS.md` multi-agent section, lane map, changelog fragments, optional per-tool hooks, `CLAUDE.md` `@AGENTS.md` import, per-tool worktree helper notes), ensuring users selecting only `AGENTS.md` receive only that marker-wrapped section.
  - Gate 3 derives non-overlapping ownership lanes and reserved shared files (change-request only) from real repository structure; Gate 4 shows exact diffs and performs idempotent updates between `<!-- multi-agent:start -->` and `<!-- multi-agent:end -->` markers; Gate 5 delivers a tailored manual test checklist and verified/unverified walkthrough.
  - Added cross-platform Node.js guard template (`skills/multi-agent-upgrade/assets/multi-agent-guard.mjs`) with thin Antigravity, Claude Code, and Codex PreToolUse/Stop adapters reading `.agent-lane` and `.agents/multi-agent-lanes.json` (flagged as requiring runtime testing before trust).
  - Registered `multi-agent-upgrade` in `skills.manifest.json`, `plugin.json` (bumped to `1.16.0`), and `README.md`.

## [1.15.0] - 2026-12-02

### Added
- **Repository Onboarding Skill (`onboard`)**:
  - Imported and upgraded `repo-onboarding` (`/onboard`) inside `skills-by-devansh` as a 100% approval-gated, parameter-driven onboarding workflow targeting `claude-code`, `codex`, and `antigravity`.
  - Added strict CLI parameter parsing (`--tools`, `--only`, `--skip`, `--scope`, `--mode`, `--interview`, `--existing`, `--resume`) with immediate halt and valid-option listing on unknown flags or values, ensuring flags like `--only agents-md` act strictly on the requested artifact and offer nothing else.
  - Structured 7 sequential gates adhering to the repository gate containment invariant under `skills/onboard/references/gate-[0-6]-*/`: Gate 0 Scope, Gate 1 Detect (bounded read-only reads and monorepo detection), Gate 2 Interview (`grill` one-by-one vs `recommend` batch with `"leave out"` option and per-tool/per-artifact sub-references), Gate 3 Skill Discovery (`find-skills` + zero-trust `SKILL.md` inspection + per-skill approval), Gate 4 Plan (single-source-of-truth consolidation, tool byte/line limit checks, `--existing keep|merge|replace` diffs, per-file & user-path approvals), Gate 5 Apply (sequential editor-tool-only writes stopping on rejection/failure), and Gate 6 Verify & Walkthrough.
  - Mapped official cross-tool paths, formats, budgets, and hook contracts for Antigravity, Claude Code, and Codex (including Codex `.codex/rules/*.rules` Starlark rules, `.codex/agents/*.toml`, `.codex/hooks.json` hash-trust requirement, and Claude `.claude/rules/` `paths:` globs and `AGENTS.md` fallback/import behavior).
  - Registered `onboard` in `skills.manifest.json`, `plugin.json` (bumped to `1.15.0`), and `README.md`, and synchronized the installed Antigravity `repo-onboarding` plugin (`2.0.0`).

## [1.14.0] - 2026-11-27

### Changed
- **Anti-Slop Skill (`anti-slop`) Upgrade**:
  - Implemented two-mode operational architecture: Mode 1 Script Mode (default read-only AST/pattern scanner over app root) and Mode 2 Browser Inspection Mode (`/anti-slop browser [path]`) with connection verification checks (trivial target URL title ping on `/browser` or `agent-browser` CLI) and read-only DOM inspection.
  - Enforced strict remove-only rule with approved narrow em-dash punctuation swap exception (replacing `—` with comma, period, or space; zero words added or rewritten).
  - Extended pattern coverage across Ground Truth tells: mono-caps eyebrows with status dots, sequence numbers (`01 / SECTION`), card index counters (`01`-`06`, `P-01`..`P-04`), category tags (`CAMPAIGNS & ATTRIBUTION`), dot meters (`gap-1.5 rounded-full`), two-tone contrast headings (grey/white spans), trailing arrow glyphs (`↗`), circled arrow button pills, hairline framing rails (`border-x`), middle-dot stat strips, in-grid CTA tiles, and footer promo cells.
  - Added full-word reference entries across `references/patterns/` (`visual.md`, `copy.md`, `structure.md`, `code.md`) and added `not-slop.md` (protected placeholder frames, captions, `.example` emails, authentic product identity, nav behavior, Next.js dev badge) and `needs-a-human.md` (stock-phrase headlines, identical grid architecture, repeated section header layouts).
  - Removed false "100% clean" proclamation from `index.mjs` and enforced strict output contract (single scan line, Removed list with browser tags, numbered Needs a Human list, and Build result; zero conversational commentary).
  - Extended `scanner.mjs` to scan content data files (`.json`, `.mdx`, `.md`, `.ts/.js` arrays) and shared layout components.

## [1.13.0] - 2026-11-27

### Added
- **Anti-Slop Skill (`anti-slop`)**:
  - Implemented `/anti-slop` slash command and runbook architecture to scan website source code and strip AI-generated visual, copy, structural, and code leftovers via pure deletion without adding replacement content or styles.
  - Implemented two-stage human-supervised lifecycle: Stage 1 Plan Mode (read-only AST/pattern scan, candidate removals report, and explicit human approval barrier) and Stage 2 Removal Execution Mode (pure non-destructive deletions, fallback to base styles, unused imports sweep, and single build verification pass).
  - Added modular rulebooks adhering to directory caps under `skills/anti-slop/references/rules-maintenance.md` and `skills/anti-slop/references/patterns/` (`visual.md`, `copy.md`, `structure.md`, `code.md`).
  - Implemented Rule Maintainer capability allowing repository owners to configure custom whitelists, local rules, and pattern overrides in `.agents/rules/anti-slop.md` or `anti-slop.rules.json`.
  - Added modular zero-dependency Node.js scanner utility under `skills/anti-slop/scripts/slop-scan/` with Rules Registry engine (`registry.mjs`), fast streaming directory walker with eager pruning (`scanner.mjs`), CLI entry point (`index.mjs`), and domain rule modules under `rules/` (`visual.mjs`, `copy.mjs`, `structure.mjs`, `code.mjs`), keeping every file under $\sim 150$ lines.
  - Registered `anti-slop` in `skills.manifest.json`, `plugin.json` (bumped to 1.13.0), and updated `README.md`.

## [1.12.0] - 2026-11-22

### Added
- **Integrate NWW CMS Skill (`integrate-nww-cms`)**:
  - Implemented `/integrate-nww-cms` slash command and runbook architecture to integrate NWW CMS into existing Next.js codebases.
  - Implemented 6-gate human-supervised lifecycle: Gate 1 Site Audit (read-only AST/stack scan), Gate 2 Content-to-Model Mapping (NWW models and schema gap identification), Gate 3 Typed CMS Client Layer (zero-dependency data access layer in `lib/cms/`), Gate 4 Page-by-Page Migration (iterative approval loops, component/style preservation, fallback resilience, image placeholder discipline), Gate 5 SEO & Structured Data (validated Schema.org JSON-LD and dynamic sitemap), Gate 6 Revalidation & Handoff (verified on-demand ISR webhooks, rollback runbook, and manual test checklist).
  - Added modular rulebooks adhering to the Gate Containment Invariant under `skills/integrate-nww-cms/references/gate-[1-6]-*/rulebook.md`.
  - Added authoritative NWW model references split into `references/models/core/` and `references/models/features/` adhering strictly to $\le 10$ files per directory.
  - Added companion CLI utilities: `cms-state.mjs` (state machine), `site-audit.mjs` (static analyzer), `model-mapper.mjs` (model mapping engine), `client-scaffolder.mjs` (client generator), and `jsonld-validator.mjs` (Schema.org JSON-LD validator).
  - Registered `integrate-nww-cms` in `skills.manifest.json`, `plugin.json`, and updated `README.md`.

## [1.11.0] - 2026-11-20

### Added
- **Apply Best Practices Skill (`apply-best-practices`)**:
  - Implemented `/apply-best-practices` slash command and runbook architecture.
  - Implemented 6-gate human-supervised lifecycle: Gate 0 Preflight & Resume, Gate 1 Detect Stack & Monorepo Workspace Selection, Gate 2 Find Candidates (`find-skills` & skills.sh leaderboard), Gate 3 Vet & Shortlist (6-point security scan, install/star metrics, deduplication, $\le 8$ cap, pinned refs), Gates 4..N Apply One-by-One (project-scoped pinned install, line-cited findings, approval barrier, atomic commits, verification), Gate 5 Report & Close (Walkthrough, optional rules distillation to `.agents/rules/best-practices.md`, target changelog bump).
  - Added modular rulebooks adhering to the Gate Containment Invariant under `skills/apply-best-practices/references/gate-[0-6]-*/rulebook.md`.
  - Added Rollback and Resume protocol (`references/gate-6-rollback-and-resume/rulebook.md`) documenting isolated per-skill reverts (`git revert <commit-hash>`) and deterministic state machine recovery from `best-practices/state.json`.
- **Antigravity Plugin Packaging**:
  - Packaged the repository as an Antigravity plugin with root `plugin.json` adhering to `https://antigravity.google/schemas/v1/plugin.json`.
  - Exposed `/apply-best-practices` as a manual-invocation slash command with `disable_model_invocation: true` and `user_invocable: true`.
  - Registered `apply-best-practices` in `skills.manifest.json` and updated `README.md`.

## [1.10.35] - 2026-11-20

### Changed
- **Proof-of-Concept to Proposal Skill (`poc-to-proposal`)**:
  - Updated Gate 6 Walkthrough Video rulebook with Audio & Voice Pipeline rules (A1–A2) and Brand Polish layer (A3–A5).
  - Added Audio Rule (A1): Mandated generated narration from approved script, zero human-recorded audio leakage, silent screen recordings, and video clips muted at source (`muted data-volume="0"`).
  - Added Voice Pipeline (A2): Enforced 8-step pipeline: (1) pronunciation map approval, (2) 3-voice candidate review, (3) scene generation in chosen voice, (4) duration check (60–120s), (5) video fitting without voice stretching, (6) FFmpeg `loudnorm` normalization to -16 LUFS / -1 dBTP peak, (7) licensed music only if supplied, and (8) human audio sign-off before final render.
  - Added Brand Polish Layer (A3): Replaced raw plainness with authentic `nextwebworks.in` styling: inset recording frame on `#0B0F19` canvas with 16px radius and soft elevation shadow, burned-in bottom synced captions, smart camera zoom (max 1 per scene via `power2.inOut`), click emphasis ring pulse, 0.3–0.5s clean crossfades, and smooth text reveals on title/outro.
  - Extended Pre-Presentation Scan (A4): Added checks for 0 recorded audio leakage, ffprobe audio streams audit, loudness numbers (-16 LUFS / -1 dBTP), caption coverage, and transition consistency.
  - Extended Human Manual Checklist (A5): Added audio naturalness, pronunciation accuracy, room noise elimination, and visual polish balance checks.

## [1.10.34] - 2026-11-20

### Changed
- **Proof-of-Concept to Proposal Skill (`poc-to-proposal`)**:
  - Overhauled Gate 6 Walkthrough Video rulebook with strict plain-language and anti-slop rules (A1–A6).
  - Added Audience Rule (A1): Mandated non-technical business client/end-user framing in Step 2 creative brief.
  - Added Plain-Language Rules (A2): Enforced 4-beat narrative structure, second-person "you" perspective, non-developer manager filter, and strict forbidden-terms list (banning stack names, architecture, APIs, endpoints, code, JSON, SDK, models, latency numbers, and repo jargon).
  - Added Screen-First Rule (A3): Mandated $\ge 70\%$ runtime showing real product UI, capped overlays at $\le 1$ short caption ($\le 8$ words) per scene, removed metric cards and lower-thirds from default flow, and constrained default cards to opening title ($\le 3$s) and closing CTA ($\ge 3$s).
  - Added Anti-Slop Visual Rules (A4): Explicitly banned glassmorphism, glows/neon, emoji tiles, generic stat cards, and abstract shapes; enforced flat solid backgrounds and authentic `nextwebworks.in` brand tokens (Canvas `#0B0F19`, Surface `#0F172A`, Cobalt `#2563EB`).
  - Added Pre-Presentation Scan (A5): Automated scan of `script.md`, `shot-list.md`, and composition HTML for forbidden terms, caption counts, real UI runtime percentage, and brand token compliance.
  - Added non-technical clarity and anti-slop verification items to human checklist (A6).

## [1.10.33] - 2026-11-20

### Changed
- **Proof-of-Concept to Proposal Skill (`poc-to-proposal`)**:
  - Rewrote Gate 6 Walkthrough Video rulebook to specify HyperFrames (`heygen-com/hyperframes`) for 60–120s HTML-to-video motion walkthroughs, departing from Remotion.
  - Enforced plain HTML compositions with `data-*` timeline attributes and seekable GSAP timelines (zero React/Vue components).
  - Enforced external sibling workspace (`../<project>-walkthrough/`) isolation preventing `node_modules` and video binaries from entering the PoC repository.
  - Embedded HyperFrames `SCRIPT.md` (voiceover) and `STORYBOARD.md` (shot list) planning formats with mandatory human pre-approval.
  - Specified quality validation workflow (`hyperframes check`, `inspect` [verify before use], `preview`, and iterative `--quality draft` / `--quality high` rendering).
  - Added one-line Gate 6 HyperFrames pointer in `skills/poc-to-proposal/SKILL.md`.

## [1.10.32] - 2026-11-19

### Changed
- **Proof-of-Concept to Proposal Skill (`poc-to-proposal`)**:
  - Enforced strict Host Repository Directive Compliance (reading and adhering to external repo `AGENTS.md` and `.agents/rules/`).
  - Mandated Next.js line ceilings (thin Server Component `page.js` $\le 80$ lines, section components $\le 250$ lines).
  - Mandated section contracts (`// section: <id>` on line 1, `data-section="<id>"` on root JSX) and minimum 5 qualifying body sections.
  - Enforced banned clichés list from `copy-standards.md` (`empower`, `seamless`, `unlock`, `elevate`, `leverage`, `cutting-edge`, `bespoke`, etc.).
  - Mandated pre-commit automated verification execution (`pnpm --dir site check:structure`, `pnpm --dir site lint`).
  - Enforced strict Anti-AI-Slop and authentic pattern reuse invariants across Gates 4 and 7.
  - Added Vercel preview deployment verification rule preventing stale historical deployment URLs.

## [1.10.31] - 2026-11-19

### Added
- **Sales Pipeline Skill (`sales-pipeline`)**:
  - Implemented 7-stage human-gated sales pipeline for agency web services (custom web projects, paid pilots, retainers).
  - Enforced strict verbatim approval text barrier (`APPROVED`), zero-send safety invariant, and anti-fabrication rules.
  - Authored modular gate rulebooks in `references/gate-N-*/rulebook.md` with standardized goal, entry criteria, steps, outputs, approval question, and kill criterion schemas.
  - Integrated Gate 4 technical delegation to the repository's `poc-to-proposal` skill without code duplication.
  - Documented deterministic flat JSON state machine (`pipeline/<prospect>/state.json`) with zero CRM dependencies.
  - Registered skill in `skills.manifest.json` and documented in `README.md`.

## [1.10.30] - 2026-11-19

### Added
- **Proof-of-Concept to Proposal Skill (`poc-to-proposal`)**:
  - Implemented 8-stage human-gated checklist taking a PoC from scope freeze to an executive proposal PDF.
  - Added deterministic state machine CLI helper (`poc-state.mjs`) tracking progress in `poc/<project>/state.json`.
  - Added strict verbatim approval phrase validation (`APPROVE GATE N`) and sequential transition enforcement.
  - Authored standardized modular gate rulebooks in `references/gate-N-*/rulebook.md` with identical 8-section schemas.
  - Enforced dual-repo integration for landing page leads and NWW CMS case study with Vercel preview isolation.
  - Registered skill in `skills.manifest.json` and documented in `README.md`.

## [1.10.29] - 2026-11-11

### Added
- **21st.dev Component Marketplace & MCP Integration (`twenty-first`)**:
  - Integrated 21st.dev component directory and marketplace into the scaffolding architecture and MCP layer.
  - Added `twenty-first` MCP server configuration (`@21st-dev/magic@latest` over local stdio) querying 10,000+ community components across shadcn, Magic UI, and custom author registries.
  - Enforced environment variable substitution for `API_KEY: "${API_KEY_21ST}"` in `site/.agents/mcp_config.json` with `.env.example` placeholder documentation, prohibiting hardcoded secrets.
  - Added `--with-21st` and `--21st` flags to `motion-tier` CLI to optionally include 21st.dev in generated `mcp_config.json` and manifest schema snippets.
  - Enhanced scaffolding auditor (`verify-nextjs.mjs`) to enforce strict placeholder expansion on all MCP server environment variables and headers.

## [1.10.28] - 2026-11-11

### Added
- **Tier-Specific Workspace MCP Configuration (`site/.agents/mcp_config.json`)**:
  - Implemented workspace-level Model Context Protocol (MCP) server configuration scoped to generated Next.js codebases.
  - Standardized official `shadcn` MCP server as baseline query gateway across all tiers, reading custom registries from `components.json`.
  - Added dedicated `@magicuidesign/mcp` configuration for Tier 2 and Tier 3 when Magic UI is selected.
  - Enforced non-blocking helper invariant ensuring generated sites build and run cleanly without MCP servers present.
  - Mandated native editor authoring to eliminate prohibited scripted `mcp init` codemods.
- **Motion Tier CLI MCP Generator (`scripts/motion-tier/index.js`)**:
  - Added `--mcp` flag to output deterministic `.agents/mcp_config.json` JSON strings per tier.
  - Extended `--manifest` schema snippet generation to record `mcpServers` metadata in `motionStack`.
- **Scaffolding Auditor MCP Verification (`verify-nextjs.mjs`)**:
  - Added check 3c to validate workspace `.agents/mcp_config.json` schema and verify zero exposed API keys or unmasked secret tokens.

## [1.10.27] - 2026-11-11

### Added
- **Motion Tier & UI Component Stack Architecture (`motion-component-stack.md`)**:
  - Engineered unified 4-tier matrix (T0 Static, T1 Subtle, T2 System, T3 Showpiece) mapped to existing intake values (`disabled`, `low`, `medium`, `high`, `max`, `ultra`).
  - Standardized shadcn/ui Base UI foundation with `"tsx": false` JavaScript generation for clean `.jsx` component code.
  - Enforced "Rule of One Foundation + One System Layer" allowing exactly one of Magic UI, Cult UI, or Kokonut UI.
  - Permitted small primitives (Motion-Primitives, React Bits, Animata, Eldora UI, Fancy Components) and capped Aceternity showpieces to max 1–2 (Hero/CTA only, lazy-loaded via `next/dynamic`).
  - Officially dropped Skiper UI (mandatory public attribution on free tier) and Origin UI (stale / copyleft AGPL risk).
- **Deterministic Motion Tier CLI (`scripts/motion-tier/index.js`)**:
  - Embedded zero-dependency standalone Node CLI generating exact package manager and shadcn commands per tier and outputting manifest snippets.
- **Site Manifest Motion Stack Auditing (`verify-nextjs.mjs`)**:
  - Enhanced Next.js scaffolding auditor to validate `motionTier` and `motionStack` configuration and enforce the 2-showpiece ceiling.
- **Hard Instructions for Rolling Open Questions Pool**:
  - Codified mandatory minimum rolling queue of >= 20 targeted open questions in `client-context/open-questions.md` across all stages (0 through 9) with strict zero confirmed decisions invariant.

## [1.10.26] - 2026-11-06

### Added
- **State Synchronization & Manifest Tracking (`push.js`)**:
  - Implemented atomic `manifest.json` persistence tracking synchronized documents (`status: 'synced'`, `id`, `pushedAt`, `attempts`, `endpoint`).
  - Added duplicate write suppression skipping previously synced items unless `--force` is specified.
  - Added structured execution reporting (`sync-report.json`) tracking overall batch stats (total, created, skipped, alreadyExists, failed) and per-document outcomes.
- **Exponential Retry & Rate Limit Controls (`push.js`)**:
  - Added configurable `--retries` (default 3) and `--retry-delay` (default 1000ms) with exponential backoff and jitter for 5xx errors and network drops.
  - Added rate-limiting backoff respecting HTTP 429 `Retry-After` headers.
  - Implemented fast-fail on non-retryable 4xx client errors (400, 401, 403, 404, 422).
  - Added dynamic route resolution for policy models (`website-privacy-policy` vs `website-terms-and-conditions`).
- **Clean Event Loop Exit Handling (`lib/reporter.js`)**:
  - Replaced synchronous `process.exit()` with `process.exitCode` assignment and active timer clearing, preventing libuv handle assertions on Windows.

## [1.10.25] - 2026-11-06

### Added
- **Policy Model Schema (`models/policy/schema.js`)**:
  - Implemented authoritative Zod schema for legal policy models (`privacy-policy`, `terms-and-conditions`).
  - Registered `policy` model in central model registry (`models/registry.js`).
- **Flexible Field Aliases in Model Schemas**:
  - Enhanced `tool` schema to support `name`, `categorySlug`, `categoryName`, `pricing`, `publishedAt`, `postedAt`, `primaryKeyword`, `searchIntent`, and `applicationCategory`.
  - Enhanced `blog` schema to support `publishedAt` alongside `postedAt`.
- **Environment Configuration Multi-Token Resolution (`lib/env.js`)**:
  - Enhanced `resolveEnvConfig` to resolve `CMS_TOKEN`, `CMS_SITE_KEY`, `SERVER_AUTH_TOKEN`, `PROD_SEED_TOKEN`, or `SEED_TOKEN`.
- **Parser Prose Link & Image Filtering (`lib/mdx-parser.js`)**:
  - Stripped code blocks and inline code spans before extracting embedded content images/links, preventing syntax example false positives.

## [1.10.24] - 2026-11-06

### Changed
- **Universal MDX to JSON to Seeding Pipeline Invariant**:
  - Formally codified the MDX-to-JSON-to-Seeding rule across `AGENTS.md`, `docs/ARCHITECTURE.md`, `skills/create-nww-website/SKILL.md`, and all stage reference runbooks (`gate-3-page-list`, `gate-4-seo-strategy`, `gate-5-page-specs-and-cms` Batch 1, 2, and 3, `gate-6-scaffolding`, `gate-7-sub-pages`, and `cms/rulebook.md`).
  - Clarified that when CMS mode is active and a route is marked `CMS-Controlled: true`, the agent always writes `content.mdx` under `client-context/<model>/<slug>/content.mdx`, validated immediately via `content-pipeline validate` against the model's `schema.js`.
  - Clarified that Gate 5 Batch 02 compiles validated MDX into Mongoose strict-mode JSON seeds via `content-pipeline to-seed`, and Gate 5 Batch 03 pushes seeds via `content-pipeline push` (dry-run default; `--apply` required for writes).
  - Explicitly documented that non-CMS pages remain generated by AI only (no MDX, no schema, no scripts).

## [1.10.23] - 2026-11-06

### Added
- **Content Pipeline CMS Update & Delete Operations (`scripts/content-pipeline/`)**:
  - Implemented `update` command (`skills/create-nww-website/scripts/content-pipeline/update.js`) executing authenticated `PUT /api/${resourceSlug}/update-one/${id}` with mandatory `--apply` flag and safe dry-run default.
  - Implemented `delete` command (`skills/create-nww-website/scripts/content-pipeline/delete.js`) executing authenticated `DELETE /api/${resourceSlug}/delete-one/${id}` with mandatory `--apply` flag and safe dry-run default.
  - Exposed `update` and `delete` commands in `content-pipeline` CLI entrypoint (`index.js`) and package scripts.
  - Unified all 21 CMS model reference specifications in `skills/create-nww-website/references/cms/*.md` to use the standardized `content-pipeline` CLI.

### Removed
- **Legacy Seeder Utilities & Scripts**:
  - Removed deprecated standalone CMS seeders in `skills/create-nww-website/references/cms/seeders/` (all 22 model subdirectories and seeder-base).
  - Removed deprecated legacy seeding scripts in `skills/create-nww-website/scripts/cms-seed/` (`index.js`, `markdown-to-seed.js`, and `lib/`).
  - Cleaned all references across `AGENTS.md`, `docs/ARCHITECTURE.md`, `skills/create-nww-website/SKILL.md`, and Stage 5 Batch 02 & Batch 03 rulebooks.

## [1.10.22] - 2026-11-06

### Added
- **Script-Driven CMS Content Pipeline (`scripts/content-pipeline/`)**:
  - Engineered standalone CLI content pipeline under `skills/create-nww-website/scripts/content-pipeline/` with commands: `validate`, `seo-check`, `to-seed`, and `push`.
  - Pinned and isolated `zod@4.6.7` in script package with zero root dependency footprint.
  - Implemented authoritative Zod schemas for CMS models (`blog`, `project`, `service`, `case-study`, `faq`, `testimonial`, `tool`, `article`, `page-config`) as single sources of truth.
  - Added strict MDX frontmatter validation, slug-filename matching, single H1 heading enforcement, image alt text verification, and local asset existence checks.
  - Added static SEO rule checker enforcing Google Search Central requirements (ERROR) and display truncation heuristics (WARN).
  - Integrated Gate 5 Batch 02 automated compiler converting validated MDX into Mongoose strict-mode JSON seeds with round-trip Zod schema validation.
  - Added safe CMS ingestion CLI with dry-run default, explicit `--apply` requirement, secret token masking, and idempotent slug upsert.
  - Codified confirmed implementation rules in `project-docs/client-review/gate-5-cms-requirements/cms-implementation-rules.md`.

## [1.10.21] - 2026-11-05

### Added
- **CLI Argument Flexibility (`markdown-to-seed.js`)**:
  - Enhanced argument parser in `markdown-to-seed.js` to support both `--flag=value` and space-separated `--flag value` syntax (e.g., `--src <path>`, `--model <name>`, `--out <dir>`).
- **Technical Specification Filtering (`lib/markdown.js`)**:
  - Implemented directory-level priority filtering in `lib/markdown.js`. When a subdirectory contains `content.md`, only `content.md` is compiled into the seed payload, strictly ignoring internal technical specifications (`architecture.md`, `spec.md`, `specs.md`, `plan.md`, `open-questions.md`, etc.).
  - Verified compilation across 44 tools and blog articles with zero token burn.

## [1.10.20] - 2026-11-05

### Added
- **Automated Markdown-to-Seed Compiler (`markdown-to-seed.js`)**:
  - Engineered zero-dependency compiler (`scripts/cms-seed/markdown-to-seed.js` and `scripts/cms-seed/lib/markdown.js`) that converts SEO markdown content (`client-context/<model>/.../content.md`) directly into Mongoose strict-mode JSON seeds.
  - Automatically parses YAML frontmatter (`title`, `slug`, `category`, `tags`, `author`, `publishedAt`, `metaTitle`, `metaDescription`).
  - Converts markdown bodies into semantic HTML rich text (`<h2>`, `<p>`, `<ul>`, `<ol>`, `<blockquote>`, `<table>`, `<code>`, `<pre>`).
  - Automatically extracts structured Google FAQ schema pairs from `## Frequently Asked Questions` sections.
  - Eliminates LLM token burn and JSON string escaping errors when processing multi-thousand word articles.
  - Supports direct CMS seeding via `--seed` flag (`node scripts/cms-seed/markdown-to-seed.js --seed`).
  - Added `--from-markdown` flag support directly to `scripts/cms-seed/index.js`.

## [1.10.19] - 2026-11-05

### Changed
- **NWW Analytics API Base URL Default (`https://prod-server.nextwebworks.com`)**:
  - Aligned NWW Analytics & Visitor telemetry base URL (`NEXT_PUBLIC_NWW_API_BASE_URL`) to use `https://prod-server.nextwebworks.com` as the standard default.
  - Standardized `.env.example` templates and documentation in `references/gate-8-additional-features/rulebook.md` with `NEXT_PUBLIC_NWW_API_BASE_URL="https://prod-server.nextwebworks.com"`.
  - Updated `VisitorProvider.jsx` component specification and drop-in browser client SDK (`visitor-client-sdk.js`) to fallback safely to `https://prod-server.nextwebworks.com`.

## [1.10.18] - 2026-11-05

### Changed
- **Default NWW CMS Server Endpoint (`https://prod-server.nextwebworks.com`)**:
  - Configured `https://prod-server.nextwebworks.com` as the standard default server endpoint for all NWW CMS connections when `SERVER_URL` is omitted from the environment.
  - Standardized `.env.example` templates in `references/gate-0-intake/runbook.md`, `references/gate-6-scaffolding/cms-kit.md`, and `references/gate-6-scaffolding/runbook.md` with `SERVER_URL="https://prod-server.nextwebworks.com"`.
  - Updated CMS seeding CLI environment loader (`scripts/cms-seed/lib/env.js`) to default `serverUrl` to `https://prod-server.nextwebworks.com`.
  - Updated Next.js CMS client helper (`references/gate-6-scaffolding/site/lib/cms-kit/content-helper.js`) to fallback safely to `https://prod-server.nextwebworks.com`.
  - Updated seeder utilities (`delete.js`, `insert.js`, `update.js`, `form/submit.js`, and `lib/seeder-base.js`) and schema validator to default to `https://prod-server.nextwebworks.com`.

## [1.10.17] - 2026-11-05

### Changed
- **Zero Confirmed Decisions in Open Questions Invariant**:
  - Enforced repository-wide rule across `AGENTS.md`, `SKILL.md`, `references/gate-0-intake/client-questionnaire.md`, `batch-08-open-questions/questionnaire.md`, and `runbook.md`: strictly DO NOT include any confirmed decision, resolved answer, agreed parameter, or project recap in the open questions document (`client-context/open-questions.md`) or deliverable Open Questions sections.
  - Mandated that confirmed decisions reside strictly in `client-context/answers/batch-*/answers.md` and design specifications.
  - Prohibited embedding confirmed facts into open question phrasing (questions must probe genuine unresolved gaps only).
  - Updated companion intake validator `scripts/client-intake/index.js` to audit and warn if confirmed decisions are detected in `open-questions.md`.

## [1.10.16] - 2026-11-05

### Changed
- **Standardized NWW CMS Authentication on `CMS_TOKEN`**:
  - Replaced all legacy occurrences of `CMS_SITE_KEY` across runbooks, checklists, templates, seeder scripts, companion utilities, and preflight security scanners with `CMS_TOKEN`.
  - Standardized `.env.example` templates and documentation to specify `CMS_TOKEN="your-cms-token"`.
  - Updated `scripts/cms-seed/` CLI engine, `lib/env.js`, and `lib/api.js` to natively load and validate `CMS_TOKEN`.
  - Updated seeder utilities (`delete.js`, `insert.js`, `update.js`, and `lib/seeder-base.js`) and CMS client kit (`content-helper.js`, `error.js`) to strictly read and sanitize `CMS_TOKEN`.
  - Updated preflight security scanner (`scripts/publish/security-scan.mjs`) to detect and safeguard `CMS_TOKEN` literals.

## [1.10.15] - 2026-11-05

### Changed
- **Hard Rule — Zero External Project Context**:
  - Enforced repository-wide hard rule in `AGENTS.md`, `SKILL.md`, and `references/gate-4-seo-strategy/runbook.md`: strictly DO NOT add any context from other projects. It misleads the AI Agent. Only use and add instructions and structural schema syntax.
  - Prohibited injecting context, branding, or domain examples from external projects into skill files or runbooks.
- **Purged Project Examples from Gate 4**:
  - Completely removed all "Zero Login Tools", "JSON Formatter", and domain-specific copy examples from `references/gate-4-seo-strategy/runbook.md`.
  - Converted all `content.md` templates to abstract, purely instructional schema templates with structural placeholders.

## [1.10.14] - 2026-11-05

### Changed
- **Consolidation of Page Specs into SEO Content & Stage 5 Streamlining**:
  - Completely removed `batch-01-page-spcs` from Stage 5 (`references/gate-5-page-specs-and-cms/`) as page specifications, copywriting, section hierarchies, and asset slots are now authored directly alongside the SEO Strategy in `client-context/<model>/.../content.md`.
  - Re-indexed Stage 5 into 3 streamlined batches:
    - `batch-01-asset-curation`: Licensed media sourcing and client asset inventory.
    - `batch-02-building-seeds`: Generating CMS content seeds and schema mappings from `client-context/` content.
    - `batch-03-pushing-seeds`: Validating and pushing seed records to live CMS collections.
  - Updated `SKILL.md`, `references/gate-6-scaffolding/runbook.md`, `references/gate-6-scaffolding/page-checklist.md`, and `references/gate-7-sub-pages/runbook.md` to map routes and copy directly from `client-context/<model>/.../content.md` and `gate-4-seo-strategy/seo-strategy.md`.
  - Updated companion validator `scripts/client-review/verify-nextjs.mjs` to resolve content specifications from `client-context/` without requiring legacy `page-specs/` directories.

## [1.10.13] - 2026-11-05

### Changed
- **SEO Gate Purity & Scope Separation**:
  - Enforced strict purity guardrail in `gate-4-seo-strategy/runbook.md`: zero Next.js, React, or JSX code during Stage 4. Stage 4 focuses exclusively on SEO problem-solving, keyword architecture, search intent, and production content authoring.
  - Eliminated distracting Next.js code snippets from Stage 4; verified that all Next.js metadata helpers, JSON-LD generators, and sitemaps remain centrally located in the modular CMS architecture (`references/cms/` and `site/lib/cms-kit/`).
  - Mandated upfront Tool Connection Check protocol in Stage 4: agents must explicitly query the client for available SEO tools (Google Search Console, GA4, Ahrefs, SEMrush, Screaming Frog exports, PageSpeed Insights) and record tool availability before analyzing keywords or authoring content.
- **Modular SEO Content Directory Architecture (`client-context/`)**:
  - Established modular directory conventions for authoring SEO content under `client-context/` matching active website models:
    - `client-context/blog/<blog-slug>/content.md`
    - `client-context/tool/<tool-category-slug>/<tool-slug>/content.md` (only when the `tool` model is used)
    - `client-context/service/<service-slug>/content.md`
    - `client-context/case-study/<case-study-slug>/content.md`
    - `client-context/<model>/<slug>/content.md`
  - Enforced image co-location invariant: visual assets (covers, screenshots, icons, diagrams) must reside directly within the slug folder alongside `content.md`.
  - Added Early Content & SEO Preparation Protocol allowing Gate 4 to be invoked early from Stage 0 to prepare content and assets before design variations or page scaffolding.

## [1.10.12] - 2026-11-05

### Changed
- **Project Identity Detection (Read Directory Name First)**:
  - Updated `create-nww-website/SKILL.md`, `README.md`, `gate-0-intake/runbook.md`, `client-questionnaire.md`, and `batch-01-core-identity/questionnaire.md` to require AI agents to inspect the current working directory name (`path.basename(process.cwd())`) to derive the technical project slug and default Brand Name in Title Case.
  - Removed misleading hardcoded project examples (`Minit Charger`, commercial bus depot DC fast charging) from starter brief templates and discovery questionnaires.
  - Added explicit zero-external-hallucination guardrail instructing agents to never inject or assume fictional sample projects.
  - Updated notification email templates in `scripts/client-notify/lib/templates.js` to default project slugs to the current workspace directory name.

### Removed
- **Non-Skill Authoring Artifacts & Cleanup**:
  - Removed legacy scratch notes (`tasks/23.10.2026/`, `tasks/24.10.2026/`).
  - Removed extraneous test runner and dummy env files from `skills/create-nww-website/references/cms/test/`.
  - Removed invalid empty directory `skills/create-nww-website/references/gate-10-client-revisions/` to maintain strict 10-stage gate containment invariant (Gates 0 through 9).
  - Removed orphaned test suite `skills/create-nww-website/scripts/cms-kit-smoke-test/`.
  - Purged local test deliverables from `project-docs/`.

## [1.10.11] - 2026-11-05

### Fixed
- **Site Fetcher Symbol Export (`site-fetch/index.js`)**:
  - Fixed `ReferenceError: relativizeHtmlForOfflineMirror is not defined` by importing the alias from `lib/hardening.js`.
- **Cross-Platform Directory & File Collision Resilience (`site-fetch/lib/harvest.js`)**:
  - Implemented `ensureSafeDirectoryForFile` to resolve file-directory collisions when nested API assets share prefixes with parent filenames (e.g. Google Maps `/maps/api/js`).
  - Added Windows path character sanitization (`[<>:"|?*]`) in `resolveAssetSourceRelativePath`.
  - Added safe error boundaries around asset filesystem writes so individual asset fetch failures never abort the crawling pipeline.

## [1.10.10] - 2026-11-04

### Added
- **Exhaustive Website Module Catalog & Architecture (`references/cms/`)**:
  - Implemented class-based CMS kit helpers in `references/gate-6-scaffolding/site/lib/cms-kit/` for all website modules: `Tool`, `ToolCategory`, `CaseStudy`, `Feature`, `Job`, `Event`, `Plan`, `Gallery`, `Article`, `Industry`, `Portfolio`, `Policy`, `Tag`, `UserEvent`, and `Lead`.
  - Created standalone CLI seeders with validation in `references/cms/seeders/` (`tool/`, `tool-category/`, `case-study/`, `job/`, `event/`, `plan/`, `gallery/`, `article/`, `industry/`, `portfolio/`, `policy/`, `tag/`).
  - Authored standardized 4-section model runbooks for all website modules enforcing zero JSX in Server Component examples and binary QA checklists.
- **Dedicated CMS Reference Module & Gate Containment (`references/cms/`)**:
  - Structured shared CMS context across Stage 5 (`gate-5-page-specs-and-cms`) and Stage 6 (`gate-6-scaffolding`).
  - Synchronized master rulebooks (`batch-03-building-seeds/rulebook.md`, `batch-04-pushing-seeds/rulebook.md`, `references/cms/rulebook.md`) and root `SKILL.md`.
  - Strictly enforced gate containment invariant: zero loose markdown files outside designated gate directories.

## [1.10.9] - 2026-10-29

### Added
- **Phase-Driven Logging & Structured Phase Reports (`site-fetch`)**:
  - Engineered clean, structured boxed summary report cards for each of the 6 crawling and mirroring phases (Route Discovery, Page Selection, Page Capture, Asset Harvesting, Offline Hardening, and Catalog Generation).
  - Added Agentic AI execution and progress reporting directives to `SKILL.md` and `references/gate-0-intake/runbook.md`.
  - Introduced clean phase modules `lib/discovery.js`, `lib/harvest.js`, and `lib/hardening.js` with backward-compatible re-exports in `routes.js`, `assets.js`, and `relativize.js`.

### Fixed
- **Subpage Offline Image & Asset Rendering (`site-fetch`)**:
  - Fixed domain/origin asymmetry between naked domain and `www` hostnames (`isSameSiteUrl`, `getNakedHost`), resolving 0-sitemap and 0-internal-link discovery issues.
  - Implemented recursive XML sitemap index parsing (resolving sub-sitemaps like `page-sitemap.xml` up to depth 2) while filtering out `.xml`/feed URLs from page capture queues.
  - Introduced priority-tiered asset harvesting (`Tier 1: CSS/JS/fonts` -> `Tier 2: Primary img.src/backgrounds` -> `Tier 3: Responsive crops`) to ensure subpages never exhaust asset quotas before primary imagery is saved.
  - Updated `relativizeHtmlForOfflineMirror` to rewrite `src`, `data-src`, `data-lazy-src`, `data-original`, and `poster` attributes.
  - Converted native `loading="lazy"` to `loading="eager"` in offline HTML to guarantee instant local rendering without scroll requirements.
  - Implemented CSS `@font-face` and background `url(...)` relativization inside downloaded `.css` stylesheets, eliminating local `file://` CORS font blocks.
  - Increased default `maxAssets` from 200 to 1,000 for sampled mode, and defaulting to `Infinity` for `--limit-mode no-limits`.

## [1.10.8] - 2026-10-29

### Changed
- **Modular Refactoring of Universal Site Fetcher (`scripts/site-fetch/index.js`)**:
  - Refactored the monolithic 1,689-line crawler into a clean coordinator with single-purpose modules under `skills/create-nww-website/scripts/site-fetch/lib/` (`browser.js`, `http.js`, `routes.js`, `capture.js`, `assets.js`, `relativize.js`, `manifest.js`, `preview.js`), reducing the main file to 362 lines with 100% behavior parity.
  - Added CLI flag aliases `--target` (for `--url`) and `--references` (for `--brief` / `--mode references`).
  - Replaced manual HTTP stream fetchers with Node's native `fetch` and `AbortSignal.timeout` for text and binary downloads.

### Fixed
- **Companion Script Export (`scripts/site-fetch/index.js`)**:
  - Exported `parseReferencesFromBrief` in `module.exports` to resolve the import in `skills/create-nww-website/scripts/reference-capture/index.js`.


## [1.10.7] - 2026-10-28

### Added
- **Automatic Existing Folder Cleanup (`scripts/site-fetch/index.js`)**:
  - Implemented automatic deletion of `previous-site/` (or target output directory) if it already exists before initiating a site migration crawl, guaranteeing a fresh, untainted mirror with zero stale files from prior runs or different limit modes.
  - Added safety guard to prevent accidental deletion of current working directory or disk root.
  - Added CLI flags `--clean` (default: true) and `--no-clean` to configure directory cleanup behavior.
  - Documented clean crawl guarantee across `skills/create-nww-website/SKILL.md`, `references/gate-0-intake/runbook.md`, and `references/gate-0-intake/batch-06-legacy-site-migration/questionnaire.md`.

## [1.10.6] - 2026-10-28

### Fixed
- **Prevent External Redirection to Live Website from Offline Mirror (`scripts/site-fetch/index.js`)**:
  - Engineered `resolveUrlToLocal()` in `relativizeHtmlForOfflineMirror` to intercept and relativize all same-site absolute URLs (e.g. `https://example.com/about`, `https://www.example.com/about/`, `//example.com/services`) into local relative paths (`./about/index.html`, `../about/index.html`).
  - Fixed root homepage navigation (`/`, `https://example.com`, `https://example.com/`) across header logos and nav items to properly target local `index.html`.
  - Added attribute rewrites for `href`, `action`, `data-href`, `data-url`, `data-link`, and `srcset`.
  - Stripped `<meta http-equiv="refresh">` tags to prevent instant meta refresh redirects to the live site.
  - Injected runtime browser redirection guards in `<head>` overriding `window.location.assign` and `window.location.replace` and attaching a capture-phase link click interceptor ensuring dynamic clicks stay within the local mirror.
  - Updated `urlToPageMapping` to normalize `.html`, `.php`, and `.asp` extensions into clean route directory paths.

## [1.10.5] - 2026-10-28

### Added
- **Skill File Immutability Discipline (Prompt-Driven Modifications)**:
  - Added strict instructions across all entry skills (`skills/create-nww-website/SKILL.md`, `skills/nww/SKILL.md`, `skills/create-nextjs-website/SKILL.md`), stage runbooks (`references/gate-0-intake/runbook.md`), rules (`AGENTS.md`, `.agents/rules/safety-discipline.md`, `.agents/rules/skill-authoring.md`), and documentation (`README.md`, `docs/ARCHITECTURE.md`) prohibiting AI agents and users from directly editing skill files (`SKILL.md`, `references/**`, `scripts/**`).
  - Enforced that all skill enhancements, workflow modifications, and bugfixes must be requested via prompt instead of modifying skill files directly.

## [1.10.4] - 2026-10-28

### Added
- **New Chat Session Protocol & Hard Pull Instructions**:
  - Added explicit instructions across all entry-point skills (`skills/create-nww-website/SKILL.md`, `skills/nww/SKILL.md`, `skills/create-nextjs-website/SKILL.md`, `README.md`, `AGENTS.md`) and Gate 0 intake references (`references/gate-0-intake/runbook.md`, `client-questionnaire.md`, `pipeline-stages.md`) requiring agents and users to hard pull the latest skills whenever starting in a new chat session.
  - Documented update commands: `DISABLE_TELEMETRY=1 npx skills update -y` and `DISABLE_TELEMETRY=1 npx skills add devanshdeveloper/skills-by-devansh -y` to eliminate stale cached skill runbooks and ensure all recent features (5 crawl limits, Chrome offline hardening, `.gitignore` rules) are active.

## [1.10.3] - 2026-10-28

### Added
- **Root `.gitignore` Instructions for Legacy Site Mirror (`previous-site/`)**:
  - Added explicit instructions, code blocks, and completion checklist items across `skills/create-nww-website/SKILL.md`, `references/gate-0-intake/runbook.md`, `references/gate-0-intake/client-questionnaire.md`, `references/gate-0-intake/pipeline-stages.md`, `references/gate-0-intake/batch-06-legacy-site-migration/questionnaire.md`, and `references/gate-6-scaffolding/runbook.md` requiring `previous-site/` to be added to the project's root `.gitignore`.
  - Added `previous-site/` to authoring repository `.gitignore` to prevent local testing scrapes from being tracked.
  - Updated Canonical Project Architecture in `docs/ARCHITECTURE.md` to reflect `.gitignore` rules and gitignored `previous-site/` status.
  - Added `--add-to-gitignore` option and automated git hygiene inspection in `skills/create-nww-website/scripts/site-fetch/index.js` alerting users if the scraped folder is not ignored.

## [1.10.2] - 2026-10-28

### Added
- **User-Configurable Site Crawling Limits (`scripts/site-fetch/index.js`)**: Engineered `selectPagesToCapture()` implementing 5 distinct user-selectable crawling strategies for Stage 0 migration:
  - `no-limits`: Crawls and archives every discovered internal page on the site.
  - `max-any`: Crawls up to 15 pages in order of discovery (FIFO / straightforward).
  - `max-sampled` *(Default)*: Intelligent clustered sampling (homepage, core static pages, 1–2 items per collection, then fill).
  - `homepage`: Archives solely the root homepage (`/`).
  - `selected`: Crawls only the specific routes or URLs provided by the user (via `--pages`).
- **Offline HTML Display Hardening for Chrome**: Fixed blank screen and preloader blocking when opening `previous-site/index.html` directly in Chrome on `file://`:
  - Injected an offline display reset into `<head>` enforcing `html, body { visibility: visible !important; opacity: 1 !important; }` and permanently suppressing preloader overlays (`#preloader`, `.loading-screen`).
  - Injected window error and unhandled rejection guards to prevent SPA client-side hydration crashes on `file://` origin `null`.
  - Stripped restrictive Content-Security-Policy meta tags.
  - Relativized internal route links to `<path>/index.html` for direct local navigation.
  - Neutralized `type="module"` on local scripts to prevent Chrome's `file://` CORS security policy from failing.
- **Built-in Zero-Dependency Preview Server (`--serve`)**: Added zero-dependency static HTTP preview server (`--serve <dir> [--port <n>]`) using Node.js built-in `http` module, with automatic browser launching.
- **Intake Question Q25 [Legacy Site Crawling Scope]**: Added explicit crawl scope selection to `references/gate-0-intake/batch-06-legacy-site-migration/questionnaire.md`, `runbook.md`, `client-questionnaire.md`, and `pipeline-stages.md`.

## [1.10.1] - 2026-10-27

### Fixed
- **Gate Reference Runbooks Renaming (`references/gate-*/runbook.md`)**: Renamed all 9 internal gate reference guides under `skills/create-nww-website/references/gate-*/` from `SKILL.md` to `runbook.md`. Fixes `npx skills` CLI discovering internal stage documentation as malformed skills and emitting frontmatter warnings during user installation or updates.
- **Canonical Tree & Documentation Synchronization**: Aligned table and tree references in `skills/create-nww-website/SKILL.md` and `docs/ARCHITECTURE.md` to point to `runbook.md`.

## [1.10.0] - 2026-10-27

### Added
- **Complete Offline Mirror & Source Asset Preservation (`scripts/site-fetch/index.js`)**: Upgraded the universal website fetcher for Stage 0 legacy migrations to create a fully functioning offline website mirror in `previous-site/`:
  - Homepage written directly to `previous-site/index.html` with all asset references and internal links relativized, enabling direct local offline browsing (`file://` or static web server) out of the box.
  - Subpages mapped to natural route directories (`previous-site/<path>/index.html`) alongside `content.md` and `screenshot.png`.
  - All visual and downloadable assets (images, stylesheets, scripts, web fonts, vector SVGs, and downloadable PDFs) harvested and placed directly in their original source paths without flattening into a separate `media/` directory.
  - Pure-JavaScript image header parser extracting dimensions for PNG, JPEG, GIF, WebP, and SVG buffers to classify image quality (`high-res` vs `needs-replacement` for the 1200px retina threshold) for Gate 0 Batch 4 asset manifests.
  - Standard `sitemap.xml` generated at `previous-site/sitemap.xml` indexing discovered legacy URLs.
  - Complete catalog of legacy routes and harvested assets recorded into `previous-site/manifest.json`.

### Changed
- **Gate 0 Intake & Architecture Alignments**: Updated `SKILL.md`, `references/gate-0-intake/` runbooks, questionnaire guides (Batch 04 and Batch 06), and `docs/ARCHITECTURE.md` to reflect the full working offline mirror in `previous-site/` with source-located assets and standard `sitemap.xml`.

## [1.9.9] - 2026-10-25

### Added
- **Batch Intake Questionnaire Email Mode (`--type=questions` / `--questions --batch=N`)**: Extended `scripts/client-notify/index.js` with `getBatchQuestionnaireTemplate()` so milestone emails for discovery batches (Batches 01 to 07, or Batch 08) dispatch the actual discovery questions directly to clients requesting their answers, rather than sending approval/answers confirmation summaries.

## [1.9.8] - 2026-10-25

### Changed
- **Default Automatic Browser Launch in Mailto Mode (Method 2)**: Updated `scripts/client-notify/index.js` to automatically launch the email dispatcher portal in the user's default browser whenever mailto mode is active (Method 2), eliminating manual link clicking in sandboxed IDE chat windows. Added `--no-open` to opt out.

## [1.9.7] - 2026-10-25

### Added
- **HTML Email Dispatcher Portal & Browser Launcher (`--open`)**: Engineered `writeMailtoPortal()` in `scripts/client-notify/index.js` to generate a dedicated local HTML dispatcher (`client-context/send-email.html`). Solves chat webview CSP blocking of `mailto:` protocol handlers and URL length truncation by providing a clickable `file:///` link that opens directly in Chrome/Edge with a 1-click desktop mail app button and one-click clipboard copy for webmail (Gmail/Outlook Web). Added `--open` flag to automatically launch the portal.

## [1.9.6] - 2026-10-25

### Added
- **Single Batch Questionnaire for 20 Rolling Open Questions (`batch-08-open-questions`)**: Created `skills/create-nww-website/references/gate-0-intake/batch-08-open-questions/questionnaire.md` grouping the 20 rolling open questions into a single consolidated batch.
- **Strict Already-Answered Filtering**: Codified strict rule ensuring any question whose topic, detail, or asset is already documented in Batches 01 to 07 (`client-context/answers/batch-*/answers.md`) or `client-context/asset-manifest.md` is strictly filtered out so the batch contains only genuine, unanswered gap questions.
- **On-Demand Open Questions Mailer (`--questions`)**: Added `--questions` CLI flag and `batch-08-open-questions` support to `scripts/client-notify/index.js`, allowing maintainers and users to draft or dispatch milestone review emails containing the active 20 open questions at any time.

## [1.9.5] - 2026-10-25

### Added
- **Gate 0 Takeoff Rolling Open Questions Protocol (`client-context/open-questions.md`)**: Engineered an asynchronous continuous discovery loop activated upon Gate 0 takeoff. Maintains a rolling queue of at least 20 targeted, granular open questions for the client:
  - As answers are received, the answered question is removed, logged to its appropriate batch answer file (`client-context/answers/batch-*/answers.md`), and replenished with a new targeted open question (sustaining >= 20 questions).
  - **Downstream Action Engine**: Answers are immediately acted upon in the live Next.js codebase (updating React components, page copy, layout system, theme tokens, metadata, or CMS seed data) even if the site is already scaffolded and built, ensuring continuous client refinement without halting pipeline momentum.
- **Companion Script Audit Updates**: Updated `scripts/client-intake/index.js` and `scripts/structure-audit/index.js` to inspect and audit `client-context/open-questions.md` for queue health (>= 20 questions).

## [1.9.4] - 2026-10-25

### Added
- **Modular Batch Discovery & Intake System (`gate-0-intake/batch-*`)**: Modularized Gate 0 intake questionnaire into 7 self-contained batches with explicit confirmation gates:
  - `batch-01-core-identity`: Core identity, technical project slug, business model, and goals.
  - `batch-02-branding-motion`: Visual personality tokens, typography pairings, and GSAP motion tiers.
  - `batch-03-sitemap-copy`: Route structure, page inventory, conversion paths, and copy sourcing.
  - `batch-04-asset-harvesting-generation`: Comprehensive visual asset inventory, legacy asset harvesting, custom generation specs, and stock sourcing permissions, outputting to `client-context/asset-manifest.md`.
  - `batch-05-type-specific-routing`: Deep-dive questions dynamically tailored to website archetype (e-commerce, SaaS, portfolio, booking, corporate, blog).
  - `batch-06-legacy-site-migration`: Legacy website content carry-forward inventory and 301 redirect map.
  - `batch-07-seo-analytics-governance`: Primary keywords, geographic intent, tracking platforms, and compliance governance.
- **Batch-by-Batch Milestone Client Email Notifications**: Added `--batch=<1-7>` flag support to `scripts/client-notify/index.js`, enabling progressive batch-level client confirmation emails and mailto previews after each discovery questionnaire batch is completed.
- **Enforced Technical Project Slug Governance**: Added explicit client question for technical project slug in Batch 01, propagating it strictly across Gate 2 variation folder names (`<project-slug>-v[1..N]`), `site/package.json`, and Vercel project deployment linking.

### Removed
- **Complete Deletion of `client-answers.md`**: Purged all occurrences of `client-answers.md` across runbooks, reference documents, schemas, and companion scripts in favor of modular batch answer storage (`client-context/answers/batch-[number]-[batch-name]/answers.md`) and dedicated visual asset manifest (`client-context/asset-manifest.md`).

## [1.9.3] - 2026-10-25

### Fixed
- **Multi-Page Page-Type Discovery in Reference Crawler (`scripts/site-fetch/index.js`)**: Fixed `crawlReferences` in the universal site fetcher to probe XML sitemaps and discover homepage navigation links for benchmark design references rather than capturing only the `home` landing page. Now clusters distinct page types up to `--max-pages` and captures `<domain>/<slug>/` (`index.html`, `content.md`, `screenshot.png`, `capture.json`), updating the `sources.md` audit ledger with all sampled page types.
- **Canonical Tree & Documentation Synchronization**: Aligned `design-references/` tree and descriptions in `SKILL.md`, `references/gate-0-intake/pipeline-stages.md`, `references/gate-2-design-theory/SKILL.md`, and `docs/ARCHITECTURE.md` to reflect multi-page page-type benchmarks.

## [1.9.2] - 2026-10-25

### Added
- **Repeating Cards Normal CSS Rule (Gate 2 Variations)**: Codified rule across `SKILL.md`, `references/gate-2-design-theory/SKILL.md`, and `references/gate-2-design-theory/design-variations.md` requiring normal CSS in a `<style>` block when cards, list items, or grid tiles repeat in Gate 2 HTML + Tailwind CSS + jQuery variations to dramatically reduce token consumption and eliminate repetitive inline utility strings.
- **Repeating Cards `@apply` Rule (`site/` Next.js App Router)**: Codified downstream rule across `SKILL.md`, `references/gate-6-scaffolding/SKILL.md`, `references/gate-6-scaffolding/code-conventions.md`, and `references/gate-7-sub-pages/SKILL.md` enforcing the use of Tailwind's `@apply` directive in `site/app/globals.css` (within `@layer components`) when repeating card structures are implemented in React, keeping section components concise and strictly within the <= 250 line limit.
- **Telemetry-Free Installation Commands for All Skills**: Updated all quick start install and one-shot execution commands across `README.md`, `skills/create-nww-website/SKILL.md`, `skills/create-nextjs-website/SKILL.md`, and `skills/nww/SKILL.md` with explicit `DISABLE_TELEMETRY=1` prefixes and Windows PowerShell `$env:DISABLE_TELEMETRY="1"` guidance.

## [1.9.1] - 2026-10-25

### Added
- **References Folderization into 9 Gate Subdirectories (`references/gate-*`)**: Reorganized `create-nww-website/references/` into dedicated gate folders (`gate-0-intake/` through `gate-8-final-verification/`), leaving zero loose files in the root of `references/`. Authored an individual `SKILL.md` runbook for every gate and organized all stage guides, CMS schemas, SEO tools, and animation references cleanly under their respective gates.
- **Universal Website Fetcher Companion Script (`scripts/site-fetch/index.js`)**: Engineered a unified Node.js crawler for both Stage 0 previous site migrations and Stage 2 design references. Probes sitemaps (`/sitemap.xml`, `/sitemap_index.xml`) and internal DOM links, clusters routes to capture at least each unique page type, and generates `<slug>/index.html` (rendered DOM), `<slug>/content.md` (verbatim stripped markdown), and `<slug>/screenshot.png` (full-page screenshot), along with `sitemap-legacy.xml` and manifest indexes.
- **6-Tier GSAP Animation Architecture (`references/gate-6-scaffolding/gsap-animation-tiers.md`)**: Engineered an exhaustive 6-tier motion system (`disabled`, `low`, `medium`, `high`, `max`, `ultra`). Includes conditional skill loading (if `disabled`, zero GSAP skills are pre-loaded and `gsap` is omitted from `site/package.json`), Next.js App Router `'use client'` isolation guidelines, and production-ready code examples for Awwwards-caliber pinned horizontal scroll, SplitText masked reveals, magnetic buttons, Lenis smooth scroll ticker sync, 3D card tilt via `quickTo`, narrative perspective stacks, and decoupled WebGL / Three.js canvas architecture.
- **Intake Questionnaire Motion Tier Expansion**: Updated Q14 in `references/gate-0-intake/client-questionnaire.md` with explicit choices for `disabled`, `low`, `medium` (default), `high`, `max`, and `ultra`, synchronized with the Site Brief template and Coverage Matrix.

### Changed
- **Pre-Gate 1 Previous Site Archiving**: Explicitly codified that crawling and archiving legacy websites into `previous-site/` (`<slug>/index.html`, `content.md`, `screenshot.png`, `sitemap-legacy.xml`) must occur during Stage 0 strictly BEFORE Gate 1 sign-off, ensuring routes, 301 redirects, media assets, and copywriting are preserved before technical architecture begins.
- **Canonical Structure & Stage Inputs Alignment**: Updated canonical project trees and Stage 1/3 inputs across `SKILL.md`, `references/pipeline-stages.md`, and `docs/ARCHITECTURE.md` to reference `previous-site/<slug>/` snapshots and legacy sitemaps.
- **Scaffolding Skills Pruning & Motion Guard**: Removed obsolete skill loads in `references/code-conventions.md` and added conditional GSAP skill pre-loading guards across `SKILL.md`, `references/pipeline-stages.md`, and `references/project-scaffolding.md`.

## [1.9.0] - 2026-10-25

### Added
- **Canonical Project File Structure Specification**: Codified the strict client workspace layout with `client-context/`, `gate-1-tech-stack/` through `gate-8-final-verification/`, root and site `.env.example`, `previous-site/` migration directory, and optional `client-requirements/` across `SKILL.md`, `references/pipeline-stages.md`, and `docs/ARCHITECTURE.md`.
- **HTML + Tailwind + jQuery Gate 2 Variations**: Enforced interactive static prototype stack for Gate 2 variations with mandatory public preview deployment (GitHub Pages) and strict prohibition of localhost URLs.
- **Stage 0 Client Approval Email Prompt**: Added upfront capture of client approval email addresses to automate milestone notifications.
- **CMS Blocking Gate on Stage 6**: Embedded blocking precondition checking `gate-5-cms-requirements/list.md` before scaffolding CMS code.
- **SEO Tool Connection Protocol**: Added mandatory check in Stage 4 to ask clients for Google Search Console and analytics tool access upfront.

### Changed
- **In-Place Revisions Discipline**: Formally banned creation of extra markdown files (e.g. `theory-revisions.md`); revisions are applied directly in-place, and requirement notes are placed in `client-requirements/`.
- **Deleted Extraneous Markdown Documents**: Permanently banned `page-design-notes.md`, `migration-inventory.md`, `editor-handover-outline.md`, `context-update.md`, and `cms-foundation-tasks.md`.
- **Single-Mode Markdown Page Specifications**: Removed HTML and Next.js blueprint toggles in Stage 5 in favor of a single unified Markdown specification per page; `layout-system.md` is streamlined to contain only `## Shared Components`.
- **Scaffolding Skill Load Pruning**: Removed 7 unneeded skill installations, keeping the approved GSAP animation suite.
- **CMS Backend Contract Alignments**: Reconciled blog pagination (`?status=published` mandatory, defensive future `postedAt` filter, `data.items` response unwrap), slug lookup, and contact form submission (`POST /api/form/:id/submit` with dynamic `FormResponse` and relational `WebsiteContactUs` modes).
- **Companion CLI Script Updates**: Updated `client-notify`, `client-review`, `structure-audit`, `client-intake`, and `reference-capture` to support `client-context/` and new gate folders.

## [1.8.1] - 2026-10-23

### Added
- **`## Quick Start` Sections in All SKILL.md Files**: Each public skill (`create-nww-website`, `create-nextjs-website`, `nww`) now contains a self-contained `## Quick Start` section with install command, one-shot run command, and a copy-paste starter prompt for immediate use in Antigravity, Cursor, Claude Code, or Codex CLI.
- **Per-Skill Install + Starter Prompt Sections in Root README**: Replaced the generic `## Installation` block with dedicated `## Skill: <name>` subsections, each containing install command, one-shot run command, and a ready-to-use starter prompt template.



### Added
- **CMS Seeding Engine (`scripts/cms-seed/index.js`)**: Production-grade companion CLI and exportable client helper for automated NWW CMS blog seeding. Supports verified backend contracts (`POST /api/blog/create-one`, `POST /api/blog/generate-slug`), automatic Mongoose strict mode `metadata` mapping, and `--auto-slug` conflict resolution.
- **Dedicated CMS Architecture & Models Registry (`references/cms/models/`)**: Comprehensive model specifications covering all 25 modules in `WebsiteModules` (`blog`, `article`, `service`, `product`, `testimonial`, `faq`, `contact-us`, `lead`, `case-study`, `portfolio`, etc.) with endpoint matrices and Mongoose schemas.
- **On-Demand ISR Revalidation Specification (`references/cms/revalidation-webhook.md`)**: Full turnkey guide for the CMS dashboard team covering `website.model.js` additions (`revalidation_webhook`, `revalidation_secret`), `WebsiteForm.jsx` inputs, and the `notifySite({ websiteId, resource, operation })` async dispatcher.
- **Pure Page-Level Configuration Model (`references/cms/models/page-config.md`)**: Engineered the `WebsitePageConfig` contract where Next.js owns all layout, HTML structure, components, and animations, while the CMS supplies routing, SEO metadata, OpenGraph cards, conversion CTA controls (`showCTA`, `ctaHeadline`, `ctaSubtext`, button links), and page FAQs.
- **Specialized SEO Tool Library & Scripts (`references/seo/`, `scripts/seo/`)**: 19-tool structured registry, tool availability check protocol, PageSpeed Insights auditor, and sitemap/robots parser.

### Changed
- **Pipeline Consolidation to 9 Stages (Stages 0 through 8)**: Streamlined the end-to-end website generation pipeline from 12 stages to 9 strictly human-gated stages:
  - **Stage 5 (Page Specifications & CMS Schema)**: Single-mode markdown architecture (`page-specs/<slug>/page.md`). Absorbed former Stage 7 CMS Schema deliverables (`project-docs/cms-schema.md`, backend API requirements, content models, and seed files).
  - **Stage 6 (Codebase Scaffolding, Foundation Build & Landing Page Showcase)**: Absorbed former Stage 8 Checklist emission (`project-docs/page-checklist.md`, `project-docs/theory-revisions.md`) and former Stage 9 Foundation Build (Next.js App Router scaffolding, global navigation, footer, theme tokens, asset optimizer run, `ResponsiveImage.js`, check scripts, CMS client layer, and stock `/credits`). Additionally constructs and styles the full interactive **Landing Page** (`site/app/page.js` + `_components/`) for client showcase review at Gate 6.
  - **Stage 7 (Sub-Page Build Loop)**: Renumbered former Stage 10. Incrementally constructs remaining sub-pages (`about`, `services`, `contact`, `blog`, etc.) one-by-one with per-page review (Gate 7a) and binary QA sign-off (Gate 7b).
  - **Stage 8 (Final Verification & Handover)**: Renumbered former Stage 11. Cross-page accessibility, performance scores, responsive checks, stock provenance audits, and deployment handover.
- **Specialized Architecture & GSAP Skills Pre-Load**: Embedded mandatory loading protocol for 10 specialized agent skills prior to Next.js scaffolding in Stage 6, covering Vercel Labs React/Next.js standards, composition patterns, web design guidelines, token design systems, and the full GSAP animation suite.
- **Companion Script Alignment**:
  - `scripts/client-notify/index.js`: Consolidated milestone email templates to stages 0 through 8 and removed retired stages 9, 10, 11.
  - `scripts/structure-audit/index.js`: Updated deliverables audit matrix (CMS Schema in Stage 5, Checklist in Stage 6, final audit in Stage 8) and aligned report headers.
- **Scaffolding Verification (`scripts/client-review/verify-nextjs.mjs`)**: Updated companion script to audit `page-specs/<slug>/page.md` against `site.manifest.json` and component markers as the primary Gate 6 validator.
- **Removed Obsolete Layout Previews**: Deleted obsolete HTML templates `assets/layout-page-template.html`, `assets/layout-index-template.html`, and `scripts/client-review/verify-layout.mjs`.

## [1.7.0] - 2026-10-21

### Added
- **Fast Mode Release Orchestrator (`scripts/publish/release.mjs`)**: Engineered concurrent evaluation of all 10 preflight gates and secret scanning via `Promise.all` in a single Node process, reducing preflight verification time to ~0.5s and overall release time to ~1 minute.
- **Automatic Tag Inference (`scripts/publish/preflight.mjs`)**: Integrated automated semver tag detection from `CHANGELOG.md` when `--tag` is omitted, eliminating version-guessing overhead.
- **Consolidated Summary Contract**: Standardized tabular single-output machine-readable reports displaying pass/fail status and actionable diagnostic messages.
- **Thorough Mode Opt-In (`--thorough`)**: Preserved sequential verbose gate execution for deep manual debugging.
- **Publish Skill Runbook Streamlining (`skills/publish/SKILL.md`)**: Rewrote the maintainer publish runbook to enforce summary-only consumption and strictly prohibit unnecessary script source reads.

## [1.6.0] - 2026-10-21


### Added
- **Next.js Layout Generation Mode (`references/layout-theory.md`)**: Engineered a production Next.js generation mode (`nextjs`) running in Stage 5 after Gate 2 variation approval, scaffolding the real site once in `site/` at project root with modular routes, section components (`data-section="<id>"` markers), decoupled content modules (`site/content/<slug>.js`), and design tokens.
- **Site Manifest Architecture (`site/site.manifest.json`)**: Integrated a compact machine-readable site manifest mapping routes, section IDs, component paths, and content keys. Downstream stages (Stages 6–11) read this manifest directly, preventing redundant codebase scans and saving up to 80% input tokens.
- **Runtime Convention Discovery (`references/code-conventions.md`)**: Replaced hardcoded stack conventions with runtime discovery detecting package manager (from lockfiles), language (from `tsconfig.json`), directory style, and import aliases, falling back to questionnaire answers (Q43e) and project defaults.
- **Pre-Launch Guard & Launch Checklist (`references/code-conventions.md`)**: Implemented a unified pre-launch guard setting (`NEXT_PUBLIC_PREVIEW_GUARD="true"`) synchronizing `<meta name="robots" content="noindex, nofollow" />`, `/robots.txt` crawler blocking, and a visual preview banner, tracked in `project-docs/launch-checklist.md`.
- **Intake Questionnaire Scoping (Q43c–Q43e)**: Added Q43c (Start Real Site in Next.js), Q43d (Codebase Folder `site/`), and Q43e (Defaults if Unset) to Batch 7 with end-to-end Coverage Matrix traceability.
- **Vercel Deployment Integration**: Documented deployment handover using the official `deploy-to-vercel` agent skill (`npx skills add https://github.com/vercel-labs/agent-skills --skill deploy-to-vercel`) after the site is built and approved.

### Changed
- **Dual-Mode Layout Architecture**: Formalized the Mode Comparison Table defining `html` and `nextjs` modes with clear preconditions, consistency checks, and verification suites.
- **Downstream Stage Optimization (`references/pipeline-stages.md`)**: Updated Stages 5, 6, 9, 10, and 11 to consume `site/site.manifest.json` and work incrementally without whole-codebase regeneration passes.
- **Strict `layout.md` Internal Designation**: Audited and updated all skill documents to re-affirm that `layout.md` is strictly an internal developer/agent specification, with client reviews occurring exclusively via browser previews.

## [1.5.0] - 2026-10-21

### Added
- **Client-Facing Layout Previews (`references/layout-theory.md`)**: Updated Stage 5 to produce dedicated, client-facing HTML layout preview pages for every page slug in `project-docs/client-review/pages/<slug>/index.html` plus a top-level layout review hub at `project-docs/client-review/pages/index.html`.
- **Layout Templates (`assets/layout-index-template.html`, `assets/layout-page-template.html`)**: Added self-contained, responsive (desktop 100% / phone 390px viewports), WCAG AA compliant, print-friendly layout preview templates featuring plain-language section blocks, labeled media slots, interactive CTA/form representations, and copy-ready decision snippets.
- **Layout Consistency & Freshness Auditor (`scripts/client-review/verify-layout.mjs`)**: Engineered zero-dependency companion script to verify 1:1 section order parity, identical CTA names, zero extra sections, offline isolation, placeholder hygiene, and blueprint freshness (`mtime(layout.md) <= mtime(layout.html)`) before Gate 5 presentation.
- **Intake Questionnaire Review Format (`references/client-questionnaire.md`)**: Added Q43b in Batch 7 for Client Review Format Preference (`local-folder` [default] vs `github-pages`), updated the Site Brief deliverable template, and synchronized the Question-to-Consumer Coverage Matrix.

### Changed
- **Pipeline Gate Modernization (Markdown is Internal)**: Audited all 12 stages in `SKILL.md` and `references/pipeline-stages.md` to eliminate instructions asking non-technical clients to open or approve raw markdown files. Client review gates (Gates 0, 2, 3, 5, 6, 10a, 11b) strictly present visual HTML portals or plain summaries, keeping `.md` files strictly internal developer artifacts.
- **Client Review Portal & Notifications Integration**: Updated `scripts/client-review/index.js` to automatically discover Gate 5 layout pages and link them in the root review hub. Updated `scripts/client-notify/index.js` and `scripts/structure-audit/index.js` to reference the visual layout deliverables.

## [1.4.0] - 2026-10-21
### Added
- **Gate 2 Design Variations Framework (`references/design-variations.md`)**: Engineered a 9-dimension architectural variation framework ensuring Gate 2 client design reviews explore distinct spatial layouts, typography pairings, and aesthetic personalities while anchoring to the client's authentic copy and technical constants.
- **Principles-Not-Pixels Anti-Copy Guardrail**: Established a strict abstraction barrier in `references/design-theory.md` and `references/design-variations.md` prohibiting direct reuse of captured DOM markup, CSS classes, element IDs, inline styles, text, or visual assets from reference websites.
- **Quantitative Distance Rules**: Enforced binding distance thresholds requiring each variation to differ on at least 4 of 9 dimensions from nearest references, at most 3 shared dimensions between variations, zero shared class/ID/asset tokens, and maximum 5 consecutive words overlap.
- **Pre-Presentation Similarity Audit**: Integrated a pre-presentation automated similarity audit protocol compiling an internal diagnostic report in `project-docs/client-review/gate-2-design-theory/_checks/similarity-audit.md` before client presentation.
- **Intake Questionnaire Extensions & Coverage Matrix (`references/client-questionnaire.md`)**: Expanded Batch 2 with variation count (Q12c), liked principles (Q12a), reference anti-patterns to avoid (Q12b), and reference adherence mode (Q12d), backed by a complete Question-to-Consumer Traceability Coverage Matrix.

### Changed
- **Client Review & Hub Alignment**: Updated `assets/client-review-template.html`, `scripts/client-review/index.js`, and `scripts/client-notify/index.js` to showcase landing page variations, personality summaries, and copy-ready decision snippets.
- **Eliminated "Reference Fidelity" Mandate**: Removed reference fidelity language from `references/design-theory.md` that previously encouraged copying reference layouts, replacing it with principles extraction.

## [1.3.0] - 2026-10-21
### Added
- **Client Milestone Notification Engine & Structure Auditor**: Added `scripts/client-notify/index.js` for automated client milestone dispatches and `scripts/structure-audit/index.js` for stage deliverable audits.

## [1.2.0] - 2026-10-21
### Added
- **Full-Page Client Review & Reference Capture**: Replaced card-based mockups with full-page HTML reviews, added `scripts/reference-capture/index.js` utility, and streamlined concept routing.

## [1.1.0] - 2026-10-21
### Added
- **Reference Capture Engine & Client Review Hub**: Standardized multi-artifact captures (`page.html`, `content.md`, screenshots), modular review architecture, and client decision protocols.

## [1.0.0] - 2026-10-21
### Added
- Initial release with skills `create-nextjs-website`, `create-nww-website`, `nww`, and `publish`, backed by strict 10-gate safety architecture.
