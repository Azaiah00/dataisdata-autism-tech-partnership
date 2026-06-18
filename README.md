# DataIsData — Motion & WebGL Foundation

A high-end Next.js 14 foundation engineered for premium motion and WebGL.
Built for **DataIsData LLC** — innovation & transformation **connectors** for
public sector and higher ed. _Not a data company._ The name is deliberate irony;
they are the quiet orchestrator behind the green curtain.

The public hero of the site is the **Commonwealth Neurodiversity Innovation
Consortium (CNIC)**. DataIsData is credited as the connector that convenes and
architects it — never front-and-center.

This repo is the **foundation** (engine, brand system, reusable components).
The home page (`app/page.tsx`) is a demo that proves the stack and voice.

## Stack

- **Next.js 14** (App Router) + **TypeScript** + **Tailwind CSS**
- **Lenis** — global smooth scroll
- **GSAP + ScrollTrigger** — the primary animation engine (pins, parallax, reveals)
- **framer-motion** — only for small UI micro-interactions (scroll-progress bar)
- **three + @react-three/fiber + drei + postprocessing** — the WebGL hero (with Bloom)
- **split-type** — char/line/word reveals
- **lucide-react** — icons

> Notes:
>
> - We use the maintained `lenis` package (the old `@studio-freight/lenis` is deprecated).
> - GSAP **ScrollSmoother** is a paid Club GreenSock plugin and is **not** on public npm,
>   so smooth scrolling is handled by **Lenis** instead (synced to ScrollTrigger).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## How the engine is wired

`components/providers/SmoothScrollProvider.tsx` creates one Lenis instance and
drives it from `gsap.ticker`, so **Lenis and ScrollTrigger share a single RAF
loop** (the GreenSock-recommended pattern). This keeps pinned panels and
parallax perfectly in sync. The Lenis instance is shared via context so the
intro overlay can lock/unlock scrolling.

## Brand tokens (Tailwind)

| Token      | Hex       | Use                                   |
| ---------- | --------- | ------------------------------------- |
| `graphite` | `#14202E` | Default dark canvas                   |
| `charcoal` | `#233140` | Raised surfaces                       |
| `platinum` | `#C8CED6` | The "silver" detailing                |
| `mist`     | `#EEF1F5` | Primary text on dark                  |
| `ink`      | `#16263B` | Deep borders / footer                 |
| `teal`     | `#0E9AA3` | CTAs and links                        |
| `gold`     | `#E0A82E` | CNIC / neurodiversity highlight (sparingly)|

**Motif:** brokered lattice of nodes + links (connection, not data streams).
The broken-concentric-ring monogram = _"the connector that closes the loop."_
Shared copy constants live in `lib/brand.ts`.

Fonts: **Cormorant Garamond** (serif display headlines) + **Inter** (body/UI),
loaded via `next/font` in `lib/fonts.ts`.

## Reusable components

| Component        | Path                                         | What it does                                   |
| ---------------- | -------------------------------------------- | ---------------------------------------------- |
| `Monogram`       | `components/brand/Monogram.tsx`              | Transparent PNG monogram (static placements)   |
| `Wordmark`       | `components/brand/Wordmark.tsx`              | Transparent PNG wordmark                       |
| `RingMonogram`   | `components/brand/RingMonogram.tsx`          | SVG monogram for intro draw-on animation       |
| `MagneticButton` | `components/ui/MagneticButton.tsx`           | Button/link that eases toward the cursor       |
| `SplitReveal`    | `components/motion/SplitReveal.tsx`          | Line/word/char reveal on scroll                |
| `Counter`        | `components/motion/Counter.tsx`              | Number count-up via ScrollTrigger              |
| `Marquee`        | `components/ui/Marquee.tsx`                  | Seamless looping scroller                      |
| `Nav`            | `components/ui/Nav.tsx`                       | Transparent over hero, condenses on scroll     |
| `Footer`         | `components/ui/Footer.tsx`                   | Brand facts + contact                          |
| `Section`        | `components/layout/Section.tsx`              | Consistent section wrapper + optional divider  |
| `ScrollProgress` | `components/ui/ScrollProgress.tsx`           | Platinum→teal top progress bar                 |
| `Intro`          | `components/intro/Intro.tsx`                 | Monogram draw-in intro (once per session)      |
| `Hero`           | `components/webgl/Hero.tsx`                  | Lazy-loaded connection lattice (+ fallback)    |

## Performance & accessibility

- **`prefers-reduced-motion`**: Lenis easing is skipped, the intro is bypassed,
  the 3D hero falls back to a static render, and reveals/parallax are disabled.
  Verified to render with **no hydration or runtime errors**.
- **Mobile**: the WebGL hero drops to a low-quality variant (fewer lattice nodes,
  lower pixel ratio).
- **Lazy WebGL**: three.js / R3F are dynamically imported (`ssr: false`) so they
  never block first paint — the home route's first-load JS stays ~140 kB.
- Verified **60 fps** with the WebGL hero active.

## Logo / brand marks

The **real DataIsData artwork** is used throughout, served transparent:

- `public/dataisdata-monogram.png` and `public/dataisdata-wordmark.png` — the
  supplied logos with their white background removed (transparent PNG).
- `<Monogram>` / `<Wordmark>` (`components/brand/`) render those marks for all
  static placements (nav, footer, dividers, hero fallback).
- `<RingMonogram>` is a faithful **SVG** rebuild of the monogram, used only by
  the intro so the mark can "draw" itself on load.

The transparency was produced by `scripts/remove-bg.mjs` (a border flood-fill
that preserves the metallic highlights inside the mark). Re-run it with
`node scripts/remove-bg.mjs` if the source art changes.

## Brand facts

- DataIsData LLC — innovation & transformation connectors. _Geek ghostwriters behind the green curtain._
- Anthony "Tony" Wood, Founder & Owner. Former IBM Enterprise Architect; designed the first web-enabled ATM.
- 7305 Hancock Village Drive #136, Chesterfield, VA 23832 · info@dataisdata.com · 1.888.292.DATA · dataisdata.com
- LinkedIn: https://www.linkedin.com/in/anthony-wood-0951b5a0

## Deploy

Optimized for **Vercel** — push the repo and import it, no extra config needed.
