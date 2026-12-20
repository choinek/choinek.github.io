# @choinek/workflow-studio

The Workflow Studio design system as typed React (TSX) components. Every component renders on the server with `react-dom/server`, so pages ship static HTML and no client JS.

Design rules (colour, run states, type, voice, icons) live in [`DESIGN.md`](DESIGN.md). Read them before composing screens.

## Use

```tsx
import { ArticleHeader, Prose, Figure } from '@choinek/workflow-studio';
import '@choinek/workflow-studio/styles.css'; // or <link> dist/styles/index.css
```

CSS is global and uses the `ws-` class prefix on purpose, so `Prose` can style Markdown-rendered HTML.

## Layout

```
src/
  icons/icons.ts          Lucide path data; IconName is derived from it
  lib/                    cx, shared types, social networks
  styles/                 tokens.css (from tokens.json), theme.css (composites), base.css (optional), index.css
  components/<Name>/      <Name>.tsx, <Name>.css, index.ts, <Name>.test.tsx
test/legacy.ts            loads test/fixtures/original-bundle.js for parity tests
scripts/preview.tsx       renders a static gallery to preview-out/
```

## Commands (from the repo root)

| | |
| --- | --- |
| `make test` | unit and parity tests |
| `make check` | typecheck, tests, build, site checks |
| `make clean` | removes `dist` and `preview-out` |

`pnpm --filter @choinek/workflow-studio preview` writes a static gallery to `preview-out/`.

The tests are parity tests. Each one renders a component and the original design export's bundle (`test/fixtures/original-bundle.js`) with the same props and expects identical HTML. The one exception is the `focusable="false"` attribute that `Icon` now adds. Don't edit the fixture: it is the frozen original.
