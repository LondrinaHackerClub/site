# Política de Segurança — Londrina Hacker Clube (LHC)

A segurança do site do **Londrina Hacker Clube (Londrina/PR · 043)** e das pessoas que participam da comunidade é prioridade. Agradecemos relatos responsáveis de vulnerabilidades e falhas de privacidade.

## Como reportar uma vulnerabilidade

**Não abra issues públicas nem Pull Requests** para relatar falhas de segurança ou vazamento de dados pessoais.

Use um dos canais privados abaixo:

1. **Canal preferencial — GitHub Private Vulnerability Reporting:**
   [Reportar vulnerabilidade de forma privada](https://github.com/LondrinaHackerClub/site/security/advisories/new)
   *(Também acessível em **Security → Advisories → Report a vulnerability** neste repositório.)*
2. **Canal alternativo — E-mail oficial:**
   `contato@londrinahackerclub.com.br`

## Informações úteis no relato

Para agilizar a análise, inclua sempre que possível:

- Descrição clara da falha e do impacto potencial.
- URL, arquivo ou componente afetado.
- Passos mínimos para reproduzir o problema (ou prova de conceito segura, sem afetar terceiros).
- Sugestão de correção ou mitigação, se houver.

## Escopo

### Dentro do escopo (*in-scope*)
- **Site publicado e conteúdo estático:** XSS em Markdown, SVG ou templates; falhas em scripts client-side ou na política CSP; links maliciosos ou redirecionamentos abusivos inseridos no conteúdo.
- **Domínio e hospedagem:** risco de *subdomain takeover* ou `CNAME` pendente no GitHub Pages.
- **Cadeia de suprimentos e CI/CD:** vulnerabilidades em dependências de build, workflows do GitHub Actions ou configurações do repositório.
- **Privacidade e dados pessoais:** vazamento acidental de PII, segredos/tokens no histórico Git ou metadados sensíveis (como EXIF/GPS) em imagens publicadas.

### Fora do escopo (*out-of-scope*)
- Infraestrutura da própria plataforma GitHub.
- Ataques volumétricos de negação de serviço (DoS/DDoS).
- Engenharia social, phishing ou testes físicos contra membros ou espaços de encontro.

## Prazos estimados e divulgação coordenada

- **Confirmação de recebimento:** em até **72 horas**.
- **Triagem inicial e retorno de status:** em até **7 dias corridos**.
- **Correção e divulgação:** coordenaremos com quem enviou o relato a publicação de aviso de segurança (*GitHub Security Advisory* — GHSA) e, caso desejado, os créditos públicos após a correção estar publicada.

## Compromisso de boa-fé (*Safe Harbor*)

Pesquisas de segurança conduzidas de boa-fé, dentro do escopo acima, sem explorar dados de terceiros, sem degradar a disponibilidade do serviço e comunicadas pelos canais privados indicados serão tratadas como colaborações construtivas pela equipe mantenedora.

## Vazamentos de dados pessoais (LGPD)

Caso seja identificado dado pessoal exposto indevidamente em commits, issues ou mídias do repositório:

1. A equipe atuará para remover o dado da versão atual e avaliará a limpeza do histórico Git afetado.
2. Quando aplicável, será avaliada a necessidade de comunicação às pessoas afetadas e às autoridades competentes, conforme a **Lei Geral de Proteção de Dados (LGPD — Art. 48)** e normas vigentes da ANPD.

## Arquivo `security.txt` no site publicado

O site publica `/.well-known/security.txt` (RFC 9116) apontando para esta política e para o canal privado de relato, com verificação automática de publicação em `npm run validate`.

Para dúvidas gerais ou pedidos de remoção de imagem/dados pessoais, consulte [`.github/SUPPORT.md`](SUPPORT.md).
