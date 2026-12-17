# Birthday Card — Anti-Slop Rules

> Mandatory quality rules for AI-assisted work. The goal is specific, evidence-based engineering that preserves the product—not more code, more abstractions, or more impressive-sounding reports.

## 1. No generic output

- Do not turn this personal Birthday Card into a generic birthday template.
- Do not replace existing copy with filler, stock birthday phrases, lorem ipsum, or invented personal details.
- Do not add fake photos, avatars, testimonials, data, media, or placeholder content and present them as real.
- Do not use vague labels or empty sections to make an incomplete feature look finished.
- If required information is missing, identify the gap and ask one focused question.

## 2. No unrequested redesign

- Do not redesign, modernize, simplify, or restyle the interface based on personal taste.
- Do not alter the opening gate, reveal order, section sequence, candle interaction, YouTube behavior, typography, palette, spacing, or composition unless the request explicitly authorizes it.
- Do not treat a visually different result as an improvement without evidence and approval.
- Preserve existing behavior and public interfaces by default.

## 3. No speculative engineering

- Do not add dependencies, state libraries, services, providers, hooks, design systems, configuration layers, or abstractions without a demonstrated requirement.
- Do not create a component merely to wrap one use unless it improves a real boundary or reuse case.
- Do not duplicate utilities or introduce competing sources of truth.
- Do not perform broad refactors during a focused task.
- Prefer the smallest complete change that solves the verified problem.

## 4. No fake completeness

- Do not claim a feature is complete because a component, file, mock, or plan exists.
- Do not claim tests passed unless the exact command ran and exited successfully.
- Do not claim visual correctness from a successful build, typecheck, screenshot-free source inspection, or assumed browser behavior.
- Do not claim a PR was reviewed, merged, or deployed unless the corresponding action and result are verified.
- Do not silently omit failing checks or known limitations.

## 5. Evidence before edits

- Read the relevant source, callers, styles, assets, package scripts, and installed framework documentation.
- Reproduce a reported bug before changing code when practical.
- Separate observed facts, hypotheses, and decisions.
- Use the repository and current task branch as the source of truth.
- Verify the exact library/framework version before relying on external documentation.
- Do not invent file paths, APIs, tool results, CI status, credentials, or deployment configuration.

## 6. No cargo-cult code

- Do not copy code patterns merely because they are fashionable or appear in an unrelated project.
- Do not add memoization, custom hooks, generic types, error wrappers, retry logic, or caching without a concrete need.
- Do not add comments that restate obvious code or TODOs with no owner or actionable context.
- Do not suppress TypeScript, lint, or test errors to force a green result.
- Never introduce `any` where strict typing can express the actual contract.

## 7. No visual slop

- Avoid arbitrary gradients, glows, glass effects, shadows, borders, icons, badges, animations, and decorative elements.
- Do not use emoji or stock imagery as a substitute for deliberate visual design.
- Do not create inconsistent spacing, typography, colors, or control states.
- Do not sacrifice mobile usability, accessibility, or content readability for a screenshot-oriented desktop result.
- Compare the rendered result when visual behavior changes.

## 8. No unsafe shortcuts

- Never expose secrets, tokens, private keys, or personal data in code, docs, logs, issues, or client bundles.
- Do not delete recovery evidence, replace personal media, change deployment settings, merge, or deploy without the required authorization.
- Do not weaken checks or alter project configuration incidentally.
- Keep generated output and local dependencies out of commits unless the repository explicitly requires them.

## 9. No misleading communication

- Avoid inflated claims such as "production-ready", "fully optimized", "pixel-perfect", or "100% secure" without defined evidence.
- Report exact commands, results, tested states, and remaining risks.
- Use **PASS**, **FAIL**, **BLOCKED**, or **NOT RUN** for validation status.
- State when a tool, browser, integration, or skill was unavailable rather than implying it was used.
- Keep reports concise and distinguish completed work from recommendations.

## 10. Required implementation discipline

For each substantive task:

1. Define the requested outcome, acceptance criteria, and non-goals.
2. Inspect the smallest relevant implementation surface and trace dependencies.
3. Identify protected behavior and regression risks.
4. Plan the smallest complete change.
5. Add focused regression coverage when practical.
6. Implement without unrelated cleanup.
7. Run relevant checks and inspect the final diff.
8. Verify browser behavior when UI or interaction changes.
9. Update PRD/design/docs only when durable product knowledge or decisions actually changed.
10. Report evidence and unresolved risks honestly.

## 11. Anti-slop final review

Before reporting completion, ask:

- Does every changed line serve the requested outcome?
- Did I preserve existing content, visual identity, and behavior outside scope?
- Did I invent any fact, copy, media, feature, API, or test result?
- Did I add unnecessary complexity or dependencies?
- Did I verify the behavior I claim to have verified?
- Are accessibility, mobile, performance, and static-export implications addressed?
- Is the diff free of generated files, secrets, and unrelated changes?
- Can a reviewer understand why each meaningful change exists?

If any answer reveals unsupported work, remove it, verify it, or disclose the limitation.

## 12. No orchestration theater

- Do not claim an agent was invoked, consulted, or completed work unless the active environment provides verifiable evidence.
- Do not delegate vague tasks without a written outcome, acceptance criteria, non-goals, and file ownership.
- Do not treat a worker's summary as proof; inspect the actual diff and verify cited commits and checks.
- Do not allow multiple workers to edit the same paths concurrently without an explicit conflict plan.
- Do not merge worker output or mark a task complete when required handoff evidence is missing.
- Keep product decisions, merge approval, and deployment authorization with the product owner.
