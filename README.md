# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    # Antigravity — Footer Practice

    This repository contains a small practice implementation of a footer section inspired by Antigravity (Google). The goal of the exercise is to practice building a responsive footer using Tailwind CSS utilities, focusing on layout, spacing, and breakpoint-driven responsiveness.

    ## Purpose

    - Practice Tailwind CSS layout primitives: Flexbox, Grid, spacing, and utility-first approach.
    - Implement responsive behaviors using Tailwind's breakpoint utilities (sm, md, lg, xl).
    - Keep markup accessible and semantic (use `footer`, lists for links, clear link text).

    ## Files of interest

    - `src/components/Footer.tsx` — component that renders the footer.
    - `src/data/_footer/LinksOne.tsx`, `LinksTwo.tsx`, `LinksThree.tsx` — example link groups used by the footer.
    - `src/index.css` — global styles (Tailwind base/utilities) and any overrides.

    ## What was practiced

    - Layout
      - Using Tailwind classes like `flex`, `flex-col`, `flex-row`, `items-center`, `justify-between` to compose the footer structure.
      - Using `gap-` and `space-` utilities to control spacing without custom CSS.
    - Responsiveness
      - Applying breakpoint prefixes (e.g., `md:flex-row`, `sm:grid-cols-2`, `lg:gap-8`) to change layout across viewport widths.
      - Collapsing or stacking elements on narrow screens (mobile-first approach).
    - Visual structure
      - Using container sizing (e.g., `max-w-7xl mx-auto`) and padding (`px-4 sm:px-6`) to center content and add gutters.
    - Accessibility
      - Semantic `footer` element and ordered/unordered lists for groups of links.
      - Clear link text and focus-visible styles provided by Tailwind defaults or small additions.

    ## How to view locally

    Install and run the dev server if needed:

    ```bash
    npm install
    npm run dev
    ```

    Open the local dev server (usually at `http://localhost:5173`) and inspect the footer across screen sizes.

    ## Notes & next steps

    - This is a practice piece; the footer uses Tailwind utility classes rather than heavy custom CSS.
    - You can extend it by adding theming (dark mode classes), keyboard focus states, or micro-interactions (hover/focus).

    If you want, I can: add a short screenshot, run the dev server, or commit this `README.md` for you.
      // other options...
