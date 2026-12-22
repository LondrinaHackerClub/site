# Londrina Hacker Clube (LHC)

`[❖ LHC // 043]` · **Londrina/PR (DDD 043)**

Repositório oficial do site principal do **Londrina Hacker Clube (LHC)** — comunidade aberta de segurança da informação, hardware hacking, redes, software livre e cultura maker em Londrina, Paraná.

O site será **100% estático**, hospedado no **GitHub Pages**, sem servidor próprio, sem banco de dados, sem formulários dinâmicos, sem cookies e sem rastreadores de terceiros.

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

1. **Propor ou escrever um artigo para o blog:** leia o [`docs/guia-blog.md`](docs/guia-blog.md), abra uma pauta com o formulário [`03-artigo-blog.yml`](.github/ISSUE_TEMPLATE/03-artigo-blog.yml) ou envie o texto usando o template de PR [`.github/PULL_REQUEST_TEMPLATE/artigo-blog.md`](.github/PULL_REQUEST_TEMPLATE/artigo-blog.md).
2. **Divulgar ou atualizar um evento no calendário:** consulte o [`docs/guia-eventos.md`](docs/guia-eventos.md) e use o formulário [`04-evento.yml`](.github/ISSUE_TEMPLATE/04-evento.yml).
3. **Melhorar o site, a interface ou a documentação:** siga o guia [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md) e as diretrizes em [`docs/identidade-visual.md`](docs/identidade-visual.md).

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
| [`docs/guia-eventos.md`](docs/guia-eventos.md) | Contrato de eventos (ISO-8601 / `.ics`), privacidade e política de convites |
| [`docs/adr/README.md`](docs/adr/README.md) | Índice de registros de decisão arquitetural (ADRs) |

## Status do projeto

A estrutura de governança, os templates do GitHub e as diretrizes editoriais e visuais estão definidos nesta fase. A escolha da stack estática (SSG), o diretório físico de conteúdo e os comandos de execução local serão registrados na próxima etapa em [`docs/adr/`](docs/adr/README.md).

## Contato

- **E-mail oficial:** `contato@londrinahackerclub.com.br`
- **Dúvidas e sugestões gerais:** use o formulário [`06-duvida-ou-outro.yml`](.github/ISSUE_TEMPLATE/06-duvida-ou-outro.yml)
- **Segurança:** nunca abra issue pública; veja [`.github/SECURITY.md`](.github/SECURITY.md)

## Licença

Este repositório é licenciado sob a **GNU Affero General Public License v3.0 (GNU AGPLv3)**. O texto integral oficial (em inglês, conforme exigência da Free Software Foundation) está em [`LICENSE`](LICENSE). Em resumo, você pode usar, estudar, modificar e redistribuir o projeto, desde que mantenha os avisos de licença e disponibilize o código-fonte correspondente sob a mesma licença.

---

`Londrina Hacker Clube · Londrina/PR (043)`
