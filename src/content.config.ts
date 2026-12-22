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
  schema: z.object({
    title: z.string().min(4),
    slug: slugSchema,
    start_at: isoWithOffset,
    end_at: isoWithOffset,
    updated_at: isoWithOffset.optional(),
    modality: z.enum(['presencial', 'online', 'hibrido']),
    location: z.string().min(3),
    accessibility_notes: z.string().optional(),
    audience: z.string().optional(),
    description: z.string().min(10),
    status: z.enum(['CONFIRMED', 'TENTATIVE', 'CANCELLED']),
    rsvp_url: z.url({ protocol: /^https$/ }).optional(),
  }),
});

export const collections = { blog, eventos };
