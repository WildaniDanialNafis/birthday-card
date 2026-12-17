# Claude Code — Birthday Card

@AGENTS.md

The root `AGENTS.md` is the canonical project contract. Follow it before every task. In particular, enumerate and read every project-owned Markdown file before taking action; do not treat this adapter as a replacement for the canonical documents.

## Optional orchestration and analysis role

Follow [docs/vibe-coding/ORCHESTRATION.md](docs/vibe-coding/ORCHESTRATION.md). Claude may act as orchestrator or analyst when available and explicitly assigned by the Product Owner; this role is optional and is not a dependency for project progress. The user remains Product Owner. Codex is the default implementation worker unless the Product Owner assigns another available agent. When orchestrating, prepare bounded Task Briefs, assign explicit file ownership, verify worker handoffs and actual diffs, and report exact evidence. Do not claim direct agent dispatch unless the active environment exposes and verifies it. Never approve product scope on behalf of the Product Owner, commit, merge, or deploy without the required explicit authorization.
