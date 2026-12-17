# Birthday Card — AI Agent Instruction File Compatibility

Last reviewed: **2026-12-17**

This repository supports several coding-agent instruction formats. These are compatibility entry points, not separate policy documents.

## Canonical source of truth

- `AGENTS.md` is the authoritative cross-agent contract.
- `docs/vibe-coding/prd.md`, `design.md`, and `antislop.md` define product, design, and quality constraints.
- The remaining files in `docs/vibe-coding/` define the workflow, session checklist, toolchain, and verified project context.
- Agent-specific files must remain short and delegate to these canonical documents. Do not maintain competing copies of the rules.

## Supported entry points

| Agent / ecosystem | Repository file | Purpose |
|---|---|---|
| OpenAI Codex, Amp, Jules, compatible agents | `AGENTS.md` | Canonical project instructions |
| Claude Code | `CLAUDE.md` | Imports the canonical `AGENTS.md` |
| Gemini CLI | `GEMINI.md` | Imports the canonical `AGENTS.md` |
| GitHub Copilot | `.github/copilot-instructions.md` | Repository-wide Copilot instructions |
| GitHub Copilot path-specific context | `.github/instructions/markdown.instructions.md` | Markdown authoring guardrails |
| Cursor | `.cursor/rules/birthday-card.mdc` | Always-applied project rule |
| Devin Desktop | `.devin/rules/birthday-card.md` | Always-on workspace rule |
| Cline | `.clinerules/00-birthday-card.md` | Workspace rules |
| Junie | `.junie/AGENTS.md` | Junie project guidelines |
| Kiro | `.kiro/steering/*.md` | Product, technology, structure, and workflow steering |
| Aider | `CONVENTIONS.md` + `.aider.conf.yml` | Read-only conventions loaded at startup |

## Mandatory all-Markdown reading policy

Before any project action, the agent must:

1. Enumerate every project-owned Markdown file with extensions `.md`, `.mdx`, and `.mdc`, including hidden agent-configuration directories.
2. Read the complete contents of every discovered file, not just filenames, summaries, or selected excerpts.
3. Exclude only generated/dependency/VCS directories such as `node_modules/`, `.next/`, `out/`, and `.git/`.
4. Identify contradictory or duplicated instructions before editing. `AGENTS.md` and the canonical project documents take precedence; if an unresolved conflict affects the task, stop and ask.
5. Repeat the inventory and full read whenever Markdown files are added, removed, or changed during the task.

Example inventory command (inspection only):

```bash
find . \
  -type d \( -name .git -o -name node_modules -o -name .next -o -name out \) -prune -o \
  -type f \( -iname '*.md' -o -iname '*.mdx' -o -iname '*.mdc' \) -print | sort
```

## Deliberate exclusions

- Deprecated single-file aliases such as `.cursorrules` and `.windsurfrules` are not added when a current directory-based format is available.
- `.goosehints`, editor JSON/TOML settings, hooks, skills, and custom-agent manifests are not Markdown instruction files; add them only when the corresponding agent workflow is explicitly adopted.
- Do not add empty or speculative adapter files for tools that are not used.

## Maintenance

When a vendor changes its discovery rules, verify the current official documentation before changing paths or frontmatter. Update this register and the relevant adapter together. Keep adapters minimal to reduce context duplication and instruction drift.

## Vendor documentation

- [Claude Code context and CLAUDE.md](https://support.claude.com/en/articles/14553240-give-claude-context-claude-md-and-better-prompts)
- [GitHub Copilot custom instructions](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [Gemini CLI GEMINI.md context files](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md)
- [Kiro steering files](https://kiro.dev/docs/steering/)
- [Junie guidelines and memory](https://junie.jetbrains.com/docs/guidelines-and-memory.html)
- [Aider conventions](https://aider.chat/docs/usage/conventions.html)
- [Cursor project rules](https://docs.cursor.com/context/rules)
- [Devin Desktop rules and AGENTS.md support](https://docs.devin.ai/desktop/devin-desktop-faq)
- [Devin CLI rules, `.devin/rules/`, and `trigger` frontmatter](https://docs.devin.ai/cli/extensibility/rules)

## Multi-agent role mapping

The [Multi-Agent Orchestration contract](ORCHESTRATION.md) defines coordination and handoffs; adapters do not create separate policy. Claude Code is the orchestrator when the product owner assigns it that role. Gemini CLI, Codex, Copilot, Cursor, Devin, Cline, Junie, Kiro, and Aider are workers when delegated a bounded task; their actual capabilities depend on the active client. The user remains Product Owner and final decision-maker. Every worker uses a written Task Brief and returns a Handoff Report. If direct dispatch is unavailable or unverified, Claude prepares a brief for the user to relay.
