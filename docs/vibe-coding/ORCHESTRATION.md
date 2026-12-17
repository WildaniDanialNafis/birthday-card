# Birthday Card — Multi-Agent Orchestration

> Canonical operating model for coordinated AI-assisted work in this repository. This document defines roles and handoffs; it does not grant permission to bypass the Product Owner's approval or repository safety rules.

## 1. Authority and decision rights

- **Product Owner — user:** owns product direction, priorities, acceptance criteria, scope changes, and final approval for merge and deployment.
- **ChatGPT — advisory reviewer and planning partner:** supports requirements, architecture/specification, evidence review, and testing decisions. It must be transparent about unavailable local execution or browser access.
- **Codex — default implementation worker:** executes approved, bounded implementation tasks, follows repository instructions, works on a task branch, and returns exact diffs/commits and validation evidence.
- **Claude — optional orchestrator/analyst:** may coordinate tasks, research, or architecture when available and explicitly assigned by the Product Owner. Claude availability is not a dependency for project progress.
- **Other agents — optional bounded workers:** Gemini and other agents may execute discrete tasks when available, with explicit ownership and acceptance criteria.

The Product Owner retains decision authority. No agent may independently redefine product scope, approve its own product decisions, merge, or deploy. The default workflow must remain usable when Claude is unavailable or usage-limited.

## 2. Operating principles

1. **Clear accountability:** one Product Owner; one implementation owner per task; an explicitly assigned orchestrator only when useful.
2. **Bounded work:** every implementation task has one deliverable, owned paths, constraints, acceptance criteria, and validation expectations.
3. **No overlapping edits:** never assign concurrent workers the same files without a deliberate integration plan.
4. **Written handoffs:** implementation is not ready for review without a Handoff Report.
5. **Evidence over claims:** report exact commands, outputs, commit SHAs, and limitations. A plan or generated file is not proof of completion.
6. **Minimal integration:** preserve existing behavior and avoid unrelated cleanup, speculative abstractions, and duplicated sources of truth.
7. **Approval gates:** ask the Product Owner about scope, personal content, protected behavior, destructive actions, commit/PR, merge, or deployment as applicable.
8. **No assumed agent dispatch:** use direct dispatch only when the active environment exposes and verifies it. Otherwise use a user-mediated handoff.

## 3. Standard workflow

### Stage A — Intake and plan

The coordinating assistant/reviewer:
1. Reads the complete project-owned Markdown inventory as required by `AGENTS.md`.
2. Verifies repository, base branch, task branch, current commit, working-tree state, and related PR/Linear issue.
3. Restates the requested outcome, acceptance criteria, constraints, and non-goals.
4. Identifies dependencies, shared-file conflicts, validation steps, and approval gates.
5. Prepares a Task Brief for the implementation owner. Parallelize only when independent file ownership is possible.
6. Requests a Product Owner decision when the task cannot be bounded without guessing.

### Stage B — Task Brief

Every implementation task must identify:
- Product Owner and reviewer/coordinator;
- one accountable implementation worker;
- exact deliverable and file ownership;
- source-of-truth documents;
- acceptance criteria and explicit non-goals;
- constraints and dependencies;
- required checks and expected evidence;
- base/task branch expectations and handoff format.

Use the template in section 4.

### Stage C — Worker execution

The implementation worker:
1. Reads repository instructions and all required project-owned Markdown files before acting.
2. Verifies repository, branch, and starting commit.
3. Works only within the assigned scope and owned paths.
4. Does not edit files owned by another worker without explicit coordination.
5. Does not change protected product decisions, commit, merge, or deploy without authorization.
6. Reports blockers rather than silently changing the task.
7. Returns a Handoff Report with exact validation evidence.

Codex is the default worker, not an exclusive one. The Product Owner may assign another available worker. Never assume Claude or another agent can dispatch work to a different agent.

### Stage D — Review and integration

The reviewer/coordinator:
1. Compares the handoff against the Task Brief and acceptance criteria.
2. Inspects the actual diff, changed paths, commit ancestry, and conflicts.
3. Checks for scope drift, secrets, generated files, duplicated policy, contradictory instructions, and regressions.
4. Re-runs or requests relevant validation when worker evidence is insufficient or cannot be verified.
5. Reports unresolved issues and requests Product Owner decisions where required.

A worker's self-review is not a substitute for independent review. ChatGPT can review connected GitHub content and supplied evidence, but must not claim to have inspected a local working tree or browser unless that access actually occurred.

### Stage E — Product Owner acceptance and release

Present a concise review package:
- requested outcome and acceptance criteria;
- implementation owner and deliverables;
- files and commits included;
- validation evidence and status;
- review findings, unresolved risks, and deviations;
- PR link and exact base/head refs, if a PR exists.

The Product Owner decides whether to accept the work and separately authorizes commit/PR, merge, and deployment. A green check or open PR is not approval to merge.

## 4. Task Brief template

~~~markdown
# Task Brief: <short task name>

- Product Owner:
- Reviewer / coordinator:
- Implementation worker:
- Repository: WildaniDanialNafis/birthday-card
- Base branch and commit: <branch> / <sha>
- Task branch: <branch>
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
- Follow AGENTS.md and all repository instructions.
- Preserve protected product behavior and personal content.
- Do not edit paths assigned to another worker.
- Do not commit, merge, or deploy without authorization.
- Do not invent product facts, personal content, APIs, or test results.

## Validation
- <exact commands or review steps>
- Report commands not run and why.

## Handoff
Return the Handoff Report defined in docs/vibe-coding/ORCHESTRATION.md.
~~~

## 5. Handoff Report template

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

A worker must not label a check PASS without running it successfully. If a worker cannot provide a commit or exact diff, state that explicitly; do not infer that work is present in the repository.

## 6. Parallel work and conflict management

- One worker owns a given file set at a time.
- Shared canonical documents should have one named editor during each task.
- Workers must not rebase, force-push, or overwrite another worker's branch without coordination.
- If handoffs conflict, compare them against the original brief; ask the Product Owner if the conflict represents a product decision.
- Do not combine unrelated work merely to reduce the number of PRs.

## 7. GitHub and Linear boundaries

- Use a task branch based on the verified `main` commit.
- Keep PRs focused and describe task ownership, integration decisions, and validation evidence.
- Search Linear before creating a duplicate issue.
- Do not commit, open a PR, merge, or deploy unless the current task has the corresponding authorization.
- Merge and deployment require separate explicit Product Owner approval.
- Keep credentials and private data out of Task Briefs, handoffs, commits, PRs, and logs.

## 8. When direct agent dispatch is unavailable

Do not imply that another agent was invoked when no verified dispatch action exists. Use a relay:
1. The coordinator prepares a complete Task Brief.
2. The Product Owner sends it to the selected worker.
3. The Product Owner returns the worker's complete Handoff Report and relevant diff/commit reference.
4. The reviewer verifies the evidence.

If Claude is unavailable, the Product Owner may work directly with ChatGPT for specification/review and Codex for implementation. No orchestration role is mandatory for progress.

## 9. Definition of done

A task is ready for Product Owner review only when:
- acceptance criteria are addressed or explicitly marked incomplete;
- actual changes and commit ancestry are inspected;
- required checks have evidence;
- conflicts and review findings are resolved or disclosed;
- documentation and issue/PR metadata are consistent;
- no unauthorized commit, merge, or deployment has occurred.

The final report must distinguish **implemented**, **reviewed**, **committed**, **merged**, and **deployed**. These are separate states.
