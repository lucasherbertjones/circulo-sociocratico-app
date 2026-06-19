# Terrama

Web app de governança comunitária sociocrática.

## Stack

- TypeScript monorepo (pnpm + Turbo)
- Next.js (App Router)
- PostgreSQL via Supabase
- Prisma ORM
- Tailwind CSS + shadcn/ui
- Zod
- Vitest
- Playwright

## Estrutura

```
apps/web          — aplicação principal Next.js
packages/domain   — tipos, regras de domínio e casos de uso
packages/database — schema Prisma, client e acesso a dados
packages/auth     — helpers de autenticação e autorização
packages/ui       — componentes compartilhados
docs              — especificação, glossário e ADRs
```

## Pré-requisitos

- Node.js >= 22
- pnpm >= 10.12
- Supabase CLI (`supabase start`)

## Setup inicial

```bash
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

## Comandos

| Comando | Descrição |
|---|---|
| `pnpm dev` | Rodar app web |
| `pnpm lint` | Lint em todos os pacotes |
| `pnpm test` | Testes unitários |
| `pnpm test:e2e` | Testes end-to-end |
| `pnpm typecheck` | Checagem de tipos |
| `pnpm db:generate` | Gerar client Prisma |
| `pnpm db:migrate` | Rodar migrations |
| `pnpm db:seed` | Popular banco com seed |

## Licença

Privado.
