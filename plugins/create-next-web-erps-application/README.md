# create-next-web-erps-application

Builds one new application inside an existing Next Web ERPs portal through five human-approved gates from ideation and SOW through shell setup, module-by-module implementation, manual testing, and deployment.

## Support Matrix

| Component | Antigravity | Claude Code | Codex | Cursor |
| --- | --- | --- | --- | --- |
| 5-Gate Application Builder | Supported | Supported | Supported | Supported |
| Explicit-Only Mode | Supported | Supported | Supported (`openai.yaml`) | Supported |
| One-by-One Ideation Interview | `/grill-me` or `ask_question` | Plain chat | Plain chat | Plain chat |
| Context Compaction Reminder | `/compact` | `/compact` | Fresh chat from `state.json` | Fresh chat from `state.json` |

## Invocation

- **Antigravity:** `/create-next-web-erps-application`
- **Claude Code:** `/create-next-web-erps-application:create-next-web-erps-application`
- **Cursor:** `/create-next-web-erps-application`
- **Codex:** `$create-next-web-erps-application` or `/skills` (`[UNVERIFIED]` exact `$` prefixing for marketplace-installed plugins)

## Local & Global Install

| Tool | Local / Repo Install | Global (User-Level) Location |
| --- | --- | --- |
| **Antigravity** | `agy plugin install ./plugins/create-next-web-erps-application` | `~/.gemini/config/plugins/create-next-web-erps-application` |
| **Claude Code** | `claude plugin marketplace add .` then `claude plugin install create-next-web-erps-application@skills-by-devansh` | `~/.claude/plugins/` |
| **Codex** | `codex plugin marketplace add .` then install from Codex Plugins Directory | `~/.agents/plugins/marketplace.json` + `~/.codex/plugins/` |
| **Cursor** | Add `.cursor-plugin/marketplace.json` or open plugin in Customize | `~/.cursor/plugins/` |
| **skills.sh** | `npx skills add devanshdeveloper/skills-by-devansh --skill create-next-web-erps-application` | User agent skill folders |

## Known Gaps

- Next Web ERPs workspace checks and deployments (`scripts/deploy.js`) depend on local environment setup and VPS orchestrator availability.
