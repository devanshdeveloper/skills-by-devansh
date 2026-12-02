# Gate 6: Verify & Walkthrough

## Purpose
Verify every written artifact syntactically and structurally without modifying application behavior, then deliver a factual Walkthrough separating verified facts from unverified items.

---

## Step 1: Read-Back & Structural Verification
For every file written in Gate 5:
1. **Re-Read Check**: Verify exact file path, line count, and byte count stay within each served tool's limit (`24,000 B` Antigravity rule/skill body, `32,768 B` Codex chain, `< 200` lines Claude `CLAUDE.md` target).
2. **YAML Frontmatter Check**:
   - `SKILL.md` files: `name` matches folder; `description` is third-person and `<= 1024` chars.
   - Antigravity `.agents/rules/*.md`: valid `trigger` (`always_on | model_decision | glob | manual`), flat directory (zero nested rule `.md` files).
   - Claude `.claude/rules/*.md`: valid `paths:` glob list if scoped.
   - `AGENTS.md` / `CLAUDE.md`: no invalid YAML frontmatter.
3. **Config Syntax Check**:
   - Parse every written JSON file (`hooks.json`, `settings.json`, `.mcp.json`, `mcp_config.json`) via Node `JSON.parse`.
   - Validate TOML files (`.codex/config.toml`, `.codex/agents/*.toml`) and Starlark `.codex/rules/*.rules` syntax if a parser/CLI check is available (report honestly if no parser is installed).
4. **Hook Script Smoke Tests** *(only if hooks were approved and written)*:
   - Run `node --check <hook-script.mjs>`.
   - Pipe sample JSON payloads (valid tool call, blocked command/path, malformed JSON string) into each hook script via stdin and confirm it exits cleanly and prints **one valid JSON object** matching the target tool's schema.
   - Remind user of **Codex `/hooks` trust requirement** if `.codex/hooks.json` was written/updated.
5. **Markdown Link Check**: Confirm relative links and `@path` references point to existing files.

---

## Step 2: Deliver Final Walkthrough
Present a concise final report containing **strictly observed facts**:
* **Files Written / Modified**: path, tool(s) served, action (`new | merge | replace`), bytes/lines.
* **Files Skipped / Kept Untouched**: existing files preserved under `keep` or items marked `"leave out"`.
* **What Was Verified**: exact commands run and observed pass outputs.
* **What Was Not Verified**: honest list of anything skipped or lacking a local runtime/validator (e.g., interactive `/hooks` trust approval in Codex UI, live Claude Code session reload, etc.).
