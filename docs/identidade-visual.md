# Identidade Visual — Pixel Art 16-bit (`LHC // 043`)

Esta especificação define o sistema visual do site do **Londrina Hacker Clube (LHC — Londrina/PR · 043)**, unindo estética **Pixel Art 16-bit** às referências documentadas em [`docs/referencias-culturais.md`](referencias-culturais.md).

> **Escopo de idioma:** o site é exclusivamente **PT-BR** nesta fase. Quaisquer selos de alternância de idioma (`PT|EN`, `[EN]`) presentes em rascunhos exploratórios iniciais estão **descartados**.

## 1. Princípio de UX e metáforas por seção

A ambientação de Londrina e da cultura hacker vive na **camada ilustrativa e nas molduras**. Rótulos de menu, títulos, datas e ações permanecem 100% literais e escaneáveis:

| Seção | Ambientação (ilustração / moldura) | Rótulos e função utilitária |
| --- | --- | --- |
| **Home (Hero)** | Skyline Dia ("Dia no Calçadão") ↔ Noite ("Noite no Igapó") com Catedral, campanário, Ipê Amarelo, Gleba Palhano, Lago Igapó e 4 estrelas | `<h1>` "Londrina Hacker Clube — Londrina/PR (043)" + CTAs diretos ("Ler Blog", "Ver Eventos", "Comunidade") |
| **Blog** | Café, prompt decorativo `lhc@043:~$` (`aria-hidden="true"`), ícones `16×16` | Índice automático (TOC) após o resumo, busca/filtro por tag, feed RSS (`rss.xsl`), data, autoria e CTA "Enviar artigo via PR" |
| **Eventos** | Banner com Concha Acústica; cards com borda `#badgelife` (PCB sutil) | Data/hora (BRT), status (**Confirmado**, **A confirmar**, **Cancelado** ou **Encerrado**), modalidade, local clicável (mapa/online), público, filtros e barra de agenda (`.ics`, Google Agenda, Outlook) |
| **Comunidade / WhatsApp** | Cabine telefônica vermelha "Pequena Londres" + `043` | Rótulos diretos ("GitHub do LHC", "Propor artigo ou evento", e-mail oficial e badge "WhatsApp · Em breve"); Código de Conduta no rodapé |
| **Rodapé / 404** | *Petit pavé* sutil, Glider, capivara do Igapó no 404 | `Londrina Hacker Clube · Londrina/PR (043)`, links essenciais e licença GNU AGPLv3 |

### Selo de identificação

Cabeçalho e rodapé exibem o selo pixelado **`[❖ LHC // 043]`** (sprite `16×16` das 4 estrelas do Cruzeiro do Sul ou Glider + `Londrina · PR`) junto ao nome por extenso **Londrina Hacker Clube**.

## 2. Tokens semânticos de cores (paletas 16-bit históricas + WCAG 2.2 AA/AAA)

É proibido usar cores hexadecimais diretas em componentes: utilize sempre os tokens semânticos abaixo (implementados em `src/styles/tokens.css`). Todos os pares de texto atendem **≥ 5,4:1** (badges/alertas) e **≥ 6,9–17,5:1** (prosa, metadados e código) nos dois temas; bordas interativas atendem **≥ 5,6:1**:

- **Claro ("Dia no Calçadão"):** referência **SNES / GBA Luz do Dia ("Céu do Igapó")** — fundo azul-céu clarinho `#DCEBF7` consistente em todas as páginas, superfícies `#E6F1FC`, janelas/cards `#F7FBFF`, código `#EBF3FC`, bordas azul-marinho `#183A6E`, destaques Ipê Amarelo `#F5B700` e acento Terra Roxa `#B82222`.
- **Escuro ("Noite no Igapó"):** referências em menus escuros de RPG 16-bit (SNES) e paleta Borland Turbo Pascal / DOS ANSI VGA 16 cores (azul-noite `#0B0E1A` + links ciano VGA `#55FFFF` + destaque amarelo `#FFFF55` + código midnight `#080D1F`).

| Token CSS | Claro ("Dia no Calçadão") | Escuro ("Noite no Igapó") | Papel e regra de contraste |
| --- | --- | --- | --- |
| `--bg-canvas` / `--bg-surface` | `#DCEBF7` / `#E6F1FC` | `#0B0E1A` / `#141A2E` | Fundo base (todas as páginas) e moldura de header/footer/hero |
| `--bg-card` / `--bg-hover` | `#F7FBFF` / `#C8E0F4` | `#1A223B` / `#242F52` | Interior de janelas/cards/artigos e estados *hover* |
| `--bg-code` / `--bg-quote` | `#EBF3FC` / `#E2EEF9` | `#080D1F` / `#11172B` | Blocos de código (Shiki retrô), diagramas Mermaid e citações |
| `--text-primary` | `#122038` | `#F8F4E6` | Texto principal (AAA em ambos os temas) |
| `--text-muted` | `#354D70` | `#C2CCE3` | Metadados, datas e resumos (AA+/AAA) |
| `--link` / `--link-hover` | `#0B4F9E` / `#07346B` | `#55FFFF` / `#FFFF55` | Links clássicos |
| `--border-hard` / `--border-subtle` | `#183A6E` / `#8CAAD0` | `#8B9BC2` / `#3A466B` | Bordas 16-bit e divisores |
| `--bevel-light` / `--bevel-dark` | `#FFFFFF` / `#7C9DC7` | `#4E5E8A` / `#060914` | Chanfro 3D clássico de janelas, cards, botões e `<kbd>` |
| `--shadow-pixel` | `#102447` | `#04060D` | Sombra dura via `box-shadow` (nunca `::after` com `z-index: -1`) |
| `--btn-primary-bg` / `-text` | `#F5B700` / `#122038` | `#F5B700` / `#0B0E1A` | Botão Ipê Amarelo (AAA) |
| `--btn-secondary-bg` / `-text` | `#B82222` / `#FFFDF8` | `#AA2222` / `#FFFDF8` | Botão Terra Roxa |
| `--badge-ok` / `-warn` / `-cancel` / `-info` | `#006633` / `#7A4B00` / `#A81818` / `#0B4F9E` | `#55FF88` / `#FFFF55` / `#FF6666` / `#55FFFF` | Semântica de status e alertas |
| `--focus-ring` | `#6A1B9A` | `#FFFF55` | Anel de foco `3px solid`, `outline-offset: 3px` |
| `--icon-ink` / `--icon-stroke` / `--icon-cutout` | `currentColor` / `#122038` / `#F7FBFF` | `currentColor` / `#C2CCE3` / `#0B0E1A` | Tokens de ícones pixel art `16×16` adaptativos (zero mixels; em botões/abas invertidos herdam `currentColor`) |
| `--icon-accent-*` (`orange`/`blue`/`red`/`green`/`amber`) | `#B84500` / `#0B4F9E` / `#B82222` / `#006633` / `#7A4B00` | `#FFAA33` / `#55FFFF` / `#FF6666` / `#55FF88` / `#FFFF55` | Acentos de serviço (RSS, Calendário, Google Agenda, Outlook, GitHub, Código de Conduta, Blog, Eventos, Mapa, Vídeo, Busca, Índice) com contraste ≥ 3:1 |

## 3. Alternância de tema e zero FOUC

- **Controle tri-estado acessível:** **Sistema**, **Claro** e **Escuro** (`aria-label="Tema de cores"`, legenda *"Dia no Calçadão ↔ Noite no Igapó"*, anúncio via `aria-live="polite"`).
- **Padrão `Sistema`:** segue automaticamente `prefers-color-scheme` (reagindo também a mudanças em tempo real e em outras abas via `storage`) e persiste escolha manual em `localStorage`.
- **Prevenção de FOUC:** script inline síncrono no `<head>` (`< 400 B`) resolve `data-theme-pref`, `data-theme` e atualiza `<meta name="color-scheme">` antes do primeiro *paint*.

## 4. Tipografia e proteção à leitura

- **Auto-hospedagem obrigatória:** fontes em `.woff2` com subset `latin` + `latin-ext` (cobertura completa de PT-BR), zero CDNs externos.
- **Display pixel** (`Silkscreen`): títulos curtos de destaque (`<h1>` do hero, títulos de seção, marca e `404`).
- **UI pixel legível** (`Pixelify Sans`): títulos de página e cards, subtítulos de artigos (`<h2>`–`<h4>`), navegação, botões, badges, cabeçalhos de tabela, alertas e `<summary>`.
- **Terminal / bitmap** (`VT323`): prompts (`lhc@043:~$`), selo `LHC // 043`, datas, tags, legendas e metadados curtos em `1.12rem–1.3rem`.
- **Prosa do blog** (`IBM Plex Sans`): `16–18px`, `line-height: 1.68`, largura máxima `70ch`. **Zona de leitura 100% lisa** (sem textura, sem *scanlines* e sem *dithering* atrás do texto).
- **Código técnico** (`IBM Plex Mono`): `14px` sobre `--bg-code` com moldura chanfrada 16-bit, rótulo de linguagem no topo e `tabindex="0"` para rolagem por teclado.

## 5. Texturas, grade de pixels e inventário de sprites

### Zonas permitidas para texturas 16-bit
- **Permitido:** Hero Skyline, faixas de header/footer com *petit pavé* de café (`opacity ≤ 14%`), divisores em **Bayer dithering 4×4** e molduras *9-slice* de PCB apenas em cards de eventos, CTAs e badges `#badgelife`.
- **Proibido:** texturas, grades, brilho neon ou *scanlines* atrás de texto corrido.

### Classes canônicas e inventário do MVP (escala 1× nativa)

Ativos raster (Hero Skyline e capas futuras) são criados em múltiplos estritos de `8 px`, exportados em **1×** (sem pré-upscaling) como **PNG-8 indexado** ou **WebP lossless (`≤ 30 KB`)** e exibidos com `image-rendering: pixelated;`. Já os ícones de UI e de seção são **SVG inline `crispEdges`** (`src/components/art/PixelIcons.astro`) adaptáveis ao tema via tokens CSS. **Nunca** aplicar `image-rendering: pixelated` em fotos, diagramas ou capturas de tela de artigos.

| Classe / Ativo | Resolução nativa (1×) | Formato / Escala | Teto de peso | Motivo no MVP |
| --- | --- | --- | --- | --- |
| **Hero Skyline (Dia e Noite)** | `320×180 px` (`16:9`) | PNG-8/WebP responsivo | `≤ 25 KB` cada | Catedral + campanário, Ipê Amarelo, Gleba Palhano, Lago Igapó, passarela e 4 estrelas |
| **Capas editoriais 16:9** | `240×135 px` | PNG-8/WebP `2×`/`3×`/`4×` | `≤ 30 KB` | Capas pixel art futuras (1 motivo principal por cena) |
| **Ícones de UI / Badges** | `16×16 px` | SVG inline (`1×`/`2×`) | `≤ 1 KB` | Navegação (`inicio`, `blog`, `eventos`, `comunidade`), rodapé (`rss`, `calendario`, `github`, `conduta`), ações (`google-calendar`, `outlook`, `mapa`, `video`, `busca`, `indice`), Glider (4 quadros), 4 estrelas, disquete, solda, osciloscópio, PGP/CTF e LoRa |
| **Ícones de seção** | `24×24 px` | SVG inline (`1×`/`2×`) | `≤ 2 KB` | Concha Acústica, Cabine Vermelha, caneca de café |
| **Sprites afetivos / Retratos** | `32×32 px` | SVG inline (`1×`/`2×`) | `≤ 4 KB` | Capivara do Igapó com crachá `#badgelife` (404/estados vazios) e futuros retratos |
| **Tiles repetíveis (`repeat-x`)** | `32×16` / `64×16` / `32×8 px` | SVG / CSS pattern | `≤ 2 KB` | *Petit pavé* de café, friso das 7 abóbadas e barramento PCB |

### Regras de direção de arte e critérios Go/No-Go em PRs

- **Paleta mestra indexada:** 28–32 cores oficiais; teto de **≤ 16 cores** por ícone/sprite e **≤ 24 cores** por cena/capa.
- **Alfa binário e *hue shifting*:** apenas alfa `0` ou `255` (sem semitransparência), contorno externo `1 px` com *sel-out* (evitar `#000` puro no tema claro), luz coerente (topo-esquerda no Dia; topo-direita + vitrais no Escuro) e *hue shifting* nas rampas.
- **Paridade Claro ↔ Escuro:** via *palette swap* dedicado (arquivos `*-dia.png` e `*-noite.png` compartilhando a matriz de pixels); **nunca** usar `filter: invert()`.
- **Reprovação imediata:** presença de *mixels* (tamanhos de pixel misturados na mesma cena), *pillow shading*, *banding*, *jaggies*, pixels órfãos, bordas borradas, espelhamento horizontal de elementos assimétricos (`043`, Glider) ou arte bruta de IA sem *re-pixeling* manual.
- **Arquivo-fonte:** PRs de novos sprites devem incluir `.aseprite` ou `.png` nativo `1×` para inspeção a 400%.

## 6. Efeitos gráficos e animações (no-motion first)

Todas as animações ficam estritamente dentro de `@media (prefers-reduced-motion: no-preference)`. Sem essa condição, a interface nasce **100% estática, completa e legível**. Páginas de leitura não usam framework JS (apenas micro-script inline de tema, filtros progressivos nas listagens e `mermaid` v13 *lazy* local sob demanda para diagramas estendidos).

| # | Efeito | Onde aparece | Técnica | Em `prefers-reduced-motion: reduce` |
| --- | --- | --- | --- | --- |
| 1 | **Press tátil 16-bit** | Botões e CTAs | `transform: translate(2px, 2px)` em `:active` (`60ms steps(1)`) sobre sombra dura estática em `box-shadow` | Troca apenas cor/borda |
| 2 | **Reflexo no Lago Igapó** | Hero da Home | Camada `<canvas width="320" height="180">` (~7 FPS, `145 ms`) com *scanline ripple* de 2 px, pausada fora da viewport via `IntersectionObserver` | Placa PNG estática |
| 3 | **Cruzeiro do Sul, vitrais, Gleba e pétalas de Ipê** | Hero da Home | Cintilação do Cruzeiro do Sul, vitrais da Catedral, faróis/janelas da Gleba Palhano e pétalas/brilhos solares na camada `<canvas>` (`IntersectionObserver`) | Placa PNG estática |
| 4 | **Glider (Conway)** | Rodapé / selo `043` | Tira SVG de 4 quadros com `translateX` (`1.6s steps(4, end)`) | Quadro 1 fixo |
| 5 | **Ondas da Concha Acústica e fumaça do café** | Ícones/cards | Apenas em `:hover` / `:focus-visible` (`opacity` + `translateY`, `320ms steps(3)`) | Estático + anel de foco `3px` |
| 6 | **Dithering Bayer 2×2 / 4×4** | Céu do Hero e divisores | `<pattern>` SVG estático (`shape-rendering="crispEdges"`) | Idêntico (estático) |

### Vetos explícitos e *easter eggs*
- **Vetado:** *scanlines*/CRT sobre texto, *autoplay* de áudio/chiptune, pisca `> 3 flashes/s`, *parallax* pesado em scroll e animação de `box-shadow`, `border-width` ou `filter: blur()`. Loops discretos ficam restritos ao Hero/rodapé e pausam fora da viewport (`IntersectionObserver` quando houver JS).
- ***Easter eggs* opt-in e não bloqueantes:** flag CTF `LHC{...}` em comentário HTML/rodapé, Glider clicável e capivara do Igapó no 404.

## 7. Checklist de acessibilidade (WCAG 2.2)

- [ ] Documento com `lang="pt-BR"` e HTML semântico nativo (`<nav>`, `<main>`, `<article>`, `<h1>` único, *skip-link*).
- [ ] Contraste ≥ 4,5:1 em texto normal e ≥ 3:1 em texto grande, bordas, ícones e foco nos modos claro e escuro (sem comunicar estado apenas por cor).
- [ ] Navegação completa por teclado, `:focus-visible` nítido não coberto por cabeçalho fixo e alvos de toque `≥ 44×44 px` (mínimo absoluto WCAG 24×24 px).
- [ ] *Reflow* sem rolagem horizontal em `320 px` e zoom até `400%` (nunca bloquear zoom).
- [ ] Ícones SVG inline usando `currentColor` para compatibilidade com modo de alto contraste (`forced-colors`).
