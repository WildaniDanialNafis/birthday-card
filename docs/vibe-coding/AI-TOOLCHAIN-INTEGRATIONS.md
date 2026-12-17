# Birthday Card — AI Toolchain & Plugin Integrations

Last verified: **2026-12-17**  
Repository: https://github.com/WildaniDanialNafis/birthday-card  
Linear project: https://linear.app/wildaninafis/project/birthday-card-agent-workflow-and-integrations-8b41962693d0

This document records agent-side development tools. It does not describe dependencies required by the Birthday Card website.

## 1. Important distinction

GitHub, Linear, Context7, Superpowers, Figma, and OpenAI Developers are assistant/development integrations. Do not add connector packages, API tokens, or credentials to package.json, .env files, Cloudflare bindings, or client code just so an agent can use them.

A tool is usable in a session only when its relevant action/skill is exposed and, where appropriate, a call succeeds. Re-check availability; this table is not a permanent guarantee.

## 2. Agent instruction-file adapters

The repository maintains compatibility entry points for commonly used coding agents. See [AGENT-FILE-COMPATIBILITY.md](AGENT-FILE-COMPATIBILITY.md) for the complete path map and vendor documentation.

`AGENTS.md` and the canonical documents in this directory remain the only source of project policy. Adapter files must stay concise and point back to the canonical contract. Every agent must read all project-owned `.md`, `.mdx`, and `.mdc` files in full before taking action.

## 3. Integration register

| Tool | Verified state in this setup | Role | Usage rule |
|---|---|---|---|
| GitHub | Connected; repository read and branch/write actions succeeded during setup | Source of truth, branches, PRs, commits, CI | Verify exact branch/commit. Use task branches and PRs; no direct push to main. |
| Linear | Connected; workspace/team lookup, project creation, and issue creation succeeded | Task tracking and durable decisions | Search before creating; keep status aligned with evidence. |
| Context7 | Resolver and documentation-query actions are exposed | Current framework/library/API/CLI docs | Resolve library ID first; query pinned version and disclose mismatches. |
| Superpowers | Plugin directory reported installed and enabled on 2026-12-17 | Planning, TDD, debugging, review, verification | Invoke skills when exposed by the active coding client. Otherwise follow the equivalent method and disclose the limitation. |
| Figma | Conditional; use when a concrete Figma file/spec is identified and required actions are available | Design source and design-to-code context | Read the relevant mandatory Figma skill before acting. Do not invent file IDs. |
| OpenAI Developers | Plugin directory reported installed/enabled; dedicated developer-docs action was not confirmed callable in this setup | OpenAI API/SDK/model/agent docs | Use only after a dedicated documentation action is exposed and verified. Platform key setup is not a docs-search substitute. |

## 4. Canonical workflow

### GitHub
1. Confirm repository, base branch, task branch, current commit SHA, and related PR.
2. Inspect current source and relevant tests before editing.
3. Create a focused task branch.
4. Keep generated output, local dependencies, secrets, and unrelated changes out of commits.
5. Inspect the PR diff and CI job logs, not only summary badges.
6. Do not push directly to main, merge, or deploy without explicit authorization.

### Linear

Workspace: wildaninafis  
Team: WIL  
Project: [Birthday Card — Agent Workflow & Integrations](https://linear.app/wildaninafis/project/birthday-card-agent-workflow-and-integrations-8b41962693d0)

- Search for an existing issue before creating a new one.
- For substantive work, include observed/expected behavior, acceptance criteria, non-goals, risks, and validation plan.
- Link relevant GitHub PRs and Figma references.
- Keep issue status truthful; do not mark work complete before implementation and required checks pass.

### Context7
- Resolve the official library name first.
- Choose the best matching authoritative library ID.
- Query one specific topic at a time.
- Pass the actual version from the manifest/lockfile.
- If the exact version is not indexed, state which version the returned docs represent and cross-check version-sensitive behavior against installed docs/release notes.

### Superpowers

When its skills are exposed, use the appropriate workflow: using-superpowers at session start; brainstorming for new behavior; writing-plans for multi-step tasks; systematic-debugging before fixes; test-driven-development before implementation where practical; requesting-code-review for substantial work; verification-before-completion before success claims.

If a skill is unavailable in the active client, do not claim it was invoked. Follow plan → test → implement → review → verify and disclose the limitation.

### Figma

Use only for an explicitly identified design file/spec/component. Read the relevant skill first (figma-use, figma-spec, figma-design-to-code, or the task-specific skill). Preserve existing Birthday Card visual identity unless the user asks for a redesign.

### OpenAI Developers

Use only for OpenAI API/SDK/agent tasks and only when the dedicated documentation action is actually callable. Never expose keys or credentials. Keep any future API key server-side in an approved secret store, not browser code or Markdown.

## 5. Permission and safety boundaries

- A connected account does not authorize production writes, secret changes, merges, or deployment.
- Never print or commit passwords, API keys, OAuth tokens, private SSH keys, or recovery codes.
- Do not run Cloudflare Pages deployment commands unless the user explicitly asks for deployment.
- Do not add agent-side tools as application runtime dependencies.
- Prefer least-privilege access and ask before destructive or irreversible actions.

## 6. Updating this register

When a connector is installed, removed, or its permissions materially change, re-check it in the current session, update the state/date based on actual evidence, document only verified capabilities, and never store credentials here.

## 7. Multi-agent orchestration

Use [ORCHESTRATION.md](ORCHESTRATION.md) as the canonical role and handoff contract. The user is Product Owner; Codex is the default implementation worker; ChatGPT is an advisory reviewer/specification and testing partner; Claude is an optional orchestrator or analyst when available and explicitly assigned. Gemini and other available agents may be bounded workers. Verify actual availability and dispatch capability in the active session. Use written Task Briefs and Handoff Reports with exact commits, changed paths, validation evidence, blockers, and risks. Review actual changes before acceptance. No agent may commit, merge, or deploy without the corresponding Product Owner authorization.
