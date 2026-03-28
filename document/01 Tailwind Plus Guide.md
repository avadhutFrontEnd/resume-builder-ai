# 01 — Tailwind Plus + this React (Vite) project

This doc is written for **this** codebase: **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4** via `@tailwindcss/vite`. [Tailwind Plus](https://tailwindcss.com/plus) gives you **React** snippets to copy; you paste them into `.tsx` files here and wire them from `App.tsx` (or a router later).

---

## How this project loads styles (important)

| File | Role |
|------|------|
| `index.html` | Mounts `<div id="root">` and loads `/src/main.tsx`. Add Inter (or other font) `<link>` here if you follow [Plus setup](https://tailwindcss.com/plus/ui-blocks/documentation). For dark Plus blocks, you can add classes on `<html>` per their docs. |
| `src/main.tsx` | React entry: `createRoot`, `StrictMode`, imports **`./index.css`** (this is where Tailwind runs). |
| `src/index.css` | **`@import "tailwindcss"`** — put **`@theme { ... }`** tokens here (colors, font family, radius). |
| `vite.config.ts` | **`tailwindcss()`** + `@vitejs/plugin-react` — no separate PostCSS config needed for Tailwind v4. |
| `src/App.tsx` | Root UI component; compose your Plus-based components here. |
| `src/App.css` | Legacy/custom CSS from the starter; Tailwind Plus work is mostly **utility classes in TSX**. You can delete unused rules over time as you replace UI with Plus blocks. |

Tailwind scans your **source files** (including `.tsx`) and generates CSS from class names. There is no second styling system—only Tailwind + any plain CSS you keep.

---

## Rule: always copy the React version from Tailwind Plus

In the Plus UI, open a block and use the **React** tab (not HTML, not Vue). You get:

- `className` (not `class`)
- JSX that drops into `.tsx` files

If you only copy HTML, you must manually change `class` → `className` and fix other HTML/React differences—avoid that by using **React** from the start.

---

## Workflow: from Plus to this repo

1. **Pick a block** (e.g. Application UI → Navbar, Marketing → Hero).
2. Copy from the **React** tab.
3. Create a file under `src/components/`, for example:
   - `src/components/layout/AppShell.tsx`
   - `src/components/marketing/LandingHero.tsx`
4. Paste the component. At the top, fix/add **imports** (see below).
5. **Export** the component (default or named—match how you import it).
6. In **`src/App.tsx`**, import and render it inside the fragment or a layout wrapper.

```tsx
// Example shape — adjust names to match your files
import { LandingHero } from './components/marketing/LandingHero'

function App() {
  return (
    <>
      <LandingHero />
    </>
  )
}

export default App
```

7. Run **`npm run dev`** and fix any missing packages or type errors until it compiles.

---

## Dependencies Plus snippets often need

Plus React examples frequently import:

- **`@heroicons/react`** — icons  
  `npm install @heroicons/react`

Some blocks use **Headless UI** or other packages—install whatever the copied file imports:

```bash
npm install <package-name>
```

After install, leave imports as the snippet expects (Vite resolves `node_modules` the usual way).

---

## Images and static assets in Vite

- Files in **`public/`** are served at the site root: `src="/favicon.svg"` in JSX.
- Files in **`src/assets/`** are imported: `import hero from './assets/hero.png'` then `src={hero}` or use in `<img src={hero} />`.

Replace placeholder image URLs in Plus snippets with one of these patterns so builds stay reliable.

---

## Theme and fonts (match Plus previews)

1. Optional: add Inter in **`index.html`** (link tag) as in [Tailwind Plus documentation](https://tailwindcss.com/plus/ui-blocks/documentation).
2. In **`src/index.css`**, extend with `@theme` so your sans font matches, for example:

```css
@import "tailwindcss";

@theme {
  --font-sans: ui-sans-serif, system-ui, sans-serif;
  /* After adding Inter: --font-sans: InterVariable, ui-sans-serif, system-ui, sans-serif; */
}
```

Tweak tokens once; then adjust Plus blocks by editing classes or tokens—not scattered hex values everywhere.

---

## Suggested order to build the resume-builder UI

1. **Layout** — Navbar or sidebar (Application UI) → wrap content in `App.tsx`.
2. **Landing** (if you have a marketing page) — Hero, features, footer (Marketing blocks).
3. **Builder** — Forms, tabs, modals for sections like Experience, Education (Application UI).
4. **Preview** — Card/panel layout for the resume preview; keep it in separate components for print/export later.
5. **Polish** — Empty states, alerts, buttons.

Rename components by **feature** (`ResumeEditor`, `ExperienceForm`), not by the Plus marketing name, so the codebase stays readable.

---

## Commands you will use

| Command | When |
|---------|------|
| `npm run dev` | Local development with HMR |
| `npm run build` | Typecheck + production bundle |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |

---

## Pitfalls specific to this stack

- **Wrong tab** — Pasting HTML into `.tsx` causes `class` / self-closing tag issues. Use **React** in Plus.
- **Missing icon/headless packages** — Install every package the snippet imports.
- **Dynamic class names** — If you build class strings at runtime (`'bg-' + color`), Tailwind might not see them. Prefer full class names in source or document safelisting if you must generate names.
- **`App.css`** — Not required for Tailwind; Plus work lives in **TSX + `index.css`**. Remove dead CSS when you no longer need it.

---

## Summary

This project is **React + TSX + Vite + Tailwind v4**. [Tailwind Plus](https://tailwindcss.com/plus) accelerates UI by giving you **React** components made of **Tailwind classes**. Copy React snippets into `src/components/**/*.tsx`, set tokens in `src/index.css`, add fonts/links in `index.html` if needed, install `@heroicons/react` (and any other imports), and compose everything in `App.tsx`. Routing, state, and resume data stay normal React concerns—Plus only supplies the styled building blocks.
