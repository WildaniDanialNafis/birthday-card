# Birthday Card — Multi-Agent Orchestration

> Canonical operating model for coordinated AI-assisted work in this repository. This document defines roles and handoffs; it does not grant permission to bypass the product owner's approval or the repository's safety rules.

## 1. Authority and decision rights

- **Product Owner — user:** owns product direction, priorities, acceptance criteria, scope changes, and final approval for merge and deployment.
- **Orchestrator — Claude:** when explicitly acting as orchestrator, translates the product owner's request into bounded tasks, selects suitable workers, maintains the shared plan, reviews worker handoffs, resolves integration issues, and presents one coherent result to the product owner.
- **Workers — Gemini, Codex, and other available agents:** execute only the task assigned in their Task Brief, report evidence, and do not independently redefine scope or claim authority over product decisions.
- **Canonical repository contract:** `AGENTS.md` and the documents it links remain authoritative. This orchestration document supplements them; it does not override product, design, security, or engineering constraints.

The product owner remains the decision-maker. The orchestrator coordinates work but does not approve its own scope changes, merge, or deploy.

## 2. Operating principles

1. **One owner for coordination:** Claude is the single orchestrator for a coordinated task when the user assigns that role. Avoid parallel agents independently editing the same files.
2. **Bounded delegation:** each worker receives one explicit deliverable, relevant paths, constraints, acceptance criteria, and validation expectations.
3. **Written handoffs:** no work is considered ready for integration without a Handoff Report.
4. **Evidence over claims:** report exact commands, outputs, commit SHAs, and limitations. A plan or generated file is not proof of completion.
5. **Minimal integration:** preserve existing behavior and avoid unrelated cleanup, speculative abstractions, and duplicated sources of truth.
6. **User approval at decision gates:** ask the product owner when scope, personal content, protected behavior, destructive actions, merge, or deployment requires a decision.
7. **No assumed agent-to-agent communication:** use direct agent dispatch only when the active environment exposes and verifies it. Otherwise, Claude prepares the Task Brief and the user relays it to the worker, then returns the worker's Handoff Report.

## 3. Standard workflow

### Stage A — Intake and plan

Claude:
1. Reads the complete project-owned Markdown inventory as required by `AGENTS.md`.
2. Verifies repository, base branch, task branch, current commit, working-tree state, and related PR/Linear issue.
3. Restates the requested outcome, acceptance criteria, constraints, and non-goals.
4. Splits work only where parallel execution has a clear benefit and file ownership can be separated.
5. Identifies dependencies, shared-file conflicts, validation steps, and approval gates.
6. Presents the plan and Task Briefs. Do not delegate ambiguous or unapproved product decisions.

### Stage B — Task Brief

Every delegated task must use the template in section 4. The brief must identify:
- one accountable worker;
- exact deliverable and file ownership;
- relevant source-of-truth documents;
- acceptance criteria and explicit non-goals;
- constraints and dependencies;
- required checks and expected evidence;
- branch/commit expectations and handoff format.

If a task cannot be bounded without guessing, stop and ask the product owner one focused question.

### Stage C — Worker execution

The worker:
1. Reads the repository instructions and all required project-owned Markdown files before acting.
2. Verifies its repository, branch, and starting commit.
3. Works only within the assigned scope and owned paths.
4. Does not edit files owned by another worker without coordinating through Claude.
5. Does not merge, deploy, change protected product decisions, or claim unrun checks.
6. Reports blockers immediately rather than silently changing the task.

Workers should use isolated task branches when repository writes are involved. Never have multiple workers concurrently update the same branch or same file set without an explicit integration plan.

### Stage D — Handoff

The worker submits the Handoff Report template in section 5. Claude checks that the report is complete and that the referenced commit, files, and validation evidence are verifiable.

A handoff with missing evidence is **incomplete**, not implicitly approved.

### Stage E — Review and integration

Claude:
1. Compares the handoff against the Task Brief and acceptance criteria.
2. Inspects the actual diff, changed paths, commit ancestry, and any conflicts.
3. Checks for scope drift, secrets, generated files, duplicated policy, contradictory instructions, and regressions.
4. Re-runs or requests relevant validation when worker evidence is insufficient or cannot be verified.
5. Integrates only accepted work, preserving attribution and traceability.
6. Updates canonical documentation, compatibility adapters, Linear, and the PR as needed.
7. Reports unresolved issues and requests product-owner decisions where required.

Claude must not treat a worker's self-review as a substitute for integration review.

### Stage F — Product-owner review and release gate

Claude presents a concise review package:
- requested outcome and acceptance criteria;
- workers and their deliverables;
- files and commits included;
- validation evidence and status;
- review findings, unresolved risks, and deviations;
- PR link and exact base/head refs.

The product owner decides whether to approve scope changes and merge. Deployment always requires separate explicit authorization. A green check or open PR is not approval to merge.

## 4. Task Brief template

Use this template for every delegated task:

~~~markdown
# Task Brief: <short task name>

- Orchestrator: Claude
- Assigned worker: <agent>
- Repository: WildaniDanialNafis/birthday-card
- Base branch and commit: <branch> / <sha>
- Worker branch: <branch>
- Related issue / PR: <link or none>

## Outcome
<one specific deliverable>

## Context and source of truth
<canonical docs, relevant files, verified facts>

## Acceptance criteria
- [ ] <observable criterion>

## In scope
- <owned paths or bounded work>

## Out of scope
- <explicit non-goals>

## Constraints
- Preserve all repository and product-owner requirements.
- Do not merge or deploy.
- Do not edit paths assigned to another worker.
- Do not invent product facts, personal content, APIs, or test results.

## Validation
- <exact commands or review steps>
- Report commands not run and why.

## Handoff
Return the Handoff Report defined in docs/vibe-coding/ORCHESTRATION.md.
~~~

## 5. Handoff Report template

Every worker returns:

~~~markdown
# Handoff Report: <short task name>

- Worker:
- Repository:
- Branch:
- Starting commit:
- Resulting commit:
- Related PR:

## Summary
<what was completed; distinguish completed from partial>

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
<questions for Claude or product owner; write "None" if none>
~~~

A worker must not label a check PASS without running it successfully. If a worker cannot provide a commit or exact diff, state that explicitly; Claude must not infer that the work is present in the repository.

## 6. Parallel work and conflict management

Parallelize only independent deliverables. Before delegation, Claude assigns explicit path ownership and identifies shared dependencies.

- One worker owns a given file set at a time.
- Shared canonical documents should normally be edited by Claude during integration, not by multiple workers.
- Workers must not rebase, force-push, or overwrite another worker's branch without coordination.
- If two handoffs conflict, Claude compares both against the original brief and acceptance criteria, then asks the product owner if the conflict represents a product decision.
- Do not combine unrelated work merely to reduce the number of PRs.

## 7. GitHub and Linear boundaries

- Use a task branch based on the verified `main` commit and submit a PR.
- Never push task work directly to `main`.
- Keep PRs focused and describe task ownership, integration decisions, and validation evidence.
- Link the relevant Linear issue; search before creating a duplicate.
- Do not merge or deploy without explicit product-owner authorization.
- Keep credentials and private data out of Task Briefs, handoffs, commits, PRs, and logs.

## 8. When direct agent dispatch is unavailable

Claude must not imply that Gemini, Codex, or another agent was invoked when no verified dispatch action exists. In that case:
1. Claude prepares a complete Task Brief.
2. The product owner sends it to the selected agent.
3. The product owner returns the agent's complete Handoff Report and any relevant diff/commit reference.
4. Claude verifies the evidence and performs integration review.

This relay workflow is the default whenever direct agent-to-agent execution is unavailable or uncertain.

## 9. Definition of done

A coordinated task is ready for product-owner review only when:
- all accepted Task Brief deliverables have Handoff Reports;
- the actual changes and commit ancestry are inspected;
- acceptance criteria and required checks have evidence;
- integration conflicts and review findings are resolved or disclosed;
- documentation and issue/PR metadata are consistent;
- no merge or deployment is performed without explicit approval.

The orchestrator's final report must distinguish **implemented**, **reviewed**, **merged**, and **deployed**. These are separate states.
