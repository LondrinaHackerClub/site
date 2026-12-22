# Guia de Eventos — Londrina Hacker Clube (LHC)

Este guia padroniza o cadastro, a revisão e a divulgação de eventos no calendário do **Londrina Hacker Clube — Londrina/PR (043)**, garantindo clareza para quem participa, compatibilidade com exportação iCalendar (`.ics`, RFC 5545), atalhos para **Google Agenda** e **Outlook**, e respeito à privacidade (**LGPD**).

> **Diretório físico:** os eventos ficam em **`src/content/eventos/`** (um arquivo por evento em `src/content/eventos/<slug>.yaml`), conforme a [ADR 0002](adr/0002-stack-astro-conteudo.md).

## 1. Como divulgar ou atualizar um evento

### Opção A — Pela interface do GitHub (sem linha de comando)
Abra uma issue usando o formulário [`04-evento.yml`](../.github/ISSUE_TEMPLATE/04-evento.yml). A equipe mantenedora valida os dados e ajuda a abrir o Pull Request.

### Opção B — Via Git e Pull Request (fluxo equivalente ao blog)
1. Crie a branch `evento/<slug-do-evento>` a partir da `main`.
2. Crie ou edite **apenas** `src/content/eventos/<slug>.yaml`.
3. Faça um commit atômico seguindo Conventional Commits:
   ```text
   docs(eventos): cadastra <tema>
   ```
4. Abra o Pull Request usando o **template dedicado** [`.github/PULL_REQUEST_TEMPLATE/evento.md`](../.github/PULL_REQUEST_TEMPLATE/evento.md):
   - Acrescente `?expand=1&template=evento.md` ao final da URL de comparação do GitHub, **ou**
   - Execute `gh pr create --template evento.md`.
5. **Escopo único:** o PR de evento altera **somente** o arquivo YAML do evento — nunca modifique `.github/`, `CNAME` ou arquivos de build.

## 2. Contrato de dados (YAML + RFC 5545 / `.ics`)

Cada evento mantém permalink estável **`/eventos/<slug>/`** e campos validados estritamente pelo Zod (`src/content.config.ts`) e por `npm run validate`:

| Campo | Equivalente `.ics` | Obrigatório | Regra |
| --- | --- | --- | --- |
| `title` | `SUMMARY` | Sim | Nome claro e objetivo (`4..160` caracteres, linha única) |
| `slug` | `UID` (`<slug>@londrinahackerclub.com.br`) | Sim | Único, `kebab-case` ASCII (`[a-z0-9-]`), igual ao nome do arquivo, imutável |
| `start_at` | `DTSTART` | Sim | ISO-8601 com offset explícito (`YYYY-MM-DDTHH:MM-03:00`, `America/Sao_Paulo`) |
| `end_at` | `DTEND` | Sim | ISO-8601 com offset explícito, estritamente posterior a `start_at` |
| `updated_at` | `LAST-MODIFIED` | Não | ISO-8601 da última alteração relevante |
| `modality` | — | Sim | `presencial`, `online` ou `hibrido` |
| `location` | `LOCATION` | Sim | Espaço público/comunitário em Londrina/PR ou plataforma online verificável |
| `location_url` | *(link na `DESCRIPTION`)* | Não | URL `https://` canônica do **OpenStreetMap** ou **Google Maps (`/maps`)** — apenas `presencial` ou `hibrido` |
| `online_url` | `CONFERENCE;VALUE=URI;FEATURE=VIDEO` | Não | URL `https://` direta da sala/transmissão (sem encurtadores nem `?pwd=`) — apenas `online` ou `hibrido` |
| `tags` | `CATEGORIES` | Não | Lista de tags em `kebab-case` ASCII, sem duplicatas |
| `audience` | *(na `DESCRIPTION`)* | Não | Público/nível indicado, ex.: *"Aberto a iniciantes e veteranos"* |
| `description` | `DESCRIPTION` | Sim | Texto puro com objetivo, atividades, pré-requisitos e eventuais detalhes de acessibilidade (sem HTML bruto nem PII) |
| `status` | `STATUS` | Sim | Exclusivamente **`CONFIRMED`**, **`TENTATIVE`** ou **`CANCELLED`** |
| `rsvp_url` | *(na `DESCRIPTION`)* | Não | Link oficial `https://` de inscrição ou mais informações |

### Status aceitos e estado derivado

| Valor no YAML / `.ics` (`STATUS`) | Condição temporal (`end_at`) | Rótulo exibido no site | Pode ser escrito no YAML? |
| --- | --- | --- | --- |
| `CONFIRMED` | `end_at >= agora` | **Confirmado** | Sim |
| `TENTATIVE` | `end_at >= agora` | **A confirmar** | Sim |
| `CANCELLED` | Qualquer data | **Cancelado** | Sim *(nunca apagar o registro)* |
| *(derivado de `CONFIRMED` / `TENTATIVE`)* | `end_at < agora` | **Encerrado** | **Não** *(calculado automaticamente)* |

> **Precedência:** um evento marcado como `CANCELLED` continua exibindo **`Cancelado`** mesmo após sua data passar (pois não aconteceu). Nunca apague eventos cancelados — preserve o registro para não quebrar links compartilhados nem assinantes `.ics`.

### Exemplo completo de YAML

```yaml
title: "Oficina Aberta LHC — Primeiros Passos no Linux"
slug: "oficina-aberta-lhc-primeiros-passos-linux-2027-03"
start_at: "2027-03-20T14:00-03:00"
end_at: "2027-03-20T17:00-03:00"
updated_at: "2027-02-10T18:00-03:00"
modality: "hibrido"
location: "Espaço comunitário público — Centro, Londrina/PR"
location_url: "https://www.openstreetmap.org/search?query=Londrina%20PR"
online_url: "https://meet.jit.si/lhc-londrina-oficina-linux-2027"
tags: ["linux", "oficina", "iniciantes"]
audience: "Aberto a iniciantes e veteranos"
description: "Oficina prática sobre terminal GNU/Linux, permissões e software livre. Acesso por rampa e fonte ampliada no compartilhamento de tela."
status: "CONFIRMED"
```

## 3. O que a esteira gera automaticamente

A partir do arquivo YAML, o build estático do Astro gera automaticamente (sem depender de trabalho manual):

1. **Páginas e listagem cronológica:** `/eventos/<slug>/`, grade em `/eventos/` e destaque na Home (em `https://lhc.seg.br/eventos/`), sempre em ordem **mais atual → mais velho**. Quando não houver eventos cadastrados, a página exibe um estado vazio limpo sem a barra de filtros.
2. **Filtros e busca no `/eventos/`:** busca por texto (sem diferenciar acentos), status (`Confirmado`, `A confirmar`, `Cancelado`, `Encerrado`), modalidade (`Presencial`, `Online`, `Híbrido`) e tag — com *progressive enhancement* (sem JS a lista completa continua visível).
3. **Arquivos `.ics` (RFC 5545):** `/eventos.ics` (calendário completo em ordem mais atual → mais velho) e `/eventos/<slug>.ics`, com CRLF estrito, *line folding* UTF-8 em `<= 75` octetos, `URL` canônica, `CONFERENCE` (apenas em eventos ativos), `CATEGORIES` e `TRANSP`.
4. **Atalhos diretos para Google Agenda e Outlook Web/Live:** links pré-preenchidos com título, data/hora UTC, fuso `America/Sao_Paulo`, local e descrição enriquecida (exibidos apenas em eventos ativos).
5. **Link clicável do local:**
   - **`presencial`:** usa `location_url` se informado; caso contrário, gera automaticamente busca no **Google Maps** a partir de `location` (omitida automaticamente para locais provisórios como *"a confirmar"* ou registros históricos).
   - **`online`:** usa `online_url` (rótulo amigável automático para Google Meet, Jitsi Meet, YouTube, Twitch, etc.) — ocultado automaticamente após encerramento ou cancelamento.
   - **`hibrido`:** exibe simultaneamente o link de mapa presencial e o link da sala online.
6. **Validação automática no CI (`npm run validate`):** schema estrito, URLs seguras sem encurtadores/parâmetros sensíveis, detecção básica de PII, conformidade RFC 5545 e ordem cronológica.

## 4. Organização visual no site (cards `#badgelife`)

Cada card de evento (Home e `/eventos/`) mantém estrutura direta e legível nos temas claro e escuro:

1. **Data e horário (BRT)** + **status único** (`Confirmado`, `A confirmar`, `Cancelado` ou `Encerrado`)
2. **Título clicável** (leva para `/eventos/<slug>/`)
3. **Modalidade e local clicável** (mapa ou sala online) + **público-alvo** (quando informado)
4. **Descrição** e tags
5. **Barra de agenda** (`.ics`, **Google**, **Outlook** em eventos ativos; `Registro .ics` em encerrados)

## 5. Privacidade (LGPD) e segurança de links

Como este repositório e o site são **públicos e indexáveis**:

- **Proibido publicar dados privados:** nunca inclua telefone ou WhatsApp pessoal, e-mail privado, CPF, endereço residencial nem listas de presença/participantes.
- **Somente locais públicos e links verificáveis:** informe apenas espaços públicos/comunitários e URLs `https://` diretas (são bloqueados automaticamente encurtadores opacos como `bit.ly`, `tinyurl.com`, `t.co`, `goo.gl`, `maps.app.goo.gl`, credenciais `user:pass@`, hosts privados e parâmetros sensíveis como `?pwd=`).
- **Salas online públicas:** prefira sala **efêmera exclusiva do evento**, com **sala de espera/lobby e aprovação de moderação**, sem gravação sem consentimento prévio (LGPD Art. 14 para menores). Quando preferir não expor a sala diretamente no Git público, use `rsvp_url` para canal moderado de inscrição.
- **Fotos e registros:** exija consentimento prévio de pessoas identificáveis (LGPD Art. 14 para menores) e remova metadados EXIF/GPS (`exiftool -all=`).
- **Direito de remoção (*opt-out*):** solicitações via `contato@londrinahackerclub.com.br`.

## 6. Política futura para links do WhatsApp

O site ainda não publica links de convite para grupos do WhatsApp. Quando o canal oficial for disponibilizado, adotará aprovação de administradores e procedimento documentado de rotação/revogação em caso de abuso.
