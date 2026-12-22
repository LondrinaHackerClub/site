---
title: "Como publicar seu primeiro artigo no blog via PR"
slug: "como-publicar-seu-primeiro-artigo-no-blog"
summary: "Passo a passo direto para escrever em Markdown enriquecido (padrão GitHub), validar metadados localmente e abrir um Pull Request no LHC."
published_at: "2026-12-21T20:00-03:00"
authors:
  - name: "Equipe Londrina Hacker Clube"
    handle: "@LondrinaHackerClub"
tags:
  - "guia"
  - "comunidade"
  - "hardware"
draft: false
lang: "pt-BR"
---

Todos os artigos do blog do **Londrina Hacker Clube** vivem versionados no repositório em `src/content/blog/`. Você pode contribuir usando a interface web do GitHub (sem instalar nada) ou pelo fluxo tradicional com Git :coffee:.

## Fluxo de publicação

```mermaid
flowchart LR
  A[Rascunho] --> B[Branch]
  B --> C[Build]
  C --> D[PR]
  D --> E[Publicado]
```

## 1. Estrutura mínima do arquivo

Crie um arquivo Markdown (`src/content/blog/<slug>.md`) com o cabeçalho YAML padrão:

```yaml
---
title: "Primeiros passos com análise de firmware em bancada"
slug: "primeiros-passos-analise-firmware"
summary: "Guia prático para ler interfaces seriais."
published_at: "2027-01-23T14:00-03:00"
authors:
  - name: "Seu Apelido"
    handle: "@seu-usuario"
tags:
  - "hardware"
  - "seguranca"
draft: false
lang: "pt-BR"
---
```

> [!TIP]
> Nome civil e e-mail pessoal não são obrigatórios. Prefira apelido público ou `@handle` e remova metadados <abbr title="Exchangeable Image File Format">EXIF</abbr>/<abbr title="Global Positioning System">GPS</abbr> de qualquer imagem antes do commit[^1].

> [!CAUTION]
> Nunca publique tokens, senhas, chaves privadas, IPs internos sensíveis ou capturas com abas pessoais expostas.

## 2. Boas práticas de escrita e mídia

| Item | Regra adotada |
| --- | --- |
| Títulos | Comece o texto em `##` (o `<h1>` vem do layout) |
| Fotos e prints | WebP ou AVIF, largura máx. `1600 px`, `≤ 250 KB` |
| Pixel Art | PNG-8 indexado ou WebP lossless, `≤ 30 KB` |
| Extensões | <mark>GFM completo</mark>, alertas, KaTeX, Mermaid estático e `<details>` |
| Idioma | Português do Brasil (PT-BR) claro e direto |

O orçamento de uma página típica com `N` capturas WebP deve respeitar:

$$
P_{\text{total}} = P_{\text{base}} + \sum_{i=1}^{N} P_{\text{img},i}, \quad P_{\text{img},i} \le 250\text{ KB}
$$

### Validando localmente antes de enviar

Se você clonou o repositório e tem Node.js instalado, valide tudo em um único comando (ou abra o terminal com <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd> no Linux):

```bash
npm ci
npm run check
npm run build
npm run validate
```

## 3. Checklist rápido antes do Pull Request

- [x] Arquivo salvo em `src/content/blog/<slug>.md` com `lang: "pt-BR"`.
- [x] Frontmatter validado com data ISO-8601 e offset explícito (`-03:00`).
- [ ] Revisão de privacidade concluída (sem segredos nem EXIF em imagens).
- [ ] Abertura do PR usando o template `.github/PULL_REQUEST_TEMPLATE/artigo-blog.md`.

<details>
<summary>Ver atalhos extras de formatação suportados no blog</summary>

Além de listas de tarefas, tabelas, notas de rodapé, fórmulas e diagramas Mermaid estáticos, você também pode usar texto ~~riscado~~, expoentes como $2^{16}$, índices como H<sub>2</sub>O, atalhos como <kbd>Shift</kbd>+<kbd>Enter</kbd>, destaques com `<mark>` e os cinco alertas do GitHub: `NOTE`, `TIP`, `IMPORTANT`, `WARNING` e `CAUTION`.

</details>

## 4. Abrindo o Pull Request com o template de artigo

Crie uma branch dedicada (`blog/<slug>`), faça o commit com `docs(blog): adiciona artigo sobre <tema>` e abra o PR usando o template específico:

```bash
gh pr create --template artigo-blog.md
```

Pela interface web, basta acrescentar `?expand=1&template=artigo-blog.md` ao final da URL de comparação do GitHub.

[^1]: Em sistemas Linux/macOS, o comando `exiftool -all= imagem.webp` remove metadados EXIF e coordenadas GPS antes do envio ao repositório.
