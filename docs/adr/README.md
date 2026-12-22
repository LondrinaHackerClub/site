# Registros de Decisão Arquitetural (ADRs)

Este diretório guarda decisões técnicas, estruturais e de governança relevantes para o site do **Londrina Hacker Clube (LHC — Londrina/PR · 043)**, explicando o contexto e o porquê de cada escolha.

## Como registrar uma nova ADR

1. Copie [`0000-template.md`](0000-template.md) para `docs/adr/NNNN-titulo-curto.md` (numeração sequencial).
2. Preencha contexto, decisão, alternativas consideradas e consequências em **PT-BR**.
3. Abra um Pull Request para discussão e revisão da equipe mantenedora.
4. Após aceita, atualize a tabela abaixo.

## Índice de ADRs

| Nº | Título | Status | Data |
| --- | --- | --- | --- |
| [0001](0001-principios-solucao.md) | Princípios fundamentais da solução estática | Aceita | 2026-12-21 |

## Próximas ADRs previstas

- **0002 — Escolha da stack estática (SSG) e estrutura física de conteúdo:** definição do gerador estático, organização de diretórios (`content/`, `src/`, etc.), build e validação automática no CI.
- **0003 — Licenciamento dual (código vs. conteúdo editorial):** avaliar manter o código sob GNU AGPLv3 e licenciar artigos/artes pixel art sob CC BY-SA 4.0.
- **0004 — Política operacional do canal no WhatsApp:** regras de publicação, moderação, aprovação de entrada e rotação do link de convite.
- **0005 — Governança de manutenção (`CODEOWNERS`):** adoção de `.github/CODEOWNERS` após confirmação dos times e mantenedores com permissão de escrita no repositório.
