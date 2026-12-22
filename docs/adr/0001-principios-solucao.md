# 0001 — Princípios fundamentais da solução estática

- **Status:** Aceita
- **Data:** 2026-12-21

## Contexto

O **Londrina Hacker Clube (LHC — Londrina/PR · 043)** está construindo seu novo site principal com foco em divulgar a comunidade, publicar artigos em um blog colaborativo via Pull Request, manter um calendário de eventos e reunir canais oficiais (incluindo o futuro link do WhatsApp).

Como projeto comunitário mantido por voluntários, a solução precisa operar com **custo zero**, baixa barreira de entrada para contribuições, alta segurança e privacidade por padrão, sem depender de servidores ou bancos de dados para manter no ar.

## Decisão

Estabelecem-se os seguintes princípios arquiteturais obrigatórios para todas as próximas decisões técnicas:

1. **100% estático no GitHub Pages:** o site será publicado a partir de build estático via **GitHub Actions** (`actions/deploy-pages`), nunca pelo modo legado de publicação da pasta `/docs` da branch.
2. **Custo zero e zero backend:** sem servidor de aplicação, banco de dados, autenticação, painel administrativo ou formulários dinâmicos. Comentários futuros, se adotados, usarão apenas serviço externo compatível com sites estáticos.
3. **Privacidade por padrão:** zero cookies de rastreamento, zero scripts de *analytics* e zero CDNs externas para fontes, scripts ou imagens.
4. **Idioma único (PT-BR):** todo o site, documentação e templates são mantidos em português do Brasil nesta fase.
5. **Identidade Pixel Art 16-bit com dois temas:** modos escuro (*"Noite no Igapó"*) e claro (*"Dia no Calçadão"*) seguindo `prefers-color-scheme` e com alternância manual sem FOUC, conforme [`docs/identidade-visual.md`](../identidade-visual.md).
6. **Contratos agnósticos e URLs estáveis:** permalinks permanentes `/blog/<slug>/` e `/eventos/<slug>/` com *basepath* configurável, permitindo migrar para domínio próprio sem quebrar links compartilhados nem feeds RSS/`.ics`.
7. **Orçamento rígido de mídia no Git:** sprites PNG-8/WebP lossless `≤ 30 KB`, fotos/prints WebP/AVIF `≤ 250 KB` (alvo `≤ 150 KB`, largura máx. `1600 px`) e fontes `.woff2` auto-hospedadas `≤ 100 KB`, evitando inflar o repositório ou depender de Git LFS.
8. **Escopo exclusivo de referências:** toda identidade visual e textual referencia exclusivamente Londrina (PR), o Londrina Hacker Clube e a cultura hacker.

## Guardrails pós-merge para GitHub Actions e Pages

Antes da publicação do código do site em produção, recomenda-se aplicar no repositório e na organização:

- **Branch Ruleset na `main`:** exigir Pull Request e revisão, bloquear *force-push* e exclusão de branch.
- **Proteção contra segredos e vulnerabilidades:** ativar *Secret Scanning*, *Push Protection* e alertas/atualizações do Dependabot.
- **Verificação de domínio e HTTPS:** ativar *Org Domain Verification* para o domínio oficial publicado no GitHub Pages (**`lhc.seg.br`**, via `public/CNAME`) e *Enforce HTTPS* assim que o DNS/TLS propagar. *(O domínio `londrinahackerclub.com.br` segue reservado para o e-mail oficial de contato e o namespace de `UID` dos arquivos `.ics`.)*
- **Endurecimento de workflows:** exigir aprovação manual para workflows vindos de forks, permissões mínimas no `GITHUB_TOKEN`, actions fixadas por **commit SHA completo** e proibir `pull_request_target` executando código de fork.
- **`.github/CODEOWNERS`:** criar assim que os handles e times mantenedores com permissão de escrita estiverem confirmados (ver ADR futura).

## Alternativas consideradas

- **Aplicação dinâmica com servidor e banco de dados:** descartada por custo contínuo, superfície de ataque maior e sobrecarga de manutenção para voluntários.
- **Publicar via branch `/docs` legado:** descartada para manter `docs/` exclusivamente para especificações editoriais, visuais e ADRs, separando documentação de artefato publicado.

## Consequências

- **Positivas:** custo operacional zero, alta confiabilidade, superfície de ataque mínima, excelente desempenho (Core Web Vitals) e ausência de *lock-in* em um gerador estático específico.
- **Trade-offs:** interações dinâmicas (como RSVP próprio ou formulário de contato embutido) ficam fora do site; a edição de conteúdo acontece via Git/GitHub (mitigada pelo fluxo sem CLI em [`docs/guia-blog.md`](../guia-blog.md) e [`docs/guia-eventos.md`](../guia-eventos.md)).
