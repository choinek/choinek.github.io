// Loads the original Workflow Studio UMD bundle (a frozen copy of the design export) in Node so tests can
// compare the TSX components' markup against it.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const bundlePath = fileURLToPath(new URL('./fixtures/original-bundle.js', import.meta.url));

type AnyComponent = (props: any) => React.ReactNode;
let cached: Record<string, AnyComponent> | undefined;

export function legacy(): Record<string, AnyComponent> {
  if (!cached) {
    const window: { React: typeof React; WorkflowStudio?: Record<string, AnyComponent> } = { React };
    vm.runInNewContext(readFileSync(bundlePath, 'utf8'), { window, Object, Math, String });
    cached = window.WorkflowStudio!;
  }
  return cached;
}

/** Static HTML of a legacy component, e.g. renderLegacy('Button', { variant: 'primary', children: 'Run' }). */
export function renderLegacy(name: string, props: Record<string, unknown> = {}): string {
  const C = legacy()[name];
  if (!C) throw new Error(`No legacy component ${name}`);
  return renderToStaticMarkup(React.createElement(C, props));
}

export function render(el: React.ReactElement): string {
  return renderToStaticMarkup(el);
}
