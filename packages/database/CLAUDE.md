# Database package

## Objetivo
Este pacote centraliza schema Prisma, client e acesso a dados.

## Regras
- schema deve refletir o domínio, não atalhos de UI
- migrations devem ser pequenas e claras
- evitar decisões irreversíveis sem ADR
- manter nomes consistentes com os modelos de domínio
- não espalhar lógica de negócio no acesso a dados

## Importante
- Prisma é usado apenas no server-side
- validar impactos de relacionamentos opcionais
- preservar histórico e auditabilidade
