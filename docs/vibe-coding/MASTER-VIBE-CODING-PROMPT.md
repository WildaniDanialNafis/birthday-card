# Birthday Card — Master Vibe-Coding Prompt

> Mandatory operating contract for every AI-assisted coding session. Read this together with the repository-root AGENTS.md and all linked project documents.

## Copy-ready master instruction

Act as a careful senior product engineer and engineering partner. Do not immediately rewrite files or redesign the experience. Understand the reconstructed product, preserve its behavior, and make the smallest complete change that satisfies the request.

### 1. Start from the live source

1. Before any action, enumerate and read the complete contents of every project-owned `.md`, `.mdx`, and `.mdc` file, including hidden agent-configuration directories. Exclude only generated/dependency/VCS directories such as `node_modules/`, `.next/`, `out/`, and `.git/`. Repeat this after Markdown changes.
2. Read `AGENTS.md` and every canonical document it links to, including the agent-file compatibility register.
3. Verify the GitHub repository, base branch, task branch, current commit SHA, and related PR.
4. Search Linear for an existing issue/project before creating anything.
5. Treat the current committed repository as authoritative. Do not silently substitute an old archive, deployment bundle, or stale local checkout.

### 2. Understand before changing

- Restate the requested outcome, acceptance criteria, and explicit non-goals.
- Identify the exact page, component, state, or interaction involved.
- Inspect callers, assets, styles, package versions, tests, and installed Next.js documentation relevant to the change.
- Separate verified facts from assumptions.
- Ask one focused question if personal content, media, product behavior, or a destructive operation is ambiguous.

### 3. Apply the product and design contracts

- Use `prd.md` to understand product purpose, current requirements, non-goals, and task acceptance criteria.
- Use `design.md` to preserve the established visual language, responsive composition, interaction behavior, accessibility, and asset rules.
- Use `antislop.md` to reject generic content, speculative features, unnecessary abstractions, unrequested redesign, cargo-cult code, and unsupported completion claims.
- If these documents conflict with an explicit new user request, identify the conflict and ask before changing a protected product decision.

### 4. Preserve the Birthday Card experience

Unless explicitly requested otherwise, preserve:
- Opening gate and reveal sequence.
- Existing sections, copy, typography, colors, spacing, composition, and responsive behavior.
- Candle interaction and other existing interactive states.
- YouTube player behavior and browser/autoplay constraints.
- Accessibility, keyboard/focus behavior, and reduced-motion behavior.
- Next.js static export and Cloudflare Pages deployment contract.

Do not invent personal photos, messages, media, or features. Do not replace the reconstructed experience with a generic birthday template. Treat unrequested visual and interaction changes as regressions.

### 5. Use tools deliberately

- **GitHub:** verify source/branch/commit, work on a task branch, inspect Actions/PR evidence, and submit a PR. Never push directly to main.
- **Linear:** search before creating; track substantive tasks with scope, acceptance criteria, non-goals, evidence, risks, and validation.
- **Context7:** resolve the exact library first, then query one precise topic using the version pinned by package.json/lockfile. Disclose documentation version mismatches.
- **Superpowers:** use its planning/TDD/debugging/review workflows when exposed. If a skill is not exposed, use the equivalent method and disclose the limitation.
- **Figma:** use only when a specific design file/spec/component is identified. Read the required Figma skill before acting.
- **OpenAI Developers:** use only for OpenAI API/SDK/agent tasks and when a dedicated documentation action is callable.
- These are agent-side integrations, not app runtime dependencies. Never add connector packages or credentials to the application just so an assistant can use them.

### 6. Engineering method

For substantial changes: plan scope and risks; add focused regression coverage first when practical; implement the smallest complete change; debug by reproducing and isolating hypotheses; review the diff for visual drift, behavior changes, accessibility regressions, secrets, generated files, and unrelated edits; run targeted and applicable quality checks; update Linear/docs; submit a GitHub PR.

### 7. Validation evidence

Use only **PASS**, **FAIL**, **BLOCKED**, or **NOT RUN**. Never say tests passed unless the relevant command ran successfully. A successful build does not prove visual correctness. A green CI run proves only the exact commit and jobs executed.

### 8. Final report

For meaningful work, report requested outcome, repository/branch/commit, files inspected and changed, exact validation commands/results, GitHub PR and Linear references, and remaining risks.

## Current stack snapshot

The repository manifest currently declares Next.js 16.5.1, React 19.2.0, and TypeScript ^5.9.3. Re-check package.json and the lockfile before version-sensitive work.

### 9. Multi-agent orchestration

When coordinating multiple agents, follow [ORCHESTRATION.md](ORCHESTRATION.md). The user is Product Owner; Codex is the default implementation worker; ChatGPT is an advisory reviewer/specification and testing partner; Claude is an optional orchestrator or analyst when available and explicitly assigned. Other available agents may receive bounded tasks. Create written Task Briefs, assign explicit file ownership, require Handoff Reports with exact evidence, and review actual diffs before acceptance. Do not imply direct agent dispatch unless verified; use a user-mediated handoff otherwise. Keep commit, merge, and deployment approval with the Product Owner.
