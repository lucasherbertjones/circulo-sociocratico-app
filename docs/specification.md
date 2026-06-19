# Especificação do Terrama

## Objetivo

Terrama é um web app de governança comunitária sociocrática. O sistema apoia organizações que adotam práticas de autogestão, permitindo:

- Estruturar unidades organizacionais em hierarquias flexíveis
- Registrar pessoas (físicas e jurídicas, internas e externas)
- Definir papéis com responsabilidades explícitas
- Nomear pessoas para papéis com mandato definido
- Registrar e acompanhar tensões
- Documentar decisões com versionamento
- Manter memória institucional auditável

## Entidades principais

### Organization (Organização)
Entidade topo. Tudo pertence a uma organização.

### Person (Pessoa)
Pode ser física (FISICA) ou jurídica (JURIDICA).
Pode ser interna (INTERNA) ou externa (EXTERNA).
Pode existir sem participação em unidade.

### Unit (Unidade)
Unidade estrutural da organização (ex: Conselho, Secretaria, Tesouraria).
Pode ter subunidades (hierarquia recursiva).

### UnitParticipation (Participação em Unidade)
Vínculo entre Pessoa e Unidade.
Papel é opcional — uma pessoa pode participar sem papel definido.

### Role (Papel)
Definição de um papel dentro de uma unidade.
Nome e descrição. Não pode ser modelado como string solta.

### Appointment (Nomeação)
Designação de uma pessoa para um papel, com data de início e fim opcional.
Separado de Role — o papel existe independente de quem o ocupa.

### Tension (Tensão)
Problema, desconforto ou oportunidade registrada.
Pode existir sem unidade atribuída.
Tem status (ABERTA, EM_ANDAMENTO, RESOLVIDA, CANCELADA) e severidade.

### Conversation (Conversa) — futuro
Discussão vinculada a uma tensão ou decisão.

### Document (Documento) — futuro
Documento com versionamento, vinculado a uma unidade.

### Proposal (Proposta) — futuro
Proposta de decisão com ciclo de vida (rascunho, votação, aprovada, rejeitada).

### Decision (Decisão) — futuro
Registro de decisão tomada, com justificativa e vínculo a proposta.

## Regras de negócio

1. Pessoa pode existir sem participação em unidade
2. Participação em unidade não exige papel
3. Papel não pode ser modelado apenas como string
4. Nomeação é separada de papel
5. Tensão é entidade própria e pode existir sem unidade atribuída
6. Permissões são validadas no backend — nunca apenas no cliente
7. Mudanças relevantes devem permitir auditoria futura
