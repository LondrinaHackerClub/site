> **Enviando um artigo para o blog ou evento para o calendário?**
> - **Artigo:** `?expand=1&template=artigo-blog.md` ou `gh pr create --template artigo-blog.md` ([`docs/guia-blog.md`](../docs/guia-blog.md)).
> - **Evento:** `?expand=1&template=evento.md` ou `gh pr create --template evento.md` ([`docs/guia-eventos.md`](../docs/guia-eventos.md)).

## Resumo da alteração

<!-- Explique de forma objetiva o que mudou e por quê. -->

## Issue relacionada

<!-- Ex.: Closes #12 ou Relacionado a #12 -->

## Tipo de mudança

- [ ] Correção de bug (`fix`)
- [ ] Novo recurso ou melhoria (`feat`)
- [ ] Tema Pixel Art 16-bit / interface (`style` / `feat`)
- [ ] Documentação ou governança (`docs` / `chore`)
- [ ] Refatoração, desempenho ou CI/CD (`refactor` / `perf` / `ci`)

## Impacto visual / UI (preencha se houver mudança de interface)

<!-- Anexe capturas nos dois temas (claro e escuro) e em mobile (320–375 px) + desktop. -->

- **Tema claro ("Dia no Calçadão"):**
- **Tema escuro ("Noite no Igapó"):**

## Checklist de qualidade

- [ ] O escopo do PR é focado e não mistura mudanças não relacionadas.
- [ ] Todo texto novo voltado ao público e toda documentação estão em **PT-BR**.
- [ ] *(Se alterar UI)* Validado nos temas **claro e escuro** (seguindo `prefers-color-scheme`) **sem FOUC**, contraste WCAG 2.2 AA+, `prefers-reduced-motion` e alvos de toque `≥ 44×44 px`.
- [ ] *(Se alterar mídia/arte)* Zero blur, zero *mixels*, `image-rendering: pixelated` restrito a sprites (nunca em fotos ou prints) e dimensões explícitas.
- [ ] *(Performance/Privacidade)* Sem fontes, scripts ou assets de CDNs externos e sem JavaScript desnecessário em páginas estáticas de leitura.
- [ ] *(Segurança/LGPD)* Sem segredos, tokens, dados pessoais privados, metadados EXIF/GPS nem HTML bruto inseguro.
- [ ] A contribuição segue [`.github/CONTRIBUTING.md`](CONTRIBUTING.md), [`.github/CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) e a licença **GNU AGPLv3** ([`LICENSE`](../LICENSE)).
