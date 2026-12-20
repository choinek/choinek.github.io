# adrian.chojnicki.pl

Personal site and blog of Adrian Chojnicki: a static [Astro](https://astro.build) site, written in Markdown and MDX.

- `src/`: pages, layouts and content (`src/content/posts/<lang>/<slug>/index.md`).
- `packages/chojnicki-design-system/`: the brand design system that styles every page.
- `packages/workflow-studio/`: workflow diagram components used inside articles.

## Develop

Needs Node (see `.nvmrc`) and pnpm.

```sh
make dev     # dev server at http://localhost:4321
make check   # typecheck, tests, build, then accessibility (WCAG 2.2 AA), reflow, SEO and size checks
make help    # all targets
```

Pushing to `main` runs the same checks and deploys to GitHub Pages.
