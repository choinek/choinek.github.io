Lime for completed work, violet for a request in flight. Everything else is deep violet charcoal and stays out of the way.

## Colour

- Build on one dark theme, `neon`. Page ground is `background`; raise panels and palette cards onto `card`; menus onto `popover`.
- Set text in `foreground`. Use `muted-foreground` for descriptions, node kind labels and counters, on `background`, `card` and `muted` only.
- Spend `primary` (lime) on two things: work that is done, and the single primary action on screen (Run). The selected side of a toggle may take it too. Put `primary-foreground` on it.
- Spend `signal` (violet) only on what is happening right now: the running node, the packet on an edge. Put `signal-foreground` on a signal fill; use `signal-ink` for running-state text on dark surfaces.
- Secondary buttons sit on `card` with a `border` hairline and turn `accent` on hover. Use `secondary` with `secondary-foreground` for other quiet fills. Hover and active rows take `accent`.
- `destructive` is for errors and deletes, always with a word or an icon beside it.
- `border` and `input` are quiet hairlines (about 1.6:1 on `background`). Do not rely on them alone to mark a control: give it a fill (`secondary`, `muted`) as well.
- Focus is `ring`, drawn outside the control.

## Run states

A node or edge is in exactly one state. State is carried by colour and by glow together, and the run plan repeats it in words.

| State | Node | Edge |
| --- | --- | --- |
| Idle | `--node-surface`, `node-shadow`, `border` | gradient `edge-idle-a` → `edge-idle-b` |
| Selected | `ring` | solid `edge-selected-a` |
| Running | add `--running-shadow` (violet ring and glow) | gradient `edge-active-a` → `edge-active-b`, filter `--edge-glow-active`, packet outlined in `packet-stroke` |
| Done | add `--done-shadow`; pulse once in `--done-pulse` | gradient `edge-done-a` → `edge-done-b`, filter `--edge-glow-done` |
| Rework | — | solid `edge-rework`, pill in `edge-rework-pill-bg` with `edge-rework-pill-fg` |

- Edge gradients always run from the source node (`-a`) to the target node (`-b`): violet leaves, lime arrives.
- A label riding a normal edge is a pill in `pill-bg` with `pill-fg`.
- When the whole run finishes, wash the canvas with `--finish-glow` and put `--hub-done-filter` on the orchestrator hub.

## Surfaces and composites

Gradients, glows and filters are CSS custom properties in `src/styles/theme.css`, not tokens. Use them by name; do not rebuild them from parts.

- `--canvas-bg`: the canvas only. Violet bloom top-left, faint lime bloom bottom-right, over `background`. Lay the dot grid over it in `grid-dot`.
- `--node-surface`: every node on the canvas. Palette cards and panels use flat `card` instead.
- `--logo-bg`: the logo disc only, lime to violet, glyph in `logo-fg`. This is the one place the two hues blend outside an edge.
- `node-shadow` is the only resting shadow. Glows (`--running-shadow`, `--done-shadow`) mean state; never use them for depth.

## Type

- Two families: `sans` for interface text, `mono` for anything the workflow itself says (step verbs, endpoints, conditions, counters).
- Panel headings in `heading`; button and element names in `label`; helper text in `body` with `muted-foreground`.
- On a node: name in `node-title`, kind beneath in `overline` (capitals, `muted-foreground`), detail chip in `mono-sm` on `muted`.
- Run plan steps in `mono`: the verb in capitals (`EXECUTE`, `REQUEST`), then the subject on the next line.
- Long-form text uses the Article styles: `article-title`, `article-h2`, `article-h3`, `article-lead`, `article-body`, `caption`. `Prose` applies them to plain HTML; keep the column to 680px.

## Shape and spacing

- Nodes and palette cards: `radius-lg`. Buttons, selects and segmented controls: `radius-md`. Chips and icon tiles: `radius-sm`. The orchestrator hub and step-number discs are circles.
- Pad nodes and cards with `space-3`, panels with `space-4`. Separate toolbar controls by `space-2` and run plan steps by `space-6`.

## Voice

- Sentence case everywhere: "Lead intake & qualification", "Drag onto the canvas or click to add".
- Name things by what they do, in a few words: "Routes work between…", "Waits for a human decision", "Runs custom logic".
- Instructions are plain imperatives addressed to the reader, no "please": "Select and press Backspace to delete."
- Machine text stays literal and in mono: `POST /leads`, `INSERT INTO leads`, `score ≥ 80 → approve`.
- Join a route with an arrow and its payload with a middle dot: `Lead finder → CRM · enriched profile`.
- No emoji, no exclamation marks.

## Components

Build screens from the components exported by `@choinek/workflow-studio` rather than restyling raw elements. Read a component's guidelines before using it.

- Top bar: `RunStatus`, then one primary `Button` (Run or Pause), secondary `Button`s, and `SegmentedControl` for speed and theme.
- Palette: a column of `ElementCard`s, one per element kind.
- Canvas: a `Canvas` holding one `OrchestratorHub`, `WorkflowNode`s and the `Edge`s between them.
- Run plan: a column of `RunStep`s.
- The Workspace page shows them composed mid-run.

Pages outside the studio (blog, docs, marketing) use the content set:

- Frame: `Menu` on top, `Footer` at the bottom, `TableOfContents` in a side column.
- Article: `ArticleHeader`, then `Prose` for the text, with `Figure` for block images and `img.ws-inline` for images inside a sentence.
- People and networks: `AuthorBox` after the text, `SocialLinks` for profiles and sharing, `SocialBox` as a bordered box round a post or embed.
- The Article page shows them composed.
- Content pages are quiet. Keep lime to the one primary button and violet out entirely; run colours belong to the product.

## Iconography

- Icons are Lucide outlines (24px grid, 2px stroke, round caps), drawn with `Icon` from the bundle by name. Lucide is the closest match to the product's icons, not a confirmed source.
- One icon per element kind, in `foreground` on a `radius-sm` tile: `zap` (trigger), `orbit` (orchestrator), `bot` (AI agent), `plug` (API call), `database` (database), `shield-check` (approval), `bell-ring` (notification), `terminal` (script).
- The same icon marks the kind on its node and on the hub's ring.
- Run plan verbs: `circle-dot` for EXECUTE, `arrow-right` for REQUEST. Toolbar: `play`, `pause`, `step-forward`, `rotate-ccw`, `repeat`, `undo-2`, `download`.
- Social networks use Lucide's outline marks (`twitter`, `facebook`, `instagram`, `linkedin`, `youtube`, `github`), all in the same neutral style. Do not recolour them in brand colours.
- Icons take the colour of the text beside them. Never fill them, and never use emoji in their place.
- There is no logo file in this system; set the name in plain type.
