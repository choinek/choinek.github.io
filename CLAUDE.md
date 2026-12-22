````# Project: adrian.chojnicki.pl, a static Astro site with two TSX design systems

## Stack

- Astro 7 (static output), MDX, React components rendered to HTML at build time only. Node per `.nvmrc`.
- pnpm workspace:
  - `src/`: the site (pages, layouts, content).
  - `packages/chojnicki-design-system/`: the personal brand design system (`chojnicki-design-system`), which styles every page.
  - `packages/workflow-studio/`: the workflow diagrams design system (`@choinek/workflow-studio`), used inside articles to show workflows.
- Hosting: GitHub Pages via `.github/workflows/deploy.yml` (custom domain adrian.chojnicki.pl set in the repo's Pages settings).

## Commands

Package manager is pnpm only. Never use npm, npx or yarn (use `pnpm exec` / `pnpm dlx`).

- `make dev`: dev server with live reload.
- `make build`: builds packages, runs `astro check`, builds `dist/`.
- `make catalogue`: builds the design-system catalogue (every component, variant and state) into `packages/chojnicki-design-system/catalogue/` (git-ignored).
- `make check`: everything CI runs: typecheck, tests, build, then `scripts/check-site.mjs`. That script runs axe WCAG 2.2 AA (the site has one theme, dark; it also checks that a browser preferring light still gets it), checks reflow at 320px, one h1, SEO basics and size budgets. Always run it before saying a change works.

## Content

- Posts: `src/content/posts/<lang>/<slug>/index.md` (or `.mdx` when it uses components), images beside them.
  - The language and URL come from the folder: `en` → `/blog/<slug>/`, `pl` → `/pl/blog/<slug>/`.
  - Front matter is validated by `src/content.config.ts`: `title`, `description` (50–170 chars), `date`, `section`, `tags`, optional `cover` + `coverAlt`, and `redirectFrom` for old URLs.
- Write Markdown, not HTML. In MDX, import components from `.tsx`/`.astro` files; never define components inline.
- Workflow diagrams in posts: `import { Canvas, WorkflowNode, Edge } from '@choinek/workflow-studio'`.
- Components that need browser behaviour get a `.astro` wrapper that renders the component plus its `<script>`, so the JS ships only on pages that use it, in `src/components/posts/`.
- Old URLs: add them to the post's `redirectFrom`; `src/pages/[...redirect].astro` generates the redirect pages.
- `public/embedded-pages/` and `public/2c1-assets/` are legacy standalone pages kept at their old URLs. They're excluded from the checks.

## Where things live

- `src/site.ts`: site name, URL, author, locales. `src/i18n.ts`: interface strings in en and pl.
- `src/layouts/Base.astro`: the only page shell. `src/components/Seo.astro`: every `<head>` tag (canonical, Open Graph, hreflang, JSON-LD).
- `src/components/PostPage.tsx`: the article page composed from brand components. `src/components/mdx.tsx`: Markdown element → component mapping.
- Design rules: `packages/chojnicki-design-system/DESIGN.md` (brand book) and `packages/workflow-studio/DESIGN.md`.

## Rules

- **Accessibility:** WCAG 2.2 AA minimum, AAA where practical.
  - Text contrast at least 7:1 where practical, 4.5:1 always.
  - Visible focus. One h1 per page, no skipped heading levels.
  - Underlined links in text. Meaningful alt text (`alt=""` only for decoration).
  - Everything works without JS.
  - Mark purely decorative text `aria-hidden` plus `data-a11y-decorative`; nothing else may be exempted from the checks.
- **JavaScript:** none on content pages unless the content needs it. Never add `client:*` directives. The one site-wide exception is Google Analytics (`src/components/Analytics.astro`), which loads the Google tag on the production host only and only after consent (`CookieConsent`). Behaviours are small progressive-enhancement modules (`packages/chojnicki-design-system/src/behaviors/`).
- **SEO:** every page goes through `Base.astro` with a unique title and description. Keep the sitemap, RSS, `robots.txt` and `llms.txt` working.
- **Images:** local files only, through Astro's image pipeline (Markdown images, or `<Picture>` from `astro:assets`). Never raw `<img>` for content images.
- **No page-level CSS:** pages and layouts only compose components from `chojnicki-design-system`; a new visual rule becomes a component or layout primitive in the package (the only exception is `src/styles/site.css`, which wires Astro's font variables). Article-specific diagram stylesheets live beside their component and use tokens only.
- **Styling:** use design tokens, never hard-coded colours, sizes or spacing. Brand tokens come from `packages/chojnicki-design-system/src/styles/tokens.json`, which generates `tokens.css`; change the JSON, then re-check contrast.
- **Design systems:**
  - Components render static markup only: no hooks, state or handlers.
  - Keep the `sg-` and `ws-` class names.
  - Workflow Studio's parity tests compare against `packages/workflow-studio/test/fixtures/original-bundle.js`, a frozen copy of the original export. Never edit it.
- **Astro 7 API:** don't answer from memory. Check docs.astro.build, or verify with a quick build.
