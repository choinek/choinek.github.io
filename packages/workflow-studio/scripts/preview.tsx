// Renders every component to static HTML in preview-out/ (no client JS), as a visual check.
// Run: make preview, then open design-system/preview-out/index.html
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ArticleHeader, AuthorBox, Button, Canvas, Edge, ElementCard, Figure, Footer, Menu, OrchestratorHub,
  Prose, RunStatus, RunStep, SegmentedControl, SocialBox, SocialLinks, TableOfContents, WorkflowNode,
} from '../src/index.js';

const social = [
  { network: 'github', href: 'https://github.com/choinek' },
  { network: 'linkedin', href: 'https://www.linkedin.com/' },
  { network: 'rss', href: '/feed.xml', external: false },
] as const;

const studio = (
  <>
    <h2 className="heading ws-row">Studio set</h2>
    <div className="ws-row">
      <RunStatus done={3} total={5} label="Running" sub="cycle 2" />
      <Button variant="primary" icon="pause">Pause</Button>
      <Button icon="step-forward">Step</Button>
      <Button variant="ghost" icon="rotate-ccw" aria-label="Reset" />
      <SegmentedControl aria-label="Speed" mono value="1x" options={[{ value: '1x', label: '1x' }, { value: '2x', label: '2x' }]} />
    </div>
    <div className="ws-col" style={{ maxWidth: 280 }}>
      <ElementCard icon="bot" title="AI agent" description="Runs a model on the input" />
      <ElementCard icon="shield-check" title="Approval" description="Waits for a human decision" />
    </div>
    <Canvas style={{ position: 'relative', height: 360 }}>
      <Edge from={[200, 60]} to={[320, 160]} state="done" axis="x" style={{ position: 'absolute', left: 0, top: 0 }} />
      <Edge from={[200, 260]} to={[320, 180]} state="active" label="POST /leads" style={{ position: 'absolute', left: 0, top: 0 }} />
      <WorkflowNode icon="zap" title="New lead" kind="Trigger" detail="POST /leads" state="done" style={{ position: 'absolute', left: 24, top: 24, width: 176 }} />
      <WorkflowNode icon="plug" title="Enrich profile" kind="API call" detail="GET /people" state="running" progress={0.4} style={{ position: 'absolute', left: 24, top: 220, width: 176 }} />
      <OrchestratorHub size={200} done={2} total={4} segments={[{ icon: 'zap', state: 'done' }, { icon: 'plug', state: 'running' }, { icon: 'database' }, { icon: 'bell-ring' }]} style={{ position: 'absolute', left: 330, top: 70 }} />
    </Canvas>
    <div className="ws-col" style={{ maxWidth: 320 }}>
      <RunStep index={1} state="done">New lead</RunStep>
      <RunStep index={2} kind="request" state="running">Enrich profile</RunStep>
      <RunStep index={3}>Score lead</RunStep>
    </div>
  </>
);

const article = (
  <>
    <Menu brand="choinek" href="/" items={[{ label: 'Blog', href: '/blog/', current: true }, { label: 'About', href: '/about/' }]} />
    <div style={{ display: 'flex', gap: 48, padding: 32 }}>
      <main style={{ maxWidth: 680 }}>
        <ArticleHeader kicker="Engineering" title="What's above ego" lead="A short lead sentence." author="Adrian Chojnicki" date="14 Jan 2026" readTime="6 min read" />
        <Prose>
          <h2 id="why">Why it matters</h2>
          <p>Body text with <a href="/x/">an underlined link</a>, <strong>bold</strong> and <code>inline code</code>.</p>
          <ul><li>One</li><li>Two</li></ul>
          <blockquote><p>A quote.</p></blockquote>
          <Figure caption="A figure caption." placeholder="Diagram" />
          <SocialBox network="github" title="choinek" handle="@choinek" href="https://github.com/choinek">An embedded post.</SocialBox>
        </Prose>
        <AuthorBox name="Adrian Chojnicki" role="Engineer" links={[...social]}>Short bio.</AuthorBox>
        <SocialLinks title="Share" items={[...social]} />
      </main>
      <aside><TableOfContents items={[{ label: 'Why it matters', href: '#why', current: true }, { label: 'Details', href: '#d', level: 3 }]} /></aside>
    </div>
    <Footer brand="choinek" tagline="Notes on software." columns={[{ title: 'Site', links: [{ label: 'Blog', href: '/blog/' }] }]} note="© 2026" social={[...social]} />
  </>
);

function page(title: string, body: ReactElement) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>
<link rel="stylesheet" href="styles/index.css"><link rel="stylesheet" href="styles/base.css"></head><body>${renderToStaticMarkup(body)}</body></html>`;
}

rmSync('preview-out', { recursive: true, force: true });
mkdirSync('preview-out');
cpSync('src', 'preview-out', { recursive: true, filter: (p) => !/\.(tsx?|json)$/.test(p) });
writeFileSync('preview-out/index.html', page('Studio preview', studio));
writeFileSync('preview-out/article.html', page('Article preview', article));
console.log('Wrote preview-out/index.html and preview-out/article.html');
