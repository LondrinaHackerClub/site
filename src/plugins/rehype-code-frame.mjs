/**
 * Plugin rehype para:
 * 1. Garantir rolagem por teclado (WCAG 2.2) e aria-label em blocos de código Shiki.
 * 2. Localizar rótulos de alertas GitHub (`[!NOTE]`, `[!TIP]`, etc.) para PT-BR.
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

function visit(node, fn) {
  if (!node || typeof node !== 'object') return;
  fn(node);
  if (Array.isArray(node.children)) {
    for (const child of node.children) visit(child, fn);
  }
}

export default function rehypeCodeFrame() {
  return (tree) => {
    visit(tree, (node) => {
      if (node.type !== 'element') return;

      if (node.tagName === 'pre' && hasClass(node, 'astro-code')) {
        node.properties = node.properties || {};
        if (node.properties.tabIndex === undefined && node.properties.tabindex === undefined) {
          node.properties.tabIndex = 0;
        }
        const lang = node.properties['data-language'] ?? node.properties.dataLanguage;
        if (typeof lang === 'string' && lang.trim()) {
          const cleanLang = lang.trim().toLowerCase();
          node.properties['data-language'] = cleanLang;
          if (!node.properties['aria-label'] && !node.properties.ariaLabel) {
            node.properties['aria-label'] = `Bloco de código em ${cleanLang.toUpperCase()}`;
          }
        }
      }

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
    });
  };
}
