/**
 * Plugin rehype para:
 * 1. Envolver blocos de código Shiki em .code-frame + .code-scroll (barra de título fixa no scroll mobile).
 * 2. Envolver tabelas em .table-wrap rolável por teclado (preserva semântica ARIA de <table>).
 * 3. Garantir tabindex="0" em blocos KaTeX (.katex-display) para rolagem por teclado.
 * 4. Localizar rótulos de alertas GitHub (`[!NOTE]`, `[!TIP]`, etc.) para PT-BR.
 */
const ALERT_TITLES_PT = {
  NOTE: 'Nota',
  TIP: 'Dica',
  IMPORTANT: 'Importante',
  WARNING: 'Aviso',
  CAUTION: 'Cuidado',
};

function hasClass(node, target) {
  const cls = node?.properties?.className;
  if (Array.isArray(cls)) return cls.includes(target);
  if (typeof cls === 'string') return cls.split(/\s+/).includes(target);
  return false;
}

function transformChildren(parent) {
  if (!parent || !Array.isArray(parent.children)) return;

  for (let i = 0; i < parent.children.length; i += 1) {
    const node = parent.children[i];
    if (!node || node.type !== 'element') continue;

    // 1. Blocos de código Shiki -> .code-frame > .code-scroll > pre
    if (node.tagName === 'pre' && hasClass(node, 'astro-code')) {
      node.properties = node.properties || {};
      const langRaw = node.properties['data-language'] ?? node.properties.dataLanguage;
      const cleanLang = typeof langRaw === 'string' && langRaw.trim() ? langRaw.trim().toLowerCase() : '';
      if (cleanLang) {
        node.properties['data-language'] = cleanLang;
      }

      const frameProps = { className: ['code-frame'] };
      if (cleanLang) {
        frameProps['data-language'] = cleanLang;
      }

      const scrollProps = {
        className: ['code-scroll'],
        tabIndex: 0,
        role: 'region',
        'aria-label': cleanLang
          ? `Bloco de código em ${cleanLang.toUpperCase()}`
          : 'Bloco de código',
      };

      parent.children[i] = {
        type: 'element',
        tagName: 'div',
        properties: frameProps,
        children: [
          {
            type: 'element',
            tagName: 'div',
            properties: scrollProps,
            children: [node],
          },
        ],
      };
      continue;
    }

    // 2. Tabelas -> .table-wrap > table
    if (node.tagName === 'table' && !hasClass(parent, 'table-wrap')) {
      parent.children[i] = {
        type: 'element',
        tagName: 'div',
        properties: {
          className: ['table-wrap'],
          tabIndex: 0,
          role: 'region',
          'aria-label': 'Tabela com rolagem horizontal',
        },
        children: [node],
      };
      transformChildren(node);
      continue;
    }

    // 3. Blocos KaTeX -> tabindex="0"
    if (hasClass(node, 'katex-display')) {
      node.properties = node.properties || {};
      if (node.properties.tabIndex === undefined && node.properties.tabindex === undefined) {
        node.properties.tabIndex = 0;
      }
    }

    // 4. Rótulos de alertas GitHub em PT-BR
    if (node.tagName === 'p' && hasClass(node, 'markdown-alert-title') && Array.isArray(node.children)) {
      for (const child of node.children) {
        if (child.type === 'text' && typeof child.value === 'string') {
          const trimmed = child.value.trim().toUpperCase();
          if (ALERT_TITLES_PT[trimmed]) {
            child.value = ALERT_TITLES_PT[trimmed];
          }
        }
      }
    }

    transformChildren(node);
  }
}

export default function rehypeCodeFrame() {
  return (tree) => {
    transformChildren(tree);
  };
}
