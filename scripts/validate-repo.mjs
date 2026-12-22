import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';

const root = process.cwd();
const errors = [];

const forbiddenRe =
  /campinas|lhc\.net\.br|garoa|matehackers|tarrafa|raulhc|saci|foobar|chat\.whatsapp\.com|\b019\b/i;

const CONTROL_OR_BIDI_RE = /[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/;
const MULTILINE_CONTROL_OR_BIDI_RE =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/;
const ISO_OFFSET_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SHORTENER_HOSTS = [
  'bit.ly', 'bitly.com', 'tinyurl.com', 't.co', 'goo.gl', 'maps.app.goo.gl',
  'ow.ly', 'is.gd', 'v.gd', 'rebrand.ly', 'cutt.ly', 'shorturl.at', 'rb.gy',
  'tiny.cc', 'buff.ly', 's.id', 'bit.do', 'shrtco.de', 'encurtador.com.br',
  'migre.me', 'abre.ai', 'wa.me', 'chat.whatsapp.com', 'linktr.ee',
];
const PRIVATE_HOST_RE =
  /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|169\.254\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|0\.0\.0\.0|\[::1\]|\[f[cd][0-9a-f]{2}:|\[fe80:)$/i;
const SENSITIVE_QUERY_KEY_RE =
  /^(pwd|pass|passcode|password|token|secret|key|auth|authuser|invite_code|email|phone|tel|cpf)$/i;
const PHONE_BR_RE = /(?:\+55|(?:\(0?\d{2}\)|\b0?\d{2})\s*9\d{4}[-.\s]?\d{4})\b/;
const CPF_RE = /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/;
const PERSONAL_EMAIL_RE =
  /\b[A-Z0-9._%+-]+@(?!londrinahackerclub\.com\.br\b)[A-Z0-9.-]+\.[A-Z]{2,}\b/i;
const RESIDENTIAL_RE =
  /\b(resid[êe]ncia|apartamento|apto\.?\s*\d+|casa\s+d[oa]\s+[a-z]|meu\s+endere[çc]o|condom[íi]nio\s+residencial)\b/i;

function normalizeBasePath(base = process.env.BASE_PATH || '/') {
  const trimmed = String(base).replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

function walk(dir, filterFn) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, filterFn));
    } else if (filterFn(full)) {
      results.push(full);
    }
  }
  return results;
}

function validateSafeHttpsUrl(raw, label) {
  if (typeof raw !== 'string' || !raw.trim()) {
    errors.push(`${label}: URL inválida`);
    return;
  }
  if (raw.length > 512 || CONTROL_OR_BIDI_RE.test(raw)) {
    errors.push(`${label}: URL excede limite ou contém controle/bidi`);
    return;
  }
  let u;
  try {
    u = new URL(raw);
  } catch {
    errors.push(`${label}: URL malformada ("${raw}")`);
    return;
  }
  if (u.protocol !== 'https:') errors.push(`${label}: apenas https:// é permitido`);
  if (u.username || u.password) errors.push(`${label}: credenciais embutidas proibidas`);
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  if (PRIVATE_HOST_RE.test(host) || host.startsWith('xn--') || host.endsWith('.local') || host.endsWith('.internal')) {
    errors.push(`${label}: host privado/loopback/punycode proibido ("${host}")`);
  }
  if (SHORTENER_HOSTS.some((d) => host === d || host.endsWith(`.${d}`))) {
    errors.push(`${label}: encurtador opaco ou convite não autorizado ("${host}")`);
  }
  for (const key of u.searchParams.keys()) {
    if (SENSITIVE_QUERY_KEY_RE.test(key)) {
      errors.push(`${label}: parâmetro sensível proibido ("${key}")`);
    }
  }
}

// 1. Validate .github/labels.yml
const labelsPath = path.join(root, '.github/labels.yml');
const labels = yaml.load(fs.readFileSync(labelsPath, 'utf8'));
if (!Array.isArray(labels) || labels.length !== 19) {
  errors.push(`.github/labels.yml: esperado 19 labels, encontrado ${Array.isArray(labels) ? labels.length : 'inválido'}`);
}
const labelNames = new Set();
for (const item of labels) {
  if (labelNames.has(item.name)) errors.push(`Label duplicada: ${item.name}`);
  if (!/^[0-9A-Fa-f]{6}$/.test(String(item.color))) errors.push(`Cor inválida em "${item.name}": ${item.color}`);
  if (!item.description || item.description.length > 100) errors.push(`Descrição inválida em "${item.name}"`);
  labelNames.add(item.name);
}

// 2. Validate .github/ISSUE_TEMPLATE/config.yml, forms and PR templates
const cfgPath = path.join(root, '.github/ISSUE_TEMPLATE/config.yml');
const cfg = yaml.load(fs.readFileSync(cfgPath, 'utf8'));
if (cfg.blank_issues_enabled !== false) {
  errors.push('config.yml: blank_issues_enabled deve ser false');
}
for (const link of cfg.contact_links || []) {
  if (!String(link.url).startsWith('https://') || String(link.url).toLowerCase().includes('mailto:')) {
    errors.push(`config.yml: URL inválida em contact_links: ${link.url}`);
  }
}

const formFiles = walk(path.join(root, '.github/ISSUE_TEMPLATE'), (f) => /\/0\d-.*\.yml$/.test(f)).sort();
for (const f of formFiles) {
  const data = yaml.load(fs.readFileSync(f, 'utf8'));
  for (const key of ['name', 'description', 'body']) {
    if (!data?.[key]) errors.push(`${path.relative(root, f)}: campo obrigatório ausente (${key})`);
  }
  if (data?.body?.[0]?.type !== 'markdown') {
    errors.push(`${path.relative(root, f)}: primeiro item deve ser banner markdown de privacidade`);
  }
  for (const lbl of data?.labels || []) {
    if (!labelNames.has(lbl)) {
      errors.push(`${path.relative(root, f)}: label inexistente em labels.yml ("${lbl}")`);
    }
  }
}

for (const prTpl of ['.github/PULL_REQUEST_TEMPLATE/artigo-blog.md', '.github/PULL_REQUEST_TEMPLATE/evento.md']) {
  if (!fs.existsSync(path.join(root, prTpl))) {
    errors.push(`Template de PR obrigatório ausente: ${prTpl}`);
  }
}

for (const contentTpl of ['docs/templates/artigo-template.md', 'docs/templates/evento-template.yaml']) {
  if (!fs.existsSync(path.join(root, contentTpl))) {
    errors.push(`Template de conteúdo obrigatório ausente: ${contentTpl}`);
  }
}

const isTemplateName = (name) =>
  name.startsWith('_') || /(?:^|-)template(?:-|$)/i.test(name);

// 3. Validate blog Markdown security
const blogFiles = walk(path.join(root, 'src/content/blog'), (f) => f.endsWith('.md'));
const unsafeContentRe =
  /<\s*(script|iframe|object|embed|style|svg|form|input|button|textarea|select|link|meta|base)\b|\bon[a-z]+\s*=|javascript:|vbscript:|data\s*:\s*text\/html|[\u202A-\u202E\u2066-\u2069]/i;
const publishedPosts = [];
for (const f of blogFiles) {
  const baseName = path.basename(f).replace(/\.md$/i, '');
  if (isTemplateName(baseName)) {
    errors.push(`${path.relative(root, f)}: não deixe arquivos template em src/content/blog/ — copie docs/templates/artigo-template.md com um slug próprio`);
  }
  const raw = fs.readFileSync(f, 'utf8');
  const withoutCodeFences = raw.replace(/```[\s\S]*?```/g, '');
  if (unsafeContentRe.test(withoutCodeFences)) {
    errors.push(`${path.relative(root, f)}: contém padrão potencialmente inseguro (HTML/evento/script/scheme/bidi)`);
  }
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fmMatch) {
    const fm = yaml.load(fmMatch[1]);
    if (fm && typeof fm.slug === 'string' && isTemplateName(fm.slug)) {
      errors.push(`${path.relative(root, f)}: slug "${fm.slug}" parece ser de template — defina um slug real do artigo`);
    }
    if (fm && fm.draft !== true && fm.slug && fm.published_at) {
      publishedPosts.push({
        slug: String(fm.slug),
        publishedAt: Date.parse(String(fm.published_at)),
        updatedAt: Date.parse(String(fm.updated_at || fm.published_at)),
      });
    }
  }
}
publishedPosts.sort((a, b) => {
  if (b.publishedAt !== a.publishedAt) return b.publishedAt - a.publishedAt;
  if (b.updatedAt !== a.updatedAt) return b.updatedAt - a.updatedAt;
  return a.slug.localeCompare(b.slug);
});

// 4. Validate eventos YAML (schema, URLs, invariants, LGPD/PII)
const eventFiles = walk(path.join(root, 'src/content/eventos'), (f) => /\.(ya?ml)$/i.test(f)).sort();
const allowedEventKeys = new Set([
  'title', 'slug', 'start_at', 'end_at', 'updated_at', 'modality', 'location',
  'location_url', 'online_url', 'tags', 'audience',
  'description', 'status', 'rsvp_url',
]);
const allowedModalities = new Set(['presencial', 'online', 'hibrido']);
const allowedStatuses = new Set(['CONFIRMED', 'TENTATIVE', 'CANCELLED']);
const seenEventSlugs = new Set();
const parsedEvents = [];

for (const f of eventFiles) {
  const rel = path.relative(root, f);
  const raw = fs.readFileSync(f, 'utf8');
  const data = yaml.load(raw, { schema: yaml.JSON_SCHEMA });
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    errors.push(`${rel}: YAML de evento inválido`);
    continue;
  }
  for (const k of Object.keys(data)) {
    if (!allowedEventKeys.has(k)) errors.push(`${rel}: chave não permitida ("${k}")`);
  }
  const baseName = path.basename(f).replace(/\.(ya?ml)$/i, '');
  if (isTemplateName(baseName) || (typeof data.slug === 'string' && isTemplateName(data.slug))) {
    errors.push(`${rel}: não deixe arquivos template em src/content/eventos/ — copie docs/templates/evento-template.yaml com um slug próprio`);
  }
  if (typeof data.slug !== 'string' || !SLUG_RE.test(data.slug)) {
    errors.push(`${rel}: slug inválido ("${data.slug}")`);
  } else {
    if (seenEventSlugs.has(data.slug)) errors.push(`${rel}: slug duplicado ("${data.slug}")`);
    seenEventSlugs.add(data.slug);
    if (data.slug !== baseName) errors.push(`${rel}: slug ("${data.slug}") deve coincidir com o nome do arquivo ("${baseName}")`);
  }

  for (const dateKey of ['start_at', 'end_at', ...(data.updated_at ? ['updated_at'] : [])]) {
    const val = data[dateKey];
    if (typeof val !== 'string' || !ISO_OFFSET_RE.test(val) || Number.isNaN(Date.parse(val))) {
      errors.push(`${rel}: ${dateKey} inválido ("${val}")`);
    }
  }
  if (Date.parse(data.end_at) <= Date.parse(data.start_at)) {
    errors.push(`${rel}: end_at deve ser posterior a start_at`);
  }
  if (!allowedModalities.has(data.modality)) errors.push(`${rel}: modality inválida ("${data.modality}")`);
  if (!allowedStatuses.has(data.status)) errors.push(`${rel}: status inválido ("${data.status}") — use CONFIRMED, TENTATIVE ou CANCELLED`);
  if (data.modality === 'online' && data.location_url) errors.push(`${rel}: location_url proibido em evento online`);
  if (data.modality === 'presencial' && data.online_url) errors.push(`${rel}: online_url proibido em evento presencial`);

  for (const urlKey of ['location_url', 'online_url', 'rsvp_url']) {
    if (data[urlKey] !== undefined) validateSafeHttpsUrl(data[urlKey], `${rel}.${urlKey}`);
  }

  if (data.tags !== undefined) {
    if (!Array.isArray(data.tags)) {
      errors.push(`${rel}: tags deve ser um array`);
    } else {
      const tagSet = new Set();
      for (const t of data.tags) {
        if (typeof t !== 'string' || !SLUG_RE.test(t)) errors.push(`${rel}: tag inválida ("${t}")`);
        if (tagSet.has(t)) errors.push(`${rel}: tag duplicada ("${t}")`);
        tagSet.add(t);
      }
    }
  }

  for (const field of ['title', 'location', 'audience']) {
    if (data[field] !== undefined) {
      if (typeof data[field] !== 'string' || CONTROL_OR_BIDI_RE.test(data[field])) {
        errors.push(`${rel}.${field}: controle/bidi não permitido`);
      }
      if (unsafeContentRe.test(String(data[field]))) {
        errors.push(`${rel}.${field}: contém HTML/script inseguro`);
      }
    }
  }
  for (const field of ['description']) {
    if (data[field] !== undefined) {
      if (typeof data[field] !== 'string' || MULTILINE_CONTROL_OR_BIDI_RE.test(data[field])) {
        errors.push(`${rel}.${field}: controle/bidi não permitido`);
      }
      if (unsafeContentRe.test(String(data[field]))) {
        errors.push(`${rel}.${field}: contém HTML/script inseguro`);
      }
    }
  }

  const piiText = [data.location, data.description, data.audience]
    .filter(Boolean)
    .join(' ')
    .replace(/\d{4}-\d{2}-\d{2}/g, '');
  if (PHONE_BR_RE.test(piiText)) errors.push(`${rel}: possível telefone/WhatsApp pessoal detectado`);
  if (CPF_RE.test(piiText)) errors.push(`${rel}: possível CPF detectado`);
  if (PERSONAL_EMAIL_RE.test(piiText)) errors.push(`${rel}: possível e-mail pessoal fora de @londrinahackerclub.com.br detectado`);
  if (RESIDENTIAL_RE.test(piiText)) errors.push(`${rel}: possível menção a endereço residencial detectada`);

  parsedEvents.push({
    slug: String(data.slug),
    startAt: Date.parse(String(data.start_at)),
    endAt: Date.parse(String(data.end_at)),
    updatedAt: Date.parse(String(data.updated_at || data.start_at)),
    status: String(data.status),
  });
}

parsedEvents.sort((a, b) => {
  if (b.startAt !== a.startAt) return b.startAt - a.startAt;
  if (b.endAt !== a.endAt) return b.endAt - a.endAt;
  if (b.updatedAt !== a.updatedAt) return b.updatedAt - a.updatedAt;
  return a.slug.localeCompare(b.slug);
});

// 5. Validate public/rss.xsl security
const xslPath = path.join(root, 'public/rss.xsl');
if (!fs.existsSync(xslPath)) {
  errors.push('public/rss.xsl: arquivo obrigatório ausente');
} else {
  const xsl = fs.readFileSync(xslPath, 'utf8');
  if (/disable-output-escaping\s*=\s*["']yes["']/i.test(xsl)) errors.push('public/rss.xsl: disable-output-escaping="yes" proibido');
  if (/<!(?:DOCTYPE|ENTITY)\b/i.test(xsl)) errors.push('public/rss.xsl: DOCTYPE/ENTITY proibido');
  if (/<\s*(script|iframe|object|embed|base|form)\b|\bon[a-z]+\s*=|javascript:|data\s*:\s*text\/html|\bdocument\s*\(/i.test(xsl)) {
    errors.push('public/rss.xsl: padrão inseguro (script/evento/document()) detectado');
  }
  if (/(?:href|src)\s*=\s*["']https?:\/\/|@import\s+["']?https?:\/\/|url\(\s*["']?https?:\/\//i.test(xsl)) {
    errors.push('public/rss.xsl: referência externa (CDN) proibida');
  }
  if (!/<meta[^>]*http-equiv=["']Content-Security-Policy["']/i.test(xsl)) {
    errors.push('public/rss.xsl: meta Content-Security-Policy obrigatório');
  }
}

// 6. Validate client-side scripts safety (no eval/document.write/RegExp/interpolated selectors)
const srcCodeFiles = walk(path.join(root, 'src'), (f) => /\.(astro|ts|js)$/.test(f));
for (const f of srcCodeFiles) {
  const rel = path.relative(root, f);
  const raw = fs.readFileSync(f, 'utf8');
  if (/document\.write\s*\(|\beval\s*\(|\bnew\s+Function\s*\(|\bouterHTML\b|\binsertAdjacentHTML\b/.test(raw)) {
    errors.push(`${rel}: sink DOM inseguro detectado`);
  }
  if (/querySelector(?:All)?\s*\(\s*`[^`]*\$\{/.test(raw)) {
    errors.push(`${rel}: interpolação direta em querySelector proibida`);
  }
  if (rel.startsWith('src/pages/') && rel !== 'src/pages/blog/[slug].astro') {
    if (/\binnerHTML\b|\bnew\s+RegExp\s*\(/.test(raw)) {
      errors.push(`${rel}: uso de innerHTML ou new RegExp() proibido em página`);
    }
  }
}

// 7. Zero-leak exclusive reference check
const scanTargets = [
  path.join(root, 'README.md'),
  ...walk(path.join(root, '.github'), (f) => /\.(md|ya?ml)$/.test(f)),
  ...walk(path.join(root, 'docs'), (f) => /\.md$/.test(f)),
  ...walk(path.join(root, 'src'), (f) => /\.(astro|md|ya?ml|ts|css|js)$/.test(f)),
  ...walk(path.join(root, 'public'), (f) => /\.(svg|txt|xsl)$/.test(f)),
];
for (const f of scanTargets) {
  const raw = fs.readFileSync(f, 'utf8');
  const m = raw.match(forbiddenRe);
  if (m) errors.push(`${path.relative(root, f)}: termo fora do escopo encontrado ("${m[0]}")`);
}

// 8. Build output checks when dist/ exists
const distDir = path.join(root, 'dist');
if (fs.existsSync(distDir)) {
  const expectedBase = normalizeBasePath();
  const required = [
    'CNAME',
    'index.html',
    'blog/index.html',
    'eventos/index.html',
    'rss.xml',
    'rss.xsl',
    'eventos.ics',
    '404.html',
    'favicon.svg',
    '.well-known/security.txt',
    'art/londrina-skyline-dia.png',
    'art/londrina-skyline-noite.png',
    ...parsedEvents.flatMap((ev) => [`eventos/${ev.slug}/index.html`, `eventos/${ev.slug}.ics`]),
  ];
  for (const rel of required) {
    if (!fs.existsSync(path.join(distDir, rel))) {
      errors.push(`dist/: artefato obrigatório ausente (${rel})`);
    }
  }

  const cnamePath = path.join(distDir, 'CNAME');
  if (fs.existsSync(cnamePath)) {
    const cname = fs.readFileSync(cnamePath, 'utf8').trim();
    if (cname !== 'lhc.seg.br') {
      errors.push(`dist/CNAME: esperado "lhc.seg.br", encontrado "${cname}"`);
    }
  }

  // Validate RSS XML strictly
  const rss = fs.readFileSync(path.join(distDir, 'rss.xml'), 'utf8');
  if (!rss.includes('<?xml version="1.0" encoding="UTF-8"?>')) errors.push('dist/rss.xml: prólogo XML UTF-8 ausente');
  if (!rss.includes(`<?xml-stylesheet href="${expectedBase}rss.xsl" type="text/xsl"?>`) &&
      !rss.includes(`<?xml-stylesheet type="text/xsl" href="${expectedBase}rss.xsl"?>`)) {
    errors.push(`dist/rss.xml: diretiva xml-stylesheet apontando para ${expectedBase}rss.xsl ausente`);
  }
  if (/<!(?:DOCTYPE|ENTITY)\b|<\s*script\b|[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/i.test(rss)) {
    errors.push('dist/rss.xml: conteúdo XML inseguro ou inválido detectado');
  }
  if (!rss.includes('xmlns:atom="http://www.w3.org/2005/Atom"') || !rss.includes('xmlns:dc="http://purl.org/dc/elements/1.1/"')) {
    errors.push('dist/rss.xml: namespaces atom/dc ausentes');
  }
  if (!rss.includes('<language>pt-BR</language>') || !rss.includes('<lastBuildDate>') || !rss.includes('<dc:creator>')) {
    errors.push('dist/rss.xml: metadados obrigatórios (language, lastBuildDate, dc:creator) ausentes');
  }
  const atomLinks = rss.match(/<atom:link\b[^>]*>/g) || [];
  const hasSelfAtomLink = atomLinks.some((tag) => {
    const hrefMatch = tag.match(/\bhref="([^"]+)"/);
    if (!hrefMatch) return false;
    return /\brel="self"/.test(tag) && hrefMatch[1].startsWith('https://') && hrefMatch[1].endsWith(`${expectedBase}rss.xml`);
  });
  if (!hasSelfAtomLink) {
    errors.push(`dist/rss.xml: atom:link rel="self" não corresponde ao base path ${expectedBase}`);
  }
  if (expectedBase !== '/' && rss.includes(`${expectedBase}${expectedBase.slice(1)}`)) {
    errors.push(`dist/rss.xml: duplicação de base path detectada (${expectedBase}${expectedBase.slice(1)})`);
  }

  // Validate ICS files (RFC 5545 CRLF + <= 75 octets + ordering)
  const validateIcsFile = (relPath, expectedCount, checkOrder) => {
    const ics = fs.readFileSync(path.join(distDir, relPath), 'utf8');
    if (/(?<!\r)\n/.test(ics)) errors.push(`${relPath}: contém LF sem CR (violação RFC 5545)`);
    if (!ics.endsWith('\r\n')) errors.push(`${relPath}: não termina com CRLF`);
    const physicalLines = ics.split('\r\n');
    for (let i = 0; i < physicalLines.length; i += 1) {
      if (Buffer.byteLength(physicalLines[i], 'utf8') > 75) {
        errors.push(`${relPath}: linha ${i + 1} excede 75 octetos UTF-8`);
        break;
      }
    }
    const unfolded = ics.replace(/\r\n[ \t]/g, '');
    if (!unfolded.includes('BEGIN:VCALENDAR') || !unfolded.includes('END:VCALENDAR') || !unfolded.includes('VERSION:2.0')) {
      errors.push(`${relPath}: estrutura VCALENDAR inválida`);
    }
    const blocks = unfolded.match(/BEGIN:VEVENT\r\n[\s\S]*?END:VEVENT/g) || [];
    if (blocks.length !== expectedCount) {
      errors.push(`${relPath}: esperado ${expectedCount} VEVENT(s), encontrado ${blocks.length}`);
    }
    const uids = [];
    for (const block of blocks) {
      for (const req of ['UID:', 'DTSTAMP:', 'DTSTART:', 'DTEND:', 'SUMMARY:', 'LOCATION:', 'DESCRIPTION:', 'STATUS:', 'URL:https://']) {
        if (!block.includes(req)) errors.push(`${relPath}: propriedade obrigatória "${req}" ausente em VEVENT`);
      }
      const uidM = block.match(/^UID:(.+?)@londrinahackerclub\.com\.br$/m);
      if (uidM) uids.push(uidM[1]);
    }
    if (checkOrder) {
      const expectedSlugs = parsedEvents.map((e) => e.slug);
      if (JSON.stringify(uids) !== JSON.stringify(expectedSlugs)) {
        errors.push(`${relPath}: ordem dos eventos diverge de mais atual -> mais velho (esperado: ${expectedSlugs.join(',')}; encontrado: ${uids.join(',')})`);
      }
    }
  };
  validateIcsFile('eventos.ics', parsedEvents.length, true);
  for (const ev of parsedEvents) {
    validateIcsFile(`eventos/${ev.slug}.ics`, 1, false);
  }

  // Verify newest-first blog ordering across Home, Blog index and RSS
  if (publishedPosts.length >= 2) {
    const targets = [
      { label: 'dist/index.html', content: fs.readFileSync(path.join(distDir, 'index.html'), 'utf8'), limit: 2 },
      { label: 'dist/blog/index.html', content: fs.readFileSync(path.join(distDir, 'blog/index.html'), 'utf8'), limit: publishedPosts.length },
      { label: 'dist/rss.xml', content: rss, limit: publishedPosts.length },
    ];
    for (const t of targets) {
      const subset = publishedPosts.slice(0, t.limit);
      let prevIdx = -1;
      for (const post of subset) {
        const needle = `blog/${post.slug}/`;
        const idx = t.content.indexOf(needle);
        if (idx === -1) errors.push(`${t.label}: artigo "${post.slug}" ausente`);
        else if (idx < prevIdx) errors.push(`${t.label}: ordenação fora do padrão mais novo primeiro em "${post.slug}"`);
        else prevIdx = idx;
      }
    }
  }

  // Verify newest-first events ordering across Home and Eventos index
  if (parsedEvents.length >= 2) {
    const evTargets = [
      { label: 'dist/index.html', content: fs.readFileSync(path.join(distDir, 'index.html'), 'utf8'), limit: 2 },
      { label: 'dist/eventos/index.html', content: fs.readFileSync(path.join(distDir, 'eventos/index.html'), 'utf8'), limit: parsedEvents.length },
    ];
    for (const t of evTargets) {
      const subset = parsedEvents.slice(0, t.limit);
      let prevIdx = -1;
      for (const ev of subset) {
        const needle = `eventos/${ev.slug}/`;
        const idx = t.content.indexOf(needle);
        if (idx === -1) errors.push(`${t.label}: evento "${ev.slug}" ausente`);
        else if (idx < prevIdx) errors.push(`${t.label}: ordenação de eventos fora do padrão mais atual primeiro em "${ev.slug}"`);
        else prevIdx = idx;
      }
    }
  }

  // Verify active event pages include Google Calendar + Outlook + .ics links
  const nowMs = Date.now();
  for (const ev of parsedEvents) {
    if (ev.status !== 'CANCELLED' && ev.endAt >= nowMs) {
      const html = fs.readFileSync(path.join(distDir, `eventos/${ev.slug}/index.html`), 'utf8');
      if (!html.includes('calendar.google.com/calendar/render')) errors.push(`dist/eventos/${ev.slug}/index.html: link do Google Agenda ausente`);
      if (!html.includes('outlook.live.com/calendar/0/deeplink/compose')) errors.push(`dist/eventos/${ev.slug}/index.html: link do Outlook ausente`);
      if (!html.includes(`eventos/${ev.slug}.ics`)) errors.push(`dist/eventos/${ev.slug}/index.html: link .ics ausente`);
    }
  }

  // Verify TOC placement after intro summary (and before first non-Resumo <h2>)
  for (const post of publishedPosts) {
    const articleHtmlPath = path.join(distDir, `blog/${post.slug}/index.html`);
    if (!fs.existsSync(articleHtmlPath)) continue;
    const html = fs.readFileSync(articleHtmlPath, 'utf8');
    const tocIdx = html.indexOf('class="article-toc"');
    if (tocIdx !== -1) {
      const proseIdx = html.indexOf('<div class="prose">');
      if (proseIdx === -1 || tocIdx < proseIdx) {
        errors.push(`dist/blog/${post.slug}/index.html: article-toc deve estar dentro de .prose (após o resumo inicial)`);
      } else {
        const between = html.slice(proseIdx, tocIdx);
        if (!/<p\b/.test(between)) {
          errors.push(`dist/blog/${post.slug}/index.html: article-toc apareceu antes do resumo/parágrafo inicial`);
        }
        const afterToc = html.slice(tocIdx);
        const h2Idx = afterToc.indexOf('<h2');
        if (h2Idx === -1) {
          errors.push(`dist/blog/${post.slug}/index.html: nenhum <h2> encontrado após article-toc`);
        }
      }
      if (/>\s*Resumo\s*</i.test(html.slice(tocIdx, html.indexOf('</nav>', tocIdx)))) {
        errors.push(`dist/blog/${post.slug}/index.html: item "Resumo" não deve aparecer dentro do índice`);
      }
    }
  }

  // Verify no template leaked into dist/blog/ or dist/eventos/
  for (const section of ['blog', 'eventos']) {
    const sectionDir = path.join(distDir, section);
    if (!fs.existsSync(sectionDir)) continue;
    for (const entry of fs.readdirSync(sectionDir)) {
      const cleanEntry = entry.replace(/\.(html|ics)$/i, '');
      if (isTemplateName(cleanEntry)) {
        errors.push(`dist/${section}/${entry}: arquivo template não pode ser publicado no site`);
      }
    }
  }

  // Global HTML checks: zero-CDN, target="_blank" rel="noopener noreferrer", and SRI
  const relRe = /\brel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
  const hrefRe = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
  const srcRe = /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
  const integrityRe = /\bintegrity\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
  const crossoriginRe = /\bcrossorigin\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
  const readTagAttr = (tag, re) => {
    const m = tag.match(re);
    return m ? (m[1] ?? m[2] ?? m[3] ?? '') : null;
  };
  const sriHashCache = new Map();
  const resolvedDistDir = path.resolve(distDir);

  const distHtml = walk(distDir, (f) => f.endsWith('.html'));
  for (const f of distHtml) {
    const rel = path.relative(root, f);
    const html = fs.readFileSync(f, 'utf8');
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com/i.test(html)) {
      errors.push(`${rel}: referência externa a CDN proibida`);
    }
    const blankLinks = html.match(/<a\b[^>]*target\s*=\s*["']_blank["'][^>]*>/gi) || [];
    for (const tag of blankLinks) {
      if (!/\brel\s*=\s*["'][^"']*\bnoopener\b[^"']*\bnoreferrer\b[^"']*["']/i.test(tag) &&
          !/\brel\s*=\s*["'][^"']*\bnoreferrer\b[^"']*\bnoopener\b[^"']*["']/i.test(tag)) {
        errors.push(`${rel}: link target="_blank" sem rel="noopener noreferrer"`);
      }
    }

    const subresourceTags = html.match(/<(?:link|script)\b[^>]*>/gi) || [];
    for (const tag of subresourceTags) {
      const isLink = /^<link\b/i.test(tag);
      let rawUrl = null;
      if (isLink) {
        const relAttr = readTagAttr(tag, relRe);
        if (!relAttr) continue;
        const tokens = relAttr.toLowerCase().split(/\s+/);
        if (!tokens.includes('stylesheet') && !tokens.includes('modulepreload')) continue;
        rawUrl = readTagAttr(tag, hrefRe);
      } else {
        rawUrl = readTagAttr(tag, srcRe);
      }
      if (!rawUrl || /^(?:https?:|\/\/|data:)/i.test(rawUrl)) continue;

      const integrity = readTagAttr(tag, integrityRe);
      if (!integrity || !/^sha384-[A-Za-z0-9+/=]+$/.test(integrity)) {
        errors.push(`${rel}: recurso "${rawUrl}" sem integrity="sha384-..." válido`);
        continue;
      }
      const crossorigin = readTagAttr(tag, crossoriginRe);
      if (crossorigin !== 'anonymous') {
        errors.push(`${rel}: recurso "${rawUrl}" sem crossorigin="anonymous"`);
      }

      const cleanUrl = rawUrl.split(/[?#]/, 1)[0];
      let decoded;
      try {
        decoded = decodeURIComponent(cleanUrl);
      } catch {
        errors.push(`${rel}: URL de recurso malformada ("${rawUrl}")`);
        continue;
      }
      let assetRel = decoded;
      if (expectedBase !== '/' && assetRel.startsWith(expectedBase)) {
        assetRel = assetRel.slice(expectedBase.length);
      } else if (assetRel.startsWith('/')) {
        assetRel = assetRel.slice(1);
      }
      const assetPath = path.resolve(resolvedDistDir, assetRel);
      if (!assetPath.startsWith(resolvedDistDir + path.sep) || !fs.existsSync(assetPath) || !fs.statSync(assetPath).isFile()) {
        errors.push(`${rel}: arquivo local referenciado ausente em dist/ ("${rawUrl}")`);
        continue;
      }
      let expectedHash = sriHashCache.get(assetPath);
      if (!expectedHash) {
        expectedHash = `sha384-${crypto.createHash('sha384').update(fs.readFileSync(assetPath)).digest('base64')}`;
        sriHashCache.set(assetPath, expectedHash);
      }
      if (integrity !== expectedHash) {
        errors.push(`${rel}: hash SRI divergente para "${rawUrl}" (encontrado ${integrity}, esperado ${expectedHash})`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Falhas na validação:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(
  `PASS: ${labelNames.size} labels, ${formFiles.length} issue forms, ${blogFiles.length} artigos, ${eventFiles.length} eventos, ${scanTargets.length} arquivos auditados${fs.existsSync(distDir) ? ' e artefatos dist/ verificados' : ''}.`
);
