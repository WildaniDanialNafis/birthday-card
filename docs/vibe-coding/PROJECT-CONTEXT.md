# Birthday Card — Project Context

## 1. Project identity

- Repository: https://github.com/WildaniDanialNafis/birthday-card
- Product name in README: **Birthday For Mas Yusfi**
- Purpose: reconstructed personal birthday-card experience.
- Deployment target documented in README: Cloudflare Pages static export.

## 2. Canonical product and quality documents

- [Product Requirements Document](prd.md): product purpose, current requirements, non-goals, and acceptance criteria.
- [Design Contract](design.md): visual identity, layout, typography, interaction, responsiveness, and accessibility constraints.
- [Anti-Slop Rules](antislop.md): rules against generic content, speculative engineering, unnecessary complexity, and unsupported claims.

These documents complement the agent workflow instructions. They do not override explicit product-owner approval for a change.

- [AI Agent Instruction File Compatibility](AGENT-FILE-COMPATIBILITY.md): supported agent-specific entry points and the mandatory all-Markdown reading policy.

## 3. Verified technology snapshot

The current package.json declares:
- Next.js 16.5.1
- React 19.2.0
- React DOM 19.2.0
- TypeScript ^5.9.3

Scripts currently documented by the manifest:
- npm run dev
- npm run build
- npm run typecheck

Always re-check package.json and the lockfile before version-sensitive work. Do not assume scripts or package versions that are not present.

## 4. Reconstruction context

The README records that this repository was reconstructed from Cloudflare Pages deployments:
- Primary deployment: 55908762
- Cross-check deployment: eda72cca

The original TypeScript/React source was not available in the deployment. The current application was reconstructed from rendered HTML, JavaScript bundles, CSS, and recovered assets. It is not a byte-for-byte restoration of the original source.

The README also records:
- The primary deployment was selected because its stylesheet included additional refinements.
- The production visual language includes dark colors with orange accents and locally stored Cormorant Garamond font assets.
- Existing text, section order, opening gate, candle-button interaction, and YouTube player behavior were restored from production evidence.
- The recovered deployment had an empty photos configuration. placeholder-w900.webp is a recovery asset, not a real photo of the recipient.
- Teacher Corner was not reconstructed because it was not rendered by the Yusfi deployment.
- YouTube playback requires internet access and may be affected by browser autoplay policy.

Treat these as verified README notes. Inspect the actual current source before changing any detail.

## 5. Product preservation contract

Unless the user explicitly asks for a change, preserve the opening gate and reveal behavior, existing section sequence and copy, personal wording and language, typography/colors/spacing/composition, responsive behavior, candle interaction, YouTube integration, and static export/Cloudflare Pages expectations.

Do not invent photos, personal messages, memories, or new sections. Ask before replacing placeholder/recovery assets with personal media.

## 6. Local development and deployment

The README currently documents:

~~~bash
npm install
npm run dev
~~~

Local URL: http://localhost:3000.

Build and typecheck:

~~~bash
npm run typecheck
npm run build
~~~

The README states that static output is generated in out/. It documents Cloudflare Pages deployment with:

~~~bash
npx wrangler pages deploy out --project-name birthday-for-mas-yusfi
~~~

Deployment is a production-facing action: do not run it unless the user explicitly requests deployment.

## 7. Repository hygiene

- Do not commit node_modules/, .next/, or generated out/ unless a task explicitly changes the artifact policy.
- Do not delete recovery evidence or replace original assets without checking their purpose and getting authorization when destructive.
- Keep documentation consistent with the actual manifest, source, and README.
- Do not introduce application dependencies for agent-side plugins.

## 8. Multi-agent workflow

The repository's coordination model is documented in [ORCHESTRATION.md](ORCHESTRATION.md). The user is the Product Owner and retains authority over product direction, scope, acceptance, merge, and deployment decisions. Codex is the default implementation worker for approved, bounded tasks. ChatGPT is the advisory reviewer and planning partner for specifications, architecture, code review, and testing decisions. Claude is an optional orchestrator or analyst only when explicitly assigned and available; Gemini and other agents may be assigned as optional bounded workers. Task Briefs, Handoff Reports, path ownership, evidence-based integration review, and product-owner approval gates are required. This is an agent-side workflow only; it adds no website runtime dependency.
