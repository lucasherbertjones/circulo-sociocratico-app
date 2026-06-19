# ADR 0001: Monorepo com pnpm, Turbo e Next.js

## Status
Aceito (2026-06-19)

## Contexto
O projeto Terrama precisa de uma estrutura que suporte:
- Pacotes de domínio independentes
- Compartilhamento de tipos, validações e componentes
- Build e testes seletivos por pacote
- Evolução incremental sem API separada no MVP

## Decisão
Usar monorepo com pnpm workspaces e Turbo.

### Stack escolhida
- **pnpm**: gerenciamento de pacotes com workspaces nativos
- **Turbo**: orquestração de builds, lint e testes com cache
- **TypeScript strict**: segurança de tipos em todos os pacotes
- **Next.js 15 (App Router)**: framework web com SSR e RSC
- **Prisma**: ORM com schema centralizado
- **Supabase**: autenticação, banco PostgreSQL e storage
- **Tailwind CSS + shadcn/ui**: estilização com componentes acessíveis
- **Zod**: validação de entrada nas bordas
- **Vitest**: testes unitários
- **Playwright**: testes end-to-end

### Estrutura
```
apps/web          — Next.js
packages/domain   — tipos e regras de domínio
packages/database — Prisma schema e client
packages/auth     — autenticação e autorização
packages/ui       — componentes compartilhados
```

### API
Sem `apps/api` separado no MVP. As rotas de API ficam no próprio Next.js (`app/api/`). Se necessário, extrair depois.

## Consequências

### Positivas
- Builds rápidos com cache do Turbo
- Pacotes de domínio testáveis isoladamente
- Tipos compartilhados sem duplicação
- Sem complexidade de API separada

### Negativas
- Monorepo exige disciplina com dependências entre pacotes
- Migrations do Prisma são compartilhadas (cuidado com branches paralelos)
- Sem API separada, escala horizontal futura exige extração

## Alternativas consideradas

### Nx
Mais pesado que Turbo para o escopo atual. Configuração complexa.

### Turborepo sem pnpm
Yarn/npm workspaces não têm a mesma eficiência de disco do pnpm.

### API separada desde o início
Complexidade prematura. App Router do Next.js supre no MVP.
