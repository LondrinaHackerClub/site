<!-- Template dedicado para submissão de artigos do blog do Londrina Hacker Clube (LHC — Londrina/PR · 043) -->
<!-- Guia completo: docs/guia-blog.md -->

## Dados do artigo

- **Título:** <!-- Título final do artigo -->
- **Slug (`kebab-case` ASCII):** <!-- Ex.: primeiros-passos-analise-firmware -->
- **Resumo (1 a 2 frases):** <!-- Texto puro para listagem do blog e feed -->
- **Autoria:** <!-- Nome público, apelido ou @handle do GitHub -->
- **Tags sugeridas:** <!-- Ex.: seguranca, hardware, linux, comunidade -->
- **Pauta relacionada (opcional):** <!-- Ex.: Relacionado a #12 -->

## Imagens, mídias e créditos

<!-- Liste todas as imagens e diagramas adicionados com fonte e licença. Se não houver mídia, escreva "Sem imagens". -->

- Arquivo: `...` — Fonte/autoria: `...` — Licença: `...`

## Observações para a revisão editorial (opcional)

<!-- Pontos em que você gostaria de feedback técnico, de estilo ou de acessibilidade. -->

## Checklist de publicação

### Escopo único e segurança
- [ ] Este PR altera **apenas** os arquivos do artigo e suas mídias (não modifica `.github/`, `CNAME` nem arquivos de configuração de build).
- [ ] O texto usa **Markdown puro** (sem HTML bruto, `<script>`, `<iframe>`, `javascript:`, `data:`, encurtadores opacos nem caracteres Unicode invisíveis/bidi).

### Conteúdo, PT-BR e acessibilidade
- [ ] O artigo está escrito em **PT-BR**, com revisão ortográfica e gramatical.
- [ ] Os cabeçalhos começam em `##` (o `<h1>` vem do layout), sem pular níveis.
- [ ] Todos os blocos de código declaram a linguagem (ex.: `` ```bash ``, `` ```python ``) e os links têm texto descritivo.
- [ ] Todas as imagens possuem texto alternativo (`alt`) descritivo e os links externos foram testados (`https://`).

### Mídia, temas claro/escuro e desempenho
- [ ] Todas as imagens estão versionadas localmente no repositório (sem *hotlinking* externo) e **sem metadados EXIF/GPS**.
- [ ] Fotos/prints estão em WebP ou AVIF (`≤ 250 KB`, largura máx. `1600 px`); arte pixel art em PNG-8 indexado ou WebP lossless (`≤ 30 KB`); sem GIF pesado.
- [ ] As imagens informam dimensões explícitas (e a imagem de capa não usa `loading="lazy"`).
- [ ] Imagens, diagramas e blocos de código permanecem legíveis tanto no **tema claro ("Dia no Calçadão")** quanto no **tema escuro ("Noite no Igapó")**, sem filtro pixelado em fotos ou capturas de tela.

### Privacidade, direitos autorais e licença
- [ ] Não há dados pessoais de terceiros sem consentimento, credenciais, tokens nem caminhos locais sensíveis em textos, logs ou prints.
- [ ] O conteúdo é original ou possui autorização explícita, com fontes e créditos documentados acima.
- [ ] O artigo segue [`.github/CODE_OF_CONDUCT.md`](../CODE_OF_CONDUCT.md) e concorda com a publicação sob a licença **GNU AGPLv3** ([`LICENSE`](../../LICENSE)).
