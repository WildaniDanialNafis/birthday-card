---
applyTo: "**/*.md,**/*.mdx,**/*.mdc"
---

# Markdown documentation rules

- Before editing any Markdown file, read every project-owned Markdown file in the repository in full (excluding generated/dependency/VCS directories).
- Keep `AGENTS.md` and `docs/vibe-coding/` as the canonical project instructions and product documentation.
- Agent-specific files are compatibility adapters, not independent sources of truth. Point them to canonical documents instead of copying large rule sets.
- Keep all adapters consistent with `AGENTS.md`; resolve conflicts before editing.
- Preserve existing factual content, links, and decisions. Do not invent product requirements, personal content, test results, or tool capabilities.
- Update the compatibility register when adding, removing, or changing an agent integration.
- Follow [docs/vibe-coding/ORCHESTRATION.md](../../docs/vibe-coding/ORCHESTRATION.md) for Task Briefs, worker handoffs, file ownership, integration review, and product-owner approval boundaries.
