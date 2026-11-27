# Caudilla — Una parrilla contemporánea

Website for **Caudilla** (@caudilla.bo), a contemporary steak & wine grill in Santa Cruz de la Sierra, Bolivia — a new concept by El Arriero.

## Stack
- **Vite** (static build, no framework runtime)
- **GSAP + ScrollTrigger**: entry reveal, split-line headlines, clip-path image reveals, pinned horizontal "cuts" gallery, scroll-scrubbed quote
- **Lenis** smooth scrolling
- Canvas **ember particle** system (paused off-screen, disabled for `prefers-reduced-motion`)
- ES / EN toggle (`src/i18n.js`)

## Content sources
- Menu, prices, hours, address, phone, reservation links and photography: caudilla.com and @caudilla.bo
- Atmosphere photography (fire, wine): Unsplash (free licence)
- Design language inspired by rupert-rothschildvignerons.com (age gate, numbered chapters, serif + script typography, brass on dark)

## Editing
| What | Where |
|---|---|
| Menu items & prices | `src/data.js` → `MENU` |
| Featured cuts (horizontal gallery) | `src/data.js` → `CUTS` |
| Hours, phone, links | `src/data.js` → `HOURS`, `LINKS` |
| Images | `src/data.js` → `IMG` (swap any URL, or drop files into `public/` and use `/file.jpg`) |
| All copy (ES/EN) | `src/i18n.js` |

## Develop
```bash
npm install
npm run dev
```

## Deploy
Vercel picks up `vercel.json` (build `npm run build`, output `dist`).
