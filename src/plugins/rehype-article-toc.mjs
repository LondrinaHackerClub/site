/**
 * Plugin rehype para gerar e inserir o índice automático (<nav class="article-toc">)
 * logo APÓS o resumo/introdução inicial do artigo (imediatamente antes do primeiro
 * <h2> que não seja "Resumo" nem "Notas de rodapé").
 *
 * Dessa forma, o leitor vê primeiro o resumo/introdução para decidir se quer ler o
 * artigo, e esse trecho introdutório nunca aparece listado no índice.
 */

const SKIP_HEADING_IDS = new Set(['footnote-label']);
const RESUMO_RE = /^resumo$/i;

function extractText(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value || '';
  if (node.type !== 'element') return '';

  const cls = node.properties?.className;
  const classList = Array.isArray(cls)
    ? cls
    : typeof cls === 'string'
      ? cls.split(/\s+/)
      : [];
  if (classList.includes('heading-anchor')) return '';

  return (node.children || []).map(extractText).join('');
}

function getHeadingId(node) {
  const raw = node?.properties?.id;
  return typeof raw === 'string' ? raw.trim() : '';
}

function buildIndiceIconHast() {
  return {
    type: 'element',
    tagName: 'svg',
    properties: {
      width: 16,
      height: 16,
      viewBox: '0 0 16 16',
      shapeRendering: 'crispEdges',
      ariaHidden: 'true',
      focusable: 'false',
      className: ['icon-16'],
    },
    children: [
      { type: 'element', tagName: 'rect', properties: { x: 1, y: 2, width: 2, height: 2, fill: 'var(--icon-accent-amber)' }, children: [] },
      { type: 'element', tagName: 'rect', properties: { x: 5, y: 2, width: 10, height: 2, fill: 'var(--icon-ink)' }, children: [] },
      { type: 'element', tagName: 'rect', properties: { x: 4, y: 7, width: 2, height: 2, fill: 'var(--icon-accent-amber)' }, children: [] },
      { type: 'element', tagName: 'rect', properties: { x: 8, y: 7, width: 7, height: 2, fill: 'var(--icon-ink)' }, children: [] },
      { type: 'element', tagName: 'rect', properties: { x: 1, y: 12, width: 2, height: 2, fill: 'var(--icon-accent-amber)' }, children: [] },
      { type: 'element', tagName: 'rect', properties: { x: 5, y: 12, width: 10, height: 2, fill: 'var(--icon-ink)' }, children: [] },
    ],
  };
}

function buildTocNode(tocTree, totalCount) {
  const listItems = tocTree.map((item) => {
    const children = [
      {
        type: 'element',
        tagName: 'a',
        properties: { href: `#${item.slug}` },
        children: [{ type: 'text', value: item.text }],
      },
    ];

    if (item.children.length > 0) {
      children.push({
        type: 'element',
        tagName: 'ol',
        properties: { className: ['article-toc-sublist'] },
        children: item.children.map((sub) => ({
          type: 'element',
          tagName: 'li',
          properties: {},
          children: [
            {
              type: 'element',
              tagName: 'a',
              properties: { href: `#${sub.slug}` },
              children: [{ type: 'text', value: sub.text }],
            },
          ],
        })),
      });
    }

    return {
      type: 'element',
      tagName: 'li',
      properties: {},
      children,
    };
  });

  return {
    type: 'element',
    tagName: 'nav',
    properties: {
      className: ['article-toc'],
      ariaLabelledby: 'article-toc-title',
    },
    children: [
      {
        type: 'element',
        tagName: 'details',
        properties: {
          className: ['article-toc-details'],
          open: true,
        },
        children: [
          {
            type: 'element',
            tagName: 'summary',
            properties: { className: ['article-toc-summary'] },
            children: [
              buildIndiceIconHast(),
              {
                type: 'element',
                tagName: 'span',
                properties: { id: 'article-toc-title' },
                children: [{ type: 'text', value: 'Índice do artigo' }],
              },
              {
                type: 'element',
                tagName: 'span',
                properties: { className: ['article-toc-count'] },
                children: [{ type: 'text', value: `(${totalCount})` }],
              },
            ],
          },
          {
            type: 'element',
            tagName: 'ol',
            properties: { className: ['article-toc-list'] },
            children: listItems,
          },
        ],
      },
    ],
  };
}

export default function rehypeArticleToc() {
  return (tree) => {
    if (!tree || !Array.isArray(tree.children)) return;

    const tocHeadings = [];
    let insertIndex = -1;

    for (let i = 0; i < tree.children.length; i += 1) {
      const node = tree.children[i];
      if (!node || node.type !== 'element') continue;
      if (node.tagName !== 'h2' && node.tagName !== 'h3') continue;

      const id = getHeadingId(node);
      if (!id || SKIP_HEADING_IDS.has(id)) continue;

      const text = extractText(node).replace(/\s*#$/, '').trim();
      if (!text || RESUMO_RE.test(text)) continue;

      const depth = node.tagName === 'h2' ? 2 : 3;
      if (depth === 2 && insertIndex === -1) {
        insertIndex = i;
      }

      tocHeadings.push({ depth, slug: id, text });
    }

    if (tocHeadings.length < 2 || insertIndex === -1) return;

    const tocTree = [];
    for (const item of tocHeadings) {
      if (item.depth === 2 || tocTree.length === 0) {
        tocTree.push({ ...item, children: [] });
      } else {
        tocTree[tocTree.length - 1].children.push({ ...item, children: [] });
      }
    }

    tree.children.splice(insertIndex, 0, buildTocNode(tocTree, tocHeadings.length));
  };
}
