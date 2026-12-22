import { renderMermaidSVG } from 'beautiful-mermaid';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function pixelateMermaidSvg(rawSvg) {
  // Remove qualquer @import externo (zero CDNs — fontes auto-hospedadas no site)
  let svg = rawSvg.replace(/@import\s+url\([^)]+\)\s*;?\s*/gi, '');

  // Pontas de seta mais robustas (estilo HUD 16-bit)
  svg = svg
    .replace(
      /<marker id="arrowhead"[^>]*>\s*<polygon points="[^"]*"/,
      '<marker id="arrowhead" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">\n    <polygon points="0 0, 10 3.5, 0 7"'
    )
    .replace(
      /<marker id="arrowhead-start"[^>]*>\s*<polygon points="[^"]*"/,
      '<marker id="arrowhead-start" markerWidth="10" markerHeight="7" refX="2" refY="3.5" orient="auto-start-reverse">\n    <polygon points="10 0, 0 3.5, 10 7"'
    );

  // Arestas mais grossas e nítidas (crispEdges) — preserva fechamento /> se self-closing
  svg = svg.replace(/<polyline class="edge"([^>]*?)(\s*\/?)>/g, (_m, attrs, close) => {
    const updated = attrs.replace(/stroke-width="[^"]*"/, 'stroke-width="2.5"');
    const end = close.includes('/') ? ' />' : '>';
    return `<polyline class="edge"${updated} shape-rendering="crispEdges"${end}`;
  });

  // Marca primeiro e último nó como endpoint (borda destaque) e adiciona sombra dura pixel (+4px)
  const nodeMatches = [...svg.matchAll(/<g class="node"[^>]*>[\s\S]*?<\/g>/g)];
  const totalNodes = nodeMatches.length;
  let nodeIdx = 0;

  svg = svg.replace(/<g class="node"([^>]*)>([\s\S]*?)<\/g>/g, (_m, attrs, inner) => {
    const isEndpoint = totalNodes >= 2 && (nodeIdx === 0 || nodeIdx === totalNodes - 1);
    nodeIdx += 1;
    const roleAttr = isEndpoint ? ' data-node-role="endpoint"' : '';

    const updatedInner = inner.replace(
      /<rect\s+([^>]*?)x="([^"]+)"\s+y="([^"]+)"\s+width="([^"]+)"\s+height="([^"]+)"([^>]*?)\/>/,
      (_rm, pre, x, y, w, h, post) => {
        const sx = (parseFloat(x) + 4).toFixed(2);
        const sy = (parseFloat(y) + 4).toFixed(2);
        const updatedPost = post.replace(/stroke-width="[^"]*"/, 'stroke-width="2.5"');
        return `<rect class="px-node-shadow" x="${sx}" y="${sy}" width="${w}" height="${h}" rx="0" ry="0" shape-rendering="crispEdges" />\n  <rect ${pre}x="${x}" y="${y}" width="${w}" height="${h}"${updatedPost} shape-rendering="crispEdges" />`;
      }
    );

    return `<g class="node"${attrs}${roleAttr}>${updatedInner}</g>`;
  });

  // Texto mais nítido na fonte Pixelify Sans
  svg = svg.replace(/font-size="13"\s+font-weight="500"/g, 'font-size="15" font-weight="400"');

  return svg;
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
          line: 'var(--mermaid-edge)',
          accent: 'var(--mermaid-arrow)',
          surface: 'var(--mermaid-node-bg)',
          border: 'var(--mermaid-node-border)',
          muted: 'var(--text-muted)',
          font: 'Pixelify Sans',
          padding: 28,
          nodeSpacing: 36,
        });
        const svg = pixelateMermaidSvg(rawSvg);
        node.children[i] = {
          type: 'html',
          value: `<figure class="mermaid-diagram" data-diagram="FLUXO // MERMAID" role="img" aria-label="Diagrama Mermaid">\n${svg}\n</figure>`,
        };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'erro ao renderizar diagrama';
        node.children[i] = {
          type: 'html',
          value: `<figure class="mermaid-diagram mermaid-error" data-diagram="FLUXO // ERRO"><figcaption>Não foi possível renderizar o diagrama Mermaid (${escapeHtml(msg)}).</figcaption><pre><code>${escapeHtml(source)}</code></pre></figure>`,
        };
      }
    } else {
      transformChildren(child);
    }
  }
}

/**
 * Plugin remark para converter blocos ```mermaid em SVG estático Pixel Art 16-bit
 * no build, sem Playwright e sem JavaScript no navegador.
 */
export default function remarkMermaidStatic() {
  return (tree) => {
    transformChildren(tree);
  };
}
