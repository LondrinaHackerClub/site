# Guia de Eventos — Londrina Hacker Clube (LHC)

Este guia padroniza o cadastro e a divulgação de eventos no calendário do **Londrina Hacker Clube — Londrina/PR (043)**, garantindo clareza para quem participa, compatibilidade com exportação iCalendar (`.ics`) e respeito à privacidade (LGPD).

## 1. Como divulgar ou atualizar um evento

- **Pela interface do GitHub (recomendado):** preencha o formulário [`04-evento.yml`](../.github/ISSUE_TEMPLATE/04-evento.yml).
- **Via Pull Request:** siga o fluxo de [`.github/CONTRIBUTING.md`](../.github/CONTRIBUTING.md), respeitando a regra de escopo único (não misture alterações de `.github/` ou configurações de build no PR de evento).

> **Diretório físico:** os eventos ficam em **`src/content/eventos/`** (ex.: `src/content/eventos/<slug>.yaml`), conforme a [ADR 0002](adr/0002-stack-astro-conteudo.md). Os campos abaixo são validados no build e geram automaticamente o JSON/páginas e os arquivos `.ics`.

## 2. Contrato de dados (compatível com RFC 5545 / `.ics`)

Cada evento mantém permalink estável **`/eventos/<slug>/`** e campos mapeáveis 1:1 para o padrão iCalendar:

| Campo | Equivalente `.ics` | Regra |
| --- | --- | --- |
| `title` | `SUMMARY` | Nome claro e objetivo do encontro |
| `slug` | `UID` (`<slug>@londrinahackerclub.com.br`) | Único, `kebab-case` ASCII (`[a-z0-9-]`), imutável |
| `start_at` | `DTSTART` | ISO-8601 com offset explícito (`YYYY-MM-DDTHH:MM-03:00`, fuso `America/Sao_Paulo`) |
| `end_at` | `DTEND` | ISO-8601 com offset explícito (`-03:00`) |
| `updated_at` | `LAST-MODIFIED` | ISO-8601 da última alteração relevante (opcional) |
| `modality` | — | `presencial`, `online` ou `hibrido` |
| `location` | `LOCATION` | Espaço público/comunitário (Londrina/PR) ou plataforma online |
| `accessibility_notes` | — | Recursos de acessibilidade do local/transmissão (opcional) |
| `audience` | — | Nível/público indicado, ex.: *"aberto a iniciantes"* (opcional) |
| `description` | `DESCRIPTION` | Objetivo, atividades e pré-requisitos (sem HTML bruto nem PII) |
| `status` | `STATUS` | `CONFIRMED`, `TENTATIVE` ou `CANCELLED` (nunca apagar evento cancelado sem manter o aviso) |
| `rsvp_url` | `URL` | Link oficial `https://` sem encurtadores opacos (opcional) |

> **Cancelamentos e histórico:** ao cancelar um evento já divulgado, altere `status` para `CANCELLED` em vez de remover o registro, evitando quebrar links compartilhados ou assinantes de calendário.

## 3. Organização visual no site (cards `#badgelife`)

A interface do calendário separa claramente **Próximos eventos** de **Eventos passados (arquivo)**. Seguindo [`docs/identidade-visual.md`](identidade-visual.md), cada card adota borda PCB sutil inspirada em crachás `#badgelife` com ordem fixa de leitura:

1. **Data e horário (BRT)**
2. **Título do evento**
3. **Modalidade e local/plataforma**
4. **Status** (`Próximo`, `A confirmar`, `Cancelado` ou `Encerrado`)
5. **Ação** (exportar `.ics` / link oficial de inscrição, quando houver)

## 4. Privacidade (LGPD) e segurança de links

Como este repositório e o site são **públicos e indexáveis**:

- **Proibido publicar dados privados:** nunca inclua telefone ou WhatsApp pessoal, e-mail privado, endereço residencial nem listas de presença/participantes.
- **Somente locais públicos e links verificáveis:** informe apenas espaços públicos/comunitários e URLs `https://` oficiais sem encurtadores opacos.
- **Fotos e registros de eventos:** exija consentimento prévio de pessoas identificáveis (e autorização expressa de responsável legal para menores — **LGPD Art. 14**). Remova metadados EXIF/GPS antes de commitar imagens (`exiftool -all=`).
- **Direito de remoção (*opt-out*):** qualquer pessoa pode solicitar retirada de foto ou crédito pelo e-mail `contato@londrinahackerclub.com.br`.

## 5. Política futura para links do WhatsApp

O site ainda não publica links de convite para grupos do WhatsApp. Quando o canal oficial for disponibilizado:

- Todas as URLs no repositório são públicas e sujeitas a indexação/coleta automatizada por bots.
- O grupo deverá adotar **aprovação de administradores** para entrada e procedimento documentado de **rotação/revogação do link** em caso de abuso ou spam.
- Qualquer alteração em links de convite exigirá revisão explícita da equipe mantenedora.
