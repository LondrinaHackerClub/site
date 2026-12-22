import { renderMermaidSVG } from 'beautiful-mermaid';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('\r\n', '&#10;').replaceAll('\n', '&#10;').replaceAll('\r', '&#10;');
}

const DIAGRAM_TYPES = [
  { re: /^(flowchart|graph)\b/i, type: 'flowchart', label: 'FLUXO // FLOWCHART', staticCapable: true },
  { re: /^sequenceDiagram\b/i, type: 'sequence', label: 'SEQUÊNCIA // SEQUENCE', staticCapable: true },
  { re: /^stateDiagram(?:-v2)?\b/i, type: 'state', label: 'ESTADOS // STATE', staticCapable: true },
  { re: /^classDiagram\b/i, type: 'class', label: 'CLASSES // CLASS', staticCapable: true },
  { re: /^erDiagram\b/i, type: 'er', label: 'ENTIDADES // ER', staticCapable: true },
  { re: /^xychart(?:-beta)?\b/i, type: 'xychart', label: 'GRÁFICO // XYCHART', staticCapable: true },
  { re: /^pie\b/i, type: 'pie', label: 'PIZZA // PIE', staticCapable: false },
  { re: /^gantt\b/i, type: 'gantt', label: 'CRONOGRAMA // GANTT', staticCapable: false },
  { re: /^gitGraph\b/i, type: 'gitGraph', label: 'GIT // GITGRAPH', staticCapable: false },
  { re: /^timeline\b/i, type: 'timeline', label: 'LINHA DO TEMPO // TIMELINE', staticCapable: false },
  { re: /^mindmap\b/i, type: 'mindmap', label: 'MAPA MENTAL // MINDMAP', staticCapable: false },
  { re: /^journey\b/i, type: 'journey', label: 'JORNADA // JOURNEY', staticCapable: false },
  { re: /^quadrantChart\b/i, type: 'quadrantChart', label: 'QUADRANTE // QUADRANT', staticCapable: false },
  { re: /^requirementDiagram\b/i, type: 'requirement', label: 'REQUISITOS // REQUIREMENT', staticCapable: false },
  { re: /^sankey(?:-beta)?\b/i, type: 'sankey', label: 'SANKEY // FLUXO', staticCapable: false },
  { re: /^C4(?:Context|Container|Component|Dynamic|Deployment)\b/i, type: 'c4', label: 'ARQUITETURA // C4', staticCapable: false },
  { re: /^kanban\b/i, type: 'kanban', label: 'KANBAN // QUADRO', staticCapable: false },
  { re: /^packet(?:-beta)?\b/i, type: 'packet', label: 'PACOTE // PACKET', staticCapable: false },
  { re: /^block(?:-beta)?\b/i, type: 'block', label: 'BLOCOS // BLOCK', staticCapable: false },
  { re: /^architecture(?:-beta)?\b/i, type: 'architecture', label: 'ARQUITETURA // SYSTEM', staticCapable: false },
  { re: /^radar(?:-beta)?\b/i, type: 'radar', label: 'RADAR // COMPARATIVO', staticCapable: false },
];

function detectDiagramMeta(source) {
  const lines = source.split(/\r?\n/);
  let inInitBlock = false;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (inInitBlock) {
      if (line.includes('}%%')) inInitBlock = false;
      continue;
    }
    if (line.startsWith('%%{')) {
      if (!line.includes('}%%')) inInitBlock = true;
      continue;
    }
    if (line.startsWith('%%')) continue;
    for (const entry of DIAGRAM_TYPES) {
      if (entry.re.test(line)) return entry;
    }
    break;
  }
  return { type: 'mermaid', label: 'DIAGRAMA // MERMAID', staticCapable: false };
}

function addCrispAttrs(attrs, strokeWidth) {
  let updated = attrs.includes('stroke-width=')
    ? attrs.replace(/stroke-width="[^"]*"/, `stroke-width="${strokeWidth}"`)
    : attrs;
  if (!updated.includes('shape-rendering=')) {
    updated += ' shape-rendering="crispEdges"';
  }
  return updated;
}

function squareCorners(attrs) {
  return attrs
    .replace(/\brx="[^"]*"/g, 'rx="0"')
    .replace(/\bry="[^"]*"/g, 'ry="0"');
}

function pixelateBoxGroup(svg, className, isFlowNode) {
  const re = new RegExp(`<g class="${className}"([^>]*)>([\\s\\S]*?)</g>`, 'g');
  const matches = [...svg.matchAll(re)];
  const total = matches.length;
  let idx = 0;

  return svg.replace(re, (_m, attrs, inner) => {
    const isEndpoint = isFlowNode && total >= 2 && (idx === 0 || idx === total - 1);
    idx += 1;
    const roleAttr = isEndpoint ? ' data-node-role="endpoint"' : '';

    let shadowed = false;
    const updatedInner = inner.replace(/<rect\b([^>]*?)(\s*\/?)>/g, (_rm, rAttrs, close) => {
      const end = close.includes('/') ? ' />' : '>';
      let nextAttrs = addCrispAttrs(squareCorners(rAttrs), '2.5');
      if (!shadowed) {
        shadowed = true;
        const xM = rAttrs.match(/\bx="([^"]+)"/);
        const yM = rAttrs.match(/\by="([^"]+)"/);
        const wM = rAttrs.match(/\bwidth="([^"]+)"/);
        const hM = rAttrs.match(/\bheight="([^"]+)"/);
        if (xM && yM && wM && hM) {
          const sx = (parseFloat(xM[1]) + 4).toFixed(2);
          const sy = (parseFloat(yM[1]) + 4).toFixed(2);
          return `<rect class="px-node-shadow" x="${sx}" y="${sy}" width="${wM[1]}" height="${hM[1]}" rx="0" ry="0" shape-rendering="crispEdges" />\n  <rect${nextAttrs}${end}`;
        }
      }
      return `<rect${nextAttrs}${end}`;
    });

    return `<g class="${className}"${attrs}${roleAttr}>${updatedInner}</g>`;
  });
}

function pixelateMermaidSvg(rawSvg, diagramType) {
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
    )
    .replace(
      /<marker id="seq-arrow"[^>]*>\s*<polygon points="[^"]*"/,
      '<marker id="seq-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">\n    <polygon points="0 0, 10 3.5, 0 7"'
    );

  // Arestas, relacionamentos e linhas de sequência mais grossas (preserva fechamento />!)
  svg = svg.replace(/<polyline class="(edge|class-relationship|er-relationship)"([^>]*?)(\s*\/?)>/g, (_m, cls, attrs, close) => {
    const strokeW = cls === 'edge' ? '2.5' : '2';
    const end = close.includes('/') ? ' />' : '>';
    return `<polyline class="${cls}"${addCrispAttrs(attrs, strokeW)}${end}`;
  });

  svg = svg.replace(/<line class="lifeline"([^>]*?)(\s*\/?)>/g, (_m, attrs, close) => {
    const end = close.includes('/') ? ' />' : '>';
    return `<line class="lifeline"${addCrispAttrs(attrs, '1.5')}${end}`;
  });

  svg = svg.replace(/<g class="message"([^>]*)>([\s\S]*?)<\/g>/g, (_m, attrs, inner) => {
    const updatedInner = inner.replace(/<line\b([^>]*?)(\s*\/?)>/g, (_lm, lAttrs, close) => {
      const end = close.includes('/') ? ' />' : '>';
      return `<line${addCrispAttrs(lAttrs, '2')}${end}`;
    });
    return `<g class="message"${attrs}>${updatedInner}</g>`;
  });

  // Retângulos com sombra dura pixel (+4px) e cantos retos nos diagramas de caixas
  if (diagramType === 'flowchart' || diagramType === 'state') {
    svg = pixelateBoxGroup(svg, 'node', diagramType === 'flowchart');
  } else if (diagramType === 'sequence') {
    svg = pixelateBoxGroup(svg, 'actor', false);
  } else if (diagramType === 'class') {
    svg = pixelateBoxGroup(svg, 'class-node', false);
  } else if (diagramType === 'er') {
    svg = pixelateBoxGroup(svg, 'entity', false);
  }

  // Texto mais nítido na fonte Pixelify Sans
  if (diagramType !== 'xychart') {
    svg = svg.replace(/font-size="13"\s+font-weight="500"/g, 'font-size="15" font-weight="400"');
  }

  return svg;
}

function makeClientFallback(source, meta) {
  return `<figure class="mermaid-diagram mermaid-client" data-diagram="${escapeAttr(meta.label)}" data-mermaid-source="${escapeAttr(source)}" role="img" aria-label="Diagrama Mermaid (${escapeAttr(meta.label)})"><pre class="mermaid">${escapeHtml(source)}</pre></figure>`;
}

function transformChildren(node) {
  if (!node || !Array.isArray(node.children)) return;
  for (let i = 0; i < node.children.length; i += 1) {
    const child = node.children[i];
    if (child && child.type === 'code' && String(child.lang || '').toLowerCase() === 'mermaid') {
      const source = String(child.value || '').trim();
      const meta = detectDiagramMeta(source);

      if (meta.staticCapable) {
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
          const svg = pixelateMermaidSvg(rawSvg, meta.type);
          node.children[i] = {
            type: 'html',
            value: `<figure class="mermaid-diagram mermaid-static" data-diagram="${escapeAttr(meta.label)}" role="img" aria-label="Diagrama Mermaid (${escapeAttr(meta.label)})">\n${svg}\n</figure>`,
          };
          continue;
        } catch {
          // Fallback para mermaid v13 no navegador caso uma sintaxe avançada escape do beautiful-mermaid
        }
      }

      node.children[i] = {
        type: 'html',
        value: makeClientFallback(source, meta),
      };
    } else {
      transformChildren(child);
    }
  }
}

/**
 * Plugin remark híbrido para Mermaid:
 * - Os 6 tipos principais (flowchart, sequence, state, class, er, xychart) são renderizados
 *   em SVG 100% estático no build via beautiful-mermaid (estilo Pixel Art 16-bit).
 * - Todos os demais tipos oficiais do Mermaid são marcados com .mermaid-client para
 *   hidratação lazy local (zero CDN) via mermaid v13 apenas nas páginas que os utilizam.
 */
export default function remarkMermaidStatic() {
  return (tree) => {
    transformChildren(tree);
  };
}
