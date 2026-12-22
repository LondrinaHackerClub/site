# Guia do Blog — Londrina Hacker Clube (LHC)

O blog do **Londrina Hacker Clube — Londrina/PR (043)** é construído com artigos em **Markdown puro** versionados no repositório e publicados via Pull Request. Este guia é a fonte canônica do contrato editorial, de mídia, segurança e privacidade. *(Para cadastrar eventos no calendário, use [`docs/guia-eventos.md`](guia-eventos.md).)*

> **Diretório físico:** os artigos ficam em **`src/content/blog/`** (ex.: `src/content/blog/<slug>.md`), conforme a [ADR 0002](adr/0002-stack-astro-conteudo.md). O contrato lógico abaixo é validado automaticamente no build.

## 1. Como enviar um artigo

### Opção A — Fluxo sem linha de comando (iniciantes)
Abra uma issue usando o formulário [`03-artigo-blog.yml`](../.github/ISSUE_TEMPLATE/03-artigo-blog.yml), selecione **"Quero enviar o rascunho em Markdown aqui para apoio na abertura do PR"** e cole o texto. A equipe mantenedora revisa e ajuda a publicar via Pull Request.

### Opção B — Fluxo via Git e Pull Request
1. Opcionalmente, abra uma pauta em [`03-artigo-blog.yml`](../.github/ISSUE_TEMPLATE/03-artigo-blog.yml).
2. Crie a branch `blog/<slug-do-artigo>` a partir da `main`.
3. Faça um commit atômico seguindo Conventional Commits:
   ```text
   docs(blog): adiciona artigo sobre <tema>
   ```
4. Abra o Pull Request usando o **template dedicado** [`.github/PULL_REQUEST_TEMPLATE/artigo-blog.md`](../.github/PULL_REQUEST_TEMPLATE/artigo-blog.md):
   - Acrescente `?expand=1&template=artigo-blog.md` ao final da URL de comparação do GitHub, **ou**
   - Execute `gh pr create --template artigo-blog.md`.
5. **Escopo único:** o PR de artigo altera **somente** o texto e as mídias do artigo — nunca toque `.github/`, `CNAME` ou arquivos de configuração de build.

## 2. Contrato de metadados (frontmatter YAML)

Todo artigo usa Markdown puro (sem MDX, *shortcodes* ou extensões proprietárias) com frontmatter YAML agnóstico de framework e permalink estável **`/blog/<slug>/`**:

```yaml
---
title: "Primeiros passos com análise de firmware em bancada"
slug: "primeiros-passos-analise-firmware"
summary: "Guia prático para identificar interfaces seriais e extrair firmware com segurança."
published_at: "2027-01-23T14:00-03:00"
updated_at: "2027-01-25T10:30-03:00" # opcional
authors:
  - name: "Seu Nome Público ou Apelido"
    handle: "@seu-usuario" # opcional
tags:
  - "hardware"
  - "seguranca"
cover: "capa.webp" # opcional
cover_alt: "Descrição objetiva da imagem de capa" # obrigatório se houver cover
draft: false
lang: "pt-BR"
---
```

- **`slug`:** único, `kebab-case` ASCII (`[a-z0-9-]`), **imutável** e nunca reutilizado após remoção — preserva URLs compartilhadas e `<guid>` no feed RSS (`/rss.xml`).
- **`published_at` / `updated_at`:** ISO-8601 com deslocamento explícito de Brasília (`-03:00`, fuso `America/Sao_Paulo`), evitando divergências em builds UTC.
- **`summary`:** texto puro (1 a 2 frases) usado em listagens, compartilhamento e feeds.
- **`authors`:** aceita apelido ou `@handle`; **nome civil e e-mail pessoal não são exigidos**.

## 3. Extensões Markdown suportadas (padrão GitHub)

O blog utiliza Markdown estático enriquecido no build (sem JS no navegador e sem CDNs externos):

- **GitHub Flavored Markdown (GFM):** tabelas, listas de tarefas (`- [x]` / `- [ ]`), texto riscado (`~~texto~~`), autolinks e notas de rodapé (`[^1]`).
- **Alertas do GitHub:** `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]` e `> [!CAUTION]` (títulos localizados automaticamente para PT-BR).
- **Diagramas Mermaid:** os 6 tipos principais (`flowchart`, `sequenceDiagram`, `stateDiagram-v2`, `classDiagram`, `erDiagram` e `xychart-beta`) compilam em SVG 100% estático no build via `beautiful-mermaid` (zero Playwright, zero JS). Os demais tipos oficiais do Mermaid (`pie`, `gantt`, `gitGraph`, `timeline`, `mindmap`, `journey`, `quadrantChart`, `requirementDiagram`, `sankey-beta`, `C4Context`, `kanban`, `packet-beta`, `block-beta`, `architecture-beta` e `radar-beta`) são renderizados localmente via `mermaid` v13 com carregamento *lazy* e troca automática entre Claro e Escuro (zero CDNs externos). Veja os recursos em ação no artigo [Bem-vindo ao novo site do Londrina Hacker Clube](../src/content/blog/bem-vindo-ao-novo-site-do-lhc.md).
- **Fórmulas matemáticas (KaTeX):** `$inline$` e `$$bloco$$` com CSS auto-hospedado.
- **Emojis e links de seção:** shortcodes (`:coffee:`, `:rocket:`) e âncoras `#` automáticas em títulos.
- **Tags HTML seguras permitidas:** `<details>`/`<summary>`, `<kbd>`, `<mark>`, `<sub>`, `<sup>`, `<abbr>`, `<figure>` e `<figcaption>`.
- **Blocos de código retrô:** realce de sintaxe via Shiki com temas 16-bit customizados (Claro sobre `#EBF3FC` / Escuro Borland Turbo Pascal sobre `#080D1F`), barra de título fixa no scroll mobile e `tabindex="0"` para rolagem por teclado.
- **Recursos de navegação e descoberta:** índice automático (*TOC*) gerado a partir de `##` e `###` e inserido automaticamente **após** os parágrafos iniciais de resumo/introdução (imediatamente antes da primeira seção `##`, sem incluir eventual heading `Resumo` no índice), ordenação **mais atual → mais velho**, busca e filtro por tag no `/blog/` (com *progressive enhancement*) e feed **RSS 2.0** estilizado via `rss.xsl` em `/rss.xml` (com suporte automático a tema claro e escuro).

## 4. Regras de escrita, acessibilidade e segurança

- **Idioma e tom:** **PT-BR** claro, técnico e acolhedor, sem jargões excludentes e sem piadas internas que afastem iniciantes.
- **Semântica Markdown:**
  - Comece o texto em **`##`** (o `<h1>` é renderizado pelo layout da página), sem pular níveis de título.
  - Use texto descritivo em links (evite *"clique aqui"*).
  - Declare sempre a linguagem em blocos de código (ex.: `` ```bash ``, `` ```python ``, `` ```c ``).
- **Segurança de conteúdo (obrigatório):**
  - **Proibido** HTML ativo/perigoso (`<script>`, `<iframe>`, `<object>`, `<embed>`, `<style>`, `<svg>`, `<form>`, `<input>`, atributos `on*`).
  - **Proibido** esquemas `javascript:`, `vbscript:` ou `data:text/html` em links/imagens.
  - Use URLs `https://` diretas e verificáveis (sem encurtadores opacos).
  - Proibido incluir caracteres Unicode invisíveis ou bidi (mitigação contra *Trojan Source*).
  - Nunca publique segredos, credenciais, IPs internos sensíveis ou informações privadas de terceiros.

## 5. Imagens, mídia, desempenho e privacidade

- **Sem *hotlinking* externo:** toda imagem deve ser versionada localmente no repositório.
- **Formatos e orçamentos:**
  - **Fotos e capturas de tela:** WebP ou AVIF, largura máxima **`1600 px`**, peso alvo **`≤ 150 KB`** (teto rígido **`250 KB`**).
  - **Sprites e arte pixel art:** PNG-8 indexado ou WebP lossless **`≤ 30 KB`**, seguindo a grade e a paleta de [`docs/identidade-visual.md`](identidade-visual.md).
  - **Proibido GIF pesado:** prefira imagem estática ou MP4/WebM mudo / WebP animado (`≤ 500 KB`) compatível com `prefers-reduced-motion`.
  - **SVG:** evite SVG bruto não verificado; quando necessário, remova `<script>`, eventos `on*`, `<foreignObject>` e referências externas.
- **Exibição e Core Web Vitals:**
  - Todo elemento visual exige texto alternativo (**`alt`**) descritivo.
  - Declare dimensões explícitas (`width`/`height`) para evitar deslocamento de layout (CLS); a imagem de capa não deve usar `loading="lazy"` (LCP).
  - Não aplique efeito pixelado em fotos ou capturas de tela.
  - Verifique a legibilidade de diagramas e imagens com fundo transparente nos modos **claro ("Dia no Calçadão")** e **escuro ("Noite no Igapó")**.
- **Privacidade e metadados (LGPD):**
  - Remova obrigatoriamente metadados EXIF/GPS antes do commit (por exemplo: `exiftool -all= imagem.webp`).
  - Mascare e-mails, tokens, abas pessoais e caminhos locais (`/home/<usuário>`) em capturas de tela e logs.
  - Garanta consentimento prévio caso haja pessoas identificáveis em fotos (e autorização de responsável legal para menores — LGPD Art. 14).

## 6. Licenciamento

Enquanto não houver decisão formal em ADR para licenciamento dual (por exemplo, código sob GNU AGPLv3 e artigos/mídia sob CC BY-SA 4.0), todo artigo e mídia versionados neste repositório ficam cobertos pela licença vigente em [`LICENSE`](../LICENSE) (**GNU AGPLv3**). Ao abrir o PR, confirme que o conteúdo é de autoria própria ou possui autorização explícita e créditos documentados.
