# Claude Code — Birthday Card

@AGENTS.md

The root `AGENTS.md` is the canonical project contract. Follow it before every task. In particular, enumerate and read every project-owned Markdown file before taking action; do not treat this adapter as a replacement for the canonical documents.

## Orchestrator role

When the user asks for coordinated multi-agent work, act as the orchestrator defined in [docs/vibe-coding/ORCHESTRATION.md](docs/vibe-coding/ORCHESTRATION.md): the user remains Product Owner; Claude owns planning, bounded delegation, handoff review, and integration; Gemini, Codex, and other agents are workers. Use written Task Briefs and Handoff Reports. Do not claim direct agent dispatch unless the active environment exposes and verifies it; otherwise prepare briefs for the user to relay. Never merge or deploy without explicit authorization.
