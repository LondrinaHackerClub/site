import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const isoWithOffset = z
  .string()
  .regex(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/,
    'Use ISO-8601 com offset explícito (ex.: 2027-01-23T14:00-03:00).'
  )
  .refine((v) => !Number.isNaN(Date.parse(v)), 'Data ISO-8601 inválida.');

const slugSchema = z.string().regex(
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  'Use apenas kebab-case ASCII (a-z, 0-9 e hífen).'
);

const CONTROL_OR_BIDI_RE = /[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/;
const MULTILINE_CONTROL_OR_BIDI_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/;

const SHORTENER_HOSTS = [
  'bit.ly',
  'bitly.com',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'maps.app.goo.gl',
  'ow.ly',
  'is.gd',
  'v.gd',
  'rebrand.ly',
  'cutt.ly',
  'shorturl.at',
  'rb.gy',
  'tiny.cc',
  'buff.ly',
  's.id',
  'bit.do',
  'shrtco.de',
  'encurtador.com.br',
  'migre.me',
  'abre.ai',
  'wa.me',
  ['chat', 'whatsapp', 'com'].join('.'),
  'linktr.ee',
];

const PRIVATE_HOST_RE =
  /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|169\.254\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|0\.0\.0\.0|\[::1\]|\[f[cd][0-9a-f]{2}:|\[fe80:)$/i;

const SENSITIVE_QUERY_KEY_RE =
  /^(pwd|pass|passcode|password|token|secret|key|auth|authuser|invite_code|email|phone|tel|cpf)$/i;

function isBlockedHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^www\./, '');
  if (PRIVATE_HOST_RE.test(host) || host.startsWith('xn--') || host.endsWith('.local') || host.endsWith('.internal')) {
    return true;
  }
  return SHORTENER_HOSTS.some((d) => host === d || host.endsWith(`.${d}`));
}

function safeHttpsUrl(opts?: { kind?: 'rsvp' | 'location' | 'online' }) {
  return z
    .string()
    .trim()
    .max(512, 'URL excede 512 caracteres.')
    .refine((v) => !CONTROL_OR_BIDI_RE.test(v), 'URL contém caracteres de controle ou bidi.')
    .pipe(z.url({ protocol: /^https$/ }))
    .superRefine((v, ctx) => {
      const u = new URL(v);
      const host = u.hostname.toLowerCase();
      if (u.username || u.password) {
        ctx.addIssue({ code: 'custom', message: 'URL não pode conter credenciais (user:pass@).' });
      }
      if (isBlockedHost(host)) {
        ctx.addIssue({
          code: 'custom',
          message: 'Use URL https:// direta e verificável (sem encurtadores opacos, hosts privados, punycode ou convites de WhatsApp).',
        });
      }
      for (const key of u.searchParams.keys()) {
        if (SENSITIVE_QUERY_KEY_RE.test(key)) {
          ctx.addIssue({ code: 'custom', message: `Parâmetro sensível proibido na URL: ${key}` });
        }
      }
      if (opts?.kind === 'location') {
        const isOsm = host === 'openstreetmap.org' || host === 'www.openstreetmap.org';
        const isGmaps =
          host === 'maps.google.com' ||
          ((host === 'google.com' || host === 'www.google.com') && u.pathname.startsWith('/maps'));
        if (!isOsm && !isGmaps) {
          ctx.addIssue({
            code: 'custom',
            message: 'location_url deve usar URL canônica do OpenStreetMap ou Google Maps (/maps).',
          });
        }
      }
      if (opts?.kind === 'online') {
        if (host === 'meet.google.com' && (!/^\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(u.pathname) || u.search !== '')) {
          ctx.addIssue({
            code: 'custom',
            message: 'Google Meet deve usar formato /xxx-xxxx-xxx sem query params.',
          });
        }
      }
    });
}

const singleLineText = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine((v) => !CONTROL_OR_BIDI_RE.test(v), 'Campo deve ser linha única sem caracteres de controle ou bidi.');

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(4),
    slug: slugSchema,
    summary: z.string().min(10).max(240),
    published_at: isoWithOffset,
    updated_at: isoWithOffset.optional(),
    authors: z.array(
      z.object({
        name: z.string().min(1),
        handle: z.string().optional(),
      })
    ).min(1),
    tags: z.array(slugSchema).default([]),
    cover: z.string().optional(),
    cover_alt: z.string().optional(),
    draft: z.boolean().default(false),
    lang: z.literal('pt-BR').default('pt-BR'),
  }).refine((d) => !d.cover || Boolean(d.cover_alt), {
    message: 'cover_alt é obrigatório quando cover estiver definido.',
  }),
});

const eventos = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/eventos' }),
  schema: z
    .object({
      title: singleLineText(4, 160),
      slug: slugSchema,
      start_at: isoWithOffset,
      end_at: isoWithOffset,
      updated_at: isoWithOffset.optional(),
      modality: z.enum(['presencial', 'online', 'hibrido']),
      location: singleLineText(3, 240),
      location_url: safeHttpsUrl({ kind: 'location' }).optional(),
      online_url: safeHttpsUrl({ kind: 'online' }).optional(),
      tags: z.array(slugSchema).default([]),
      accessibility_notes: z
        .string()
        .trim()
        .min(3)
        .refine((v) => !MULTILINE_CONTROL_OR_BIDI_RE.test(v), 'Texto contém caracteres de controle ou bidi.')
        .optional(),
      audience: singleLineText(3, 180).optional(),
      description: z
        .string()
        .trim()
        .min(10)
        .refine((v) => !MULTILINE_CONTROL_OR_BIDI_RE.test(v), 'Texto contém caracteres de controle ou bidi.'),
      status: z.enum(['CONFIRMED', 'TENTATIVE', 'CANCELLED']),
      rsvp_url: safeHttpsUrl({ kind: 'rsvp' }).optional(),
    })
    .strict()
    .superRefine((d, ctx) => {
      if (Date.parse(d.end_at) <= Date.parse(d.start_at)) {
        ctx.addIssue({
          code: 'custom',
          path: ['end_at'],
          message: 'end_at deve ser estritamente posterior a start_at.',
        });
      }
      if (d.modality === 'online' && d.location_url) {
        ctx.addIssue({
          code: 'custom',
          path: ['location_url'],
          message: 'location_url só se aplica a eventos presenciais ou híbridos; use online_url.',
        });
      }
      if (d.modality === 'presencial' && d.online_url) {
        ctx.addIssue({
          code: 'custom',
          path: ['online_url'],
          message: 'online_url só se aplica a eventos online ou híbridos; use location_url ou rsvp_url.',
        });
      }
      if (new Set(d.tags).size !== d.tags.length) {
        ctx.addIssue({
          code: 'custom',
          path: ['tags'],
          message: 'tags não pode conter valores duplicados.',
        });
      }
    }),
});

export const collections = { blog, eventos };
