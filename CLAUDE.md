# Terrama

## Visão do projeto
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
- memória institucional

Prioridade atual:
- domínio sólido
- backend confiável
- implementação incremental
- interface mobile-first, simples e legível

## Stack
- Monorepo TypeScript com pnpm workspaces
- Next.js 15 no app web (App Router)
- PostgreSQL via Supabase (local dev com `supabase start`)
- Prisma no server-side
- Supabase Auth
- Tailwind CSS + shadcn/ui
- Zod
- Vitest
- Playwright

## Estrutura do repositório
```
apps/web/             — aplicação principal Next.js
  app/(auth)/         — rotas de autenticação (login, signup)
  app/(app)/          — rotas autenticadas (dashboard, units, tensions, people)
  app/api/            — API routes
  components/         — layout, ui, shared
  features/           — fluxos por domínio (tensions, units, people)
  lib/                — helpers locais (supabase client/server)
  server/             — loaders, actions, adapters server-side
packages/domain/      — tipos, regras de domínio e casos de uso
  src/entities/       — Organization, Person, Unit, UnitParticipation, Role, Appointment, Tension
  src/enums/          — PersonType, PersonScope, TensionStatus, TensionSeverity
  src/value-objects/  — Email
  src/services/       — regras de domínio puras
  src/use-cases/      — orquestração de serviços
packages/database/    — schema Prisma, client e acesso a dados
  prisma/schema.prisma
  prisma/migrations/
  prisma/seed.ts
packages/auth/        — helpers de autenticação e autorização
packages/ui/          — componentes compartilhados (cn, primitives)
docs/                 — especificação, glossário e ADRs
  specification.md
  glossary.md
  adr/
```

**Leia antes de alterar qualquer pacote:**
- `CLAUDE.md` (este arquivo) — regras gerais
- `apps/web/CLAUDE.md` — regras específicas do frontend
- `packages/domain/CLAUDE.md` — regras do domínio
- `packages/database/CLAUDE.md` — regras de acesso a dados
- `docs/specification.md` — especificação completa
- `docs/glossary.md` — termos de negócio (pt ↔ en)
- `docs/adr/` — decisões de arquitetura registradas

## Regras de domínio obrigatórias
- `Unit` é a entidade estrutural central da organização
- `Person` pode ser física (FISICA) ou jurídica (JURIDICA)
- `Person` pode ser interna (INTERNA) ou externa (EXTERNA)
- `Person` pode existir sem participação em unidade
- `UnitParticipation` não exige `Role`
- `Role` não pode ser modelado apenas como string — é entidade própria
- `Appointment` é separada de `Role` — o papel existe independente de quem o ocupa
- `Tension` é entidade própria e pode existir sem unidade atribuída
- permissões são validadas no backend
- mudanças relevantes devem permitir auditoria futura

## Regras de implementação
- Trabalhe em passos pequenos e revisáveis
- Antes de alterações grandes, proponha um plano curto
- Não simplifique entidades centrais sem explicar trade-offs
- Não misture regra de domínio com UI sem necessidade
- Prefira funções e módulos pequenos
- Preserve nomes consistentes com a linguagem do domínio
- Use TypeScript strict mode
- Escreva código legível antes de otimizar
- Quando houver ambiguidade, proponha opções em vez de inventar silenciosamente

## Convenções
- nomes de domínio em inglês no código, termos de negócio documentados em português (ver `docs/glossary.md`)
- evitar comentários longos e redundantes
- preferir validação explícita com Zod nas bordas
- preferir serviços/use-cases no domínio (`packages/domain/src/services/`, `use-cases/`)
- não acessar Prisma diretamente em componentes de UI
- não colocar regra de autorização só no cliente

## Fluxo de trabalho
Para cada tarefa relevante:
1. entender o escopo
2. propor plano curto
3. implementar
4. rodar lint/testes relevantes
5. resumir arquivos alterados e decisões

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
- criar abstrações demais cedo
- criar UI complexa antes dos fluxos principais funcionarem
- acoplar schema do banco diretamente à interface
- adicionar dependências sem necessidade clara
- alterar arquitetura sem registrar a decisão em `docs/adr/`

## Critério de qualidade
Considere uma tarefa pronta apenas quando:
- o comportamento principal funciona
- tipos e validações estão coerentes
- permissões mínimas foram respeitadas
- lint e testes relevantes passaram
- o resumo final explica o que mudou
