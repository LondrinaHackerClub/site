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

## 2. Tokens semânticos de cores (WCAG 2.2 AA/AAA)

É proibido usar cores hexadecimais diretas em componentes: utilize sempre os tokens semânticos abaixo. Todos os pares de texto atendem **≥ 4,5:1** (texto normal) e **≥ 3:1** (bordas, ícones e foco) nos dois temas:

| Token CSS | Escuro ("Noite no Igapó") | Claro ("Dia no Calçadão") | Papel e regra de contraste |
| --- | --- | --- | --- |
| `--bg-canvas` | `#181214` | `#F4EDE1` | Fundo principal (Café Torrado × Pedra *Petit Pavé*) |
| `--bg-surface` | `#261D20` | `#E8DEC8` | Fundo de cards e superfícies elevadas |
| `--bg-code` | `#0F1D2E` | `#E8DEC8` | Blocos de código (noite no Igapó / papel do Calçadão) |
| `--text-primary` | `#F4EDE1` | `#181210` | Texto principal (**≥ 8,4:1 AAA** nos dois temas) |
| `--text-muted` | `#C7B89E` | `#4A3228` | Metadados, datas e legendas (**≥ 8,4:1 AAA** ou AA confortável) |
| `--border-hard` | `#8A766D` | `#6E5B4F` | Bordas interativas (**≥ 3,8:1**; usar `#C7B89E` apenas como divisor decorativo) |
| `--shadow-pixel` | `#0D090A` | `#261C18` | Sombra dura deslocada (`4px 4px 0`, zero *blur*) |
| `--accent-terra-fill` | `#A8322D` | `#A8322D` | Terra Roxa (preenchimento com texto `#F4EDE1`, **5,7:1**) |
| `--accent-terra-text` | `#F06A5E` | `#A8322D` | Terra Roxa em texto e bordas (**≥ 5,0:1**; nunca usar `#D9483B` puro em texto ou botão) |
| `--accent-ipe-fill` | `#F5B700` | `#F5B700` | Ipê Amarelo (fill **apenas** com texto `#181210`, **10,3:1**; borda `2px #261C18` no claro) |
| `--accent-ipe-text` | `#F5B700` | `#855800` | Ipê em texto (**≥ 4,6:1** no claro; amarelo puro falha em fundo claro) |
| `--accent-igapo` | `#38B6C8` | `#175966` | Lago Igapó — links e agenda (**6,8:1** escuro / **5,9:1** claro) |
| `--accent-verde` | `#3FE07A` | `#1D6B42` | Ouro Verde — status positivo (**9,5:1** escuro / **4,9:1** claro) |
| `--focus-ring` | `#FFE066` | `#73358C` | Anel de foco `2px solid`, `outline-offset: 2px` (Ipê Claro **12,5:1** / Ipê Roxo **6,0:1**) |

## 3. Alternância de tema e zero FOUC

- **Controle tri-estado acessível:** **Sistema**, **Claro (Dia)** e **Escuro (Noite)** (`aria-label="Tema de cores"`, anúncio discreto via `aria-live="polite"`). A metáfora *"Dia no Calçadão ↔ Noite no Igapó"* aparece em legenda/tooltip e na troca do Hero, sem substituir os rótulos literais.
- **Padrão `Sistema`:** segue automaticamente `prefers-color-scheme` e persiste escolha manual em `localStorage`, permitindo retornar a `Sistema` a qualquer momento.
- **Prevenção de FOUC:**
  - Declarar `<meta name="color-scheme" content="light dark">` e `color-scheme: light dark` em CSS (`@media (prefers-color-scheme: dark)` como fallback nativo sem JavaScript).
  - Único script síncrono inline no `<head>` (`< 400 B`) lê `localStorage` e aplica `data-theme="light|dark"` no `<html>` antes do primeiro *paint*.
- **Troca instantânea (*palette swap* 16-bit):** alternar tokens CSS sem `transition` global de cor (evita tons intermediários opacos e *repaint* em toda a página).

## 4. Tipografia e proteção à leitura

- **Auto-hospedagem obrigatória:** fontes em `.woff2` com subset `latin` + `latin-ext` (cobertura completa de PT-BR), `font-display: swap` e ajuste de métricas de fallback (`size-adjust` / `ascent-override`). **Orçamento total de fontes: `≤ 100 KB`** (máximo 2 famílias principais + mono, zero CDNs externos).
- **Display pixel** (`Silkscreen` ou `Press Start 2P`): apenas em títulos curtos (`≤ 8 palavras`), datas, selos e badges, em tamanhos inteiros (ex.: `16px`, `24px`, `32px`), `line-height: 1.3`. Nunca em parágrafos nem caixa alta longa.
- **Prosa do blog** (`IBM Plex Sans` ou `Inter`): `16–18px`, `line-height: 1.65`, largura máxima `68ch`. **Zona de leitura 100% lisa** (`<article>` sem textura, sem *scanlines* e sem *dithering* atrás do texto).
- **Código e metadados técnicos** (`JetBrains Mono` ou `IBM Plex Mono`): `14–15px` sobre `--bg-code` com borda `--accent-igapo`; `<pre><code>` com `overflow-x: auto` e `tabindex="0"` para rolagem por teclado.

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
