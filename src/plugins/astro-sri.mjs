import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REL_RE = /\brel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
const HREF_RE = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
const SRC_RE = /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
const INTEGRITY_RE = /\bintegrity\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
const CROSSORIGIN_RE = /\bcrossorigin(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?\b/i;

function normalizeBasePath(base = '/') {
  const trimmed = String(base).replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

function readAttr(tag, regex) {
  const m = tag.match(regex);
  if (!m) return null;
  return m[1] ?? m[2] ?? m[3] ?? '';
}

function walkHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function isLocalSubresourceUrl(rawUrl) {
  return Boolean(rawUrl) && !/^(?:https?:|\/\/|data:)/i.test(rawUrl);
}

function resolveLocalAssetPath(rawUrl, distDir, normalizedBase) {
  const cleanUrl = rawUrl.split(/[?#]/, 1)[0];
  let decoded;
  try {
    decoded = decodeURIComponent(cleanUrl);
  } catch {
    throw new Error(`[astro-sri] URL malformada: "${rawUrl}"`);
  }

  let relPath = decoded;
  if (normalizedBase !== '/' && relPath.startsWith(normalizedBase)) {
    relPath = relPath.slice(normalizedBase.length);
  } else if (relPath.startsWith('/')) {
    relPath = relPath.slice(1);
  }

  const resolvedDist = path.resolve(distDir);
  const resolvedAsset = path.resolve(resolvedDist, relPath);
  if (!resolvedAsset.startsWith(resolvedDist + path.sep)) {
    throw new Error(`[astro-sri] Caminho fora de dist/: "${rawUrl}"`);
  }
  return resolvedAsset;
}

function appendAttributes(tag, extraAttrs) {
  if (!extraAttrs) return tag;
  const closing = tag.endsWith('/>') ? '/>' : '>';
  const head = tag.slice(0, tag.length - closing.length).replace(/\s+$/, '');
  return `${head}${extraAttrs}${closing}`;
}

function hasSriRel(relValue) {
  if (!relValue) return false;
  const tokens = relValue.toLowerCase().split(/\s+/);
  return tokens.includes('stylesheet') || tokens.includes('modulepreload');
}

export default function astroSri({ base = '/' } = {}) {
  const normalizedBase = normalizeBasePath(base);

  return {
    name: 'lhc-astro-sri',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        const htmlFiles = walkHtmlFiles(distDir);
        const hashCache = new Map();
        let updatedFiles = 0;
        let taggedResources = 0;

        const computeSha384 = (assetPath, rawUrl, htmlRel) => {
          if (hashCache.has(assetPath)) return hashCache.get(assetPath);
          if (!fs.existsSync(assetPath) || !fs.statSync(assetPath).isFile()) {
            throw new Error(
              `[astro-sri] Recurso local ausente em ${htmlRel}: "${rawUrl}" (esperado em ${assetPath})`,
            );
          }
          const bytes = fs.readFileSync(assetPath);
          const digest = `sha384-${crypto.createHash('sha384').update(bytes).digest('base64')}`;
          hashCache.set(assetPath, digest);
          return digest;
        };

        for (const htmlFile of htmlFiles) {
          const htmlRel = path.relative(distDir, htmlFile);
          const original = fs.readFileSync(htmlFile, 'utf8');

          const applySri = (tag, rawUrl) => {
            const assetPath = resolveLocalAssetPath(rawUrl, distDir, normalizedBase);
            const integrity = computeSha384(assetPath, rawUrl, htmlRel);
            let extra = '';
            if (readAttr(tag, INTEGRITY_RE) === null) {
              extra += ` integrity="${integrity}"`;
            }
            if (!CROSSORIGIN_RE.test(tag)) {
              extra += ' crossorigin="anonymous"';
            }
            if (extra) taggedResources += 1;
            return appendAttributes(tag, extra);
          };

          const updated = original.replace(/<(link|script)\b[^>]*>/gi, (tag, tagName) => {
            const lower = tagName.toLowerCase();
            if (lower === 'link') {
              const rel = readAttr(tag, REL_RE);
              if (!hasSriRel(rel)) return tag;
              const href = readAttr(tag, HREF_RE);
              if (!isLocalSubresourceUrl(href)) return tag;
              return applySri(tag, href);
            }
            const src = readAttr(tag, SRC_RE);
            if (!isLocalSubresourceUrl(src)) return tag;
            return applySri(tag, src);
          });

          if (updated !== original) {
            fs.writeFileSync(htmlFile, updated, 'utf8');
            updatedFiles += 1;
          }
        }

        logger.info(
          `SRI (sha384) aplicado em ${taggedResources} recurso(s) em ${updatedFiles} página(s) HTML (${hashCache.size} arquivo(s) único(s)).`,
        );
      },
    },
  };
}
