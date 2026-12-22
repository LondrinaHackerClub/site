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

### Caminho 2 — Fluxo completo via Fork, Merge e Pull Request (Git)

#### Onde fica cada arquivo (e os templates)

| Tipo | Diretório publicado no site | Template original *(não aparece no site)* | Template de PR |
| --- | --- | --- | --- |
| **Artigos do blog** | `src/content/blog/<seu-slug>.md` | [`docs/templates/artigo-template.md`](../docs/templates/artigo-template.md) | [`artigo-blog.md`](PULL_REQUEST_TEMPLATE/artigo-blog.md) |
| **Eventos do calendário** | `src/content/eventos/<seu-slug>.yaml` | [`docs/templates/evento-template.yaml`](../docs/templates/evento-template.yaml) | [`evento.md`](PULL_REQUEST_TEMPLATE/evento.md) |

> **Importante:** nunca edite os arquivos em `docs/templates/` nem os copie para `src/content/` mantendo o nome `template`. Os arquivos de `docs/templates/` ficam fora do site publicado — copie sempre o conteúdo para um novo arquivo com o slug real do seu artigo ou evento.

#### Passo a passo (Fork → Merge → Branch → PR)

1. **Faça um Fork do repositório:**
   - Acesse [`github.com/LondrinaHackerClub/site`](https://github.com/LondrinaHackerClub/site) e clique em **Fork** (canto superior direito) para criar uma cópia na sua conta GitHub.
2. **Clone o seu Fork e configure o remoto `upstream`:**
   ```bash
   git clone https://github.com/<seu-usuario>/site.git
   cd site
   git remote add upstream https://github.com/LondrinaHackerClub/site.git
   ```
3. **Sincronize (`fetch` + `merge`) sua `main` com o repositório oficial antes de começar:**
   ```bash
   git fetch upstream
   git checkout main
   git merge upstream/main
   ```
4. **Crie uma branch descritiva a partir da `main` atualizada:**
   ```bash
   # Escolha o prefixo conforme o tipo da contribuição:
   git checkout -b blog/<slug-do-artigo>     # artigo do blog
   git checkout -b evento/<slug-do-evento>   # cadastro/atualização de evento
   git checkout -b feat/<tema>               # novo recurso ou melhoria
   git checkout -b fix/<tema>                # correção
   git checkout -b docs/<tema>               # documentação e guias
   git checkout -b chore/<tema>              # governança e manutenção
   ```
5. **Crie seu conteúdo a partir do template (sem alterar o original):**
   - **Artigo:** `cp docs/templates/artigo-template.md src/content/blog/<slug-do-artigo>.md`
   - **Evento:** `cp docs/templates/evento-template.yaml src/content/eventos/<slug-do-evento>.yaml`
   - Preencha os campos obrigatórios e garanta que o campo `slug` coincida com o nome do arquivo (em `kebab-case` ASCII, sem acentos).
6. **Valide localmente antes de commitar:**
   ```bash
   npm ci
   npm run check && npm run build && npm run validate
   ```
7. **Faça commit atômico seguindo Conventional Commits v1.0.0** (tipos em inglês, descrição no imperativo em PT-BR):
   ```bash
   git add src/content/blog/<slug-do-artigo>.md   # ou o arquivo de evento/código alterado
   git commit -m "docs(blog): adiciona artigo sobre <tema>"
   ```
   Outros exemplos:
   - Código: `feat(tema): adiciona alternância manual dia e noite`
   - Evento: `docs(eventos): cadastra encontro mensal em Londrina`
8. **Envie a branch para o seu Fork:**
   ```bash
   git push -u origin <sua-branch>
   ```
9. **Abra o Pull Request contra `LondrinaHackerClub/site` (`main`):**
   - Pelo navegador: ao abrir seu Fork no GitHub, clique em **Compare & pull request**, confirme `base repository: LondrinaHackerClub/site`, `base: main`, `head: <sua-branch>`, e selecione o template correto:
     - **Artigos:** acrescente `?expand=1&template=artigo-blog.md` à URL do PR (ou `gh pr create --template artigo-blog.md`).
     - **Eventos:** acrescente `?expand=1&template=evento.md` à URL do PR (ou `gh pr create --template evento.md`).
     - **Código / docs:** o GitHub carrega automaticamente [`.github/PULL_REQUEST_TEMPLATE.md`](PULL_REQUEST_TEMPLATE.md).
10. **Se a `main` avançar durante a revisão, atualize sua branch via `merge`:**
    ```bash
    git fetch upstream
    git checkout main
    git merge upstream/main
    git checkout <sua-branch>
    git merge main
    # Se houver conflito: resolva os arquivos indicados, rode npm run validate,
    # faça git add <arquivo> && git commit && git push.
    git push
    ```

#### O que todo Pull Request precisa conter

- **Título claro** no padrão Conventional Commits (ex.: `docs(blog): adiciona artigo sobre análise de firmware`).
- **Escopo único:** apenas os arquivos do artigo, evento ou mudança proposta.
- **Diretório e slug corretos:** artigo em `src/content/blog/<slug>.md`, evento em `src/content/eventos/<slug>.yaml` (nunca deixar cópias com nome `template` dentro de `src/content/`).
- **Descrição e checklist do template preenchidos** (resumo do que mudou, links/fontes e confirmação de privacidade/LGPD).
- **Validação verde:** `npm run check`, `npm run build` e `npm run validate` sem erros (e os checks automáticos `CI` e `CodeQL` no PR).
- **Zero dados sensíveis:** sem senhas, tokens, telefones/WhatsApp pessoais, CPFs, e-mails privados ou metadados EXIF/GPS.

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

Requer **Node.js `>= 22.23.4`** *(o CI executa **Node.js 24 LTS**)* — veja a [ADR 0002](../docs/adr/0002-stack-astro-conteudo.md):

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
