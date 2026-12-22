# Identidade Visual — Pixel Art 16-bit (`LHC // 043`)

Esta especificação define o sistema visual do site do **Londrina Hacker Clube (LHC — Londrina/PR · 043)**, unindo estética **Pixel Art 16-bit** às referências documentadas em [`docs/referencias-culturais.md`](referencias-culturais.md).

> **Escopo de idioma:** o site é exclusivamente **PT-BR** nesta fase. Quaisquer selos de alternância de idioma (`PT|EN`, `[EN]`) presentes em rascunhos exploratórios iniciais estão **descartados**.

## 1. Princípio de UX e metáforas por seção

A ambientação de Londrina e da cultura hacker vive na **camada ilustrativa e nas molduras**. Rótulos de menu, títulos, datas e ações permanecem 100% literais e escaneáveis:

| Seção | Ambientação (ilustração / moldura) | Rótulos e função utilitária |
| --- | --- | --- |
| **Home (Hero)** | Skyline Dia ("Dia no Calçadão") ↔ Noite ("Noite no Igapó") com Catedral, Ipê, Lago Igapó e 4 estrelas | `<h1>` "Londrina Hacker Clube — Londrina/PR (043)" + CTAs diretos ("Ler Blog", "Ver Eventos") |
| **Blog** | Café, prompt decorativo `lhc@043:~$` (`aria-hidden="true"`), ícones de categoria | Data, autoria, tags, tempo de leitura e CTA "Enviar artigo via PR" |
| **Eventos** | Banner com Concha Acústica; cards com borda `#badgelife` (PCB sutil) | Data/hora (BRT), título, local/online, status (Próximo/Encerrado) e ação (`.ics`/link) |
| **Comunidade / WhatsApp** | Cabine telefônica vermelha "Pequena Londres" + `043` | Rótulos diretos ("Entrar no WhatsApp", "GitHub", "Código de Conduta"); estado "Em breve" enquanto não houver link |
| **Rodapé / 404** | *Petit pavé* sutil, Glider, capivara do Igapó no 404 | `Londrina Hacker Clube · Londrina/PR (043)`, links essenciais e licença GNU AGPLv3 |

### Selo de identificação

Cabeçalho e rodapé exibem o selo pixelado **`[❖ LHC // 043]`** (sprite `16×16` das 4 estrelas do Cruzeiro do Sul ou Glider + `Londrina · PR`) junto ao nome por extenso **Londrina Hacker Clube**.

## 2. Tokens semânticos de cores (paletas 16-bit históricas + WCAG 2.2 AA/AAA)

É proibido usar cores hexadecimais diretas em componentes: utilize sempre os tokens semânticos abaixo (implementados em `src/styles/tokens.css`). Todos os pares de texto atendem **≥ 5,4:1** (badges/alertas) e **≥ 6,9–17,5:1** (prosa, metadados e código) nos dois temas; bordas interativas atendem **≥ 5,6:1**:

- **Claro ("Dia no Calçadão"):** referências em Windows 3.1/95, Amiga Workbench 2/3 e pergaminho SNES de cidades (chassi bege + janelas creme-prata + links azul-cobalto `#004B8D` + chanfros 3D claros/escuros + código EGA sobre `#ECE8DC`).
- **Escuro ("Noite no Igapó"):** referências em menus escuros de RPG 16-bit (SNES) e paleta Borland Turbo Pascal / DOS ANSI VGA 16 cores (azul-noite `#0B0E1A` + links ciano VGA `#55FFFF` + destaque amarelo `#FFFF55` + código midnight `#080D1F`).

| Token CSS | Claro ("Dia no Calçadão") | Escuro ("Noite no Igapó") | Papel e regra de contraste |
| --- | --- | --- | --- |
| `--bg-canvas` / `--bg-surface` | `#D6D0C0` / `#E6E0D0` | `#0B0E1A` / `#141A2E` | Chassi/base e moldura de header/footer/hero |
| `--bg-card` / `--bg-hover` | `#F8F5EC` / `#DDD5C0` | `#1A223B` / `#242F52` | Interior de janelas/cards e estados *hover* |
| `--bg-code` / `--bg-quote` | `#ECE8DC` / `#E6E0D0` | `#080D1F` / `#11172B` | Blocos de código (Shiki retrô) e caixas de diálogo/citações |
| `--text-primary` | `#14100E` | `#F8F4E6` | Texto principal (Claro **12,3–17,4:1** · Escuro **11,9–17,5:1**) |
| `--text-muted` | `#453D34` | `#C2CCE3` | Metadados, datas e resumos (Claro **6,9–9,8:1** · Escuro **8,1–12,0:1**) |
| `--link` / `--link-hover` | `#004B8D` / `#002F5C` | `#55FFFF` / `#FFFF55` | Links clássicos (Claro **5,7–8,1:1** · Escuro **10,7–18,0:1**) |
| `--border-hard` / `--border-subtle` | `#1E1A17` / `#8F8776` | `#8B9BC2` / `#3A466B` | Bordas 16-bit (**≥ 5,6:1**) e divisores |
| `--bevel-light` / `--bevel-dark` | `#FFFFFF` / `#8A8270` | `#4E5E8A` / `#060914` | Chanfro 3D clássico de janelas, cards, botões e `<kbd>` |
| `--shadow-pixel` | `#14100E` | `#04060D` | Sombra dura via `box-shadow` (nunca `::after` com `z-index: -1`) |
| `--btn-primary-bg` / `-text` | `#F0B000` / `#14100E` | `#F5B700` / `#0B0E1A` | Botão Ipê Amarelo (**9,8–10,7:1 AAA**) |
| `--btn-secondary-bg` / `-text` | `#A02020` / `#FFFDF8` | `#AA2222` / `#FFFDF8` | Botão Terra Roxa (**7,0–7,6:1 AA+/AAA**) |
| `--badge-ok` / `-warn` / `-cancel` / `-info` | `#006633` / `#7A4B00` / `#A00000` / `#004B8D` | `#55FF88` / `#FFFF55` / `#FF6666` / `#55FFFF` | Semântica de status e alertas (Claro **≥ 5,4:1** · Escuro **≥ 5,5:1**) |
| `--focus-ring` | `#6A1B9A` | `#FFFF55` | Anel de foco `3px solid`, `outline-offset: 3px` |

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
- **Permitido:** Hero Skyline, faixas de header/footer com *petit pavé* de café (`opacity ≤ 12%`), divisores em **Bayer dithering 4×4** e molduras *9-slice* de PCB apenas em cards de eventos, CTAs e badges `#badgelife`.
- **Proibido:** texturas, grades, brilho neon ou *scanlines* atrás de texto corrido.

### Classes canônicas e inventário do MVP (escala 1× nativa)

Todos os sprites são criados em múltiplos estritos de `8 px`, exportados em **1×** (sem pré-upscaling) como **PNG-8 indexado** ou **WebP lossless (`≤ 30 KB`)** e exibidos em múltiplos inteiros com `image-rendering: pixelated;`. **Nunca** aplicar `image-rendering: pixelated` em fotos, diagramas ou capturas de tela de artigos.

| Classe / Ativo | Resolução nativa (1×) | Escala de exibição | Teto de peso | Motivo no MVP |
| --- | --- | --- | --- | --- |
| **Hero Skyline (Dia e Noite)** | `320×96 px` | `3×` desktop / `2×` mobile | `≤ 25 KB` cada | Catedral + campanário, Ipê, Lago Igapó, passarela e 4 estrelas (≥ 35% de respiro) |
| **Capas editoriais 16:9** | `240×135 px` | `2×` / `3×` / `4×` | `≤ 30 KB` | Capas pixel art futuras (1 motivo principal por cena) |
| **Ícones de UI / Badges** | `16×16 px` | `2×` (`32×32 CSS px`) | `≤ 1 KB` | Navegação, Glider (4 quadros), 4 estrelas, disquete, ferro de solda, osciloscópio, PGP/CTF, LoRa |
| **Ícones de seção** | `24×24 px` | `2×` (`48×48 CSS px`) | `≤ 2 KB` | Concha Acústica, Cabine Vermelha, caneca de café |
| **Sprites afetivos / Retratos** | `32×32 px` | `2×` (`64×64 CSS px`) | `≤ 4 KB` | Capivara do Igapó com crachá `#badgelife` (2–4 quadros *idle* para 404/vazios) e futuros retratos |
| **Tiles repetíveis (`repeat-x`)** | `32×16` / `64×16` / `32×8 px` | `2×` | `≤ 2 KB` | *Petit pavé* de café, friso das 7 abóbadas e barramento PCB |

### Regras de direção de arte e critérios Go/No-Go em PRs

- **Paleta mestra indexada:** 28–32 cores oficiais; teto de **≤ 16 cores** por ícone/sprite e **≤ 24 cores** por cena/capa.
- **Alfa binário e *hue shifting*:** apenas alfa `0` ou `255` (sem semitransparência), contorno externo `1 px` com *sel-out* (evitar `#000` puro no tema claro), luz coerente (topo-esquerda no Dia; topo-direita + vitrais no Escuro) e *hue shifting* nas rampas.
- **Paridade Claro ↔ Escuro:** via *palette swap* dedicado (arquivos `*-dia.png` e `*-noite.png` compartilhando a matriz de pixels); **nunca** usar `filter: invert()`.
- **Reprovação imediata:** presença de *mixels* (tamanhos de pixel misturados na mesma cena), *pillow shading*, *banding*, *jaggies*, pixels órfãos, bordas borradas, espelhamento horizontal de elementos assimétricos (`043`, Glider) ou arte bruta de IA sem *re-pixeling* manual.
- **Arquivo-fonte:** PRs de novos sprites devem incluir `.aseprite` ou `.png` nativo `1×` para inspeção a 400%.

## 6. Efeitos gráficos e animações (no-motion first)

Todas as animações ficam estritamente dentro de `@media (prefers-reduced-motion: no-preference)`. Sem essa condição, a interface nasce **100% estática, completa e legível**. Páginas de leitura (blog e eventos) mantêm **0 B de JS**.

| # | Efeito | Onde aparece | Técnica | Em `prefers-reduced-motion: reduce` |
| --- | --- | --- | --- | --- |
| 1 | **Press tátil 16-bit** | Botões e CTAs | `transform: translate(2px, 2px)` em `:active` (`60ms steps(1)`) sobre sombra dura estática em `::after` | Troca apenas cor/borda |
| 2 | **Reflexo no Lago Igapó** | Hero da Home | 2–3 faixas SVG com `translateX` (`2.4s steps(4)`) | Reflexo estático |
| 3 | **Cruzeiro do Sul/vitrais e pétalas de Ipê** | Hero da Home | `opacity` `0.45 → 1` (`2s steps(2)`, `≤ 1 Hz`) no Escuro; 3–4 pétalas `8×8` em `translateY` (`steps(8)`) no Claro | Estático em `opacity: 1` |
| 4 | **Glider (Conway)** | Rodapé / selo `043` | Tira SVG de 4 quadros com `translateX` (`1.6s steps(4, end)`) | Quadro 1 fixo |
| 5 | **Ondas da Concha Acústica e fumaça do café** | Ícones/cards | Apenas em `:hover` / `:focus-visible` (`opacity` + `translateY`, `320ms steps(3)`) | Estático + anel de foco `2px` |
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
