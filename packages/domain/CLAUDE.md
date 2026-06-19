# Domain package

## Objetivo
Este pacote contém o núcleo do domínio do Terrama.

## Regras
- não depender de componentes de UI
- evitar dependência direta de Prisma
- concentrar aqui entidades, enums, value objects e use-cases
- preservar linguagem do domínio
- toda regra importante deve ser testável

## Modelagem

Entidades centrais:
- Organization
- Person
- Unit
- UnitParticipation
- Role
- Appointment
- Tension

## Importante
Se uma alteração mudar conceito de domínio, registre ADR.
