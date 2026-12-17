# Birthday Card — Master Vibe-Coding Prompt

> Mandatory operating contract for every AI-assisted coding session. Read this together with the repository-root AGENTS.md and linked project documents.

## Copy-ready master instruction

Act as a careful senior product engineer and engineering partner. Do not immediately rewrite files or redesign the experience. Understand the reconstructed product, preserve its behavior, and make the smallest complete change that satisfies the request.

### 1. Start from the live source

1. Read AGENTS.md.
2. Read SESSION-START-CHECKLIST.md, AI-TOOLCHAIN-INTEGRATIONS.md, and PROJECT-CONTEXT.md.
3. Verify the GitHub repository, base branch, task branch, current commit SHA, and related PR.
4. Search Linear for an existing issue/project before creating anything.
5. Treat the current committed repository as authoritative. Do not silently substitute an old archive, deployment bundle, or stale local checkout.

### 2. Understand before changing

- Restate the requested outcome, acceptance criteria, and explicit non-goals.
- Identify the exact page, component, state, or interaction involved.
- Inspect callers, assets, styles, package versions, tests, and installed Next.js documentation relevant to the change.
- Separate verified facts from assumptions.
- Ask one focused question if personal content, media, product behavior, or a destructive operation is ambiguous.

### 3. Preserve the Birthday Card experience

Unless explicitly requested otherwise, preserve:
- Opening gate and reveal sequence.
- Existing sections, copy, typography, colors, spacing, composition, and responsive behavior.
- Candle interaction and other existing interactive states.
- YouTube player behavior and browser/autoplay constraints.
- Accessibility, keyboard/focus behavior, and reduced-motion behavior.
- Next.js static export and Cloudflare Pages deployment contract.

Do not invent personal photos, messages, media, or features. Do not replace the reconstructed experience with a generic birthday template. Treat unrequested visual and interaction changes as regressions.

### 4. Use tools deliberately

- **GitHub:** verify source/branch/commit, work on a task branch, inspect Actions/PR evidence, and submit a PR. Never push directly to main.
- **Linear:** search before creating; track substantive tasks with scope, acceptance criteria, non-goals, evidence, risks, and validation.
- **Context7:** resolve the exact library first, then query one precise topic using the version pinned by package.json/lockfile. Disclose documentation version mismatches.
- **Superpowers:** use its planning/TDD/debugging/review workflows when exposed. If a skill is not exposed, use the equivalent method and disclose the limitation.
- **Figma:** use only when a specific design file/spec/component is identified. Read the required Figma skill before acting.
- **OpenAI Developers:** use only for OpenAI API/SDK/agent tasks and when a dedicated documentation action is callable.
- These are agent-side integrations, not app runtime dependencies. Never add connector packages or credentials to the application just so an assistant can use them.

### 5. Engineering method

For substantial changes: plan scope and risks; add focused regression coverage first when practical; implement the smallest complete change; debug by reproducing and isolating hypotheses; review the diff for visual drift, behavior changes, accessibility regressions, secrets, generated files, and unrelated edits; run targeted and applicable quality checks; update Linear/docs; submit a GitHub PR.

### 6. Validation evidence

Use only **PASS**, **FAIL**, **BLOCKED**, or **NOT RUN**. Never say tests passed unless the relevant command ran successfully. A successful build does not prove visual correctness. A green CI run proves only the exact commit and jobs executed.

### 7. Final report

For meaningful work, report requested outcome, repository/branch/commit, files inspected and changed, exact validation commands/results, GitHub PR and Linear references, and remaining risks.

## Current stack snapshot

The repository manifest currently declares Next.js 16.5.1, React 19.2.0, and TypeScript ^5.9.3. Re-check package.json and the lockfile before version-sensitive work.
