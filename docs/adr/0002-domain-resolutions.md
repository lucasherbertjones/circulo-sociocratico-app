# ADR 0002: Resolução de dúvidas abertas da spec v2

## Status
Aceito (2026-06-19)

## Contexto
A especificação v2 listou 5 dúvidas abertas na seção 15, mais uma questão implícita
sobre TensionSeverity. Todas foram analisadas com trade-offs documentados.

## Decisões

### 1. UnitArea: enum funcional com tabela de associação

**Decisão:** `UnitArea` como entidade filha de `Unit` com enum `UnitAreaType` (GOVERNANCA, OPERACIONAL).

**Modelo:**
- `UnitArea`: tabela própria com `unitId` + `type` (unique composto)
- `UnitAreaParticipation`: associação de pessoa a área da unidade, com `roleId` opcional
- Entidades como `Meeting`, `Conversation`, `Proposal` referenciam `UnitArea`

**Justificativa:** A área é definida como "recorte funcional interno" no glossário, não como subunidade. O enum captura isso melhor. Membros diferentes por área são resolvidos via `UnitAreaParticipation` sem criar unidades fantasmas.

**Alternativa rejeitada:** Tratar áreas como subunidades implícitas — complexidade desnecessária para o MVP, duplicaria estruturas de Unit.

### 2. Revisão de decisão: obrigatória com classificação por tipo

**Decisão:** `Decision` tem `reviewRequired` (boolean, default true), `reviewPeriodDays` (int, default 90) e `reviewType` opcional.

**Períodos por tipo:**
| reviewType | Período |
|---|---|
| POLICY | 90 dias |
| DOCUMENT | 180 dias |
| BUDGET | 30 dias |
| OPERATIONAL | Opcional (reviewRequired pode ser false) |
| APPOINTMENT | Já coberto por Appointment.until |
| EMERGENCY | 15 dias |

**Justificativa:** Nem toda decisão tem o mesmo ciclo de vida. Políticas precisam de revisão mais frequente que documentos normativos. Decisões operacionais cotidianas não deveriam gerar ruído na pauta.

### 3. Templates documentais: instância com vínculo, sem herança ativa

**Decisão:** Templates são versionáveis. Unidades instanciam documentos a partir de templates, com vínculo de origem registrado. O documento instanciado evolui independentemente. Migração para nova versão do template é decisão manual da unidade.

**Modelo:**
```
DocumentTemplate → DocumentTemplateVersion
     └── DocumentFromTemplate → Document → DocumentVersion (independente)
```

**Justificativa:** A spec diz "templates podem ser usados como base" e "manter vínculo", não "herança automática". Herança com merge local seria complexidade desproporcional para o MVP.

**Alternativa rejeitada:** Herança ativa com merge de alterações — caro de implementar, propenso a conflitos, não pedido pela spec.

### 4. Checklist de reunião: schema executável, UI documental primeiro

**Decisão:** Criar desde já as tabelas de execução (`MeetingChecklistExecution`, `MeetingChecklistStepExecution`) para suportar rastreabilidade futura. A UI inicial será documental (exibição dos passos), com marcação interativa adicionada depois.

**Justificativa:** Adicionar as tabelas agora evita migração custosa quando a execução em tempo real for implementada. O custo de duas tabelas extras no schema é baixo.

### 5. Ata: manual assistida com caminho para automática

**Decisão:** A ata é um documento com template pré-preenchido. O sistema sugere conteúdo estrutural (decisões, encaminhamentos, participantes) e o secretário compõe o texto final. Geração automática total depende de fases posteriores.

**Modelo:**
- `Minutes`: conteúdo em Markdown + arrays de referência (`decisionIds`, `actionItems`)
- Vinculada a `Meeting`

**Justificativa:** A geração automática depende de decisões sendo registradas durante a reunião e checklist executável — funcionalidades de fases posteriores. O modelo de dados já suporta a evolução.

### 6. TensionSeverity: remover

**Decisão:** Remover `TensionSeverity` (BAIXA, MEDIA, ALTA, CRITICA) do schema e do domínio.

**Justificativa:** A spec v2 não menciona severidade em nenhuma seção. Os estados da tensão (`NAO_ATRIBUIDA` → `ATRIBUIDA` → `EM_ANALISE` → `CONVERTIDA_EM_PROPOSTA` → `ARQUIVADA`) não usam severidade como critério de transição. Priorização pode ser feita por data, autor, unidade ou outro mecanismo previsto na spec.

## Consequências

### Imediatas (este PR)
- Schema: novo enum `TensionStatus`, remoção de `TensionSeverity`, adição de `UnitArea`, `UnitAreaType`, `AppointmentStatus`, `UnitAreaParticipation`
- Domain: atualização de enums, remoção de `tension-severity.ts`
- Seed: reescrito com novos valores

### Futuras (por fase)
- Fase 5: `DocumentTemplate`, `DocumentTemplateVersion`, `DocumentFromTemplate`
- Fase 6: `Decision`, `DecisionReview` com `reviewRequired` e `reviewPeriodDays`
- Fase 7: `MeetingChecklistExecution`, `MeetingChecklistStepExecution`
- Fase 7: `Minutes` com template assistido
