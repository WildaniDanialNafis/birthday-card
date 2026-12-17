# Birthday For Mas Yusfi — V2

A personal birthday experience from Nafis for Mas Yusfi, built with Next.js and exported as a static site.

## V2 experience

- A redesigned opening invitation and editorial birthday-card hero.
- A sticky, keyboard-accessible section navigation.
- A more expressive letter, listening moment, wishes list, and closing interaction.
- A cohesive midnight-plum, warm-paper, and soft-brass visual system.
- Responsive layouts for small phones through desktop screens.
- Reduced-motion support and visible keyboard focus states.
- One-shot candle interaction with a clear disabled state after activation.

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
