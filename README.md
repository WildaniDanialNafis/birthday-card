# Birthday For Mas Yusfi — V3

A personal birthday experience from Nafis for Mas Yusfi, built with Next.js and exported as a static site.

## V3 experience

- A premium opening invitation with keyboard focus management and scroll locking.
- A responsive sticky navigation that highlights the section currently in view.
- An editorial birthday-card layout for the letter, wishes, music, and closing moment.
- User-initiated music playback with a deferred YouTube embed.
- A one-shot candle interaction with reduced-motion support and an accessible completion state.
- A share action using native sharing where available, with a clipboard fallback.
- Responsive touch targets, visible keyboard focus, and reduced-motion support.
- Personal content and approved media remain separate from the presentation layer.

## Local development

```bash
npm ci
npm run dev
```

## Validation

```bash
npm test
npm run typecheck
npm run build
```

The production build is a static export in `out/`.

## Deploy to Cloudflare Pages

```bash
npx wrangler pages deploy out --project-name birthday-for-mas-yusfi
```

## Personal content and assets

Personal copy, birthday details, wishes, and media references remain in `src/data/birthday.ts`. The photo gallery remains hidden while no approved personal photos are configured. No stock or placeholder image is presented as Mas Yusfi.
