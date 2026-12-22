import { renderMermaidSVG } from 'beautiful-mermaid';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function transformChildren(node) {
  if (!node || !Array.isArray(node.children)) return;
  for (let i = 0; i < node.children.length; i += 1) {
    const child = node.children[i];
    if (child && child.type === 'code' && String(child.lang || '').toLowerCase() === 'mermaid') {
      const source = String(child.value || '').trim();
      try {
        const rawSvg = renderMermaidSVG(source, {
          bg: 'var(--bg-code)',
          fg: 'var(--text-primary)',
          line: 'var(--border-hard)',
          accent: 'var(--link)',
          surface: 'var(--bg-surface)',
          border: 'var(--border-hard)',
          muted: 'var(--text-muted)',
          font: 'IBM Plex Mono',
        });
        // Remove qualquer @import externo (zero CDNs — fontes já auto-hospedadas no site)
        const svg = rawSvg.replace(/@import\s+url\([^)]+\)\s*;?\s*/gi, '');
        node.children[i] = {
          type: 'html',
          value: `<figure class="mermaid-diagram" role="img" aria-label="Diagrama Mermaid">\n${svg}\n</figure>`,
        };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'erro ao renderizar diagrama';
        node.children[i] = {
          type: 'html',
          value: `<figure class="mermaid-diagram mermaid-error"><figcaption>Não foi possível renderizar o diagrama Mermaid (${escapeHtml(msg)}).</figcaption><pre><code>${escapeHtml(source)}</code></pre></figure>`,
        };
      }
    } else {
      transformChildren(child);
    }
  }
}

/**
 * Plugin remark para converter blocos ```mermaid em SVG estático no build,
 * sem Playwright e sem JavaScript no navegador.
 */
export default function remarkMermaidStatic() {
  return (tree) => {
    transformChildren(tree);
  };
}
