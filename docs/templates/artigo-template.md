---
# ==============================================================================
# TEMPLATE DE ARTIGO DO BLOG — Londrina Hacker Clube (LHC — Londrina/PR · 043)
#
# COMO USAR:
# 1. NÃO edite este arquivo original em docs/templates/artigo-template.md.
#    Os arquivos em docs/templates/ NÃO aparecem no site publicado.
# 2. Copie este arquivo para: src/content/blog/<seu-slug>.md
#    Exemplo: src/content/blog/introducao-ao-uart-em-bancada.md
# 3. Remova estes comentários de instrução após preencher os campos.
# 4. O campo "slug" abaixo deve coincidir com o nome do arquivo (sem .md),
#    em kebab-case ASCII (apenas letras minúsculas, números e hífens).
# 5. Guia completo (Fork, Merge, PR, mídia e segurança): docs/guia-blog.md
# ==============================================================================

title: "Título claro e objetivo do artigo (mínimo 4 caracteres)"
slug: "substitua-pelo-seu-slug"
summary: "Resumo conciso de 1 a 2 frases (entre 10 e 240 caracteres) exibido nos cards, no compartilhamento e no feed RSS."
published_at: "2027-01-23T14:00:00-03:00"
# updated_at: "2027-01-25T10:30:00-03:00" # opcional — use quando atualizar um artigo já publicado
authors:
  - name: "Seu Nome Público ou Apelido"
    handle: "@seu-usuario" # opcional — não exige nome civil nem e-mail pessoal
tags:
  - "seguranca"
  - "londrina"
# cover: "capa.webp" # opcional (reservado; ainda não é renderizado no topo do artigo)
# cover_alt: "Descrição objetiva da imagem de capa" # obrigatório se usar cover
draft: false
lang: "pt-BR"
---

Escreva aqui o **resumo / parágrafo introdutório** do artigo (ANTES do primeiro `##`). Esse trecho aparece **antes do índice automático** para que quem chega na página entenda o tema e decida se quer continuar a leitura — e ele não entra como item no índice.

## 1. Primeira seção principal

Comece as seções em `##` (o `<h1>` é gerado automaticamente pelo layout da página com o `title` do frontmatter).

- Use listas objetivas para organizar passos e aprendizados.
- Prefira URLs `https://` diretas e sem encurtadores opacos.
- Remova dados pessoais, tokens, senhas e caminhos locais (`/home/<usuário>`) de textos e logs.

> [!TIP]
> Você pode usar alertas no padrão GitHub (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`), tabelas GFM, checklists, `<details>`, fórmulas KaTeX (`$...$` / `$$...$$`) e diagramas Mermaid.

## 2. Exemplo de código ou comando

Sempre informe a linguagem no bloco de código:

```bash
# Exemplo de validação local antes de abrir o Pull Request
npm run check
npm run build
npm run validate
```

## 3. Conclusão e próximos passos

Feche o artigo resumindo o que foi aprendido e, se fizer sentido, aponte links de referência ou convide a comunidade a trocar ideias em um próximo encontro do LHC.
