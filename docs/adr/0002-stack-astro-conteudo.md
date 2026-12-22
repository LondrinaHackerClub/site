# 0002 — Stack estática Astro e estrutura física de conteúdo

- **Status:** Aceita
- **Data:** 2026-12-21

## Contexto

Seguindo os princípios registrados na [ADR 0001](0001-principios-solucao.md), o site do **Londrina Hacker Clube (LHC — Londrina/PR · 043)** precisava de um gerador estático (SSG) que oferecesse:

- **Zero framework JavaScript no cliente** nas páginas de leitura (apenas micro-script inline de tema, filtros progressivos nas listagens e Mermaid v13 *lazy* local sob demanda para diagramas estendidos).
- **Markdown puro** sem exigir extensões proprietárias nem lock-in de conteúdo.
- **Validação de metadados em tempo de build** (evitando datas inválidas, *slugs* quebrados ou falta de `alt`).
- **Geração nativa de RSS e iCalendar (`.ics`)** a partir dos mesmos arquivos versionados no Git.
- **Fontes auto-hospedadas** em `.woff2` (zero CDNs externas) e **`BASE_PATH` configurável** para funcionar tanto no subcaminho do GitHub Pages quanto em domínio próprio futuro.

## Decisão

Adotamos **Astro 7.x** em modo estático (`output: 'static'`) com **TypeScript estrito** e:

- **Coleções de conteúdo (`src/content.config.ts`):**
  - Artigos do blog em **`src/content/blog/`** (Markdown puro com frontmatter validado por Zod).
  - Eventos do calendário em **`src/content/eventos/`** (YAML validado por Zod, mapeável 1:1 para RFC 5545 / `.ics`).
- **Endpoints estáticos:** `/rss.xml` (via `@astrojs/rss`, com stylesheet XSLT 1.0 local `/rss.xsl`, `atom:link rel="self"`, `dc:creator` e `lastBuildDate`), `/eventos.ics` e `/eventos/<slug>.ics` (RFC 5545 com CRLF estrito e *line folding* UTF-8 em `<= 75` octetos), além de geração estática de links para Google Agenda, Outlook Web/Live e mapas/salas online.
- **Tipografia local:** pacotes `@fontsource/silkscreen`, `@fontsource/pixelify-sans`, `@fontsource/vt323`, `@fontsource/ibm-plex-sans` e `@fontsource/ibm-plex-mono` (apenas subsets `latin` e `latin-ext`, `font-display: swap`).
- **Markdown enriquecido e destaque de código:** GFM, alertas GitHub em PT-BR, KaTeX auto-hospedado, índice automático (TOC), renderização híbrida de 21 diagramas Mermaid (`beautiful-mermaid` estático + `mermaid` v13 *lazy* local) e Shiki com temas retrô 16-bit customizados (`lhcRetroLight` / `lhcRetroDark`).
- **Deploy e CI:** GitHub Actions com permissões mínimas e ações fixadas por commit SHA completo (`.github/workflows/ci.yml` e `.github/workflows/deploy-pages.yml`).

## Alternativas consideradas

- **Hugo / Zola:** excelentes e rápidos, porém exigem binários externos fora do ecossistema Node já disponível na maioria das máquinas e dificultam validação integrada de YAML/JSON/HTML/TS em uma única suíte.
- **HTML/CSS manual sem gerador:** inviabiliza escalabilidade de blog por Pull Request, validação de schema e geração automática de RSS e `.ics`.
- **Frameworks SPA pesados:** descartados por enviarem JavaScript desnecessário para páginas estáticas de leitura e prejudicarem Core Web Vitals.

## Consequências

- **Positivas:** zero framework JS nas páginas de leitura, tipagem forte nos contratos do blog e dos eventos, manutenção simples para voluntários e portabilidade total dos arquivos Markdown/YAML.
- **Trade-offs:** exige Node.js (`>= 22.23.4`; o CI executa **Node.js 24 LTS**) para desenvolvimento e build local; mitigado pelo fluxo sem CLI documentado em [`docs/guia-blog.md`](../guia-blog.md) e [`docs/guia-eventos.md`](../guia-eventos.md).
- **Ações decorrentes:**
  - `docs/guia-blog.md` registra `src/content/blog/` e as extensões Markdown suportadas.
  - `docs/guia-eventos.md` registra `src/content/eventos/`, os status padronizados e a geração automática de links e `.ics`.
  - `.github/PULL_REQUEST_TEMPLATE/evento.md` padroniza o fluxo de cadastro de eventos via Pull Request.
  - `.github/CONTRIBUTING.md` documenta os comandos `npm ci`, `npm run dev`, `npm run check`, `npm run build` e `npm run validate`.
