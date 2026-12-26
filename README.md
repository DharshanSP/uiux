# Internsland — UI Redesign

Modern, glassmorphic frontend redesign of the Internsland public website and auth
screens, keeping the original teal / navy / ice-blue brand theme and content.

> This is a **frontend UI prototype**. It has no backend: listings are static and
> login/signup flows are simulated in the browser.

## Stack

- React 19 + TypeScript 7
- Vite 8
- Hand-crafted CSS (glassmorphism, responsive layout, scroll reveals)
- `lucide-react` icons
- ESLint 9 (flat config) + Playwright smoke tests + GitHub Actions CI

## Run

```bash
npm install --legacy-peer-deps
npm run dev
```

Build for production:

```bash
npm run build
```

Other scripts:

```bash
npm run lint       # ESLint
npm run test:e2e   # Playwright smoke tests (starts/reuses dev server on :5173)
npm run preview    # Preview production build
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/student` | For Students |
| `/companies` | For Companies |
| `/college` | For Colleges |
| `/pricing` | Pricing |
| `/about` | About + FAQ/contact anchors |
| `/login`, `/student/login`, `/college/login`, `/admin/login` | Portal login screens |
| `/signin`, `/signin/company` | Multi-step signup / onboarding |

Routing is handled by a small custom client-side router in `src/router.tsx`
(`history.pushState`, `popstate`, hash scrolling, external link handling).

## Structure

```
public/images/           Brand, illustration and social icons
src/
  App.tsx                Route switching, document titles, layout shell
  router.tsx             Custom client-side router
  data/siteData.ts       Static content and listings
  pages/                 Home, Students, Companies, College, Pricing, About,
                         Login, Signup
  components/            Navbar, Footer, Hero, Reveal, GlobalBrainField,
                         ScrollGlow, FeatureStrip, WhyChoose, Solutions,
                         GrowTogether, CtaBanner, FaqAccordion
  styles/
    global.css           Design tokens, glass surfaces, animations, breakpoints
    pages.css            Page-specific and auth/modal styles
    minimal.css          Editorial theme overrides, footer/scrollbar/nav polish,
                         reduced-motion audit
tests/smoke.spec.ts      Playwright smoke tests
.github/workflows/ci.yml Lint, build and e2e CI pipeline
```

## Notes

- `src/App.tsx` is the app entry point; each section is a standalone component
  in `src/components/` so it can be imported and iterated independently.
- Theme tokens live at the top of `src/styles/global.css` (`--teal`, `--navy`,
  `--blue`, `--ice`, etc.).
- Links keep the original site paths (`/college`, `/student`, `/login`, ...).
- Auth and onboarding forms validate locally and simulate loading; they do not
  call an API.
- Custom scrollbar (`ScrollGlow`) supports pointer drag/click and keyboard
  navigation, and respects `prefers-reduced-motion`.
- `GlobalBrainField` pauses when the tab is hidden or the canvas is offscreen.
