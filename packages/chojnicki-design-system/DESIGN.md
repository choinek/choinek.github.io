# Adrian Chojnicki: chojnicki-design-system

Personal brand of a former businessman and software architect who builds private, local AI systems (RAG databases, secure personal data sets, fine-tuned local models) for companies and people, and who explores AI-assisted music, markets and life design in public.

The blog and the brand carry Adrian's own name: people hire a person they can find and trust, and searches for the name should land here. "Find the signal in the noise" is the idea behind the brand and its tagline, not its name.

- **Wordmark:** "Adrian Chojnicki" in Plus Jakarta Sans Regular, sentence case, with a small `gold` square in front.
- **Monogram:** "AC" in `gold-text` on a `gold-tile` square with a `gold` rim, for avatars, favicons and social profiles (`Monogram`; `public/favicon.svg` is the same mark with the token hex values).
- **Byline:** "By Adrian Chojnicki". Footer: "© 2026 Adrian Chojnicki".

## The idea: signal vs. noise

Everything in this brand is about finding the signal in the noise:

- **Music and mixing:** pulling a clean signal out of many tracks.
- **Markets:** separating real trends from noise.
- **RAG and local models:** retrieving the right facts from a sea of data, privately.
- **Life management:** choosing what matters.

The visual motif follows: **signal bars**, thin vertical gold bars of varying height. They read as an audio level meter and as market volume bars at once: gold is the signal, anthracite is the noise around it.

## Sections and their colours

The site has four sections, each with its own colour, so readers feel where they are:

| Section | `data-section` | Colour | Pages |
| --- | --- | --- | --- |
| Me | `me` | gold | Home, about, contact, consulting |
| Tech | `tech` | deep blue | Private AI, RAG, local models, proofs of concept, demos |
| Thoughts | `thoughts` | green | Nature, peace, meditation, reflections |
| Creative | `creative` | violet | Music creation, mixing, AI art and creative experiments |

- **Mechanism:** set `data-section` on the page's `<body>` or `<main>`. The `accent`, `accent-fill` and `accent-tile` tokens then switch to that section's gold, blue, green or violet, and links, eyebrows, card hairlines and section tiles follow.
- **What stays the same everywhere:** the anthracite grey background, soft ivory text, Plus Jakarta Sans headings, gold hairlines, figures and form labels, and the solid gold primary button. That shared base keeps three colours feeling like one brand.
- **Never by colour alone:** red and green look alike to many colour-blind readers, and blue and violet have the same lightness. Every section colour comes with its name (eyebrow label) and its icon (SectionTile).

Still to place: markets and investing.

The business and software-architecture background is the credibility behind the Tech section, not a section of its own.

## Voice

Relaxed, precise and generous: an experienced architect explaining something over coffee, not a consultant pitching.

- **Do:** short sentences; concrete numbers and real setups; first person ("I set this up for a client last month"); admit trade-offs.
- **Don't:** hype words ("revolutionary", "game-changing", "unlock"), exclamation marks, emoji in headings, financial promises.
- **Investing content:** always say it is a personal view, not financial advice.

Examples:
- Headline: "Private AI you actually own" (not "Unlock the Power of AI!").
- Button: "Book a consultation" (not "Get Started Now!").
- Eyebrow: `PRIVATE AI · SYSTEMS · SOUND`.

## Colour

One theme only: dark. There is no light theme, no toggle and no `prefers-color-scheme` branch; the page declares `color-scheme: dark`. Rough proportions on any page: **70% `bg`, 20% `surface` and `ink`, 7% section colour (gold, blue, green or violet), 3% gold foil.** On "me" pages the section colour is gold itself. One section colour per page, never two side by side, except on overview pages that list all sections.

- **`bg` / `surface` / `surface-raised`:** neutral anthracite (a true dark grey with no brown cast, three clearly separate steps). Never pure black: gold is the only warm colour on the page.
- **`ink`:** soft ivory; deliberately not pure white. `ink-muted` for excerpts and meta.
- **Gold is the brand colour and the "me" section's colour:**
  - `gold`: shapes: hairlines, signal bars, the wordmark square, tile borders. 8.1:1 on `bg` (graphics only).
  - `gold-text`: links, eyebrows, mono labels, figures, form labels (10.8:1 on `bg`). Links are always underlined.
  - `gold-tile`: the tinted tile behind a gold icon and the fill of a selected choice card (`gold-text` on it: 8.2:1).
  - `gold-line` is the muted gold border of form controls (3.8:1 on `bg`); `field` is the sunken well inside it (dark grey).
- **The primary button is solid gold:** `gold-solid` fill, `on-gold` text, hover to `gold-solid-hover` (a lighter gold). The text on the fill is 8.1:1. It is the one filled object on a page.
- **Red exists only for errors.** `danger` (8.4:1 on `bg`) colours form error messages and invalid borders, always with an icon and a message. It is never a brand, section, link, tile, hover or decoration colour.
- **Blue, green and violet are section colours** with the same three strengths: `blue` / `green` / `violet` for shapes and tile borders, `-text` versions for text, `-tile` versions for tinted tiles. In components, use the `accent` tokens, not these directly, so the section switch works.
- **Gold is the signature, not a flood:** big surfaces stay `bg`, `surface` and `ink`; gold sits on lines, labels, links, tiles and marks. Never a large gold area.
- **Never tell two things apart by colour alone.** Add an icon, an underline or a word. On "me" pages the section colour is gold too: a note and a warning callout differ by icon, title and a doubled tile rim, and code strings step back to `ink` so they differ from the gold keywords. An invalid field differs from a valid one by a 2px border, an icon and a message, not by the red alone.

## Typography

- **Plus Jakarta Sans** (`--font-display`) for headings, in Regular (400), with a little extra word spacing. No negative letter-spacing and no Light weight: both cramp headings on a dark background.
- **Inter** (`--font-sans`) for body text: very readable as light text on dark.
- **JetBrains Mono** (`--font-mono`) for labels, numbers and code: lines up market figures and nods to the software background.

Rules:
- **Weights:** Regular (400) for headings, quotes and body; Medium (500) for buttons, mono labels, form labels and choice-card titles. Nothing heavier: only 400 and 500 are loaded, so 600 and up would be faked by the browser. The wordmark is Regular (400). No Light weight: thin strokes break up on a dark background.
- **Eyebrows:** the `label` style, in capitals, in the section's `accent`, above headings.
- **Figures:** the `figure` style in `gold-text` for numbers, prices and meta that should stand out.
- **Body:** `--text-base` (18px); the reading column is `--measure` (62ch of Inter, about 75 characters).
- **Scale:** every font size is a `--text-*` token from `tokens.json`, in rem so it follows the reader's browser setting: `xs` 12, `sm` 14, `md` 15, `base` 18, `lg` 20, `xl` 24, `2xl` 28. `h1` (32–40px) and `display` (40–56px) are fluid. No pixel sizes in components. 12px is for short labels only, never sentences.
- **Line breaks:** headings and ledes use `text-wrap: balance`, paragraphs `pretty`. In Polish posts the site also ties one-letter words to the next word.
- **Tables:** `--text-md`, tabular figures; right-align numeric columns (`---:` in Markdown).
- **Loading:** self-host the three families as WOFF2 in production, preload at most two files, use `font-display: swap`. Google Fonts is fine for prototypes.

## Layout and spacing

- **4px base:** `space-1` … `space-16`.
- **Whitespace is the luxury:** sections at least `space-12` apart; the hero gets `space-16`.
- **Structure with hairlines, not boxes:** a 1px `line` or `gold` rule separates things. Cards use `surface` and `radius-lg`.

## Depth and shadows

On a near-black page a classic drop shadow is almost invisible, so depth comes from light, not darkness:

- **`shadow-edge` (resting):** a lit 1px top edge and a faint rim. Cards, code blocks, avatars.
- **Hover glow:** cards add the section's glow (`glow-gold`, `glow-blue`, `glow-green` or `glow-violet`, via `--accent-glow`) on hover and when something inside has focus. Faint, never neon.
- **`shadow-raised` (floating):** tooltips, the open mobile menu, dropdowns. Nothing that sits in the page flow gets it.
- **Buttons and text never get shadows.**
- **Motion:** the glow fades in over 0.2s; with `prefers-reduced-motion` it switches instantly.
- **Radii:** `radius-md` for buttons and inputs, `radius-lg` for cards and images.

## Components

- **Button:** `primary` (solid `gold-solid` fill, `on-gold` text, medium, lighter on hover, `focus` ring) at most once per view, for the thing the page is for. Everything else is the quiet link: `ink` text with a 1px `gold` underline and an arrow.
- **PostCard:** a blog post teaser: mono eyebrow, Plus Jakarta Sans title, muted excerpt, mono meta line, a hairline on top. Eyebrow and hairline take the section colour. The title link covers the whole card, so a click anywhere opens the post, and cards in a grid row share one height.
- **Hero:** home hero (name and topics eyebrow, fluid headline, lede, primary button and quiet link, gold signal bars) and a smaller section hero in the section colour. Every section hero has the same height, with or without the tile, for a lede of up to two lines.
- **Search:** Pagefind static search with live results as you type; keyboard and screen-reader friendly.
- **FormControls:** native inputs, select, textarea, checkboxes and radios, with hints, errors (icon plus text) and success messages. Labels are `gold-text` medium with "(required)" in `ink-muted`. Controls are 44px sunken wells (`field`) with a 1px `gold-line` border that turns `gold` on hover; focus is the `focus` ring. An optional leading icon (`icon`, gold) and trailing unit (`suffix`, mono; announced only with `suffixDescribes`); the select chevron is gold. States, each with a cue besides colour: hover (gold border), focus-visible (ring), filled (ink value), disabled (dashed border), read-only (neutral border, `surface` fill), invalid (2px `danger` border, icon and message).
- **RadioGroup, `variant="cards"`:** each option is a card (real radio in a label, title plus optional description). Unselected: `gold-line` border, neutral dot, `ink` title. Selected: `gold-tile` fill, 2px `gold` border drawn without layout shift, filled gold dot, `gold-text` title. Columns fit the width: three on a wide form, one on a phone.
- **FormSection:** a numbered part of a form: hairline in `line`, mono gold number ("01", decorative), Regular heading, two-column field grid that collapses to one.
- **ContactForm:** the consultation request form, built from FormSection parts (About you, What do you need?, Details) with a solid gold submit button.
- **Newsletter:** an email signup with an honest promise and double opt-in.
- **Callout:** note (section colour), warning (gold; a doubled tile rim on "me" pages) and disclaimer (neutral; required on investing posts).
- **CompareBars:** small horizontal bar charts for comparing two or more values; the first row in the section colour, the rest neutral, every value written out.
- **CodeBlock:** file name, language and a copy button; syntax colours from the tokens.
- **Tags:** topic links and filter chips with a visible pressed state.
- **Track:** a music player card for the creative section: play button, title, BPM and key in mono, and a waveform that fills in the section colour as it plays.
- **SectionTile:** a 48px tinted tile with an outline icon marking the section. Always next to the section's name.
- **LinkCard, CardGrid, PostGrid, LinkGrid, PageSection:** the layout primitives pages compose: a teaser for anything that is not a post, an auto-fill grid of cards, and a headed band of the page column. Pages carry no CSS of their own.
- **Motion:** a silent looping animation with native controls, narrow and centred. Its poster carries the same information; it starts by itself only when reduced motion is not requested.
- **Monogram:** the AC mark.
- **Menu:** the site header, with a skip link, the wordmark, main navigation marking the current page in the section colour, and a menu button on small screens.
- **Typography:** `.sg-prose` styles everything Markdown produces: headings, lede, lists, links, blockquote, code and highlighted figures.
- **Article:** the article page: header (breadcrumbs, title, byline, muted lede, closing hairline), hero figure, prose column of `--measure`, table of contents beside it. Running text is justified with hyphenation from 640px up, ragged on phones.
- **Breadcrumbs:** a mono trail above a page title ("Blog / Tech"); the last step is the section, in its colour.
- **Image:** a figure with caption and mono credit.
- **Gallery:** a responsive 4:3 image grid with captions.
- **TableOfContents:** a numbered "On this page" list; the current section is marked with `aria-current`.
- **Tooltip:** a plain-text explanation for jargon, shown on hover and focus and closed with Escape.
- **Sidebar:** author block, section links with tiles, one call to action.
- **CookieConsent:** a consent question stuck to the bottom of the window. Accept and reject are the same quiet style; neither is pushed. The footer links back to it.
- **Footer:** brand line, three link columns, and fine print with the "not financial advice" line.

Layout rule: hairlines and space separate things, not boxes. Only cards and code blocks get a `surface` background.

The components render plain HTML and CSS (classes prefixed `sg-`); the TSX versions are exported by `chojnicki-design-system`.

## Accessibility (non-negotiable)

- **Contrast:** text at least 7:1 (AAA) wherever practical, at least 4.5:1 everywhere. Control borders at least 3:1 (`line-strong`).
- **Focus:** a visible ring on every interactive element: 2px solid `focus`, 2px offset.
- **Links:** underlined in running text.
- **Colour alone never carries meaning** (see the colour-alone rule above).
- **Catalogue:** `pnpm catalogue` writes every component in every variant and state to `catalogue/index.html`, with the tokens and their contrast ratios.
- **Motion:** respect `prefers-reduced-motion`; the brand needs no motion.
