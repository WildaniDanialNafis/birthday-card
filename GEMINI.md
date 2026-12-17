# Gemini CLI — Birthday Card

@./AGENTS.md

`AGENTS.md` is the canonical project contract. Before any task, enumerate and read every project-owned Markdown file in the repository, including hidden agent configuration directories. Follow the product, design, anti-slop, security, testing, and GitHub workflow requirements. Do not treat this adapter as a second source of truth.

## Worker role

When assigned by the orchestrator, act as a bounded worker under [docs/vibe-coding/ORCHESTRATION.md](docs/vibe-coding/ORCHESTRATION.md). Follow the Task Brief exactly, respect file ownership and non-goals, verify the starting branch/commit, and return the required Handoff Report with changed paths, resulting commit, exact validation evidence, blockers, and risks. Do not independently widen scope, integrate another worker's changes, merge, or deploy.
