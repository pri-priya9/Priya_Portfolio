# Priya Yadav · Clay Portfolio

A playful clay-style (claymorphism) portfolio built with Next.js (App Router), TypeScript, Tailwind v4, GSAP, Motion, Lenis and Matter.js. Every visual is CSS or inline SVG. There are no raster images.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Edit

- **All copy and data:** `src/content/site.ts`
- **Clay design tokens and surfaces:** `src/app/globals.css` (`.clay`, `.clay--*`, `.tone-*`)
- **Sections:** `src/components/sections/*`
- **Mascot:** `src/components/mascot/Mascot.tsx`
- **Clay icons:** `src/components/clay/icons.tsx`
- **Global motion:** preloader, cursor, scrollbar and director in `src/components/motion/*`
- **Quality tiers:** `src/lib/tier.ts`, read with `useQualityTier()`

## Placeholders still to fill (in `site.ts`)

- `TODO_GITHUB_URL`, `TODO_X_URL`, `TODO_PERSONAL_INSTAGRAM_URL`
- Every `journey.roles[].period` is empty on purpose. Add real dates if you want them shown.
- Bullets marked `// Priya: review and refine`
