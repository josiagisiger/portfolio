import type { Element, ElementContent, Root, RootContent } from 'hast';

const isElement = (node: RootContent | ElementContent, tag?: string): node is Element =>
  node.type === 'element' && (tag === undefined || node.tagName === tag);

/** Opens links to other sites in a new tab. */
export function rehypeExternalLinks() {
  const walk = (nodes: (RootContent | ElementContent)[]) => {
    for (const node of nodes) {
      if (!isElement(node)) continue;
      const href = node.properties.href;
      if (node.tagName === 'a' && typeof href === 'string' && /^https?:\/\//.test(href)) {
        node.properties.target = '_blank';
        node.properties.rel = ['noopener'];
      }
      walk(node.children);
    }
  };
  return (tree: Root) => walk(tree.children);
}

/**
 * Turns every `## Heading` and the content after it into the site's two-column
 * layout: <section class="split"><header><h2/></header><div>…</div></section>.
 */
export function rehypeSections() {
  return (tree: Root) => {
    const children: RootContent[] = [];
    let body: Element | undefined;
    for (const node of tree.children) {
      if (isElement(node, 'h2')) {
        body = { type: 'element', tagName: 'div', properties: {}, children: [] };
        children.push({
          type: 'element',
          tagName: 'section',
          properties: { className: ['split'] },
          children: [{ type: 'element', tagName: 'header', properties: {}, children: [node] }, body],
        });
      } else if (body) {
        body.children.push(node as ElementContent);
      } else {
        children.push(node);
      }
    }
    tree.children = children;
  };
}
