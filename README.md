# Internsland — College Partnership UI

Modern, glassmorphic redesign of the Internsland **For Colleges** page, keeping the
original teal / navy / ice-blue theme and content.

## Stack

- React 19 + TypeScript
- Vite
- Hand-crafted CSS (glassmorphism, responsive layout, scroll reveals)
- `lucide-react` icons

## Run

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Structure

```
public/images/           Brand, illustration and social icons
src/components/          Navbar, Hero, FeatureStrip, WhyChoose, Solutions,
                         GrowTogether, CtaBanner, Footer, Reveal
src/styles/global.css    Design tokens, glass surfaces, animations, breakpoints
```

## Notes for Figma Make

- `src/App.tsx` is the page entry point; each section is a standalone component
  in `src/components/` so it can be imported and iterated independently.
- Theme tokens live at the top of `src/styles/global.css` (`--teal`, `--navy`,
  `--blue`, `--ice`, etc.).
- Links keep the original site paths (`/college`, `/student`, `/login`, ...).
