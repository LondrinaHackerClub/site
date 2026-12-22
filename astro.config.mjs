import { defineConfig } from 'astro/config';
import { remarkAlert } from 'remark-github-blockquote-alert';
import remarkMath from 'remark-math';
import remarkEmoji from 'remark-emoji';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import remarkMermaidStatic from './src/plugins/remark-mermaid-static.mjs';
import rehypeCodeFrame from './src/plugins/rehype-code-frame.mjs';
import rehypeArticleToc from './src/plugins/rehype-article-toc.mjs';
import astroSri from './src/plugins/astro-sri.mjs';
import { lhcRetroLight, lhcRetroDark } from './src/styles/shiki-retro-themes.mjs';

const siteUrl = process.env.SITE_URL || 'https://lhc.seg.br';
const basePath = process.env.BASE_PATH || '/';

export default defineConfig({
  site: siteUrl,
  base: basePath,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [astroSri({ base: basePath })],
  markdown: {
    gfm: true,
    remarkRehype: {
      footnoteLabel: 'Notas de rodapé',
      footnoteBackLabel: 'Voltar ao conteúdo',
      footnoteLabelTagName: 'h2',
    },
    remarkPlugins: [remarkMermaidStatic, remarkAlert, remarkMath, remarkEmoji],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'append',
          properties: {
            className: ['heading-anchor'],
            ariaLabel: 'Link direto para esta seção',
          },
          content: {
            type: 'element',
            tagName: 'span',
            properties: { ariaHidden: 'true' },
            children: [],
          },
        },
      ],
      rehypeKatex,
      rehypeCodeFrame,
      rehypeArticleToc,
    ],
    shikiConfig: {
      themes: {
        light: lhcRetroLight,
        dark: lhcRetroDark,
      },
      wrap: false,
    },
  },
});
