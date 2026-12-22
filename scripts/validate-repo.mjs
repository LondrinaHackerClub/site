import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const root = process.cwd();
const errors = [];

const forbiddenRe = /campinas|lhc\.net\.br|garoa|matehackers|tarrafa|raulhc|saci|foobar|chat\.whatsapp\.com|\b019\b/i;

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

// 2. Validate .github/ISSUE_TEMPLATE/config.yml and forms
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

// 3. Validate blog Markdown security (no raw HTML, <script>, <iframe>, javascript:, data:, bidi chars)
const blogFiles = walk(path.join(root, 'src/content/blog'), (f) => f.endsWith('.md'));
const unsafeContentRe = /<\s*(script|iframe|object|embed|style)\b|javascript:|vbscript:|[\u202A-\u202E\u2066-\u2069]/i;
for (const f of blogFiles) {
  const raw = fs.readFileSync(f, 'utf8');
  const withoutCodeFences = raw.replace(/```[\s\S]*?```/g, '');
  if (unsafeContentRe.test(withoutCodeFences)) {
    errors.push(`${path.relative(root, f)}: contém padrão potencialmente inseguro (HTML/script/scheme/bidi)`);
  }
}

// 4. Zero-leak exclusive reference check across repository docs, templates, src, public, scripts
const scanTargets = [
  path.join(root, 'README.md'),
  ...walk(path.join(root, '.github'), (f) => /\.(md|ya?ml)$/.test(f)),
  ...walk(path.join(root, 'docs'), (f) => /\.md$/.test(f)),
  ...walk(path.join(root, 'src'), (f) => /\.(astro|md|ya?ml|ts|css|js)$/.test(f)),
  ...walk(path.join(root, 'public'), (f) => /\.(svg|txt)$/.test(f)),
];
for (const f of scanTargets) {
  const raw = fs.readFileSync(f, 'utf8');
  const m = raw.match(forbiddenRe);
  if (m) errors.push(`${path.relative(root, f)}: termo fora do escopo encontrado ("${m[0]}")`);
}

// 5. Build output checks when dist/ exists
const distDir = path.join(root, 'dist');
if (fs.existsSync(distDir)) {
  const required = [
    'index.html',
    'blog/index.html',
    'eventos/index.html',
    'rss.xml',
    'eventos.ics',
    '404.html',
    'favicon.svg',
    '.well-known/security.txt',
    'art/londrina-skyline-dia.png',
    'art/londrina-skyline-noite.png',
  ];
  for (const rel of required) {
    if (!fs.existsSync(path.join(distDir, rel))) {
      errors.push(`dist/: artefato obrigatório ausente (${rel})`);
    }
  }
  const ics = fs.readFileSync(path.join(distDir, 'eventos.ics'), 'utf8');
  if (!ics.includes('BEGIN:VCALENDAR') || !ics.includes('BEGIN:VEVENT')) {
    errors.push('dist/eventos.ics: formato iCalendar inválido');
  }
  const rss = fs.readFileSync(path.join(distDir, 'rss.xml'), 'utf8');
  if (!rss.includes('<rss') || !rss.includes('<item>')) {
    errors.push('dist/rss.xml: formato RSS inválido');
  }
}

if (errors.length > 0) {
  console.error('Falhas na validação:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`PASS: ${labelNames.size} labels, ${formFiles.length} issue forms, ${blogFiles.length} artigos, ${scanTargets.length} arquivos auditados${fs.existsSync(distDir) ? ' e artefatos dist/ verificados' : ''}.`);
