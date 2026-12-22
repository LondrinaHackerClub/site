---
title: "Bem-vindo ao novo site do Londrina Hacker Clube"
slug: "bem-vindo-ao-novo-site-do-lhc"
summary: "Conheça o novo site em Pixel Art 16-bit do LHC, o funcionamento do calendário de eventos e todos os recursos suportados na publicação de artigos em Markdown e Mermaid."
published_at: "2026-12-22T12:00:00-03:00"
authors:
  - name: "Equipe Londrina Hacker Clube"
    handle: "@LondrinaHackerClub"
tags:
  - "comunidade"
  - "londrina"
  - "guias"
  - "markdown"
  - "eventos"
draft: false
lang: "pt-BR"
---

Este é o novo espaço oficial do **Londrina Hacker Clube (LHC — Londrina/PR · 043)** na web :coffee: :computer: :lock: :zap: :rocket:. Publicado em [lhc.seg.br](https://lhc.seg.br), ele reúne um blog comunitário, calendário aberto de encontros e documentação colaborativa — tudo 100% estático, sem cookies, sem rastreadores e sem depender de CDNs externos.

Este artigo de boas-vindas também serve como **referência viva**: logo abaixo do índice automático você encontra um panorama do site, do fluxo de eventos e exemplos reais de **todos os recursos de Markdown, extensões do GitHub, fórmulas KaTeX, blocos de código e diagramas Mermaid** suportados em novos artigos.

## 1. O novo site do Londrina Hacker Clube

A nova casa do clube foi projetada para carregar rápido, respeitar a privacidade de quem lê e valorizar a identidade local de Londrina unida à cultura hacker:

- **Estética Pixel Art 16-bit com dois temas:** **Claro ("Dia no Calçadão", paleta SNES/GBA "Céu do Igapó")** e **Escuro ("Noite no Igapó", paleta SNES/DOS VGA 16)**, seguindo automaticamente `prefers-color-scheme` e com alternância manual no topo da página.
- **Skyline animado de Londrina:** Catedral Metropolitana, campanário, Lago Igapó, Gleba Palhano, ipê amarelo, *petit pavé* de café e as quatro estrelas do Cruzeiro do Sul, acompanhados por ícones `16×16` em pixel art que se adaptam ao tema.
- **Leitura confortável e acessibilidade:** títulos curtos e selos usam tipografia pixelada; o corpo dos artigos usa fonte limpa sobre fundo suave, contraste WCAG 2.2 AA/AAA, navegação por teclado e layout responsivo de `320 px` até telas widescreen.
- **Zero infraestrutura pesada:** gerado estaticamente com **Astro 7**, publicado via **GitHub Actions + GitHub Pages**, com feed **RSS 2.0** estilizado localmente (`/rss.xml`) e código aberto sob licença **GNU AGPLv3**.

## 2. Sistema de eventos e calendário

A agenda do LHC em [`/eventos/`](https://lhc.seg.br/eventos/) foi simplificada para facilitar tanto quem participa quanto quem organiza encontros presenciais em Londrina, sessões online ou atividades híbridas:

- **Dois caminhos de cadastro:** sem linha de comando via formulário [`04-evento.yml`](https://github.com/LondrinaHackerClub/site/issues/new?template=04-evento.yml) ou via Fork/PR copiando o template [`docs/templates/evento-template.yaml`](https://github.com/LondrinaHackerClub/site/blob/main/docs/templates/evento-template.yaml) para `src/content/eventos/<slug>.yaml` com o template de PR [`.github/PULL_REQUEST_TEMPLATE/evento.md`](https://github.com/LondrinaHackerClub/site/blob/main/.github/PULL_REQUEST_TEMPLATE/evento.md).
- **Status padronizados:** `CONFIRMED` (**Confirmado**), `TENTATIVE` (**A confirmar**) e `CANCELLED` (**Cancelado**). Quando a data final (`end_at`) passa, eventos não cancelados passam a exibir automaticamente **`Encerrado`**.
- **Automação completa no build:** cada arquivo YAML gera a página `/eventos/<slug>/`, o arquivo `.ics` individual e o feed `/eventos.ics` (padrão **RFC 5545**), botões prontos para **Google Agenda** e **Outlook**, além de links clicáveis para mapa (presencial/híbrido) ou sala online (online/híbrido).
- **Descoberta rápida:** ordenação cronológica (**mais atual → mais velho**) e filtros por busca de texto, status, modalidade e tag.

```yaml
title: "Encontro Aberto LHC — Exemplo de Estrutura"
slug: "encontro-aberto-lhc-exemplo"
start_at: "2027-03-20T14:00-03:00"
end_at: "2027-03-20T17:00-03:00"
modality: "hibrido"
location: "Espaço comunitário público — Centro, Londrina/PR"
location_url: "https://www.openstreetmap.org/search?query=Londrina%20PR"
online_url: "https://meet.jit.si/lhc-londrina-exemplo"
tags: ["londrina", "oficina"]
audience: "Aberto a iniciantes e veteranos"
description: "Objetivo, pré-requisitos e eventuais notas de acessibilidade entram aqui."
status: "CONFIRMED"
```

## 3. Sistema de artigos e recursos suportados

Qualquer pessoa pode propor uma pauta pela Issue [`03-artigo-blog.yml`](https://github.com/LondrinaHackerClub/site/issues/new?template=03-artigo-blog.yml) ou abrir um Fork/PR copiando [`docs/templates/artigo-template.md`](https://github.com/LondrinaHackerClub/site/blob/main/docs/templates/artigo-template.md) para `src/content/blog/<slug>.md` conforme o [guia editorial](https://github.com/LondrinaHackerClub/site/blob/main/docs/guia-blog.md) *(os templates em `docs/templates/` não aparecem no site)*. Os artigos aparecem em ordem cronológica (**mais novo → mais velho**), contam com **busca e filtro por tag** em [`/blog/`](https://lhc.seg.br/blog/), **índice automático** inserido logo após os parágrafos de resumo inicial e distribuição automática via **`/rss.xml`**.

### 3.1 Tipografia, listas, tarefas, tabelas e detalhes

Um parágrafo normal combina **negrito**, *itálico*, ***negrito com itálico***, ~~texto riscado~~, `código inline`, <mark>destaque de revisão</mark>, fórmula química H<sub>2</sub>O, potência 2<sup>16</sup>, abreviação <abbr title="Londrina Hacker Clube">LHC</abbr>, notas de rodapé[^1][^2] e atalhos de teclado como <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.

- Cultura hacker em Londrina
  - Segurança da informação e sessões de CTF
  - Hardware hacking, soldagem e análise de barramentos (UART, SPI, I²C)
- Software livre e documentação aberta
  - Artigos versionados em Markdown puro
  - Pull Requests revisados pela comunidade

1. Prepare sua branch a partir da `main`.
2. Crie `src/content/blog/<slug>.md` com `lang: "pt-BR"`.
3. Rode `npm run check && npm run build && npm run validate` antes de abrir o PR.

> A cultura hacker nasce da curiosidade prática: abrir, entender, modificar e compartilhar conhecimento com a comunidade de Londrina.

| Recurso | Suporte no site | Execução |
| :--- | :---: | ---: |
| Markdown, GFM e alertas GitHub | Sim | Build estático (`0 B` JS) |
| KaTeX e Shiki retrô 16-bit | Sim | Build estático (CSS local) |
| 6 diagramas Mermaid principais | Sim | SVG estático no build |
| 15 diagramas Mermaid estendidos | Sim | Local (*lazy*, zero CDN) |
| Índice automático após resumo | Sim | Build estático |

- [x] Configurar temas Claro e Escuro seguindo preferência do sistema.
- [x] Habilitar filtros e ordenação mais atual → mais velho no blog e nos eventos.
- [x] Publicar o site em `lhc.seg.br` via GitHub Actions.
- [ ] Enviar seu primeiro artigo ou evento pela comunidade.

<details>
<summary>Expandir exemplo de checklist interno dentro de bloco recolhível</summary>

Blocos `<details>` aceitam Markdown normalmente (incluindo listas e código) quando há uma linha em branco após `</summary>`:

- Remover metadados EXIF/GPS das imagens (`exiftool -all= imagem.webp`)
- Usar URLs `https://` diretas e sem encurtadores
- Não incluir dados pessoais nem segredos

```bash
npm ci && npm run check && npm run build && npm run validate
```

</details>

### 3.2 Alertas no padrão GitHub

> [!NOTE]
> Informações contextuais que ajudam quem está lendo o artigo em uma passada rápida.

> [!TIP]
> Prefira imagens em WebP ou AVIF com largura máxima de `1600 px` e sempre preencha o texto alternativo (`alt`).

> [!IMPORTANT]
> Todo artigo em `src/content/blog/` precisa declarar `lang: "pt-BR"` e `published_at` com offset `-03:00`.

> [!WARNING]
> Revise saídas de terminal antes de colar no texto para não expor caminhos pessoais, tokens ou IPs internos.

> [!CAUTION]
> Nunca insira HTML ativo (tags de script, iframe, formulário ou eventos inline) nem realize testes sem autorização explícita.

### 3.3 Imagem local com legenda centralizada

<figure>

![Cena pixel art 16-bit de Londrina durante o dia: Catedral Metropolitana, campanário, Ipê Amarelo, Gleba Palhano e Lago Igapó II](../../assets/londrina-skyline-dia-demo.png)

<figcaption>Cena diurna em Pixel Art 16-bit versionada localmente no repositório (320×180 px), exibida com imagem e legenda centralizadas.</figcaption>
</figure>

### 3.4 Fórmulas matemáticas (KaTeX)

Inline: a capacidade de canal de Shannon é $C = B \log_2\left(1 + \frac{S}{N}\right)$.

Em bloco:

$$
H(X) = -\sum_{i=1}^{n} p(x_i)\log_2 p(x_i), \qquad \sum_{i=1}^{n} p(x_i) = 1
$$

### 3.5 Blocos de código retrô 16-bit (Shiki)

Os blocos de código usam temas customizados para o modo Claro e Escuro, com barra de linguagem fixa durante rolagem horizontal no celular:

```bash
# Validação local completa antes de abrir Pull Request
npm run check
SITE_URL=https://lhc.seg.br BASE_PATH=/ npm run build
SITE_URL=https://lhc.seg.br BASE_PATH=/ npm run validate
```

```typescript
export function formatarIdentificacao(ddd = '043'): string {
  return `Londrina Hacker Clube — Londrina/PR (${ddd})`;
}
```

### 3.6 Diagramas Mermaid estáticos e estendidos

Os **6 tipos principais** (`flowchart`, `sequenceDiagram`, `stateDiagram-v2`, `classDiagram`, `erDiagram` e `xychart-beta`) compilam em **SVG 100% estático no build**. Os demais **15 tipos oficiais** (`pie`, `gantt`, `gitGraph`, `timeline`, `mindmap`, `journey`, `quadrantChart`, `requirementDiagram`, `sankey-beta`, `C4Context`, `kanban`, `packet-beta`, `block-beta`, `architecture-beta` e `radar-beta`) são renderizados localmente via `mermaid` v13 com carregamento *lazy* e troca automática entre **Claro** e **Escuro**.

```mermaid
flowchart LR
  A[Ideia] --> B{Revisão?}
  B -->|Sim| C[Branch]
  B -->|Ajustes| A
  C --> D[Build Astro]
  D --> E[lhc.seg.br]
```

```mermaid
sequenceDiagram
  participant Navegador
  participant Pages as GitHub Pages
  Navegador->>Pages: GET /eventos.ics
  Pages-->>Navegador: 200 OK (text/calendar)
  Navegador->>Pages: GET /rss.xml
  Pages-->>Navegador: 200 OK (application/rss+xml)
```

```mermaid
stateDiagram-v2
  [*] --> Rascunho
  Rascunho --> Revisao
  Revisao --> Publicado
  Revisao --> Rascunho
  Publicado --> [*]
```

```mermaid
erDiagram
  MEMBRO ||--o{ ARTIGO : escreve
  MEMBRO }o--o{ EVENTO : participa
  ARTIGO ||--o{ TAG : possui
```

```mermaid
pie showData
  title Áreas de interesse da comunidade (exemplo)
  "Segurança e CTF" : 35
  "Hardware Hacking" : 30
  "Software Livre e Linux" : 20
  "Redes e Rádio" : 15
```

```mermaid
gantt
  title Ciclo sugerido de uma oficina
  dateFormat YYYY-MM-DD
  section Preparação
    Definir pauta       :done, a1, 2027-01-10, 4d
    Confirmar espaço    :active, a2, after a1, 5d
  section Execução
    Divulgar .ics       :a3, after a2, 4d
    Realizar encontro   :milestone, m1, after a3, 1d
```

```mermaid
gitGraph
  commit id: "init"
  branch blog/novo-artigo
  checkout blog/novo-artigo
  commit id: "docs: rascunho"
  checkout main
  merge blog/novo-artigo id: "PR merge"
  commit id: "deploy"
```

```mermaid
journey
  title Enviar primeiro artigo ao LHC
  section Preparo
    Ler guia editorial: 5: Autor
    Escrever Markdown: 4: Autor
  section Revisão
    Abrir Pull Request: 5: Autor, Equipe
    Ajustar detalhes: 4: Autor, Equipe
  section Publicação
    Merge e deploy: 5: Equipe
```

```mermaid
mindmap
  root((LHC // 043))
    Segurança
      CTF
      AppSec
      Privacidade
    Hardware
      UART e SPI
      Soldagem
      SDR
    Comunidade
      Blog via PR
      Eventos em Londrina
```

```mermaid
timeline
  title Evolução do site do LHC
  2026-12 : Governança em PT-BR : Identidade Pixel Art 16-bit
  2026-12 : Blog e eventos completos : Publicação em lhc.seg.br
  2027 : Novos encontros abertos : Artigos da comunidade
```

## 4. Como participar e contribuir

- **GitHub do LHC:** [github.com/LondrinaHackerClub](https://github.com/LondrinaHackerClub)
- **Propor pauta ou evento:** [abrir formulário de Issue](https://github.com/LondrinaHackerClub/site/issues/new/choose)
- **E-mail oficial:** `contato@londrinahackerclub.com.br`
- **Código de Conduta:** [leia antes de participar](https://github.com/LondrinaHackerClub/site/blob/main/.github/CODE_OF_CONDUCT.md)
- **Comunidade no WhatsApp:** *em breve* — o link oficial será divulgado aqui quando estiver disponível.

---

[^1]: Todos os recursos do blog — incluindo os diagramas Mermaid estendidos — funcionam sem CDNs externos e sem rastreadores de terceiros.
[^2]: As notas de rodapé são numeradas automaticamente e recebem o link de retorno ao texto original.
