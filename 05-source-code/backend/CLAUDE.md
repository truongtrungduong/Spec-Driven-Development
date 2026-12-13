# CLAUDE.md – Backend (NestJS API server)

These rules add to the root CLAUDE.md.

## The contract is law
- `04-system-design/backend/openapi.yaml` defines the paths, DTOs, status codes and errors. Implement it
  exactly. If it must change, update `openapi.yaml` first, in the design folder.
- Swagger is generated with `@nestjs/swagger` and served at `/api/docs`, with the JSON at `/api/docs-json`.
  Use decorators (`@ApiTags`, `@ApiOperation({ operationId })`, `@ApiResponse`, `@ApiProperty`) so that the
  generated spec matches the design contract.
- The `sync-openapi-check` Stop hook reminds you to compare the two when controllers change.

## Structure
```
src/
  main.ts                 # bootstrap, global ValidationPipe, Swagger setup, CORS for :5173
  common/                 # guards (JwtAuthGuard, RolesGuard), filters (error model), interceptors
  prisma/                 # PrismaService
  modules/<resource>/     # <resource>.controller.ts, .service.ts, dto/, <resource>.module.ts
prisma/schema.prisma      # must match 04-system-design/database/ddl/schema.sql
test/                     # e2e tests named by US-xxx/AC-n
```

## Coding rules
- Header comment in each controller/service: `// Implements: US-012, BRL-004 | API-014`.
- Validation with `class-validator` DTOs that mirror the data dictionary (maxLength, enums, required).
- Business rules live in services and throw domain errors that map to the shared error model `{ code, message, details }`, using the message text from `MSG-xxx`.
- Authorisation with `RolesGuard` plus data-scope checks, following the role/permission matrix.
- Config through `.env` (`DATABASE_URL`, `JWT_SECRET`, `PORT=3000`); never commit `.env`.
- Tests: `npm run test` (unit), `npm run test:e2e` (e2e with supertest) for each acceptance criterion.
