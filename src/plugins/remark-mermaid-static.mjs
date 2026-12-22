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

function parsePoints(pointsStr) {
  return String(pointsStr || '')
    .trim()
    .split(/\s+/)
    .map((pair) => {
      const [x, y] = pair.split(',').map(Number);
      return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
    })
    .filter(Boolean);
}

function formatPoints(pts) {
  return pts.map((p) => `${Number(p.x.toFixed(2))},${Number(p.y.toFixed(2))}`).join(' ');
}

function collapsePoints(pts) {
  if (pts.length <= 2) return pts;
  // 1. Remove pontos consecutivos duplicados (< 0.5px)
  const dedup = [pts[0]];
  for (let i = 1; i < pts.length; i += 1) {
    const prev = dedup[dedup.length - 1];
    const curr = pts[i];
    if (Math.hypot(curr.x - prev.x, curr.y - prev.y) >= 0.5) {
      dedup.push(curr);
    }
  }
  if (dedup.length <= 2) return dedup;

  // 2. Remove pontos intermediários colineares (horizontal ou vertical)
  const clean = [dedup[0]];
  for (let i = 1; i < dedup.length - 1; i += 1) {
    const a = clean[clean.length - 1];
    const b = dedup[i];
    const c = dedup[i + 1];
    const cross = Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
    const len = Math.hypot(c.x - a.x, c.y - a.y);
    if (len < 0.001 || cross / len > 0.15) {
      clean.push(b);
    }
  }
  clean.push(dedup[dedup.length - 1]);

  // 3. Remove micro-cotovelos (< 8px) na chegada para não torcer orient="auto" da seta
  while (clean.length >= 4) {
    const n = clean.length;
    const pEnd = clean[n - 1];
    const p1 = clean[n - 2];
    const p2 = clean[n - 3];
    const p3 = clean[n - 4];
    const lastLen = Math.hypot(pEnd.x - p1.x, pEnd.y - p1.y);
    const prevLen = Math.hypot(p1.x - p2.x, p1.y - p2.y);
    if (lastLen < 12 && prevLen < 8) {
      // Desvio minúsculo em Z (ex.: horizontal -> micro-vertical -> micro-horizontal)
      if (Math.abs(pEnd.y - p2.y) < 8 && Math.abs(p3.y - p2.y) < 0.5) {
        p3.y = pEnd.y;
        clean.splice(n - 3, 2);
        continue;
      }
      if (Math.abs(pEnd.x - p2.x) < 8 && Math.abs(p3.x - p2.x) < 0.5) {
        p3.x = pEnd.x;
        clean.splice(n - 3, 2);
        continue;
      }
    }
    break;
  }

  // 4. Segunda passada de colinearidade após remoção de micro-cotovelos
  if (clean.length > 2) {
    const finalPts = [clean[0]];
    for (let i = 1; i < clean.length - 1; i += 1) {
      const a = finalPts[finalPts.length - 1];
      const b = clean[i];
      const c = clean[i + 1];
      const cross = Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
      const len = Math.hypot(c.x - a.x, c.y - a.y);
      if (len < 0.001 || cross / len > 0.15) {
        finalPts.push(b);
      }
    }
    finalPts.push(clean[clean.length - 1]);
    return finalPts;
  }

  return clean;
}

function retreatEndpoint(a, b, dist) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len <= 0.5) return b;
  const actual = len >= dist + 2 ? dist : Math.max(0, len - 2);
  const ratio = actual / len;
  return { x: b.x - dx * ratio, y: b.y - dy * ratio };
}

function getMarkerRetreat(markerUrl) {
  if (!markerUrl) return 0;
  if (markerUrl.includes('#arrowhead')) return 9;
  if (markerUrl.includes('#seq-arrow-open')) return 7;
  if (markerUrl.includes('#seq-arrow')) return 9;
  if (markerUrl.includes('#cls-arrow')) return 7;
  if (markerUrl.includes('#cls-inherit')) return 11;
  return 0;
}

function sanitizePolylineEdge(attrs) {
  const ptsM = attrs.match(/\bpoints="([^"]*)"/);
  if (!ptsM) return attrs;
  const pts = collapsePoints(parsePoints(ptsM[1]));
  if (pts.length < 2) return attrs;

  const startM = attrs.match(/\bmarker-start="([^"]*)"/);
  const endM = attrs.match(/\bmarker-end="([^"]*)"/);

  if (endM) {
    const retreat = getMarkerRetreat(endM[1]);
    if (retreat > 0) {
      const n = pts.length;
      pts[n - 1] = retreatEndpoint(pts[n - 2], pts[n - 1], retreat);
    }
  }
  if (startM) {
    const retreat = getMarkerRetreat(startM[1]);
    if (retreat > 0) {
      pts[0] = retreatEndpoint(pts[1], pts[0], retreat);
    }
  }

  let updated = attrs.replace(/\bpoints="[^"]*"/, `points="${formatPoints(pts)}"`);
  if (!updated.includes('stroke-linecap=')) updated += ' stroke-linecap="butt"';
  if (!updated.includes('stroke-linejoin=')) updated += ' stroke-linejoin="miter"';
  return updated;
}

function sanitizeLineEdge(attrs) {
  const x1M = attrs.match(/\bx1="([^"]*)"/);
  const y1M = attrs.match(/\by1="([^"]*)"/);
  const x2M = attrs.match(/\bx2="([^"]*)"/);
  const y2M = attrs.match(/\by2="([^"]*)"/);
  if (!x1M || !y1M || !x2M || !y2M) return attrs;

  let p1 = { x: parseFloat(x1M[1]), y: parseFloat(y1M[1]) };
  let p2 = { x: parseFloat(x2M[1]), y: parseFloat(y2M[1]) };
  const startM = attrs.match(/\bmarker-start="([^"]*)"/);
  const endM = attrs.match(/\bmarker-end="([^"]*)"/);

  if (endM) {
    const retreat = getMarkerRetreat(endM[1]);
    if (retreat > 0) p2 = retreatEndpoint(p1, p2, retreat);
  }
  if (startM) {
    const retreat = getMarkerRetreat(startM[1]);
    if (retreat > 0) p1 = retreatEndpoint(p2, p1, retreat);
  }

  let updated = attrs
    .replace(/\bx1="[^"]*"/, `x1="${Number(p1.x.toFixed(2))}"`)
    .replace(/\by1="[^"]*"/, `y1="${Number(p1.y.toFixed(2))}"`)
    .replace(/\bx2="[^"]*"/, `x2="${Number(p2.x.toFixed(2))}"`)
    .replace(/\by2="[^"]*"/, `y2="${Number(p2.y.toFixed(2))}"`);
  if (!updated.includes('stroke-linecap=')) updated += ' stroke-linecap="butt"';
  return updated;
}

function shiftPolygonPoints(pointsStr, dx, dy) {
  const pts = parsePoints(pointsStr);
  return formatPoints(pts.map((p) => ({ x: p.x + dx, y: p.y + dy })));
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
    let updatedInner = inner.replace(/<rect\b([^>]*?)(\s*\/?)>/g, (_rm, rAttrs, close) => {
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

    if (!shadowed) {
      updatedInner = updatedInner.replace(/<polygon\b([^>]*?)(\s*\/?)>/g, (_pm, pAttrs, close) => {
        const end = close.includes('/') ? ' />' : '>';
        const nextAttrs = addCrispAttrs(pAttrs, '2.5');
        const ptsM = pAttrs.match(/\bpoints="([^"]+)"/);
        if (!shadowed && ptsM) {
          shadowed = true;
          const shifted = shiftPolygonPoints(ptsM[1], 4, 4);
          return `<polygon class="px-node-shadow" points="${shifted}" shape-rendering="crispEdges" />\n  <polygon${nextAttrs}${end}`;
        }
        return `<polygon${nextAttrs}${end}`;
      });
    }

    return `<g class="${className}"${attrs}${roleAttr}>${updatedInner}</g>`;
  });
}

function pixelateMermaidSvg(rawSvg, diagramType) {
  // Remove qualquer @import externo (zero CDNs — fontes auto-hospedadas no site)
  let svg = rawSvg.replace(/@import\s+url\([^)]+\)\s*;?\s*/gi, '');

  // Pontas de seta fixas em pixels (markerUnits="userSpaceOnUse") — nunca escalam com stroke-width
  svg = svg
    .replace(
      /<marker id="arrowhead"[^>]*>[\s\S]*?<\/marker>/,
      '<marker id="arrowhead" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="1" refY="4" orient="auto">\n    <polygon points="0 0.5, 10 4, 0 7.5" fill="var(--_arrow)" stroke="none" />\n  </marker>'
    )
    .replace(
      /<marker id="arrowhead-start"[^>]*>[\s\S]*?<\/marker>/,
      '<marker id="arrowhead-start" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="1" refY="4" orient="auto-start-reverse">\n    <polygon points="0 0.5, 10 4, 0 7.5" fill="var(--_arrow)" stroke="none" />\n  </marker>'
    )
    .replace(
      /<marker id="seq-arrow"[^>]*>[\s\S]*?<\/marker>/,
      '<marker id="seq-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="1" refY="4" orient="auto-start-reverse">\n    <polygon points="0 0.5, 10 4, 0 7.5" fill="var(--_arrow)" stroke="none" />\n  </marker>'
    )
    .replace(
      /<marker id="seq-arrow-open"[^>]*>[\s\S]*?<\/marker>/,
      '<marker id="seq-arrow-open" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="7" refX="1" refY="3.5" orient="auto-start-reverse">\n    <polyline points="0 0.5, 7.5 3.5, 0 6.5" fill="none" stroke="var(--_arrow)" stroke-width="2" />\n  </marker>'
    )
    .replace(
      /<marker id="cls-arrow"[^>]*>[\s\S]*?<\/marker>/,
      '<marker id="cls-arrow" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="7" refX="1" refY="3.5" orient="auto-start-reverse">\n    <polyline points="0 0.5, 7.5 3.5, 0 6.5" fill="none" stroke="var(--_arrow)" stroke-width="2" />\n  </marker>'
    )
    .replace(
      /<marker id="cls-inherit"[^>]*>[\s\S]*?<\/marker>/,
      '<marker id="cls-inherit" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="10" refX="1" refY="5" orient="auto-start-reverse">\n    <polygon points="0 0.5, 11.5 5, 0 9.5" fill="var(--bg)" stroke="var(--_arrow)" stroke-width="2" />\n  </marker>'
    );

  // Garante markerUnits="userSpaceOnUse" em qualquer marker restante (ex.: composição/agregação)
  svg = svg.replace(/<marker\b([^>]*)>/g, (_m, mAttrs) => {
    if (mAttrs.includes('markerUnits=')) return `<marker${mAttrs}>`;
    return `<marker markerUnits="userSpaceOnUse"${mAttrs}>`;
  });

  // Arestas, relacionamentos e linhas de sequência sanitizados (recuo exato para a ponta da seta)
  svg = svg.replace(/<polyline class="(edge|class-relationship|er-relationship)"([^>]*?)(\s*\/?)>/g, (_m, cls, attrs, close) => {
    const end = close.includes('/') ? ' />' : '>';
    const clean = sanitizePolylineEdge(attrs);
    return `<polyline class="${cls}"${addCrispAttrs(clean, '2')}${end}`;
  });

  svg = svg.replace(/<line class="lifeline"([^>]*?)(\s*\/?)>/g, (_m, attrs, close) => {
    const end = close.includes('/') ? ' />' : '>';
    return `<line class="lifeline"${addCrispAttrs(attrs, '1.5')}${end}`;
  });

  svg = svg.replace(/<g class="message"([^>]*)>([\s\S]*?)<\/g>/g, (_m, attrs, inner) => {
    const updatedInner = inner.replace(/<line\b([^>]*?)(\s*\/?)>/g, (_lm, lAttrs, close) => {
      const end = close.includes('/') ? ' />' : '>';
      const clean = sanitizeLineEdge(lAttrs);
      return `<line${addCrispAttrs(clean, '2')}${end}`;
    });
    return `<g class="message"${attrs}>${updatedInner}</g>`;
  });

  // Retângulos e losangos com sombra dura pixel (+4px) e cantos retos
  if (diagramType === 'flowchart' || diagramType === 'state') {
    svg = pixelateBoxGroup(svg, 'node', diagramType === 'flowchart');
  } else if (diagramType === 'sequence') {
    svg = pixelateBoxGroup(svg, 'actor', false);
  } else if (diagramType === 'class') {
    svg = pixelateBoxGroup(svg, 'class-node', false);
  } else if (diagramType === 'er') {
    svg = pixelateBoxGroup(svg, 'entity', false);
  }

  // Rótulos de aresta com cantos retos (estilo HUD 16-bit)
  svg = svg.replace(/<g class="edge-label"([^>]*)>([\s\S]*?)<\/g>/g, (_m, attrs, inner) => {
    const updatedInner = inner.replace(/<rect\b([^>]*?)(\s*\/?)>/g, (_rm, rAttrs, close) => {
      const end = close.includes('/') ? ' />' : '>';
      return `<rect${addCrispAttrs(squareCorners(rAttrs), '1.5')}${end}`;
    });
    return `<g class="edge-label"${attrs}>${updatedInner}</g>`;
  });

  // Texto mais nítido na fonte Pixelify Sans
  if (diagramType !== 'xychart') {
    svg = svg.replace(/font-size="13"\s+font-weight="500"/g, 'font-size="15" font-weight="400"');
  }

  return svg;
}

function makeClientFallback(source, meta) {
  return `<figure class="mermaid-diagram mermaid-client" data-diagram="${escapeAttr(meta.label)}" data-diagram-type="${escapeAttr(meta.type)}" data-mermaid-source="${escapeAttr(source)}" role="img" aria-label="Diagrama Mermaid (${escapeAttr(meta.label)})"><div class="mermaid-scroll" tabindex="0"><pre class="mermaid">${escapeHtml(source)}</pre></div></figure>`;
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
            padding: 32,
            nodeSpacing: 44,
            layerSpacing: 56,
            componentSpacing: 44,
          });
          const svg = pixelateMermaidSvg(rawSvg, meta.type);
          node.children[i] = {
            type: 'html',
            value: `<figure class="mermaid-diagram mermaid-static" data-diagram="${escapeAttr(meta.label)}" data-diagram-type="${escapeAttr(meta.type)}" role="img" aria-label="Diagrama Mermaid (${escapeAttr(meta.label)})">\n<div class="mermaid-scroll" tabindex="0">\n${svg}\n</div>\n</figure>`,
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
