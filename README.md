# Londrina Hacker Clube (LHC)

`[❖ LHC // 043]` · **Londrina/PR (DDD 043)**

Repositório oficial do site principal do **Londrina Hacker Clube (LHC)** — comunidade aberta de segurança da informação, hardware hacking, redes, software livre e cultura maker em Londrina, Paraná.

O site é **100% estático**, publicado em **[lhc.seg.br](https://lhc.seg.br)** via **GitHub Pages**, sem servidor próprio, sem banco de dados, sem formulários dinâmicos, sem cookies e sem rastreadores de terceiros.

## Escopo inicial

Nesta primeira fase, o site cumpre quatro frentes em **português do Brasil (PT-BR)** (sem múltiplos idiomas por enquanto):

- **Divulgação do clube:** quem somos, frentes de atuação e como participar em Londrina/PR.
- **Blog comunitário:** artigos técnicos, relatos de oficinas e guias publicados via Pull Request.
- **Calendário de eventos:** encontros presenciais em Londrina, sessões online e atividades híbridas.
- **Comunidade:** canais oficiais de contato e acesso à comunidade no WhatsApp *(o link de convite será publicado aqui quando estiver disponível)*.

## Identidade visual

A direção estética escolhida é **Pixel Art 16-bit**, inspirada em Londrina e na cultura hacker — com os modos **escuro ("Noite no Igapó")** e **claro ("Dia no Calçadão")** seguindo automaticamente a preferência do sistema operacional (`prefers-color-scheme`) e oferecendo alternância manual.

Os artigos do blog usam tipografia limpa sobre superfície lisa para conforto de leitura longa, reservando a fonte pixelada para títulos curtos, selos e datas. Os detalhes completos estão em [`docs/identidade-visual.md`](docs/identidade-visual.md) e [`docs/referencias-culturais.md`](docs/referencias-culturais.md).

## Quero contribuir

Escolha o caminho mais direto para o que você quer fazer:

1. **Propor ou escrever um artigo para o blog:** leia o [`docs/guia-blog.md`](docs/guia-blog.md) (inclui tutorial de Fork, Merge e PR), copie o template [`docs/templates/artigo-template.md`](docs/templates/artigo-template.md) para `src/content/blog/<slug>.md` e abra o PR com [`.github/PULL_REQUEST_TEMPLATE/artigo-blog.md`](.github/PULL_REQUEST_TEMPLATE/artigo-blog.md) — ou use o formulário [`03-artigo-blog.yml`](.github/ISSUE_TEMPLATE/03-artigo-blog.yml) sem linha de comando.
2. **Divulgar ou atualizar um evento no calendário:** consulte o [`docs/guia-eventos.md`](docs/guia-eventos.md) (inclui tutorial de Fork, Merge e PR), copie [`docs/templates/evento-template.yaml`](docs/templates/evento-template.yaml) para `src/content/eventos/<slug>.yaml` e abra o PR com [`.github/PULL_REQUEST_TEMPLATE/evento.md`](.github/PULL_REQUEST_TEMPLATE/evento.md) — ou use o formulário [`04-evento.yml`](.github/ISSUE_TEMPLATE/04-evento.yml).
3. **Melhorar o site, a interface ou a documentação:** siga o guia completo [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md) e as diretrizes em [`docs/identidade-visual.md`](docs/identidade-visual.md).

> **Onde ficam os arquivos:** artigos publicados em **`src/content/blog/`**, eventos publicados em **`src/content/eventos/`** e templates originais em **`docs/templates/`** *(nunca exibidos no site)*.

Quem estiver dando os primeiros passos no Git ou no GitHub pode contribuir direto pela interface web ou enviar o rascunho de artigo em Markdown pela própria issue.

## Mapa do repositório

| Documento | Finalidade |
| --- | --- |
| [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md) | Fluxo de contribuição, branches, commits, PRs e metas de qualidade |
| [`.github/CODE_OF_CONDUCT.md`](.github/CODE_OF_CONDUCT.md) | Código de Conduta (Contributor Covenant v2.1 em PT-BR) e sigilo de denúncias |
| [`.github/SECURITY.md`](.github/SECURITY.md) | Política de segurança, relato privado de vulnerabilidades e escopo |
| [`.github/SUPPORT.md`](.github/SUPPORT.md) | Canais de suporte, contato oficial e solicitações de privacidade (LGPD) |
| [`docs/referencias-culturais.md`](docs/referencias-culturais.md) | Marcos de Londrina (PR) e símbolos da cultura hacker que orientam o site |
| [`docs/identidade-visual.md`](docs/identidade-visual.md) | Tokens claro/escuro WCAG, tipografia, sprites, animações e acessibilidade |
| [`docs/guia-blog.md`](docs/guia-blog.md) | Contrato de artigos, Markdown seguro, higiene de mídia e fluxo editorial |
| [`docs/guia-eventos.md`](docs/guia-eventos.md) | Contrato de eventos (YAML / `.ics`), status padronizados, fluxo de PR e geração automática de links |
| [`docs/adr/README.md`](docs/adr/README.md) | Índice de registros de decisão arquitetural (ADRs) |

## Status do projeto

O site estático em **Astro 7** é publicado em **`https://lhc.seg.br`** (configurado via `public/CNAME` e GitHub Pages):

- **Temas 16-bit:** **Claro ("Dia no Calçadão", paleta SNES/GBA "Céu do Igapó")** e **Escuro ("Noite no Igapó", paleta SNES/DOS VGA 16)**.
- **Blog:** índice automático após o resumo inicial, busca/filtros, Markdown estendido (GFM, alertas, KaTeX e 21 tipos de diagrama Mermaid) e feed **RSS 2.0** estilizado (`rss.xsl`).
- **Eventos:** filtros, exportação `.ics`, atalhos para **Google Agenda** e **Outlook** e links clicáveis de local/sala online.
- **Qualidade:** suíte de validação automatizada (`npm run validate`), `CI` e `CodeQL`. Veja a [ADR 0002](docs/adr/0002-stack-astro-conteudo.md) e os comandos locais em [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md).

## Contato

- **E-mail oficial:** `contato@londrinahackerclub.com.br`
- **Dúvidas e sugestões gerais:** use o formulário [`06-duvida-ou-outro.yml`](.github/ISSUE_TEMPLATE/06-duvida-ou-outro.yml)
- **Segurança:** nunca abra issue pública; veja [`.github/SECURITY.md`](.github/SECURITY.md)

## Licença

Este repositório é licenciado sob a **GNU Affero General Public License v3.0 (GNU AGPLv3)**. O texto integral oficial (em inglês, conforme exigência da Free Software Foundation) está em [`LICENSE`](LICENSE). Em resumo, você pode usar, estudar, modificar e redistribuir o projeto, desde que mantenha os avisos de licença e disponibilize o código-fonte correspondente sob a mesma licença.

---

`Londrina Hacker Clube · Londrina/PR (043)`
