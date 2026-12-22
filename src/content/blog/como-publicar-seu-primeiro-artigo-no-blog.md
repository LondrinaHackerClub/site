---
title: "Como publicar seu primeiro artigo no blog via PR"
slug: "como-publicar-seu-primeiro-artigo-no-blog"
summary: "Passo a passo direto para escrever em Markdown puro, validar metadados localmente e abrir um Pull Request com o template dedicado do LHC."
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

Todos os artigos do blog do **Londrina Hacker Clube** vivem versionados no repositório em `src/content/blog/`. Você pode contribuir usando a interface web do GitHub (sem instalar nada) ou pelo fluxo tradicional com Git.

## 1. Estrutura mínima do arquivo

Crie um arquivo Markdown (`src/content/blog/<slug>.md`) com o cabeçalho YAML padrão:

```yaml
---
title: "Primeiros passos com análise de firmware em bancada"
slug: "primeiros-passos-analise-firmware"
summary: "Guia prático para identificar interfaces seriais com segurança."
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

> **Dica de privacidade:** nome civil e e-mail pessoal não são obrigatórios. Prefira apelido público ou `@handle` e remova metadados EXIF/GPS de qualquer imagem antes do commit.

## 2. Boas práticas de escrita e mídia

| Item | Regra adotada |
| --- | --- |
| Títulos | Comece o texto em `##` (o `<h1>` vem do layout) |
| Fotos e prints | WebP ou AVIF, largura máx. `1600 px`, `≤ 250 KB` |
| Pixel Art | PNG-8 indexado ou WebP lossless, `≤ 30 KB` |
| Segurança | Markdown puro, sem HTML bruto nem encurtadores opacos |
| Idioma | Português do Brasil (PT-BR) claro e direto |

### Validando localmente antes de enviar

Se você clonou o repositório e tem Node.js instalado, valide tudo em um único comando:

```bash
npm ci
npm run check
npm run build
npm run validate
```

## 3. Abrindo o Pull Request com o template de artigo

Crie uma branch dedicada (`blog/<slug>`), faça o commit com `docs(blog): adiciona artigo sobre <tema>` e abra o PR usando o template específico:

```bash
gh pr create --template artigo-blog.md
```

Pela interface web, basta acrescentar `?expand=1&template=artigo-blog.md` ao final da URL de comparação do GitHub.
