---
title: "Guia completo de Markdown, extensões GitHub e diagramas Mermaid"
slug: "guia-completo-markdown-e-diagramas-mermaid"
summary: "Artigo de referência do LHC com todos os elementos gráficos do Markdown, extensões do GitHub e os 21 tipos oficiais de diagramas Mermaid."
published_at: "2026-12-21T23:30-03:00"
updated_at: "2026-12-21T23:45-03:00"
authors:
  - name: "Equipe Londrina Hacker Clube"
    handle: "@LondrinaHackerClub"
tags:
  - "guia"
  - "markdown"
  - "mermaid"
  - "comunidade"
draft: false
lang: "pt-BR"
---

Este artigo funciona como catálogo vivo de **todos os elementos gráficos suportados** no blog do **Londrina Hacker Clube (LHC — Londrina/PR · 043)** :coffee: :computer: :lock: :zap: :rocket:. Use esta página para copiar exemplos prontos, conferir a aparência nos temas **Claro ("Céu do Igapó")** e **Escuro ("Noite no Igapó")** e validar regressões visuais em futuros Pull Requests.

---

## 1. Elementos básicos de Markdown

### Ênfase, links e texto inline

Um parágrafo normal pode combinar **negrito**, *itálico*, ***negrito com itálico***, ~~texto riscado~~, `código inline`, <mark>destaque de revisão</mark>, fórmula química H<sub>2</sub>O, potência $2^{16}$ (ou via HTML: 2<sup>16</sup>), abreviação <abbr title="Londrina Hacker Clube">LHC</abbr> e atalhos de teclado como <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.

Links descritivos funcionam normalmente — acesse o [repositório oficial do LHC](https://github.com/LondrinaHackerClub/site) ou um autolink direto como https://londrinahackerclub.github.io/ — e você pode referenciar notas de rodapé ao longo do texto[^1][^2].

#### Subtítulo de nível 4

Títulos `##`, `###` e `####` recebem âncoras clicáveis (`#`) automaticamente ao final da linha para compartilhamento direto de seções.

### Listas ordenadas e não ordenadas aninhadas

- Hardware hacking em Londrina
  - Leitura de barramentos UART e SPI
  - Inspeção com osciloscópio e analisador lógico
    - Decodificação I²C e captura de tráfego
- Segurança da informação
  - Sessões introdutórias de CTF
  - Privacidade e software livre

1. Prepare seu ambiente local.
   1. Clone o repositório do LHC.
   2. Instale as dependências com `npm ci`.
2. Escreva o artigo em `src/content/blog/<slug>.md`.
3. Valide e abra o Pull Request.

### Citações simples e aninhadas

> A cultura hacker nasce da curiosidade prática: abrir, entender, modificar e compartilhar conhecimento com a comunidade de Londrina.
>
> > E sempre documentar o aprendizado para que a próxima pessoa não precise partir do zero.

### Imagem local com legenda

<figure>

![Cena pixel art 16-bit de Londrina durante o dia: Catedral Metropolitana, campanário, Ipê Amarelo, Gleba Palhano e Lago Igapó II](../../assets/londrina-skyline-dia-demo.png)

<figcaption>Cena diurna em Pixel Art 16-bit usada como exemplo de imagem versionada localmente no repositório (320×180 px).</figcaption>
</figure>

---

## 2. Extensões do GitHub Flavored Markdown (GFM)

### Tabela com alinhamento esquerda, centro e direita

| Recurso | Suporte no site | Peso extra no navegador |
| :--- | :---: | ---: |
| Tabelas, listas e citações | Sim | `0 B` |
| Alertas GitHub e notas de rodapé | Sim | `0 B` |
| Fórmulas matemáticas (KaTeX) | Sim (build-time) | CSS local |
| 6 diagramas Mermaid principais | Estático (build-time) | `0 B` |
| 15 diagramas Mermaid estendidos | Local (*lazy*) | Sob demanda |

### Lista de tarefas aninhada

- [x] Configurar temas Claro e Escuro seguindo `prefers-color-scheme`.
- [x] Habilitar realce de sintaxe retrô 16-bit com Shiki.
- [ ] Publicar relato da próxima oficina presencial em Londrina.
  - [x] Separar fotos sem metadados EXIF/GPS.
  - [ ] Revisar links e comandos de bancada antes do PR.

### Todos os 5 alertas do GitHub

> [!NOTE]
> Informações úteis que ajudam quem está lendo o artigo mesmo em uma passada rápida.

> [!TIP]
> Prefira sempre salvar capturas de tela em WebP ou AVIF com largura máxima de `1600 px` e sem metadados EXIF.

> [!IMPORTANT]
> Todo arquivo publicado em `src/content/blog/` precisa declarar `lang: "pt-BR"` e `published_at` com offset `-03:00`.

> [!WARNING]
> Confira saídas de terminal antes de colar no artigo para não expor caminhos pessoais, tokens ou IPs internos.

> [!CAUTION]
> Nunca insira HTML ativo (tags de script, iframe, formulário ou eventos inline) nem execute testes de segurança sem autorização explícita.

### Seção expansível (`<details>`)

<details>
<summary>Expandir exemplo de checklist e comando interno</summary>

Dentro de `<details>` você pode usar Markdown normalmente (**negrito**, listas e blocos de código) desde que deixe uma linha em branco após `</summary>`:

- Verificar `npm run check`
- Verificar `npm run build`
- Verificar `npm run validate`

```bash
npm run check && npm run build && npm run validate
```

</details>

### Fórmulas matemáticas (KaTeX)

Inline: a relação clássica de capacidade de canal de Shannon é $C = B \log_2\left(1 + \frac{S}{N}\right)$.

Em bloco:

$$
E(x) = -\sum_{i=1}^{n} p(x_i)\log_2 p(x_i), \qquad \sum_{i=1}^{n} p(x_i) = 1
$$

---

## 3. Blocos de código (Shiki retrô 16-bit)

### Shell (`bash`)

```bash
# Valida tipos, gera site estático e executa auditorias do repositório
npm ci
npm run check
npm run build && npm run validate
```

### Python (`python`)

```python
# Calcula entropia simples de um buffer de bytes em análise de firmware
import math
from collections import Counter

def entropy(data: bytes) -> float:
    total = len(data)
    if total == 0:
        return 0.0
    counts = Counter(data)
    return -sum((c / total) * math.log2(c / total) for c in counts.values())

print(f"Entropia: {entropy(b'LHC-043-LONDRINA'):.3f} bits/byte")
```

### C (`c`)

```c
#include <stdio.h>
#include <stdint.h>

/* Exemplo mínimo de leitura de registrador de 16 bits */
int main(void) {
    uint16_t ddd = 43;
    printf("Londrina Hacker Clube (0%u)\n", ddd);
    return 0;
}
```

### YAML (`yaml`)

```yaml
title: "Oficina de Soldagem e Bancada"
slug: "oficina-soldagem-bancada"
published_at: "2027-02-20T14:00-03:00"
draft: false
tags:
  - "hardware"
  - "londrina"
```

### Diff (`diff`)

```diff
- theme: github-dark
+ theme: lhc-retro-dark
+ background: "#080D1F"
```

---

## 4. Diagramas Mermaid estáticos (6 tipos compilados no build)

Os seis diagramas abaixo são gerados em **SVG 100% estático durante o build** via `beautiful-mermaid`, adaptados à estética **Pixel Art 16-bit** do site e com zero JavaScript no navegador.

### 4.1 Fluxograma (`flowchart`)

```mermaid
flowchart LR
  A[Ideia] --> B{Revisão?}
  B -->|Sim| C[Branch]
  B -->|Ajustes| A
  C --> D[Build]
  D --> E[Publicado]
```

### 4.2 Diagrama de sequência (`sequenceDiagram`)

```mermaid
sequenceDiagram
  participant Navegador
  participant GitHubPages as GitHub Pages
  Navegador->>GitHubPages: GET /eventos.ics
  GitHubPages-->>Navegador: 200 OK (text/calendar)
  Navegador->>GitHubPages: GET /rss.xml
  GitHubPages-->>Navegador: 200 OK (application/rss+xml)
```

### 4.3 Diagrama de estados (`stateDiagram-v2`)

```mermaid
stateDiagram-v2
  [*] --> Rascunho
  Rascunho --> Revisao
  Revisao --> Publicado
  Revisao --> Rascunho
  Publicado --> [*]
```

### 4.4 Diagrama de classes (`classDiagram`)

```mermaid
classDiagram
  class Artigo {
    +String slug
    +String title
    +Date published_at
    +renderizar()
  }
  class Evento {
    +String slug
    +Date start_at
    +exportarICS()
  }
  class Autor {
    +String name
    +String handle
  }
  Autor "1" --> "*" Artigo : escreve
  Evento "1" ..> "*" Artigo : referencia
```

### 4.5 Diagrama entidade-relacionamento (`erDiagram`)

```mermaid
erDiagram
  MEMBRO ||--o{ ARTIGO : escreve
  MEMBRO }o--o{ EVENTO : participa
  ARTIGO ||--o{ TAG : possui
```

### 4.6 Gráfico XY (`xychart-beta`)

```mermaid
xychart-beta
  title "Participantes por encontro (exemplo ilustrativo)"
  x-axis [Jan, Fev, Mar, Abr]
  y-axis "Pessoas" 0 --> 50
  bar [18, 26, 34, 42]
  line [15, 24, 30, 40]
```

---

## 5. Diagramas Mermaid estendidos (15 tipos via Mermaid v13 local)

Estes 15 tipos complementam a suíte oficial do Mermaid e são renderizados localmente no navegador (carregamento *lazy*, zero CDNs externos) acompanhando automaticamente a troca entre **Claro** e **Escuro**.

### 5.1 Gráfico de pizza (`pie`)

```mermaid
pie showData
  title Temas sugeridos para oficinas (exemplo)
  "Segurança e CTF" : 35
  "Hardware Hacking" : 30
  "Software Livre e Linux" : 20
  "Redes e Rádio" : 15
```

### 5.2 Cronograma Gantt (`gantt`)

```mermaid
gantt
  title Planejamento de oficina (exemplo)
  dateFormat YYYY-MM-DD
  section Preparação
    Definir pauta       :done, a1, 2027-01-05, 5d
    Reservar espaço     :active, a2, after a1, 7d
  section Execução
    Divulgar .ics       :a3, after a2, 4d
    Realizar encontro   :milestone, m1, after a3, 1d
```

### 5.3 Grafo Git (`gitGraph`)

```mermaid
gitGraph
  commit id: "init"
  branch blog/novo-artigo
  checkout blog/novo-artigo
  commit id: "docs: rascunho"
  commit id: "docs: revisao"
  checkout main
  merge blog/novo-artigo id: "PR merge"
  commit id: "deploy"
```

### 5.4 Linha do tempo (`timeline`)

```mermaid
timeline
  title Marcos do site do LHC
  2026-12 : Governança em PT-BR : Blog e eventos estáticos
  2026-12 : Paletas 16-bit Dia/Noite : Suporte completo a Markdown e Mermaid
  2027-01 : Encontro aberto em Londrina : Novas oficinas comunitárias
```

### 5.5 Mapa mental (`mindmap`)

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

### 5.6 Jornada do usuário (`journey`)

```mermaid
journey
  title Enviar primeiro artigo ao blog
  section Preparo
    Ler guia editorial: 5: Autor
    Criar arquivo Markdown: 4: Autor
  section Revisão
    Abrir Pull Request: 5: Autor, Equipe
    Ajustar detalhes: 4: Autor, Equipe
  section Publicação
    Merge e deploy estático: 5: Equipe
```

### 5.7 Gráfico de quadrante (`quadrantChart`)

```mermaid
quadrantChart
  title Priorização de oficinas (exemplo)
  x-axis Esforço baixo --> Esforço alto
  y-axis Impacto baixo --> Impacto alto
  quadrant-1 Planejar com calma
  quadrant-2 Priorizar agora
  quadrant-3 Backlog livre
  quadrant-4 Avaliar parceria
  Terminal Linux: [0.25, 0.80]
  CTF Iniciante: [0.35, 0.88]
  Solda SMD: [0.75, 0.72]
  Antena Satélite: [0.82, 0.55]
```

### 5.8 Diagrama de requisitos (`requirementDiagram`)

```mermaid
requirementDiagram
  requirement acessibilidade {
    id: 1
    text: Contraste minimo WCAG AA em ambos os temas
    risk: low
    verifymethod: test
  }
  element temas_css {
    type: stylesheet
  }
  temas_css - satisfies -> acessibilidade
```

### 5.9 Diagrama Sankey (`sankey-beta`)

```mermaid
sankey-beta
Pautas abertas,Artigos publicados,12
Pautas abertas,Em revisao,5
Pautas abertas,Rascunhos,3
Artigos publicados,Seguranca,5
Artigos publicados,Hardware,4
Artigos publicados,Linux,3
```

### 5.10 Arquitetura C4 (`C4Context`)

```mermaid
C4Context
  title Contexto do Site do Londrina Hacker Clube
  Person(membro, "Membro", "Lê artigos e propõe pautas")
  System(site, "Site LHC", "Site estático Astro no GitHub Pages")
  System_Ext(github, "GitHub", "Repositório, Issues e PRs")
  Rel(membro, site, "Acessa via HTTPS")
  Rel(membro, github, "Contribui via PR")
  Rel(github, site, "Publica via Actions")
```

### 5.11 Quadro Kanban (`kanban`)

```mermaid
kanban
  backlog[Pautas]
    t1[Guia de UART básico]
    t2[Introdução ao Wireshark]
  progresso[Em revisão]
    t3[Artigo showcase Markdown]
  concluido[Publicado]
    t4[Bem-vindo ao novo site]
```

### 5.12 Diagrama de pacote (`packet-beta`)

```mermaid
packet-beta
0-7: "Versão"
8-15: "Tipo"
16-31: "Tamanho"
32-63: "Payload (exemplo)"
```

### 5.13 Diagrama de blocos (`block-beta`)

```mermaid
block-beta
  columns 3
  a["Markdown"] arrow1<[" "]>(right) b["Build Astro"]
  space:2 arrow2<[" "]>(down)
  d["GitHub Pages"] arrow3<[" "]>(left) c["dist/ Estático"]
```

### 5.14 Diagrama de arquitetura (`architecture-beta`)

```mermaid
architecture-beta
  group lhc(cloud)[Infraestrutura LHC]
  service repo(database)[Repositorio] in lhc
  service ci(server)[Build Astro] in lhc
  service pages(internet)[GitHub Pages] in lhc

  repo:R --> L:ci
  ci:R --> L:pages
```

### 5.15 Gráfico de radar (`radar-beta`)

```mermaid
radar-beta
  title Perfil das trilhas do LHC (exemplo)
  axis seg["Segurança"], hw["Hardware"], sw["Software Livre"], net["Redes"], ctf["CTF"]
  curve atual["Ciclo atual"]{70, 60, 80, 50, 75}
  curve meta["Meta"]{85, 80, 90, 75, 90}
  max 100
  min 0
```

---

[^1]: Todos os diagramas funcionam sem depender de serviços externos ou CDNs — inclusive o `mermaid` v13 é empacotado localmente e carregado apenas em páginas que utilizam diagramas estendidos.
[^2]: As notas de rodapé são numeradas automaticamente na ordem em que aparecem no texto e recebem o link de retorno (`↩`) ao final.
