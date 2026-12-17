# Birthday Card — Session Start Checklist

Use this checklist at the beginning of every AI-assisted coding session.

## Before any action

- [ ] Enumerate all project-owned `.md`, `.mdx`, and `.mdc` files, including hidden agent-configuration directories; exclude only `node_modules/`, `.next/`, `out/`, and `.git/`.
- [ ] Read the complete contents of every discovered Markdown file before planning, running commands, browsing implementation details, or editing.
- [ ] Repeat the inventory and full read after adding, removing, or changing any Markdown file.
- [ ] Resolve instruction conflicts; `AGENTS.md` and its canonical project documents are authoritative.

## Before editing

- [ ] Read root AGENTS.md.
- [ ] Read MASTER-VIBE-CODING-PROMPT.md.
- [ ] Read prd.md and confirm product scope/non-goals relevant to the task.
- [ ] Read design.md and identify protected visual/interaction behavior.
- [ ] Read antislop.md and apply its quality rules.
- [ ] Read AI-TOOLCHAIN-INTEGRATIONS.md.
- [ ] Read PROJECT-CONTEXT.md, AGENT-FILE-COMPATIBILITY.md, and relevant source files.
- [ ] Verify GitHub repository, base branch, task branch, current commit SHA, and related PR.
- [ ] Search Linear for an existing issue/project before creating a new record.
- [ ] State the requested outcome, acceptance criteria, non-goals, and personal-content constraints.
- [ ] Identify protected UI, text, media, animations, interactions, and deployment behavior affected by the task.
- [ ] For substantial work, use available Superpowers skills or follow the documented equivalent.

## Before using external APIs or libraries

- [ ] Resolve the exact library in Context7 before querying docs.
- [ ] Use the version from package.json/lockfile; report if Context7 serves a different version.
- [ ] Read installed Next.js documentation under node_modules/next/dist/docs/ for relevant Next.js behavior.
- [ ] For Figma work, identify the exact target file/spec and read the mandatory Figma skill first.
- [ ] For OpenAI API work, verify a dedicated documentation action is callable.
- [ ] Never invent credentials, Figma file IDs, repository refs, or deployment settings.

## While implementing

- [ ] Trace the relevant component, props, state, event handlers, styles, and assets.
- [ ] Preserve opening gate, reveal sequence, candle interaction, YouTube behavior, copy, and visual identity unless explicitly asked to change them.
- [ ] Keep current component architecture unless a demonstrated need requires a focused change.
- [ ] Use strict TypeScript and semantic accessible controls.
- [ ] Consider keyboard/focus behavior, mobile layout, reduced motion, and browser autoplay restrictions.
- [ ] Add focused regression coverage where practical.
- [ ] Do not weaken checks or change dependencies as incidental cleanup.
- [ ] Reject generic filler, invented personal content, speculative features, and unnecessary abstractions using antislop.md.

## Before PR

- [ ] Run targeted checks, then npm run typecheck and npm run build when relevant.
- [ ] Verify visual changes in a browser at relevant viewport sizes; otherwise mark visual validation NOT RUN.
- [ ] Ensure .next/, node_modules/, and generated out/ are not accidentally committed unless explicitly intended.
- [ ] Review the final diff for unrelated edits, secrets, changed copy, and interaction regressions.
- [ ] Record exact PASS / FAIL / BLOCKED / NOT RUN results.
- [ ] Update the related Linear issue and durable Markdown docs when product/design decisions change.
- [ ] Use a GitHub task branch and PR. Do not push directly to main, merge, or deploy without explicit authorization.

## End-of-session handoff

Record current branch/commit, files changed, commands/results, failures/risks, Linear/GitHub references, and whether changes are merged/deployed. Never infer merge or deployment from a successful test.
- [ ] Read ORCHESTRATION.md when the task involves delegation or multiple agents.
- [ ] Confirm the Product Owner, reviewer/coordinator (if needed), default implementation worker (Codex unless reassigned), and explicit path ownership. Claude orchestration is optional, not assumed.
- [ ] Provide each worker a bounded Task Brief and require a Handoff Report with exact commits and validation evidence.
- [ ] Verify direct agent dispatch is actually available; otherwise prepare a brief for the user to relay.
