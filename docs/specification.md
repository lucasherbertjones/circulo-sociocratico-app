# Terrama — Especificação de Implementação v2

## 0. Status do documento
Versão: 2.0  
Objetivo: consolidar o escopo do MVP expandido do Terrama em um único documento utilizável por Claude Code para implementação incremental.

Mudanças principais da v2:
- inclusão de revisão periódica obrigatória de decisões
- inclusão de reuniões, pauta e ata
- inclusão de áreas de governança e operacional por unidade
- inclusão de checklist de reunião configurável por círculo
- inclusão de templates documentais herdáveis e alteráveis por governança

## 1. Visão do produto
Terrama é um web app de governança comunitária sociocrática.

O sistema deve suportar:
- pessoas físicas e jurídicas
- pessoas internas e externas à organização
- unidades organizacionais
- tensões
- conversas
- documentos com versionamento
- propostas e decisões
- papéis e nomeações
- reuniões, pauta e ata
- checklists institucionais de reunião
- templates documentais herdáveis
- memória institucional

Prioridades:
- domínio sólido
- backend confiável
- implementação incremental
- interface mobile-first, simples, sóbria e legível

## 2. Princípios obrigatórios do domínio
- `Unidade` é a entidade estrutural central da organização.
- `Pessoa` pode ser física ou jurídica.
- `Pessoa` pode ser interna ou externa.
- `Pessoa` pode existir sem participação em unidade.
- `ParticipacaoUnidade` não exige `Papel`.
- `Papel` não pode ser modelado apenas como string.
- `Nomeacao` é separada de `Papel`.
- `Tensao` é entidade própria e pode existir sem unidade atribuída.
- Cada unidade pode possuir áreas funcionais internas.
- Cada decisão relevante pode gerar obrigação futura de revisão.
- Reuniões são entidades próprias e não apenas conversas com metadata.
- Checklist de reunião é configurável e versionável.
- Templates documentais são objetos institucionais versionáveis.
- Permissões são validadas no backend.
- Mudanças relevantes devem permitir auditoria futura.

## 3. Escopo do MVP v2
### Incluído
- autenticação
- unidades
- áreas de governança e operacional
- tensões
- conversas
- anexos em mensagens
- documentos e versões
- propostas
- decisões
- revisão programada de decisões
- reuniões
- pauta
- ata
- checklist de reunião
- membros, papéis e nomeações
- templates documentais básicos
- trilha de auditoria mínima

### Fora de escopo por enquanto
- edição colaborativa em tempo real
- referência granular por artigo/parágrafo
- automações avançadas além das regras centrais descritas aqui
- votação complexa multi-etapa além do fluxo mínimo necessário
- calendário avançado externo
- integrações com email, agenda ou chat externos

## 4. Estrutura organizacional
### 4.1 Organização
A organização é a entidade raiz institucional.

### 4.2 Unidade
`Unidade` é a estrutura principal do sistema. Pode representar:
- círculo
- subcírculo
- papel estruturado
- outra unidade organizacional compatível

### 4.3 Área da unidade
Cada unidade pode ter áreas funcionais internas:
- `GOVERNANCA`
- `OPERACIONAL`

Essas áreas servem para organizar:
- reuniões
- conversas
- propostas
- documentos
- backlog
- atividade

Regras:
- governança trata alterações de políticas, documentos e regras institucionais
- operacional trata execução prática, coordenação e reporte
- membros de governança e operacional podem coincidir ou não
- o coordenador operacional participa da governança como membro, reporta ao círculo e conduz a execução operacional

### 4.4 Papel estruturado
Alguns papéis podem operar como unidades estruturadas com:
- memória
- backlog
- documentos
- histórico
- atividade própria

## 5. Entidades principais
### Núcleo institucional
- Organization
- Person
- OrganizationalLink
- Unit
- UnitArea
- UnitParticipation
- Role
- Appointment

### Fluxo de tensões e conversas
- Tension
- Conversation
- Message
- Attachment

### Documentos e governança documental
- Document
- DocumentVersion
- DocumentTemplate
- DocumentTemplateVersion
- DocumentFromTemplate

### Propostas, decisões e acordos
- Proposal
- DecisionProcess
- Decision
- Agreement
- AgreementVersion
- AgreementReview

### Reuniões
- Meeting
- Agenda
- AgendaItem
- Minutes
- MeetingChecklist
- MeetingChecklistVersion
- MeetingChecklistStep

### Operação e rastreabilidade
- BacklogItem
- Reference
- AuditEvent

## 6. Regras de domínio
### 6.1 Regras gerais
- Toda `Unit` pertence a uma `Organization`.
- Toda `Conversation` pertence a uma `Unit`.
- Toda `Message` pertence a uma `Conversation`.
- Todo `Attachment` pertence a uma `Message` no MVP.
- Toda `DocumentVersion` pertence a um `Document`.
- Toda `Appointment` pertence a um `Role` e a uma `Person`.
- Toda `Proposal` pertence a uma `Unit`.
- Toda `Decision` pertence a uma `Proposal`.

### 6.2 Pessoas
- `Person` pode ser física ou jurídica.
- `Person` pode ser externa à organização.
- `Person` pode registrar tensão mesmo sem participar de unidade.
- pessoa externa não ganha acesso interno automático ao registrar tensão.

### 6.3 Tensões
- `Tension` pode existir sem unidade atribuída.
- `Tension` sempre possui autor.
- `Tension` pode depois ser atribuída a unidade e/ou área.

### 6.4 Governança e operação
- Propostas de alteração de política ou documento pertencem à área de governança.
- Questões de execução pertencem à área operacional.
- Uma unidade pode ter reuniões distintas para governança e operação.

### 6.5 Decisões, acordos e revisão
- `Decision` registra o ato de consentir ou rejeitar uma proposta. É um evento, não um estado.
- Toda proposta consentida gera um `Agreement`.
- `Agreement` é a entidade viva resultante do consentimento:
  - possui critérios de avaliação (`evaluationCriteria`)
  - possui data de revisão obrigatória (`reviewDate`)
  - pode ser emendado, gerando novas `AgreementVersion`
  - seu ciclo de vida é: ACTIVE → (AMENDED | EXPIRED | ARCHIVED)
- O padrão inicial de revisão é 3 meses.
- A revisão de acordo (`AgreementReview`) pode gerar item automático de pauta.
- Revisão pode resultar em:
  - manutenção do acordo (MAINTAINED)
  - emenda do acordo (AMENDED)
  - arquivamento (ARCHIVED)
  - nova proposta (NEW_PROPOSAL), reiniciando o ciclo S3

### 6.6 Reuniões
- Toda reunião pertence a uma unidade.
- Toda reunião pertence a uma área da unidade.
- Toda reunião possui pauta.
- Toda reunião encerrada gera ata.
- A pauta pode conter itens manuais ou automáticos.
- Revisões pendentes de decisão devem poder entrar automaticamente na pauta.

### 6.7 Checklists de reunião
- Cada unidade pode manter checklist de reunião.
- Pode haver checklist específico por área:
  - governança
  - operacional
- O checklist é versionável.
- O checklist pode derivar de template.
- O próprio círculo pode alterá-lo conforme suas regras.

### 6.8 Templates documentais
- A criação de uma unidade pode disparar criação de documentos base por template.
- Templates são versionáveis.
- Templates podem ser debatidos e alterados por proposta aprovada.
- Templates da organização podem ser usados como base para subunidades futuras.
- Unidades podem instanciar documentos a partir de templates.
- O sistema deve manter vínculo entre documento instanciado e template de origem.

## 7. Estados e transições
### 7.1 Tensão
Estados:
- `NAO_ATRIBUIDA`
- `ATRIBUIDA`
- `EM_ANALISE`
- `CONVERTIDA_EM_PROPOSTA`
- `ARQUIVADA`

Transições válidas:
- `NAO_ATRIBUIDA -> ATRIBUIDA`
- `NAO_ATRIBUIDA -> ARQUIVADA`
- `ATRIBUIDA -> EM_ANALISE`
- `EM_ANALISE -> CONVERTIDA_EM_PROPOSTA`
- `EM_ANALISE -> ARQUIVADA`

### 7.2 Proposta
Estados:
- `RASCUNHO`
- `ABERTA`
- `EM_DELIBERACAO`
- `APROVADA`
- `REJEITADA`
- `RETIRADA`

Transições válidas:
- `RASCUNHO -> ABERTA`
- `ABERTA -> EM_DELIBERACAO`
- `EM_DELIBERACAO -> APROVADA`
- `EM_DELIBERACAO -> REJEITADA`
- `ABERTA -> RETIRADA`
- `EM_DELIBERACAO -> RETIRADA`

### 7.3 Documento
Estados:
- `RASCUNHO`
- `VIGENTE`
- `ARQUIVADO`

Transições válidas:
- `RASCUNHO -> VIGENTE`
- `VIGENTE -> ARQUIVADO`

### 7.4 Nomeação
Estados:
- `FUTURA`
- `ATIVA`
- `ENCERRADA`

Transições válidas:
- `FUTURA -> ATIVA`
- `ATIVA -> ENCERRADA`

### 7.5 Reunião
Estados:
- `RASCUNHO`
- `PLANEJADA`
- `EM_ANDAMENTO`
- `ENCERRADA`
- `CANCELADA`

Transições válidas:
- `RASCUNHO -> PLANEJADA`
- `PLANEJADA -> EM_ANDAMENTO`
- `EM_ANDAMENTO -> ENCERRADA`
- `PLANEJADA -> CANCELADA`

### 7.6 Acordo
Estados:
- `ACTIVE`
- `EXPIRED`
- `AMENDED`
- `ARCHIVED`

Transições válidas:
- `ACTIVE -> AMENDED` (emenda aprovada)
- `ACTIVE -> EXPIRED` (data de revisão ultrapassada sem ação)
- `ACTIVE -> ARCHIVED` (revisão decide arquivar)
- `AMENDED -> ACTIVE` (nova versão publicada)
- `AMENDED -> ARCHIVED` (revisão decide arquivar durante emenda)

### 7.7 Revisão de acordo
Estados:
- `AGENDADA`
- `EM_PAUTA`
- `EM_REVISAO`
- `CONCLUIDA`
- `ADIADA`
- `CONVERTIDA_EM_PROPOSTA`

Transições válidas:
- `AGENDADA -> EM_PAUTA`
- `EM_PAUTA -> EM_REVISAO`
- `EM_REVISAO -> CONCLUIDA`
- `EM_REVISAO -> ADIADA`
- `EM_REVISAO -> CONVERTIDA_EM_PROPOSTA`
- `ADIADA -> EM_PAUTA`

## 8. Casos de uso centrais
### UC-01 Registrar tensão sem unidade atribuída
Ator principal: pessoa autenticada
Pré-condições:
- pessoa possui acesso ao sistema
Fluxo principal:
1. ator inicia criação de tensão
2. informa título e descrição
3. sistema valida campos
4. sistema cria tensão sem unidade atribuída
5. sistema define estado `NAO_ATRIBUIDA`
Pós-condições:
- tensão registrada

### UC-02 Encaminhar tensão para unidade
Ator principal: facilitador, secretário ou admin
Pré-condições:
- tensão existe
Fluxo principal:
1. ator abre tensão
2. escolhe unidade e, quando necessário, área
3. sistema registra encaminhamento
4. sistema altera estado para `ATRIBUIDA`

### UC-03 Criar conversa em unidade
Ator principal: participante autorizado
Pré-condições:
- unidade existe
Fluxo principal:
1. ator cria conversa
2. sistema associa à unidade e opcionalmente à área
3. sistema publica conversa

### UC-04 Enviar mensagem com anexo
Ator principal: participante autorizado
Pré-condições:
- conversa existe
Fluxo principal:
1. ator escreve mensagem
2. adiciona anexo
3. sistema valida arquivo
4. sistema grava mensagem e anexo

### UC-05 Criar documento em unidade
Ator principal: pessoa autorizada
Pré-condições:
- unidade existe
Fluxo principal:
1. ator escolhe tipo do documento
2. preenche metadados
3. sistema cria documento
4. sistema cria primeira versão

### UC-06 Publicar nova versão de documento
Ator principal: pessoa autorizada
Pré-condições:
- documento existe
Fluxo principal:
1. ator cria nova versão
2. sistema registra histórico
3. sistema atualiza versão atual

### UC-07 Criar proposta
Ator principal: participante autorizado
Pré-condições:
- unidade existe
Fluxo principal:
1. ator inicia proposta
2. informa título, descrição e área da unidade
3. opcionalmente vincula tensão, decisão ou documento
4. sistema cria proposta

### UC-08 Deliberar proposta
Ator principal: unidade competente
Pré-condições:
- proposta apta à deliberação
Fluxo principal:
1. ator inicia deliberação
2. sistema registra processo
3. deliberação ocorre
4. sistema registra resultado

### UC-09 Registrar acordo a partir de proposta consentida
Ator principal: facilitador, secretário ou papel autorizado
Pré-condições:
- proposta aprovada por consentimento
Fluxo principal:
1. ator registra acordo
2. informa título, conteúdo e critérios de avaliação
3. informa ou confirma período de revisão (padrão: 3 meses)
4. sistema cria Agreement (ACTIVE, v1)
5. sistema calcula reviewDate
6. sistema cria AgreementReview (AGENDADA)
Pós-condições:
- acordo vigente e revisão futura registrados

### UC-10 Agendar reunião
Ator principal: coordenador operacional, secretário ou pessoa autorizada
Pré-condições:
- unidade existe
Fluxo principal:
1. ator cria reunião
2. define área da unidade
3. define data, formato e responsáveis
4. sistema cria pauta inicial
5. sistema associa checklist vigente
Pós-condições:
- reunião criada

### UC-11 Montar pauta da reunião
Ator principal: coordenador operacional e secretário, por padrão
Pré-condições:
- reunião existe
Fluxo principal:
1. ator adiciona itens manuais
2. sistema sugere itens automáticos, incluindo revisão de decisão
3. ator ordena pauta
4. sistema salva pauta final

### UC-12 Executar reunião com checklist
Ator principal: facilitador ou responsável pela reunião
Pré-condições:
- reunião planejada
Fluxo principal:
1. ator inicia reunião
2. sistema carrega pauta e checklist
3. etapas da reunião são marcadas
4. decisões e encaminhamentos podem ser registrados
5. sistema permite encerrar reunião

### UC-13 Encerrar reunião e gerar ata
Ator principal: secretário ou pessoa autorizada
Pré-condições:
- reunião em andamento ou concluída
Fluxo principal:
1. ator finaliza reunião
2. sistema consolida pauta executada, registros e encaminhamentos
3. sistema gera ata
4. sistema altera estado para `ENCERRADA`

### UC-14 Revisar acordo
Ator principal: unidade competente
Pré-condições:
- AgreementReview está em pauta ou em revisão
Fluxo principal:
1. reunião aborda item de revisão
2. sistema apresenta acordo original, versões e contexto
3. unidade avalia critérios e resultado do acordo
4. unidade registra resultado: MAINTAINED | AMENDED | ARCHIVED | NEW_PROPOSAL
5. sistema atualiza Agreement e conclui AgreementReview

### UC-15 Criar círculo com documentos base
Ator principal: pessoa autorizada
Pré-condições:
- permissão de criação de unidade
Fluxo principal:
1. ator cria nova unidade
2. sistema identifica templates aplicáveis
3. sistema instancia documentos base
4. sistema registra vínculo entre documento e template de origem

### UC-16 Alterar template documental por proposta aprovada
Ator principal: unidade competente
Pré-condições:
- proposta aprovada sobre template
Fluxo principal:
1. ator abre template
2. cria nova versão do template
3. sistema registra histórico
4. sistema marca nova versão como padrão aplicável para futuras unidades ou subunidades

## 9. Permissões mínimas
Perfis iniciais:
- externo autenticado
- membro organizacional
- participante de unidade
- papel autorizado
- coordenador operacional
- secretário
- facilitador
- admin sistêmico

| Ação | Externo | Membro | Participante | Papel autorizado | Coord. operacional | Secretário | Facilitador | Admin |
|---|---|---|---|---|---|---|---|---|
| Registrar tensão | Sim | Sim | Sim | Sim | Sim | Sim | Sim | Sim |
| Ver própria tensão | Sim | Sim | Sim | Sim | Sim | Sim | Sim | Sim |
| Encaminhar tensão | Não | Não | Não | Conforme regra | Sim | Sim | Sim | Sim |
| Criar conversa | Não | Não | Sim | Sim | Sim | Sim | Sim | Sim |
| Enviar mensagem | Não | Não | Sim | Sim | Sim | Sim | Sim | Sim |
| Anexar arquivo | Não | Não | Sim | Sim | Sim | Sim | Sim | Sim |
| Criar documento | Não | Não | Não | Conforme regra | Não | Sim | Sim | Sim |
| Publicar versão documental | Não | Não | Não | Conforme regra | Não | Sim | Sim | Sim |
| Criar proposta | Não | Não | Conforme regra | Sim | Sim | Sim | Sim | Sim |
| Deliberar proposta | Não | Não | Não | Conforme regra | Sim | Sim | Sim | Sim |
| Registrar acordo | Não | Não | Não | Conforme regra | Não | Sim | Sim | Sim |
| Agendar reunião | Não | Não | Não | Conforme regra | Sim | Sim | Sim | Sim |
| Montar pauta | Não | Não | Não | Não | Sim | Sim | Conforme regra | Sim |
| Encerrar reunião | Não | Não | Não | Não | Não | Sim | Sim | Sim |
| Editar checklist de reunião | Não | Não | Não | Conforme regra | Não | Sim | Sim | Sim |
| Criar círculo | Não | Não | Não | Não | Não | Não | Não | Sim ou autoridade competente |
| Alterar template base | Não | Não | Não | Não | Não | Não | Conforme governança | Sim |

## 10. UX e wireframe
Diretrizes:
- mobile-first
- visual sóbrio, institucional e limpo
- cada aba mostra prioritariamente o conteúdo prometido
- contexto institucional deve ser compacto
- conversas não devem ser soterradas por estrutura institucional
- documentos devem priorizar acesso simples
- papel estruturado deve parecer microestrutura viva
- reuniões devem ter tela própria com pauta, checklist e ata
- governança e operacional devem ser distinguíveis sem duplicar complexidade visual

### Telas mínimas
- início
- unidades
- detalhe da unidade
- conversas
- documentos
- documento
- propostas
- membros e papéis
- papel estruturado
- tensões
- reunião
- pauta
- ata
- checklist de reunião
- acordo
- revisão de acordo

### Ajustes de navegação
Dentro da unidade, suportar:
- visão geral
- governança
- operacional
- conversas
- documentos
- propostas
- reuniões
- membros e papéis
- backlog
- atividade

Ou, alternativamente, manter uma navegação principal compacta e tratar governança/operacional como filtro contextual persistente.

## 11. Requisitos técnicos
- monorepo TypeScript com pnpm
- Next.js para app web
- PostgreSQL via Supabase
- Prisma no server-side
- Supabase Auth
- Supabase Storage
- Tailwind
- Zod
- Vitest
- Playwright

### Estrutura recomendada
- `apps/web`
- `packages/domain`
- `packages/database`
- `packages/auth`
- `packages/ui`
- `docs`

### Regras técnicas
- usar TypeScript strict
- separar domínio de infraestrutura
- não usar Prisma em componentes visuais
- validar permissões no backend
- usar migrações pequenas
- registrar ADR para decisões estruturais relevantes

## 12. Ordem de implementação
### Fase 1
- setup do monorepo
- autenticação
- organização, pessoa, vínculo organizacional
- unidade
- área da unidade

### Fase 2
- papel
- nomeação
- participação em unidade
- papel estruturado mínimo

### Fase 3
- tensão
- fila de tensões não atribuídas
- encaminhamento para unidade e área

### Fase 4
- conversa
- mensagem
- anexo

### Fase 5
- documento
- versão de documento
- documentos por template

### Fase 6
- proposta
- processo decisório
- decisão
- acordo
- versão de acordo
- revisão de acordo

### Fase 7
- reunião
- pauta
- item de pauta
- ata
- checklist de reunião

### Fase 8
- templates documentais organizacionais e para subunidades
- refinamentos de governança

## 13. Critérios de aceite do MVP v2
O MVP v2 só é considerado implementado quando:
- pessoa física e jurídica são suportadas
- pessoa interna e externa são suportadas
- tensão sem unidade pode ser criada
- tensão pode ser encaminhada
- conversas funcionam em unidade e área
- anexos funcionam em mensagens
- documentos possuem histórico de versões
- papel possui histórico por nomeação
- proposta pode gerar decisão e acordo
- acordo registra critérios de avaliação e período de revisão
- revisão de acordo pode entrar na pauta automaticamente
- acordo pode ser emendado com versionamento
- reunião possui pauta
- reunião encerrada gera ata
- unidade pode manter checklist de reunião
- criação de círculo pode gerar documentos base a partir de template
- permissões mínimas funcionam no backend
- interface mobile é utilizável

## 14. Instruções para Claude Code
- Leia este documento como fonte primária do MVP.
- Leia também o wireframe atual antes de alterar a estrutura de telas.
- Implemente em fases pequenas.
- Antes de cada fase, proponha um plano curto.
- Ao final de cada fase, entregue:
  - resumo
  - arquivos alterados
  - decisões tomadas
  - riscos e dúvidas
- Não simplifique silenciosamente:
  - unidade
  - papel
  - nomeação
  - tensão
  - reunião
  - decisão
  - acordo com critérios de avaliação e revisão
  - checklist
  - template documental
- Quando houver ambiguidade, proponha opções com trade-offs.
- Priorize integridade do domínio sobre refinamento visual precoce.

## 15. Dúvidas resolvidas (ver ADR 0002)

1. **Governança e operacional:** Modelado como enum `UnitAreaType` (GOVERNANCA, OPERACIONAL) com entidade `UnitArea` filha de `Unit` e `UnitAreaParticipation` para membros por área.
2. **Revisão obrigatória:** Toda decisão tem `reviewRequired` (boolean, default true) com `reviewPeriodDays` configurável por `reviewType` (POLICY=90, DOCUMENT=180, BUDGET=30, EMERGENCY=15). Decisões operacionais podem isentar-se.
3. **Templates:** Instância com vínculo de origem (`DocumentFromTemplate`), sem herança ativa. Documento instanciado evolui independente. Migração para nova versão do template é decisão manual da unidade.
4. **Checklist:** Schema com suporte a execução (`MeetingChecklistExecution`, `MeetingChecklistStepExecution`). UI inicial documental, marcação em tempo real adicionada depois.
5. **Ata:** Manual assistida — o sistema sugere conteúdo estrutural (decisões, encaminhamentos, participantes); o secretário compõe o texto final. Caminho para geração automática quando as fases posteriores estiverem maduras.
6. **TensionSeverity:** Removido. Estados da tensão não usam severidade como critério de transição. Priorização por outros mecanismos (data, autor, unidade).
