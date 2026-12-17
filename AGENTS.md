# AI Coding Instructions — Birthday Card

This file is the mandatory entry point for AI coding assistants and human contributors.

## 1. Source of truth

- For GitHub-first work, verify `WildaniDanialNafis/birthday-card`, the requested base/task branch, current commit SHA, and any related pull request before editing.
- Treat the current repository source and its committed history as authoritative. Do not silently substitute a downloaded production bundle, recovery archive, old local folder, or previous chat.
- Before any project action (including planning, browsing source, running commands, or editing), enumerate and read the complete contents of every project-owned Markdown file: `.md`, `.mdx`, and `.mdc`, including hidden agent-configuration directories. Exclude only generated/dependency/VCS directories such as `node_modules/`, `.next/`, `out/`, and `.git/`. Do not proceed until this full read is complete; repeat it after Markdown files change.
- Inspect the actual implementation, callers, assets, package manifest, tests, and relevant installed Next.js documentation before changing code.
- The README documents reconstruction history and product constraints; it is context, not proof that every implementation detail is identical to the original source.

## 2. Product preservation rules

- Preserve the existing Birthday Card experience unless the user explicitly requests a product or design change.
- Use `prd.md` for product scope and acceptance criteria, `design.md` for visual/interaction constraints, and `antislop.md` for quality and implementation discipline.
- Protected behavior includes the opening gate, reveal/section sequence, candle interaction, YouTube player behavior, copy, typography, color palette, layout, responsive behavior, and static-export/deployment contract.
- Do not replace real content with generic placeholders or invent personal photos, messages, media, or product features.
- Do not remove, reorder, or rewrite sections based only on aesthetic preference.
- Treat visual differences as regressions unless the requested change explicitly calls for them. Validate changed views in a browser when visual behavior is in scope; do not claim visual correctness from source inspection alone.

## 3. Required workflow

1. Read the canonical documents listed in section 7.
2. Restate the requested outcome, acceptance criteria, and explicit non-goals.
3. Verify GitHub branch/commit and search Linear for an existing issue before creating a new one for substantive work.
4. Inspect the smallest relevant source area and trace its state, events, assets, and responsive behavior.
5. Use Superpowers planning/TDD/debugging/review workflows for substantial work when exposed; otherwise follow the equivalent documented method and disclose the limitation.
6. Use Context7 for current, version-aware documentation when relying on framework, library, SDK, API, or CLI behavior.
7. Write a short plan and identify visual, interaction, accessibility, performance, and deployment regression risks.
8. Add or update focused tests when practical; implement the smallest complete change.
9. Run relevant checks, inspect the final diff, and report exact evidence.
10. Update Linear and durable Markdown documentation when decisions or project knowledge change.
11. Use a GitHub task branch and pull request. Do not push directly to `main`, merge, or deploy without explicit authorization.

## 4. Code and architecture rules

- Follow the existing project structure and conventions. Do not introduce folders, services, state libraries, design systems, or abstractions without a demonstrated need.
- Use strict TypeScript and preserve existing component boundaries and public props unless the task requires a change.
- Keep React components and effects understandable; avoid unnecessary memoization and abstractions.
- Preserve semantic HTML, keyboard access, focus visibility, reduced-motion considerations, and accessible names for interactive controls.
- Keep asset references local and compatible with the current static export.
- Do not add runtime dependencies for GitHub, Linear, Context7, Superpowers, Figma, or other agent-side tools.
- Never add credentials, tokens, private URLs, or secrets to source code, Markdown, issues, logs, or client bundles.

## 5. Validation and reporting

- Use `npm run typecheck` and `npm run build` where relevant; inspect the actual `package.json` scripts before assuming other commands exist.
- Run focused checks first, then all applicable project quality gates.
- For visual or interaction changes, include browser verification and describe the tested viewport/state. If no browser verification was performed, say so.
- Report results as **PASS**, **FAIL**, **BLOCKED**, or **NOT RUN**. Never claim tests passed unless they ran and exited successfully.
- Inspect the diff for unrelated edits, generated output, accidental content changes, and secrets.
- For meaningful work, report understanding, source branch/commit, files changed, validation evidence, PR/Linear references, and remaining risks.

## 6. Stop and ask

Stop before editing if the request requires guessing personal content, changing a protected interaction, removing content/media, changing deployment configuration, exposing secrets, or performing an irreversible/production action. Ask one focused clarification.

## 7. Canonical project instructions

Read these documents for every substantive coding task:

- [Master Vibe-Coding Prompt](docs/vibe-coding/MASTER-VIBE-CODING-PROMPT.md)
- [Product Requirements Document](docs/vibe-coding/prd.md)
- [Design Contract](docs/vibe-coding/design.md)
- [Anti-Slop Rules](docs/vibe-coding/antislop.md)
- [Session Start Checklist](docs/vibe-coding/SESSION-START-CHECKLIST.md)
- [AI Toolchain & Plugin Integrations](docs/vibe-coding/AI-TOOLCHAIN-INTEGRATIONS.md)
- [Project Context](docs/vibe-coding/PROJECT-CONTEXT.md)
- [AI Agent Instruction File Compatibility](docs/vibe-coding/AGENT-FILE-COMPATIBILITY.md)
- [Multi-Agent Orchestration](docs/vibe-coding/ORCHESTRATION.md)

Agent-specific files such as `CLAUDE.md`, `GEMINI.md`, Cursor rules, Copilot instructions, and other adapters are compatibility entry points only. `AGENTS.md` and the canonical documents above remain the single source of truth.

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## 8. Multi-agent orchestration

Follow [Multi-Agent Orchestration](docs/vibe-coding/ORCHESTRATION.md) as the canonical role and handoff contract. The user is Product Owner. Codex is the default implementation worker for approved, bounded tasks; ChatGPT may act as advisory reviewer, specification partner, and testing/architecture partner; Claude is an optional orchestrator or analyst when available and explicitly assigned. Gemini and other available agents may be assigned bounded work. Verify actual tool/agent availability rather than assuming dispatch is possible. Require written Task Briefs, explicit path ownership, Handoff Reports, and review of actual diffs and validation evidence. This section does not override Product Owner approval, the task-branch requirement, or the prohibition on unauthorized commits, merges, and deployments.
