import { defineMdastPlugin } from 'satteri';
import { tie } from './typography';

/** Applies `tie` to the body text of Polish posts. Code is not a text node, so it is never touched. */
export const polishOrphans = defineMdastPlugin({
  name: 'polish-orphans',
  text(node, ctx) {
    if (!ctx.fileURL?.pathname.includes('/content/posts/pl/')) return;
    // Headings are left alone: their text becomes the #anchor, and `text-wrap: balance` sets their lines.
    type Ancestor = ReturnType<typeof ctx.parent> | undefined;
    for (let parent: Ancestor = ctx.parent(node); parent; parent = ctx.parent(parent as Parameters<typeof ctx.parent>[0]) as Ancestor) {
      if ((parent.type as string) === 'heading') return;
    }
    const value = tie(node.value, 'pl');
    if (value !== node.value) ctx.setField(node, 'value', value);
  },
});
