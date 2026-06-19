# Terrama

## O que é este repositório
Terrama é um web app de governança comunitária sociocrática.

Este repositório implementa o MVP do sistema com foco em:
- unidades organizacionais
- pessoas internas e externas
- pessoas físicas e jurídicas
- tensões
- conversas
- documentos versionados
- propostas e decisões
- reuniões, pauta e ata
- checklists de reunião
- templates documentais
- memória institucional

## Como usar este arquivo
Este `CLAUDE.md` NÃO substitui a especificação completa.

Função deste arquivo:
- orientar rapidamente agentes de implementação
- resumir stack, arquitetura e regras inegociáveis
- apontar os documentos fonte do projeto

Documentos fonte obrigatórios:
- `docs/specification.md`
- `docs/glossary.md`
- `docs/adr/`
- `CLAUDE.md` específicos em subpastas, quando existirem

## Prioridades do projeto
- domínio sólido antes de refinamento visual
- backend confiável
- implementação incremental
- interface mobile-first, sóbria e legível
- clareza institucional sem poluição visual

## Stack
- Monorepo TypeScript com pnpm workspaces
- Next.js no app web
- PostgreSQL via Supabase
- Prisma no server-side
- Supabase Auth
- Supabase Storage
- Tailwind CSS
- Zod
- Vitest
- Playwright

## Estrutura do repositório
- `apps/web`: aplicação principal
- `packages/domain`: domínio, entidades, regras e casos de uso
- `packages/database`: schema Prisma, client e acesso a dados
- `packages/auth`: autenticação e autorização
- `packages/ui`: componentes compartilhados
- `docs`: especificação, glossário e ADRs

## Regras inegociáveis de domínio
- `Unit` é a entidade estrutural central
- `Person` pode ser física ou jurídica
- `Person` pode ser interna ou externa
- `Person` pode existir sem participação em unidade
- `UnitParticipation` não exige `Role`
- `Role` não pode ser modelado apenas como string
- `Appointment` é separada de `Role`
- `Tension` é entidade própria e pode existir sem unidade atribuída
- cada `Unit` pode ter áreas `GOVERNANCE` e `OPERATIONS`
- decisões podem exigir revisão futura obrigatória
- reuniões são entidades próprias
- checklist de reunião é versionável
- templates documentais são versionáveis e vinculáveis a documentos instanciados
- permissões devem ser validadas no backend

## Regras de implementação
- trabalhar em passos pequenos e revisáveis
- antes de mudanças grandes, propor plano curto
- não simplificar entidades centrais sem explicar trade-offs
- não esconder ambiguidades; listar opções quando necessário
- não misturar regra crítica de domínio com UI sem necessidade
- não colocar autorização apenas no cliente
- preferir TypeScript strict e validação explícita nas bordas

## Fluxo esperado para cada tarefa
1. entender escopo
2. propor plano curto
3. implementar
4. rodar lint/testes relevantes
5. resumir alterações, decisões e riscos

## Comandos principais
- instalar dependências: `pnpm install`
- rodar app web: `pnpm dev`
- rodar lint: `pnpm lint`
- rodar testes: `pnpm test`
- rodar e2e: `pnpm test:e2e`
- gerar client Prisma: `pnpm db:generate`
- rodar migrations: `pnpm db:migrate`
- popular seed: `pnpm db:seed`

## O que evitar
- abstrações demais cedo
- UI sofisticada antes dos fluxos principais funcionarem
- dependências novas sem justificativa clara
- acoplamento de schema do banco à interface
- alteração arquitetural sem registrar ADR
