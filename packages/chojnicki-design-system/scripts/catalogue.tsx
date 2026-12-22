// Builds the component catalogue: one static page (index.html) that show every exported
// component in every variant and state, grouped as Foundations, Brand, Navigation, Content, Forms and Feedback.
// No JavaScript on the pages: states that only exist on
// interaction (hover, focus, checked, invalid, disabled) are forced with data-state or real attributes.
// Run: pnpm catalogue  ->  catalogue/index.html
import { cpSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import type { CSSProperties, ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  AppCard,
  AppGrid,
  AppPager,
  AppSwitcher,
  Article,
  ArticleHeader,
  ArticleLayout,
  Button,
  Callout,
  CardGrid,
  Checkbox,
  CodeBlock,
  CompareBars,
  ContactForm,
  CookieConsent,
  Field,
  FieldError,
  FieldHint,
  Figure,
  Footer,
  FormSection,
  Gallery,
  Hero,
  Icon,
  Intro,
  LinkCard,
  LinkGrid,
  Menu,
  Monogram,
  Newsletter,
  PageSection,
  PostCard,
  PostGrid,
  Prose,
  RadioGroup,
  SECTIONS,
  SECTION_ORDER,
  Search,
  SectionHero,
  SectionTile,
  SectionTileRow,
  Select,
  Sidebar,
  SidebarAuthor,
  SidebarSection,
  SidebarSectionLinks,
  SuccessMessage,
  TableOfContents,
  TagFilter,
  TagList,
  TextInput,
  Textarea,
  Tooltip,
  Track,
  Wordmark,
  Lede,
  iconNames,
  type Section,
} from '../src/index.js';

const root = new URL('../', import.meta.url);
const out = new URL('catalogue/', root);
const tokens = JSON.parse(readFileSync(new URL('src/styles/tokens.json', root), 'utf8'));

// ---------- contrast ----------
type Tok = { name: string; value: string; usage: string };
const colours: Tok[] = tokens.color.tokens;
function resolve(name: string, seen = 0): string {
  const v = colours.find((c) => c.name === name)!.value;
  const m = /^\{([\w-]+)\}$/.exec(v);
  return m && seen < 5 ? resolve(m[1]!, seen + 1) : v;
}
function lum(hex: string): number {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a: string, b: string): number {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
const grade = (r: number) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'graphics' : 'below 3');

// ---------- helpers ----------
const noop = '#';
/** Marks the first element carrying `needle` with data-state, to show a state that needs the pointer or keyboard. */
const force = (html: string, needle: string, state: 'hover' | 'focus') => html.replace(needle, `${needle} data-state="${state}"`);
/** Forces focus on the first (selected) card and hover on the second. */
const cardStates = (h: string) => {
  const tag = '<label class="sg-choice"';
  const first = h.indexOf(tag);
  const second = h.indexOf(tag, first + 1);
  return h.slice(0, first) + tag + ' data-state="focus"' + h.slice(first + tag.length, second) + tag + ' data-state="hover"' + h.slice(second + tag.length);
};
const html = (el: ReactNode) => renderToStaticMarkup(<>{el}</>);

function Specimen({ name, note, wide, children }: { name: string; note?: string; wide?: boolean; children: ReactNode }) {
  return (
    <figure className={`cat-specimen${wide ? ' cat-wide' : ''}`}>
      <figcaption className="cat-cap">
        <strong>{name}</strong>
        {note ? <span>{note}</span> : null}
      </figcaption>
      <div className="cat-stage">{children}</div>
    </figure>
  );
}
function Raw({ html: h }: { html: string }) {
  return <div className="cat-raw" dangerouslySetInnerHTML={{ __html: h }} />;
}
function Group({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section className="cat-group" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="t-h2">
        {title}
      </h2>
      <p className="cat-intro">{intro}</p>
      {children}
    </section>
  );
}
function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="cat-sub">
      <h3 className="cat-sub-title">{title}</h3>
      <div className="cat-grid">{children}</div>
    </div>
  );
}

// ---------- Foundations ----------
function Foundations() {
  const bg = resolve('bg');
  const surface = resolve('surface');
  const groups: [string, string[]][] = [
    ['Surfaces and ink', ['bg', 'surface', 'surface-raised', 'field', 'ink', 'ink-muted', 'line', 'line-strong']],
    ['Brand: gold', ['gold', 'gold-text', 'gold-tile', 'gold-line', 'focus']],
    ['Primary button', ['gold-solid', 'gold-solid-hover', 'on-gold']],
    ['Errors: the only red', ['danger']],
    ['Sections: blue, green, violet', ['blue', 'blue-text', 'blue-tile', 'green', 'green-text', 'green-tile', 'violet', 'violet-text', 'violet-tile']],
    ['Section switch', ['accent', 'accent-fill', 'accent-tile']],
  ];
  return (
    <Group id="foundations" title="Foundations" intro="The tokens every component is built from. Values and contrast ratios against bg and surface.">
      {groups.map(([title, names]) => (
        <Sub key={title} title={`Colour: ${title}`}>
          <div className="cat-scroll cat-wide" role="region" aria-label={`Colour tokens: ${title}`} tabIndex={0}>
          <table className="cat-table">
            <caption className="cat-sr">{title}</caption>
            <thead>
              <tr>
                <th scope="col">Token</th>
                <th scope="col">Swatch</th>
                <th scope="col">Value</th>
                <th scope="col">On bg</th>
                <th scope="col">On surface</th>
                <th scope="col">Use</th>
              </tr>
            </thead>
            <tbody>
              {names.map((n) => {
                const v = resolve(n);
                const raw = colours.find((c) => c.name === n)!.value;
                const ref = /^\{/.test(raw);
                const rb = ratio(v, bg);
                const rs = ratio(v, surface);
                return (
                  <tr key={n}>
                    <th scope="row">
                      <code>{n}</code>
                    </th>
                    <td>
                      <span className="cat-swatch" style={{ background: `var(--${n})` }} aria-hidden="true" data-a11y-decorative />
                    </td>
                    <td>
                      <code>{v}</code>
                      {ref ? <span className="cat-dim"> via {raw}</span> : null}
                    </td>
                    <td>
                      {rb.toFixed(1)}:1 <span className="cat-dim">{grade(rb)}</span>
                    </td>
                    <td>
                      {rs.toFixed(1)}:1 <span className="cat-dim">{grade(rs)}</span>
                    </td>
                    <td className="cat-usage">{colours.find((c) => c.name === n)!.usage}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          </div>
        </Sub>
      ))}
      <Sub title="Type scale">
        {tokens.type.groups.flatMap((g: { styles: { name: string; fontSize: string; lineHeight: number | string; fontWeight: number; sample: string; usage: string }[] }) =>
          g.styles.map((s) => (
            <Specimen key={s.name} name={`.t-${s.name}`} note={`${s.fontSize} / ${s.lineHeight} / ${s.fontWeight}`} wide>
              <p className={`t-${s.name} cat-type`}>{s.sample}</p>
              <p className="cat-dim">{s.usage}</p>
            </Specimen>
          )),
        )}
      </Sub>
      <Sub title="Spacing">
        {tokens.spacing.tokens.map((s: Tok & { value: string }) => (
          <div key={s.name} className="cat-space">
            <code>{s.name}</code>
            <span className="cat-space-bar" style={{ width: `var(--${s.name})` }} aria-hidden="true" data-a11y-decorative />
            <span className="cat-dim">{s.value}</span>
          </div>
        ))}
      </Sub>
      <Sub title="Radius">
        {tokens.radius.tokens.map((r: Tok & { value: string }) => (
          <div key={r.name} className="cat-radius">
            <span className="cat-radius-box" style={{ borderRadius: `var(--${r.name})` }} aria-hidden="true" data-a11y-decorative />
            <code>{r.name}</code> <span className="cat-dim">{r.value}</span>
          </div>
        ))}
      </Sub>
      <Sub title="Shadow and glow">
        {tokens.shadow.tokens.map((s: Tok) => (
          <div key={s.name} className="cat-shadow">
            <span className="cat-shadow-box" style={{ boxShadow: s.name.startsWith('glow') ? `var(--shadow-edge), var(--${s.name})` : `var(--${s.name})` }} aria-hidden="true" data-a11y-decorative />
            <code>{s.name}</code>
          </div>
        ))}
      </Sub>
      <Sub title="Icons">
        {iconNames.map((n) => (
          <div key={n} className="cat-icon">
            <Icon name={n} size={24} />
            <code>{n}</code>
          </div>
        ))}
      </Sub>
    </Group>
  );
}

// ---------- Brand ----------
function Brand() {
  return (
    <Group id="brand" title="Brand" intro="The name, the mark and the signal: gold bars.">
      <Sub title="Wordmark and monogram">
        <Specimen name="Wordmark" note="gold square, Regular">
          <Wordmark name="Adrian Chojnicki" href={noop} />
        </Specimen>
        <Specimen name="Monogram" note="gold-tile, gold rim, gold-text">
          <Monogram />
        </Specimen>
        <Specimen name="Monogram as an avatar" note="named when it stands alone">
          <Monogram label="Adrian Chojnicki" style={{ width: 96, height: 96, fontSize: 36 } as CSSProperties} />
        </Specimen>
      </Sub>
      <Sub title="Signal bars">
        <Specimen name="Home hero bars" note="all gold" wide>
          <div className="cat-hero-frame">
            <Hero eyebrow="Adrian Chojnicki · Private AI · Sound" title="Find the signal in the noise." lede="Bars are decorative." />
          </div>
        </Specimen>
        <Specimen name="Section hero bars, me" note="section colour" wide>
          <div className="cat-hero-frame">
            <SectionHero section="me" title="About me">
              The bars follow the section colour.
            </SectionHero>
          </div>
        </Specimen>
        <Specimen name="Section hero bars, tech" note="blue" wide>
          <div className="cat-hero-frame">
            <SectionHero section="tech" title="Tech and demos">
              Blue bars, unchanged.
            </SectionHero>
          </div>
        </Specimen>
      </Sub>
      <Sub title="Sections">
        {SECTION_ORDER.map((s: Section) => (
          <Specimen key={s} name={SECTIONS[s].label} note={`data-section="${s}"`}>
            <div data-section={s} className="cat-section">
              <SectionTileRow section={s} />
              <SectionTile section={s} label={SECTIONS[s].label} />
              <p>
                <a href={noop}>A link in the section colour</a>
              </p>
            </div>
          </Specimen>
        ))}
      </Sub>
    </Group>
  );
}

// ---------- Navigation ----------
function Navigation() {
  const items = [
    { label: 'Blog', href: noop, current: true },
    { label: 'Apps', href: noop },
  ];
  return (
    <Group id="navigation" title="Navigation" intro="Header, footer, contents, sidebar, tags, search and tooltips.">
      <Sub title="Menu">
        <Specimen name="Menu" note="current page underlined" wide>
          <div className="cat-frame">
            <Menu brand="Adrian Chojnicki" items={items} skipLabel="Skip to content" skipTarget="#main" listId="cat-menu" />
          </div>
        </Specimen>
      </Sub>
      <Sub title="CookieConsent">
        <Specimen name="CookieConsent" note="stuck to the bottom of the window" wide>
          <div className="cat-frame">
            <CookieConsent id="cat-consent" open title="Cookies" text="I use Google Analytics to see which posts and apps get opened. It stores cookies only if you accept." acceptLabel="Accept" rejectLabel="Reject" />
          </div>
        </Specimen>
      </Sub>
      <Sub title="Footer">
        <Specimen name="Footer" wide>
          <div className="cat-frame">
            <Footer
              brand="Adrian Chojnicki"
              tagline="Private AI, music and life design."
              columns={[
                { title: 'Blog', links: [{ label: 'All posts', href: noop }, { label: 'RSS', href: noop }] },
                { title: 'Language', links: [{ label: 'English', href: noop }, { label: 'Polski', href: noop, lang: 'pl' }] },
                { title: 'About', links: [{ label: 'GitHub', href: noop }, { label: 'LinkedIn', href: noop }] },
              ]}
              copyright="© 2026 Adrian Chojnicki"
              note="Not financial advice."
            />
          </div>
        </Specimen>
      </Sub>
      <Sub title="Table of contents">
        <Specimen name="TableOfContents" note="current item aria-current">
          <TableOfContents
            id="cat-toc"
            items={[
              { href: noop, label: 'Signal and noise' },
              { href: noop, label: 'Local models', current: true, children: [{ href: noop, label: 'Hardware' }] },
              { href: noop, label: 'Conclusion' },
            ]}
          />
        </Specimen>
      </Sub>
      <Sub title="Sidebar">
        <Specimen name="Sidebar" note="author, sections, call to action">
          <Sidebar label="About the author and site sections">
            <SidebarSection title="Written by">
              <SidebarAuthor name="Adrian Chojnicki" role="Architect · private AI" avatar={<Monogram />} />
              <p>I build private, local AI systems.</p>
              <Button variant="quiet" href={noop}>
                More about me
              </Button>
            </SidebarSection>
            <SidebarSection title="Sections">
              <SidebarSectionLinks
                links={SECTION_ORDER.map((s: Section) => ({ section: s, href: noop, current: s === 'tech' }))}
              />
            </SidebarSection>
          </Sidebar>
        </Specimen>
      </Sub>
      <Sub title="Tags">
        <Specimen name="TagList" note="links">
          <TagList id="cat-tags" label="Topics" tags={[{ label: 'Private AI', href: noop }, { label: 'RAG', href: noop }, { label: 'Sound', href: noop }]} />
        </Specimen>
        <Specimen name="TagFilter" note="pressed and not pressed">
          <TagFilter
            id="cat-filter"
            label="Filter by topic"
            tags={[
              { value: 'all', label: 'All', count: 12, pressed: true },
              { value: 'ai', label: 'Private AI', count: 7 },
              { value: 'sound', label: 'Sound', count: 5 },
            ]}
          />
        </Specimen>
      </Sub>
      <Sub title="Search and tooltip">
        <Specimen name="Search" note="needs JS for live results; the form works without" wide>
          <Search id="cat-search" suggestions={['private rag', 'local models']} />
        </Specimen>
        <Specimen name="Tooltip" note="shown on hover and focus">
          <p>
            A plain-text explanation for{' '}
            <Tooltip id="cat-tip" tip="Retrieval-augmented generation: the model reads your documents before it answers.">
              RAG
            </Tooltip>
            .
          </p>
        </Specimen>
        <Specimen name="Button" note="primary, quiet, with and without arrow">
          <div className="cat-row">
            <Button variant="primary" href={noop}>
              Book a consultation
            </Button>
            <Button variant="quiet" href={noop}>
              Read the blog
            </Button>
            <Button variant="quiet" href={noop} arrow={false}>
              No arrow
            </Button>
          </div>
        </Specimen>
      </Sub>
    </Group>
  );
}

// ---------- Content ----------
const swatch = (h: number): ReactNode => <div className="cat-pic" style={{ height: h }} aria-hidden="true" data-a11y-decorative />;
const shot = { src: 'images/shot.webp', alt: 'The start screen of Markdown Editor', width: 1280, height: 800 };
const portrait = { src: 'images/portrait.png', alt: 'Adrian Chojnicki laughing, wearing glasses with orange lenses', width: 960, height: 960 };
const apps = [
  { label: 'Finance', title: 'StatementLens', href: '#statementlens', description: 'Preview MT940 and MT942 bank statements: drop in or paste a file and read the parsed result next to the source.', host: 'mt940.app.chojnicki.pl', image: shot },
  { label: 'Images', title: 'Image Editor', href: '#image-editor', description: 'A simple image editor: drag and drop a picture, resize it and export to PNG or JPEG.', host: 'image-editor.app.chojnicki.pl', image: shot },
  { label: 'Writing', title: 'Markdown Editor', href: '#markdown', description: 'A live Markdown to HTML editor with several styling themes.', host: 'markdown.chojnicki.link', image: shot },
  { label: 'Local AI', title: 'ollama-gui', href: '#ollama', description: 'Browse, pull, run, create, copy and remove local Ollama models from your browser.', host: 'ollama-gui.chojnicki.link' },
  { label: '3D', title: '3D Model Viewer', href: '#viewer', description: 'Drop in a GLB, GLTF, OBJ, FBX, STL, PLY, DAE or 3MF model and inspect it on each axis.', host: 'model-viewer.chojnicki.link', image: shot },
];
const appNav = apps.map((a) => ({ name: a.title, href: a.href, label: a.label }));

function Content() {
  const post = { label: 'Tech · Demo', title: 'Why local models beat the cloud for personal data', href: noop, excerpt: 'A short, concrete look at where your documents go and why that matters.', date: '2026-11-21', dateLabel: '21 Nov 2026', readingTime: '8 min read' };
  return (
    <Group id="content" title="Content" intro="What an article and its listings are made of.">
      <Sub title="Cards">
        <Specimen name="PostCard" note="me, tech, thoughts, creative">
          <div className="cat-stack">
            {SECTION_ORDER.map((s: Section) => (
              <PostCard key={s} {...post} section={s} label={SECTIONS[s].label} headingLevel={3} />
            ))}
          </div>
        </Specimen>
        <Specimen name="LinkCard" note="not a dated post">
          <LinkCard label="Finance" title="StatementLens" href={noop} description="Preview MT940 and MT942 bank statements next to the parsed result." meta="mt940.app.chojnicki.pl" headingLevel={3} />
        </Specimen>
        <Specimen name="CardGrid, PostGrid, LinkGrid" note="auto-fill columns" wide>
          <PostGrid posts={[post, { ...post, href: '#2', section: 'thoughts' as const, label: 'Thoughts' }, { ...post, href: '#3', section: 'creative' as const, label: 'Creative' }].map((p) => ({ ...p, headingLevel: 3 as const }))} />
          <LinkGrid items={[{ label: 'Images', title: 'Image Editor', href: noop, description: 'Resize and export.', meta: 'image-editor.app', headingLevel: 3 }]} />
          <CardGrid>
            <p>Any children</p>
            <p>Each in a list item</p>
          </CardGrid>
        </Specimen>
        <Specimen name="PageSection" note="heading over content" wide>
          <PageSection id="cat-ps" heading="Latest posts" level={3}>
            <p>Content of the section.</p>
          </PageSection>
        </Specimen>
      </Sub>
      <Sub title="Apps showcase">
        <Specimen name="AppCard" note="one link, the name; screenshot in a frame">
          <AppCard label="Writing" title="Markdown Editor" href={noop} description="A live Markdown to HTML editor with several styling themes." host="markdown.chojnicki.link" image={shot} headingLevel={3} />
        </Specimen>
        <Specimen name="AppCard without a screenshot" note="neutral tile">
          <AppCard label="Local AI" title="ollama-gui" href={noop} description="Browse, pull, run, create, copy and remove local Ollama models from your browser." host="ollama-gui.chojnicki.link" headingLevel={3} />
        </Specimen>
        <Specimen name="AppGrid" note="first app as the lead, the rest in equal-height columns" wide>
          <AppGrid apps={apps} />
        </Specimen>
        <Specimen name="AppPager" note="wraps around: the first app has a previous one">
          <AppPager items={appNav} currentHref="#statementlens" navLabel="More apps" previousLabel="Previous app" nextLabel="Next app" />
        </Specimen>
        <Specimen name="AppSwitcher" note="aria-current=page, a bar and a dot as well as colour">
          <AppSwitcher items={appNav} currentHref="#markdown" title="All apps" id="cat-switcher" />
        </Specimen>
        <Specimen name="Intro" note="cut-out portrait on a panel, one sentence" wide>
          <Intro statement="I'm Adrian Chojnicki and I like to create." image={portrait} />
        </Specimen>
      </Sub>
      <Sub title="Typography">
        <Specimen name="Prose and Lede" wide>
          <Prose>
            <Lede>The lede opens the article in a larger, quieter size.</Lede>
            <h2>A second-level heading</h2>
            <p>
              Body text in Inter, <a href={noop}>an underlined link</a>, <code>inline code</code> and a highlighted figure <span className="figure-num">42.7%</span>.
            </p>
            <h3>A third-level heading</h3>
            <ul>
              <li>Short sentences.</li>
              <li>Concrete numbers.</li>
            </ul>
            <blockquote>A pull quote sits under a short gold hairline.</blockquote>
            <blockquote className="sg-quote-long">A long quotation reads as running text beside a gold rule instead of a pull quote, so it never turns into a wall of display type.</blockquote>
            <table>
              <thead>
                <tr>
                  <th scope="col">Setup</th>
                  <th scope="col">Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Local</td>
                  <td>one-off</td>
                </tr>
              </tbody>
            </table>
          </Prose>
        </Specimen>
      </Sub>
      <Sub title="Callout">
        {SECTION_ORDER.slice(0, 2).map((s: Section) => (
          <Specimen key={s} name={`Callout, ${s} section`} note="note, warning, disclaimer" wide>
            <div data-section={s} className="cat-stack">
              <Callout kind="note" title="Note">
                Notes use the section colour and an info icon.
              </Callout>
              <Callout kind="warning" title="Watch out">
                Warnings use gold and a triangle icon.
              </Callout>
              <Callout kind="disclaimer" title="Not financial advice">
                Disclaimers are neutral and carry scales.
              </Callout>
            </div>
          </Specimen>
        ))}
      </Sub>
      <Sub title="Comparison">
        <Specimen name="CompareBars" note="tech section" wide>
          <div data-section="tech">
            <CompareBars
              charts={[
                { title: 'Score (0–100)', max: 100, rows: [{ name: 'model-a', value: '84.4', amount: 84.4 }, { name: 'model-b', value: '78.5', amount: 78.5 }] },
                { title: 'Cost', rows: [{ name: 'model-a', value: '0.71 USD', amount: 0.71 }, { name: 'model-b', value: '1.93 USD', amount: 1.93 }] },
              ]}
            />
          </div>
        </Specimen>
      </Sub>
      <Sub title="Code">
        <Specimen name="CodeBlock" note="me section" wide>
          <CodeBlock
            filename="query.ts"
            language="ts"
            html={'<pre class="astro-code" tabindex="0"><code><span class="line"><span style="color:var(--astro-code-token-keyword)">const</span> <span style="color:var(--astro-code-token-constant)">answer</span> = <span style="color:var(--astro-code-token-keyword)">await</span> <span style="color:var(--astro-code-token-function)">ask</span>(<span style="color:var(--astro-code-token-string)">"What is in my notes?"</span>); <span style="color:var(--astro-code-token-comment)">// local only</span></span></code></pre>'}
          />
        </Specimen>
      </Sub>
      <Sub title="Media">
        <Specimen name="Figure" note="caption and credit">
          <Figure caption="A placeholder picture" credit="Photo: Adrian Chojnicki">
            {swatch(160)}
          </Figure>
        </Specimen>
        <Specimen name="Gallery" note="4:3 grid" wide>
          <Gallery
            label="Experiments"
            section="creative"
            items={[1, 2, 3].map((n) => ({ href: noop, alt: `Experiment ${n}`, caption: `Experiment ${n}`, image: swatch(120) }))}
          />
        </Specimen>
        <Specimen name="Track" note="native audio is the player without JS" wide>
          <div data-section="creative">
            <Track title="Night shift" src="night-shift.mp3" type="audio/mpeg" meta={['124 BPM', 'A minor', 'Ableton']} bars={[12, 28, 18, 36, 22, 30, 14, 26, 34, 16, 24, 20]} duration="3:40" played={4} />
          </div>
        </Specimen>
      </Sub>
      <Sub title="Article">
        <Specimen name="ArticleHeader, Article, ArticleLayout" wide>
          <div className="cat-frame cat-article">
            <ArticleLayout section="tech" toc={<TableOfContents id="cat-art-toc" items={[{ href: noop, label: 'Intro', current: true }, { href: noop, label: 'Setup' }]} />}>
              <Article>
                <ArticleHeader section="tech" title="Private AI you actually own" lede="A short, honest introduction." author="Adrian Chojnicki" date="2026-11-21" dateLabel="21 Nov 2026" readingTime="8 min read" />
                <Prose>
                  <p>Article body in a 68-character column with the table of contents beside it.</p>
                </Prose>
              </Article>
            </ArticleLayout>
          </div>
        </Specimen>
      </Sub>
    </Group>
  );
}

// ---------- Forms ----------
const fieldBox = (el: ReactNode) => <div className="cat-field">{el}</div>;
function Forms() {
  const cardOptions = [
    { value: 'rag', label: 'Private RAG database', description: 'Answers from your own documents' },
    { value: 'model', label: 'Fine-tuned local model', description: 'A model that knows your domain' },
    { value: 'workshop', label: 'Workshop', description: 'One day with your team' },
  ];
  const cards = (id: string, extra?: Partial<Parameters<typeof RadioGroup>[0]>) => (
    <RadioGroup id={id} name={id} legend="What do you need?" variant="cards" defaultValue="rag" options={cardOptions} {...extra} />
  );
  return (
    <Group id="forms" title="Forms" intro="Gold labels, sunken wells with a muted gold border, a state set for every control. Hover and focus are forced so they can be seen at rest.">
      <Sub title="Text input, every state">
        <Specimen name="Default" note="placeholder in ink-muted">
          {fieldBox(<TextInput id="f-default" label="Name" required placeholder="Maria Kowalska" />)}
        </Specimen>
        <Specimen name="Hover" note="border turns gold">
          {fieldBox(<TextInput id="f-hover" label="Name" data-state="hover" placeholder="Maria Kowalska" />)}
        </Specimen>
        <Specimen name="Focus-visible" note="focus ring, gold border">
          {fieldBox(<TextInput id="f-focus" label="Name" data-state="focus" placeholder="Maria Kowalska" />)}
        </Specimen>
        <Specimen name="Filled" note="value in ink">
          {fieldBox(<TextInput id="f-filled" label="Name" required defaultValue="Maria Kowalska" />)}
        </Specimen>
        <Specimen name="Read-only" note="neutral border, surface fill">
          {fieldBox(<TextInput id="f-ro" label="Reference" readOnly defaultValue="CF-2026-0142" hint="Assigned for you." />)}
        </Specimen>
        <Specimen name="Disabled" note="dashed border, muted text">
          {fieldBox(<TextInput id="f-dis" label="Company" disabled defaultValue="Not available" />)}
        </Specimen>
        <Specimen name="Invalid" note="2px danger border, icon and message">
          {fieldBox(<TextInput id="f-inv" label="Email" type="email" required defaultValue="maria@" error="Enter a full email address, like name@company.com." />)}
        </Specimen>
        <Specimen name="Optional" note="(optional) beside the label">
          {fieldBox(<TextInput id="f-opt" label="Phone" optionalLabel="(optional)" hint="Only for a call back." />)}
        </Specimen>
      </Sub>
      <Sub title="Icon, suffix, select, textarea">
        <Specimen name="Leading icon" note="decorative, gold">
          {fieldBox(<TextInput id="f-icon" label="Name" icon="user" required defaultValue="Maria Kowalska" />)}
        </Specimen>
        <Specimen name="Leading icon, email">
          {fieldBox(<TextInput id="f-mail" label="Work email" icon="mail" type="email" required placeholder="name@company.com" />)}
        </Specimen>
        <Specimen name="Suffix" note="mono, decorative">
          {fieldBox(<TextInput id="f-suf" label="Number of documents" defaultValue="18,000" inputMode="numeric" suffix="approx." />)}
        </Specimen>
        <Specimen name="Suffix that is a unit" note="announced with the field">
          {fieldBox(<TextInput id="f-unit" label="Budget" defaultValue="8,000" inputMode="numeric" suffix="EUR" suffixDescribes />)}
        </Specimen>
        <Specimen name="Select" note="gold chevron">
          {fieldBox(<Select id="f-sel" label="Budget" options={['5,000–10,000 EUR', '10,000–25,000 EUR']} />)}
        </Specimen>
        <Specimen name="Select, hover and focus">
          <div className="cat-stack">
            <Raw html={force(html(fieldBox(<Select id="f-sel-h" label="Hover" options={['5,000–10,000 EUR']} />)), '<select', 'hover')} />
            <Raw html={force(html(fieldBox(<Select id="f-sel-f" label="Focus" options={['5,000–10,000 EUR']} />)), '<select', 'focus')} />
          </div>
        </Specimen>
        <Specimen name="Select with icon, disabled">
          {fieldBox(<Select id="f-sel-d" label="Budget" icon="mail" disabled options={['Not available']} />)}
        </Specimen>
        <Specimen name="Textarea" note="same well and border">
          {fieldBox(<Textarea id="f-ta" label="Your message" required hint="What data do you have?" placeholder="Tell me about your documents" />)}
        </Specimen>
        <Specimen name="Textarea, invalid">
          {fieldBox(<Textarea id="f-ta-i" label="Your message" required error="Your message is required." />)}
        </Specimen>
      </Sub>
      <Sub title="Checkbox and radio">
        <Specimen name="Checkbox" note="unchecked, checked, disabled, invalid">
          <div className="cat-stack">
            {fieldBox(<Checkbox id="c1" label="Send me the newsletter" />)}
            {fieldBox(<Checkbox id="c2" label="I agree to the privacy policy" defaultChecked required />)}
            {fieldBox(<Checkbox id="c3" label="Not available" disabled />)}
            {fieldBox(<Checkbox id="c4" label="I agree to the privacy policy" required error="Tick the box to continue." />)}
          </div>
        </Specimen>
        <Specimen name="RadioGroup, list" note="checked, unchecked, disabled">
          {fieldBox(<RadioGroup id="r1" name="size" legend="Company size" required defaultValue="small" options={[{ value: 'solo', label: 'Just me' }, { value: 'small', label: '2–50 people' }, { value: 'big', label: 'More', disabled: true }]} />)}
        </Specimen>
        <Specimen name="RadioGroup, list, invalid">
          {fieldBox(<RadioGroup id="r2" name="size2" legend="Company size" required error="Choose one." options={[{ value: 'solo', label: 'Just me' }, { value: 'small', label: '2–50 people' }]} />)}
        </Specimen>
      </Sub>
      <Sub title="Choice cards">
        <Specimen name="RadioGroup, cards" note="selected: tinted fill, 2px gold border, filled dot, gold title" wide>
          {cards('cc1')}
        </Specimen>
        <Specimen name="Hover on an unselected card; focus on the selected one" wide>
          <Raw html={cardStates(html(cards('cc2')))} />
        </Specimen>
        <Specimen name="Cards, disabled option and error" wide>
          {cards('cc3', { error: 'Choose what you need.', defaultValue: undefined, options: cardOptions.map((o, i) => (i === 2 ? { ...o, disabled: true } : o)) })}
        </Specimen>
        <Specimen name="Cards, narrow" note="one column below 640px" wide>
          <div className="cat-narrow">{cards('cc4')}</div>
        </Specimen>
      </Sub>
      <Sub title="Form section and whole forms">
        <Specimen name="FormSection" note="numbered, hairline above, two-column grid" wide>
          <FormSection id="fs1" number="01" heading="About you" level={3}>
            <TextInput id="fs1-name" label="Name" icon="user" required placeholder="Maria Kowalska" />
            <TextInput id="fs1-mail" label="Work email" icon="mail" type="email" required placeholder="name@company.com" />
          </FormSection>
        </Specimen>
        <Specimen name="ContactForm" note="About you, What do you need?, Details" wide>
          <ContactForm
            action={noop}
            ajax={false}
            eyebrow="Contact"
            heading="Tell me about your project"
            intro="Three short parts, about four minutes. I reply within two working days."
            topics={cardOptions}
            messageHint="What data do you have?"
            emailHref="mailto:hello@example.com"
            privacy={
              <>
                I store your message only to reply. <a href={noop}>Privacy policy</a>.
              </>
            }
            labels={{ email: 'Work email' }}
          />
        </Specimen>
        <Specimen name="ContactForm, topics as a select" wide>
          <ContactForm id="contact-s" action={noop} ajax={false} heading="Contact" topics={['Private RAG database', 'Workshop']} topicStyle="select" />
        </Specimen>
        <Specimen name="Newsletter" wide>
          <Newsletter action={noop} ajax={false} eyebrow="Newsletter" heading="One email a month" placeholder="name@company.com">
            What I built, what broke, how to unsubscribe in one click.
          </Newsletter>
        </Specimen>
      </Sub>
    </Group>
  );
}

// ---------- Feedback ----------
function Feedback() {
  return (
    <Group id="feedback" title="Feedback" intro="Messages that tell people what happened. Icon plus text, never colour alone.">
      <Sub title="Messages">
        <Specimen name="FieldError" note="danger, icon">
          <FieldError>Enter a full email address, like name@company.com.</FieldError>
        </Specimen>
        <Specimen name="SuccessMessage" note="green-text, check icon">
          <SuccessMessage>Thank you. Your message was sent.</SuccessMessage>
        </Specimen>
        <Specimen name="FieldHint">
          <FieldHint>A helper sentence under a label.</FieldHint>
        </Specimen>
        <Specimen name="Field with a hint and an error">
          {fieldBox(
            <Field id="fb" label="Email" hint="We reply from this address." error="Enter a full email address.">
              <input className="sg-input" id="fb" aria-invalid="true" aria-describedby="fb-hint fb-err" defaultValue="maria@" />
            </Field>,
          )}
        </Specimen>
      </Sub>
    </Group>
  );
}

// ---------- page ----------
const css = `
.cat-header { position: sticky; top: 0; z-index: 10; background: var(--bg); border-bottom: 1px solid var(--gold); padding: var(--space-3) var(--space-6); display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-6); align-items: center; }
.cat-header h1 { font: 400 18px/1.3 var(--font-display); margin: 0; color: var(--ink); }
.cat-header nav { display: flex; flex-wrap: wrap; gap: var(--space-1) var(--space-4); margin-inline-start: auto; }
.cat-header a { color: var(--ink); text-underline-offset: 3px; min-height: 24px; display: inline-flex; align-items: center; }
.cat-header a:focus-visible, .cat-main a:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
.cat-main { max-width: 1180px; margin: 0 auto; padding: var(--space-8) var(--space-6) var(--space-16); }
.cat-group { padding-block: var(--space-8); border-top: 1px solid var(--line); }
.cat-group:first-child { border-top: 0; }
.cat-group > h2 { color: var(--ink); margin: 0 0 var(--space-2); }
.cat-intro { font: 400 17px/1.6 var(--font-sans); color: var(--ink-muted); max-width: 70ch; margin: 0 0 var(--space-8); }
.cat-sub { margin-bottom: var(--space-12); }
.cat-sub-title { font: 500 12px/1.4 var(--font-mono); letter-spacing: .14em; text-transform: uppercase; color: var(--gold-text); margin: 0 0 var(--space-4); }
.cat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: var(--space-6); align-items: start; }
.cat-specimen { margin: 0; min-width: 0; }
.cat-wide { grid-column: 1 / -1; }
.cat-cap { display: flex; flex-wrap: wrap; gap: var(--space-1) var(--space-3); align-items: baseline; margin-bottom: var(--space-2); font: 400 13px/1.4 var(--font-mono); color: var(--ink-muted); }
.cat-cap strong { font-weight: 500; color: var(--ink); }
.cat-stage:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
.cat-stage { background: var(--bg); border: 1px dashed var(--line); border-radius: var(--radius-lg); padding: var(--space-6); min-width: 0; overflow-x: auto; }
.cat-frame { margin: calc(var(--space-6) * -1); }
.cat-frame .sg-header { position: static; }
.cat-hero-frame { margin: calc(var(--space-6) * -1); min-height: 220px; position: relative; }
.cat-hero-frame .sg-hero { --page-gutter: var(--space-6); padding-inline: var(--space-6); }
.cat-hero-frame .sg-hero-bars { right: var(--space-6); }
.cat-stage .sg-page, .cat-stage .sg-article-layout, .cat-stage .sg-header, .cat-stage .sg-footer { padding-inline: var(--space-6); }
.cat-stack { display: grid; gap: var(--space-6); }
.cat-stack > * { margin-bottom: 0; }
.cat-row { display: flex; flex-wrap: wrap; gap: var(--space-4) var(--space-8); align-items: center; }
.cat-field { max-width: 420px; }
.cat-field .sg-field { margin-bottom: 0; }
.cat-narrow { max-width: 320px; }
.cat-raw { display: contents; }
.cat-stage > * + * { margin-top: var(--space-6); }
.cat-scroll { overflow-x: auto; }
.cat-scroll:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
.cat-table { border-collapse: collapse; width: 100%; font: 400 14px/1.5 var(--font-sans); color: var(--ink); }
.cat-table th, .cat-table td { text-align: start; padding: var(--space-2) var(--space-3); border-bottom: 1px solid var(--line); vertical-align: middle; }
.cat-table thead th { font: 500 12px/1.4 var(--font-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--ink-muted); }
.cat-table code, .cat-space code, .cat-radius code, .cat-shadow code, .cat-icon code { font: 400 13px/1.4 var(--font-mono); }
.cat-usage { color: var(--ink-muted); max-width: 52ch; }
.cat-dim { color: var(--ink-muted); font: 400 13px/1.4 var(--font-mono); }
.cat-swatch { display: block; width: 56px; height: 24px; border-radius: var(--radius-sm); border: 1px solid var(--line-strong); }
.cat-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.cat-type { margin: 0; color: var(--ink); }
.cat-space { display: grid; grid-template-columns: 90px 1fr auto; gap: var(--space-3); align-items: center; }
.cat-space-bar { display: block; height: 12px; background: var(--gold); border-radius: 1px; }
.cat-radius, .cat-shadow, .cat-icon { display: flex; align-items: center; gap: var(--space-3); }
.cat-radius-box, .cat-shadow-box { display: block; width: 72px; height: 48px; background: var(--surface); border: 1px solid var(--gold-line); flex: none; }
.cat-shadow-box { border: 0; }
.cat-icon { color: var(--gold-text); }
.cat-icon code { color: var(--ink-muted); }
.cat-section { display: grid; gap: var(--space-3); }
.cat-pic { background: var(--accent-tile); border: 1px solid var(--accent-fill); border-radius: var(--radius-md); }
`;

function Page() {
  return (
    <html lang="en" data-section="me">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{`chojnicki-design-system catalogue`}</title>
        <link rel="stylesheet" href="styles/index.css" />
        <style dangerouslySetInnerHTML={{ __html: fontCss + css }} />
      </head>
      <body>
        <header className="cat-header">
          <h1>chojnicki-design-system, catalogue</h1>
          <nav aria-label="Catalogue">
            <a href="#foundations">Foundations</a>
            <a href="#brand">Brand</a>
            <a href="#navigation">Navigation</a>
            <a href="#content">Content</a>
            <a href="#forms">Forms</a>
            <a href="#feedback">Feedback</a>
          </nav>
        </header>
        <main className="cat-main" id="main">
          <Foundations />
          <Brand />
          <Navigation />
          <Content />
          <Forms />
          <Feedback />
        </main>
      </body>
    </html>
  );
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

/** Brand fonts, if the site has been built: the build's @font-face rules use hashed family names, so read them from dist/
 *  and re-declare the same files under the names the tokens use. Without a build the catalogue uses the system fallbacks. */
function brandFonts(): string {
  const dist = new URL('../../dist/', root);
  let page: string;
  try {
    page = readFileSync(new URL('index.html', dist), 'utf8');
  } catch {
    console.warn('catalogue: dist/ not found, using system fonts (run `make build` first for the brand fonts)');
    return '';
  }
  mkdirSync(new URL('fonts/', out), { recursive: true });
  const rules: string[] = [];
  for (const match of page.matchAll(/@font-face\{([^}]*)\}/g)) {
    const body = match[1] ?? '';
    const file = /url\("?\/_astro\/fonts\/([\w-]+\.woff2)/.exec(body)?.[1];
    const family = /font-family:\s*"?(Inter|Plus Jakarta Sans|JetBrains Mono)-/.exec(body)?.[1];
    if (!file || !family) continue;
    const weight = /font-weight:\s*([^;]+)/.exec(body)?.[1] ?? '400';
    const style = /font-style:\s*([^;]+)/.exec(body)?.[1] ?? 'normal';
    const range = /unicode-range:\s*([^;]+)/.exec(body)?.[1];
    cpSync(new URL(`_astro/fonts/${file}`, dist), new URL(`fonts/${file}`, out));
    rules.push(`@font-face { font-family: "${family}"; src: url("fonts/${file}") format("woff2"); font-weight: ${weight}; font-style: ${style}; font-display: swap;${range ? ` unicode-range: ${range};` : ''} }`);
  }
  return rules.join('\n');
}
const fontCss = brandFonts();
mkdirSync(new URL('images/', out), { recursive: true });
cpSync(new URL('../../src/content/apps/en/markdown-editor/cover.webp', root), new URL('images/shot.webp', out));
cpSync(new URL('../../src/assets/adrian-chojnicki.png', root), new URL('images/portrait.png', out));
cpSync(new URL('src/styles/', root), new URL('styles/', out), { recursive: true });
cpSync(new URL('src/components/', root), new URL('components/', out), { recursive: true, filter: (p) => statSync(p).isDirectory() || p.endsWith('.css') });
writeFileSync(new URL('index.html', out), '<!doctype html>' + renderToStaticMarkup(<Page />));
console.log(`catalogue: ${out.pathname}index.html`);
