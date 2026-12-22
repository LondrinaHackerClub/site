# Guia do Blog — Londrina Hacker Clube (LHC)

O blog do **Londrina Hacker Clube — Londrina/PR (043)** é construído com artigos em **Markdown puro** versionados no repositório e publicados via Pull Request. Este guia é a fonte canônica do contrato editorial, de mídia, segurança e privacidade. *(Para cadastrar eventos no calendário, use [`docs/guia-eventos.md`](guia-eventos.md).)*

> **Diretório físico:** os artigos ficam em **`src/content/blog/`** (ex.: `src/content/blog/<slug>.md`), conforme a [ADR 0002](adr/0002-stack-astro-conteudo.md). O contrato lógico abaixo é validado automaticamente no build.

## 1. Como enviar um artigo

### Opção A — Fluxo sem linha de comando (iniciantes)
Abra uma issue usando o formulário [`03-artigo-blog.yml`](../.github/ISSUE_TEMPLATE/03-artigo-blog.yml), selecione **"Quero enviar o rascunho em Markdown aqui para apoio na abertura do PR"** e cole o texto. A equipe mantenedora revisa e ajuda a publicar via Pull Request.

### Onde ficam os artigos e o template

- **Diretório dos artigos publicados:** **`src/content/blog/<slug>.md`** *(cada arquivo `.md` com `draft: false` vira `/blog/<slug>/` no site e entra no `/rss.xml`)*.
- **Template oficial (fora do site):** [`docs/templates/artigo-template.md`](templates/artigo-template.md). Esse arquivo **não** aparece no site publicado — copie-o para `src/content/blog/<seu-slug>.md` e **nunca** edite o template original.

### Opção B — Fluxo completo via Fork, Merge e Pull Request (Git)

1. *(Opcional)* Abra uma pauta em [`03-artigo-blog.yml`](../.github/ISSUE_TEMPLATE/03-artigo-blog.yml).
2. **Faça um Fork** de [`LondrinaHackerClub/site`](https://github.com/LondrinaHackerClub/site) no botão **Fork** do GitHub.
3. **Clone o seu Fork e adicione o repositório oficial (`upstream`):**
   ```bash
   git clone https://github.com/<seu-usuario>/site.git
   cd site
   git remote add upstream https://github.com/LondrinaHackerClub/site.git
   ```
4. **Sincronize (`fetch` + `merge`) com a `main` oficial e crie sua branch:**
   ```bash
   git fetch upstream
   git checkout main
   git merge upstream/main
   git checkout -b blog/<slug-do-artigo>
   ```
5. **Copie o template para o diretório de artigos** (usando o slug real do seu artigo):
   ```bash
   cp docs/templates/artigo-template.md src/content/blog/<slug-do-artigo>.md
   ```
   Edite o novo arquivo removendo os comentários de instrução do template. Se precisar de imagens, salve localmente no repositório (ex.: `src/assets/`).
6. **Valide localmente:**
   ```bash
   npm ci
   npm run check && npm run build && npm run validate
   ```
7. **Faça commit atômico e envie para o seu Fork:**
   ```bash
   git add src/content/blog/<slug-do-artigo>.md
   git commit -m "docs(blog): adiciona artigo sobre <tema>"
   git push -u origin blog/<slug-do-artigo>
   ```
8. **Abra o Pull Request contra `LondrinaHackerClub/site` (`main`)** usando o **template dedicado** [`.github/PULL_REQUEST_TEMPLATE/artigo-blog.md`](../.github/PULL_REQUEST_TEMPLATE/artigo-blog.md):
   - No navegador: clique em **Compare & pull request** no seu Fork e acrescente `?expand=1&template=artigo-blog.md` ao final da URL, **ou**
   - Via CLI: `gh pr create --template artigo-blog.md`.
9. **Se a `main` oficial receber novos commits durante a revisão, atualize via `merge`:**
   ```bash
   git fetch upstream
   git checkout main
   git merge upstream/main
   git checkout blog/<slug-do-artigo>
   git merge main
   git push
   ```

### O que o Pull Request de artigo deve conter

- **Escopo único:** apenas o arquivo `src/content/blog/<slug>.md` e eventuais mídias locais do próprio artigo — nunca toque `.github/`, `CNAME`, `docs/templates/` ou arquivos de build.
- **Frontmatter completo:** `title`, `slug` igual ao nome do arquivo, `summary`, `published_at` com offset `-03:00`, `authors`, `tags`, `draft: false` e `lang: "pt-BR"`.
- **Resumo antes do primeiro `##`:** garante que a introdução apareça antes do índice automático.
- **Checklist de `artigo-blog.md` preenchido:** acessibilidade (`alt`), segurança (sem HTML ativo/scripts) e privacidade (sem EXIF/GPS ou dados pessoais).
- **Checks verdes:** `npm run check`, `npm run build`, `npm run validate`, `CI` e `CodeQL`.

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

- **`title`:** mínimo de **`4` caracteres** (exibido como `<h1>`, cards e `<title>`).
- **`slug`:** único, `kebab-case` ASCII (`[a-z0-9-]`), **imutável** e nunca reutilizado após remoção — preserva URLs compartilhadas e `<guid>` no feed RSS (`/rss.xml`).
- **`published_at` / `updated_at`:** ISO-8601 com deslocamento explícito de Brasília (`-03:00`, fuso `America/Sao_Paulo`), evitando divergências em builds UTC.
- **`summary`:** texto puro entre **`10` e `240` caracteres** (1 a 2 frases) usado em listagens, compartilhamento e feeds.
- **`authors`:** aceita apelido ou `@handle`; **nome civil e e-mail pessoal não são exigidos**.
- **`cover` / `cover_alt`:** metadados opcionais reservados no schema (`cover_alt` é obrigatório se `cover` for preenchido); a página do artigo ainda não renderiza `cover` automaticamente no topo.

## 3. Extensões Markdown suportadas (padrão GitHub)

O blog utiliza Markdown estático enriquecido no build (sem JS para leitura padrão; carregamento *lazy* 100% local apenas para diagramas Mermaid estendidos, sem CDNs externos):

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
