# ADR 0003: Agreement como entidade S3 de primeira classe

## Status
Aceito (2026-06-19)

## Contexto

A especificação v2 previa três entidades no fluxo decisório:
- `Proposal` — proposta submetida a consentimento
- `Decision` — registro do resultado da deliberação
- `DecisionReview` — revisão programada da decisão

A análise dos padrões da Sociocracia 3.0 (S3) revelou que esse modelo colapsa dois conceitos
distintos em um só: o ato de consentir (`Decision`) e o acordo vigente resultante (`Agreement`).

No S3, o ciclo completo é:
```
Tensão → Proposta → Consentimento → Acordo vigente → Avaliação → Nova tensão?
```

O `Agreement` é uma entidade viva — tem critérios de avaliação, data de revisão, pode ser
emendado, expira, gera revisão. Não é apenas um documento nem uma decisão pontual.

## Decisão

Adicionar `Agreement` como entidade de primeira classe, distinta de `Decision`.

### Novas entidades

| Entidade | Papel |
|---|---|
| `Agreement` | Acordo vigente resultante de uma proposta consentida |
| `AgreementVersion` | Histórico de emendas do acordo |
| `AgreementReview` | Revisão programada de um acordo (antes `DecisionReview`) |

### Entidades ajustadas

| Entidade | Mudança |
|---|---|
| `Decision` | Simplifica — vira registro do ato (consentido/rejeitado, data, participantes) |
| `DecisionReview` | Renomeado para `AgreementReview` — vinculado ao Agreement, não à Decision |

### Ciclo de vida do Agreement

```
Proposal consentida
  └─→ Agreement (ACTIVE)
       ├─ Critérios de avaliação registrados
       ├─ Data de revisão calculada
       ├─ Pode ser emendado (AMENDED) → nova AgreementVersion
       │    └─ Emenda pode gerar novo Agreement ou restaurar ACTIVE
       ├─ Revisão programada (AgreementReview)
       │    ├─ MAINTAINED → continua ACTIVE, nova data de revisão
       │    ├─ AMENDED → entra em emenda
       │    ├─ ARCHIVED → arquivado
       │    ├─ NEW_PROPOSAL → gera nova Proposal, reinicia o ciclo
       │    └─ ADIADA → reagendada
       └─ Pode expirar (EXPIRED) se a data de revisão passar sem ação
```

### Estados

```
AgreementStatus:  ACTIVE | EXPIRED | AMENDED | ARCHIVED
AgreementReviewStatus: AGENDADA | EM_PAUTA | EM_REVISAO | CONCLUIDA | ADIADA | CONVERTIDA_EM_PROPOSTA
```

## Consequências

### Positivas
- Fecha o ciclo S3 completo: tensão → proposta → consentimento → acordo → avaliação → nova tensão
- `Decision` fica mais simples e com responsabilidade única
- `Agreement` carrega critérios de avaliação que a spec já pedia mas que não tinham onde residir
- `AgreementVersion` resolve versionamento de emendas sem poluir `Document`
- `AgreementReview` tem semântica clara (revisão de acordo, não de decisão abstrata)

### Negativas
- +3 tabelas no schema
- Migração de `DecisionReview` → `AgreementReview` — o nome anterior já estava na spec
  mas ainda não foi implementado, então o custo é zero

## Alternativa rejeitada

Manter `DecisionReview` vinculado a `Decision` e adicionar campos de avaliação na `Decision`.
Isso manteria o colapso conceitual: decisão é evento, acordo é entidade viva. São naturezas diferentes
e forçá-las na mesma tabela geraria campos condicionais e lógica confusa.
