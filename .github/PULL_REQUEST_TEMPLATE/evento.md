<!-- Template dedicado para cadastro ou atualização de eventos do Londrina Hacker Clube (LHC — Londrina/PR · 043) -->
<!-- Guia completo: docs/guia-eventos.md -->

## Dados do evento

- **Arquivo alterado/criado:** <!-- Ex.: src/content/eventos/encontro-aberto-lhc-oficina-solda.yaml -->
- **Tipo de alteração:** <!-- Novo evento | Atualização de data/local | Alteração de status (CONFIRMED / TENTATIVE / CANCELLED) -->
- **Título (`title`):** <!-- Nome claro e objetivo do encontro -->
- **Slug (`kebab-case` ASCII, imutável):** <!-- Ex.: encontro-aberto-lhc-oficina-solda -->
- **Início e término (ISO-8601 BRT, `-03:00`):** <!-- Ex.: 2027-01-23T14:00-03:00 até 2027-01-23T17:00-03:00 -->
- **Modalidade (`modality`):** <!-- presencial | online | hibrido -->
- **Local ou plataforma (`location`):** <!-- Espaço público/comunitário em Londrina/PR ou plataforma online verificável -->
- **Link do mapa (`location_url`, opcional):** <!-- Apenas URL canônica https:// do OpenStreetMap ou Google Maps (/maps) — só para presencial/hibrido -->
- **Link da sala online (`online_url`, opcional):** <!-- Apenas URL https:// direta sem senha/query params sensíveis — só para online/hibrido -->
- **Tags (`tags`, opcional):** <!-- Ex.: ["hardware", "oficina", "iniciantes"] -->
- **Status (`status`):** <!-- CONFIRMED | TENTATIVE | CANCELLED (não use "Encerrado": ele é derivado automaticamente após o término) -->
- **Link oficial / inscrição (`rsvp_url`, opcional):** <!-- Apenas URL https:// direta, sem encurtadores opacos -->
- **Issue relacionada (opcional):** <!-- Ex.: Closes #15 ou Relacionado a #15 -->

## Observações para a revisão (opcional)

<!-- Informe pré-requisitos, contexto de reagendamento/cancelamento ou detalhes úteis para a equipe mantenedora. -->

## O que a esteira gera automaticamente após o merge

<!-- A partir do YAML em src/content/eventos/<slug>.yaml, o build gera automaticamente:
  - A página /eventos/<slug>/ e os cards em /eventos/ e na Home (ordem mais atual → mais velho)
  - Os convites iCalendar RFC 5545 (/eventos.ics e /eventos/<slug>.ics)
  - Os botões diretos de adição ao Google Agenda e ao Outlook Web/Live
  - O link clicável do local (mapa para presencial/híbrido ou serviço online verificável)
  - A transição automática para o estado derivado "Encerrado" após o término (preservando "Cancelado")
-->

## Checklist de publicação

### Escopo único e contrato de dados (YAML / RFC 5545)
- [ ] Este PR altera **apenas** o arquivo do evento em `src/content/eventos/<slug>.yaml` (não modifica `.github/`, `CNAME`, workflows nem arquivos de build).
- [ ] O `slug` está em `kebab-case` ASCII (`[a-z0-9-]`), coincide com o nome do arquivo, é único e **não foi renomeado** após publicação anterior.
- [ ] `start_at` e `end_at` (e `updated_at`, quando houver) usam ISO-8601 com offset explícito `-03:00` (`America/Sao_Paulo`), com `end_at` posterior a `start_at`.
- [ ] `status` usa exclusivamente `CONFIRMED`, `TENTATIVE` ou `CANCELLED`; ao cancelar evento já divulgado, o registro foi mantido com `status: CANCELLED` em vez de removido.
- [ ] `modality` é `presencial`, `online` ou `hibrido`, sem `location_url` em evento `online` e sem `online_url` em evento `presencial`.

### Conteúdo, PT-BR e acessibilidade
- [ ] Todos os campos de texto estão em **PT-BR**, com revisão ortográfica e gramatical.
- [ ] `description` está em texto puro (sem HTML bruto, `<script>`, `<iframe>`, `javascript:`, `data:` nem caracteres Unicode invisíveis/bidi) e descreve objetivo e pré-requisitos.
- [ ] `audience` e `accessibility_notes` foram informados quando aplicáveis (ex.: acesso por rampa, aberto a iniciantes).

### Privacidade (LGPD) e segurança de links
- [ ] **Sem dados privados:** não inclui telefone/WhatsApp pessoal, e-mail privado, CPF, endereço residencial, lista de presença nem convites abertos de grupo do WhatsApp sem aprovação.
- [ ] Todas as URLs usam **`https://`** direto e verificável (sem encurtadores opacos como `bit.ly`/`goo.gl`/`maps.app.goo.gl`, sem credenciais e sem parâmetros sensíveis como `?pwd=`).
- [ ] *(Se houver sala online pública)* Sala efêmera exclusiva do evento, com sala de espera/moderação ativa e sem gravação sem consentimento prévio (LGPD Art. 14 para menores).

### Validação, conduta e licença
- [ ] Validado localmente com `npm run check`, `npm run build` e `npm run validate` *(ou aguardando validação automática no CI)*.
- [ ] O evento segue [`.github/CODE_OF_CONDUCT.md`](../CODE_OF_CONDUCT.md) e concorda com a publicação sob a licença **GNU AGPLv3** ([`LICENSE`](../../LICENSE)).
