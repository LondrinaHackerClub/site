# Como Contribuir — Londrina Hacker Clube (LHC)

Agradecemos por dedicar tempo ao site do **Londrina Hacker Clube — Londrina/PR (043)**. Toda contribuição — código, revisão de texto, artigo para o blog, sugestão de evento, arte pixel art ou melhoria de documentação — segue o [Código de Conduta](CODE_OF_CONDUCT.md) e é bem-vinda.

Este arquivo concentra o **fluxo operacional no Git e no GitHub**. As regras editoriais, visuais e de dados ficam nos guias específicos em `docs/` para evitar duplicação:

- Artigos do blog: [`docs/guia-blog.md`](../docs/guia-blog.md)
- Eventos no calendário: [`docs/guia-eventos.md`](../docs/guia-eventos.md)
- Identidade visual Pixel Art 16-bit: [`docs/identidade-visual.md`](../docs/identidade-visual.md)
- Referências culturais de Londrina e cultura hacker: [`docs/referencias-culturais.md`](../docs/referencias-culturais.md)
- Decisões arquiteturais (ADRs): [`docs/adr/README.md`](../docs/adr/README.md)

## Antes de começar

- **Idioma único:** todo conteúdo visível, documentação, templates e mensagens de commit deste repositório deve estar em **PT-BR**.
- **Site 100% estático:** o projeto roda no GitHub Pages, sem servidor próprio, banco de dados, autenticação ou formulários dinâmicos.
- **Privacidade nos commits:** como o histórico Git é público e permanente, recomendamos configurar seu endereço `noreply` do GitHub ao commitar (`<id>+<usuario>@users.noreply.github.com`).
- **Segurança:** nunca envie segredos, tokens, senhas ou dados pessoais de terceiros em issues, PRs ou arquivos. Para relatar vulnerabilidades, siga [`SECURITY.md`](SECURITY.md).

## Dois caminhos para contribuir

### Caminho 1 — Sem linha de comando (para quem está começando)

Você não precisa instalar Git nem usar o terminal para colaborar:

- **Propor ou enviar um artigo:** abra o formulário [`03-artigo-blog.yml`](ISSUE_TEMPLATE/03-artigo-blog.yml) e escolha a opção para enviar o rascunho em Markdown na própria issue — a equipe mantenedora ajuda a abrir o Pull Request.
- **Sugerir ou atualizar evento:** preencha [`04-evento.yml`](ISSUE_TEMPLATE/04-evento.yml) (ou abra um PR direto com [`PULL_REQUEST_TEMPLATE/evento.md`](PULL_REQUEST_TEMPLATE/evento.md)).
- **Editar documentação ou texto curto:** use o botão de edição (ícone de lápis) direto na interface web do GitHub para criar a branch e abrir o PR pelo navegador.

### Caminho 2 — Fluxo completo via Git e Pull Request

1. Faça um **fork** do repositório e clone sua cópia local.
2. Crie uma branch descritiva a partir da `main`:
   - `feat/<tema>` para novos recursos ou melhorias
   - `fix/<tema>` para correções
   - `docs/<tema>` para documentação e guias
   - `blog/<slug-do-artigo>` para artigos do blog
   - `evento/<slug-do-evento>` para cadastro ou atualização de eventos
   - `chore/<tema>` para governança e manutenção
3. Faça **commits atômicos** seguindo **Conventional Commits v1.0.0**, mantendo os tipos canônicos em inglês (`feat`, `fix`, `docs`, `style`, `refactor`, `test`, `build`, `ci`, `chore`) e escopo/descrição no imperativo em PT-BR:
   - Exemplo de código: `feat(tema): adiciona alternância manual dia e noite`
   - Exemplo de artigo: `docs(blog): adiciona artigo sobre análise de firmware`
   - Exemplo de evento: `docs(eventos): cadastra encontro mensal em Londrina`
4. Abra um **Pull Request** contra a `main`:
   - Para código, interface ou documentação, o GitHub carrega automaticamente [`.github/PULL_REQUEST_TEMPLATE.md`](PULL_REQUEST_TEMPLATE.md).
   - **Para artigos do blog**, ative [`PULL_REQUEST_TEMPLATE/artigo-blog.md`](PULL_REQUEST_TEMPLATE/artigo-blog.md) com `?expand=1&template=artigo-blog.md` ou `gh pr create --template artigo-blog.md`.
   - **Para eventos do calendário**, ative [`PULL_REQUEST_TEMPLATE/evento.md`](PULL_REQUEST_TEMPLATE/evento.md) com `?expand=1&template=evento.md` ou `gh pr create --template evento.md`.

## Regra de escopo único

Pull Requests de **conteúdo** (artigos do blog ou eventos) devem alterar **apenas** os arquivos de texto e mídia do próprio artigo/evento. Nunca misture mudanças em `.github/`, `CNAME`, workflows ou arquivos de configuração de build no mesmo PR de conteúdo.

## Critérios globais de qualidade

Toda alteração no site (Astro 7 estático, veja [ADR 0002](../docs/adr/0002-stack-astro-conteudo.md)) deve respeitar estas metas:

- **Performance e Core Web Vitals (p75 mobile):** **LCP ≤ 2,0 s** (teto 2,5 s), **INP ≤ 200 ms** e **CLS ≤ 0,05** (teto 0,1).
- **JavaScript mínimo e progressivo:** filtros de Blog e Eventos usam *progressive enhancement* nativo (funcionam sem JS com a listagem completa) e diagramas Mermaid estendidos carregam *lazy* localmente.
- **Zero CDNs externos** para fontes, scripts ou imagens (ativos auto-hospedados preservam velocidade e evitam vazamento de IP de visitantes a terceiros).
- **Acessibilidade e temas:** contraste WCAG 2.2 AA ou superior nos modos claro e escuro, `prefers-reduced-motion`, navegação por teclado e alvos de toque `≥ 44×44 px` (detalhes em [`docs/identidade-visual.md`](../docs/identidade-visual.md)).
- **Segurança de conteúdo e cadeia de suprimentos:** proibido HTML bruto/scripts em Markdown ou YAML; *lockfile* versionado (`npm ci`), ações do GitHub fixadas por commit SHA completo e validação automática em `npm run validate`.

## Execução local

Requer **Node.js `>= 22.23.4`** (veja a [ADR 0002](../docs/adr/0002-stack-astro-conteudo.md)):

```bash
npm ci            # instala dependências travadas pelo package-lock.json
npm run dev       # servidor local de desenvolvimento
npm run check     # checagem de tipos TypeScript e templates Astro
npm run build     # gera o site estático em dist/
npm run validate  # valida labels, Issue Forms, conteúdo e saída de build
```

## Estratégia de revisão e merge

Mantenedores revisam escopo, clareza em PT-BR, privacidade/LGPD, acessibilidade e aderência aos guias. Branches devem manter commits organizados e atômicos para facilitar revisão e eventual reversão.

## Licença das contribuições

Ao enviar uma contribuição para este repositório, você concorda que ela será disponibilizada sob os termos da licença **GNU AGPLv3** presente em [`LICENSE`](../LICENSE).

## Suporte e contato

Em caso de dúvida sobre o fluxo de contribuição, consulte [`SUPPORT.md`](SUPPORT.md) ou escreva para `contato@londrinahackerclub.com.br`.
