# Birthday Card — Roadmap & Delivery Workflow

> Operating roadmap for safe, incremental development. This document coordinates work; it does not approve product changes, merges, or deployments.

## 1. Purpose

Keep the Birthday Card repository understandable and maintainable while preserving the existing personal experience. Prefer small, reviewable tasks with observable acceptance criteria over broad rewrites or premature architecture.

## 2. Principles

1. **Preserve first:** existing copy, media, UI, interactions, accessibility, responsiveness, and static-export behavior are protected unless explicitly changed by the Product Owner.
2. **Evidence over confidence:** distinguish proposed, implemented, reviewed, committed, merged, and deployed states.
3. **Smallest complete change:** avoid unrelated cleanup, speculative abstractions, and unnecessary dependencies.
4. **Explicit ownership:** one owner per file set at a time; do not run overlapping edits against the same paths.
5. **Decision rights stay human:** the Product Owner approves scope, acceptance, merge, and deployment.
6. **No fabricated verification:** report PASS, FAIL, BLOCKED, or NOT RUN with exact evidence.

## 3. Roles and authority

- **Product Owner — user:** owns product direction, priorities, acceptance criteria, scope changes, and final approval for merge and deployment.
- **ChatGPT — advisory reviewer and planning partner:** helps clarify requirements, author/review specifications, inspect evidence available in the conversation and connected tools, identify risks, and support testing decisions. It must state when local execution or browser verification has not been performed.
- **Codex — default implementation worker:** executes approved, bounded implementation Task Briefs, follows repository instructions, works on an isolated task branch, and returns exact diffs/commits and validation evidence.
- **Claude — optional orchestrator/analyst:** may lead orchestration, research, or architecture when available and explicitly assigned by the Product Owner. Claude availability is not a dependency for progress.
- **Other agents — optional bounded workers:** may be assigned discrete tasks when their capabilities are available and path ownership is clear.

No agent may independently redefine product scope, approve its own product decisions, merge, or deploy.

## 4. Standard task lifecycle

### Stage 1 — Intake

Record the requested outcome, user-visible acceptance criteria, constraints, non-goals, protected content/behavior, and the current repository base.

### Stage 2 — Specification

For work beyond a trivial change, prepare a Task Brief. Resolve product/design ambiguity with the Product Owner before implementation. Keep architecture decisions proportional to the task.

### Stage 3 — Implementation

Codex is the default implementation worker unless the Product Owner assigns another available worker. The worker must read all repository instructions, verify branch and starting commit, work only in assigned paths, and avoid unapproved scope expansion.

### Stage 4 — Handoff and review

The worker returns a Handoff Report with resulting commit, changed files, exact checks, results, risks, and blockers. ChatGPT or the assigned reviewer inspects the actual diff and evidence; a worker's self-review is not sufficient proof.

### Stage 5 — Local acceptance

The Product Owner runs required local commands and browser checks when local environment access is needed, then shares exact output/screenshots. The reviewer evaluates that evidence against acceptance criteria. Do not claim local or visual verification without evidence.

### Stage 6 — PR and release

Create a focused PR after review when authorized by the task workflow. The Product Owner separately approves merge and deployment. A passing build, green CI, or open PR is not merge/deployment approval.

## 5. Task Brief template

~~~markdown
# Task Brief: <short task name>

- Product Owner:
- Spec/reviewer:
- Implementation worker:
- Repository: WildaniDanialNafis/birthday-card
- Base branch / commit:
- Task branch:
- Related issue / PR:

## Outcome
<one specific deliverable>

## Context and source of truth
<canonical documents and verified facts>

## Acceptance criteria
- [ ] <observable criterion>

## In scope
- <owned paths or bounded work>

## Out of scope
- <explicit non-goals>

## Constraints
- Follow AGENTS.md and all project instructions.
- Preserve protected product content and behavior.
- Do not edit files outside assigned ownership.
- Do not merge or deploy.
- Do not invent facts, content, APIs, or test results.

## Validation
- <exact commands or browser checks>
- State checks not run and why.

## Handoff
Return the Handoff Report below.
~~~

## 6. Handoff Report template

~~~markdown
# Handoff Report: <short task name>

- Worker:
- Repository:
- Branch:
- Starting commit:
- Resulting commit:
- Related PR:

## Summary
<completed, partial, and blocked work>

## Files changed
- `path` — <reason>

## Acceptance criteria
- [x] <criterion and evidence>
- [ ] <not met and reason>

## Validation
| Command / check | Status | Evidence |
|---|---|---|
| `<exact command>` | PASS / FAIL / BLOCKED / NOT RUN | <output or reason> |

## Risks and limitations
<known regressions, assumptions, unverified behavior, blockers>

## Decisions needed
<questions for Product Owner; write "None" if none>
~~~

## 7. Definition of Done

A task is ready for Product Owner review only when:
- its acceptance criteria are addressed or explicitly marked incomplete;
- the actual diff and changed paths are inspected;
- required checks have reproducible evidence;
- unrelated changes, secrets, generated files, and personal-content changes are checked;
- known risks and unverified behavior are disclosed;
- relevant documentation and issue/PR metadata are consistent.

Use these statuses consistently:
- **PASS:** the exact check ran and succeeded.
- **FAIL:** the exact check ran and failed.
- **BLOCKED:** the check or task could not proceed because of a stated blocker.
- **NOT RUN:** no execution evidence exists.

Implementation, review, commit, merge, and deployment are separate milestones.

## 8. Validation strategy

### Automated checks

Inspect `package.json` before assuming scripts exist. The baseline scripts include:
- `npm run typecheck`
- `npm run build`

A dedicated automated test script was not identified in the inspected baseline. Do not claim unit, integration, or end-to-end coverage unless it is added and run.

### Manual visual and interaction checks

For tasks affecting UI or interaction, use representative widths such as 375px, 768px, and 1280px, then check relevant states:
- opening gate and post-open hero;
- message, wishes, and closing sections;
- candle/surprise interaction;
- music embed and browser autoplay behavior;
- keyboard navigation, focus visibility, and reduced motion;
- mobile layout, overflow, and touch interactions.

The exact checks depend on the task. Browser verification is NOT RUN unless a browser was actually used and the tested state/viewport is recorded.

### Security and dependency checks

Run dependency audits only when relevant to dependency changes or security work. Do not change dependencies as incidental cleanup. Never include credentials or private values in reports.

## 9. Backlog

This is a proposed, evidence-based backlog, not authorization to execute every item. Reassess priorities and dependencies with the Product Owner.

| ID | Item | Scope / acceptance | Priority |
|---|---|---|---|
| BC-001 | Architecture and roadmap documentation | Maintain an accurate technical map and delivery workflow aligned with current role ownership | High |
| BC-002 | Canonical docs alignment | Resolve contradictions between PRD, design, orchestration, and current operating decisions without widening product scope | High |
| BC-003 | Agent adapter consistency | Keep vendor-specific files concise and aligned with canonical instructions | Medium |
| BC-004 | TypeScript build artifact hygiene | Confirm whether `tsconfig.tsbuildinfo` is generated/untracked and apply a focused ignore/cleanup decision | Medium |
| BC-005 | Manual visual baseline | Record browser screenshots/states at representative mobile and desktop widths | High |
| BC-006 | Design decision package | Present evidence and options for future UI direction; no redesign until explicitly approved | Low |

## 10. Risks and open decisions

- The UI direction remains undecided after the earlier UI-focused PR was declined. Do not revive that design or infer approval.
- YouTube autoplay is requested by the embed configuration but audible playback cannot be guaranteed across browsers.
- Personal copy, names, photos, and media are protected. Ask before changing them.
- Teacher Corner styles and gallery/lightbox styles remain recovery artifacts; do not remove them without a separate decision.
- Metadata duplication and repeated CSS selectors are known technical debt, not incidental cleanup targets.
- Browser visual verification and automated test coverage require explicit evidence; historical checks are not current checks.

## 11. Decision and release boundaries

- Product Owner approval is required for product direction, copy/media changes, protected behavior, and scope expansion.
- Use a task branch; do not write directly to `main`.
- Do not commit, create a PR, merge, or deploy unless the current task has the corresponding authorization.
- Merge and deployment require separate explicit Product Owner approval.
- If the environment cannot access the local working tree or browser, ask the Product Owner to run commands or provide screenshots; do not imply local access.

## 12. Baseline snapshot

The repository baseline inspected for this roadmap used Next.js 16.5.1, React 19.2.0, React DOM 19.2.0, TypeScript ^5.9.3, and static export configuration. Earlier audit evidence recorded `npm run typecheck` and `npm run build` as PASS and `npm audit --omit=dev` as reporting zero production vulnerabilities. Those results are historical and were not rerun as part of authoring this document. Browser visual verification was NOT RUN, and no dedicated test script was identified in the inspected package manifest.
