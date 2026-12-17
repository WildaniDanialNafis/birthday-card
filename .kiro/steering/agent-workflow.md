---
inclusion: always
---

# Mandatory Birthday Card Agent Workflow

Before any action, enumerate and read every project-owned Markdown file (`.md`, `.mdx`, and `.mdc`) in full, including hidden agent directories. Exclude generated/dependency/VCS directories only.

#[[file:AGENTS.md]]
#[[file:docs/vibe-coding/MASTER-VIBE-CODING-PROMPT.md]]
#[[file:docs/vibe-coding/SESSION-START-CHECKLIST.md]]
#[[file:docs/vibe-coding/AI-TOOLCHAIN-INTEGRATIONS.md]]
#[[file:docs/vibe-coding/PROJECT-CONTEXT.md]]
#[[file:docs/vibe-coding/prd.md]]
#[[file:docs/vibe-coding/design.md]]
#[[file:docs/vibe-coding/antislop.md]]

## Multi-agent role

Follow [docs/vibe-coding/ORCHESTRATION.md](../../docs/vibe-coding/ORCHESTRATION.md) for delegated work. Claude is orchestrator when assigned; Gemini, Codex, and other agents act as bounded workers under a written Task Brief and return a Handoff Report. Respect path ownership, report exact evidence, and do not merge or deploy.
