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

Follow [docs/vibe-coding/ORCHESTRATION.md](../../docs/vibe-coding/ORCHESTRATION.md) as the canonical role and handoff contract. The user is Product Owner; Codex is the default implementation worker for approved, bounded tasks; ChatGPT may support specification, architecture, review, and testing decisions; Claude is an optional orchestrator or analyst when available and explicitly assigned. Gemini and other available agents may act as bounded workers. Verify actual availability and dispatch capability; do not assume one agent can invoke another. Use written Task Briefs, explicit path ownership, and Handoff Reports with exact evidence. Do not commit, merge, or deploy without the corresponding Product Owner authorization.
