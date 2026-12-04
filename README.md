# Ravi Prakash portfolio: Next.js + TypeScript + Sass

A 1:1 port of the original Metronic "Acidus" (KeenThemes) site. The original Sass in `src/styles/` and the Bootstrap 3 / Simple-Line-Icons / animate.css files in `src/styles/vendor/` are unchanged, so colours, fonts, spacing and breakpoints are identical. jQuery plugins were rewritten as React hooks.

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static site in ./out
```

- Content: `src/data/content.ts`
- Theme tokens (brand colour #e6c200 etc.): `src/styles/_variables.scss`
- Azure Static Web Apps: `app_location: "out"`, `skip_app_build: true`

| Original (jQuery) | Now (React) |
|---|---|
| bootstrap collapse / scrollspy | `Header.tsx`, `hooks/useScrollSpy.ts` |
| jquery.smooth-scroll / back-to-top | `lib/scroll.ts`, `BackToTop.tsx` |
| progress-bar + jquery.appear | `ui/ProgressBox.tsx`, `hooks/useInView.ts` |
| wow.js zoomIn | `hooks/useWow.ts` |
| parallax.js | `ui/ParallaxBanner.tsx` |
| data-auto-height | `hooks/useEqualHeights.ts` |
| Swiper 3 | `sections/Clients.tsx` (Swiper 11) |
