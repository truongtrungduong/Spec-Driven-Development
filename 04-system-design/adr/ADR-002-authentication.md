# ADR-002 – Authentication and session handling

| Status | Date | Deciders |
|--------|------|----------|
| Accepted | 2026-12-10 | Solution Architect |

## Context
- NFR-009: every API call except sign-in needs a valid token.
- BRL-006: a session ends after 30 minutes without activity.
- NFR-010: passwords are hashed.
- BRL-005: an account is locked after 5 failed sign-ins in a row.
- The front end and the API run on different ports, so they are different origins.

## Options considered
| Option | Pros | Cons |
|--------|------|------|
| A. Stateless JWT access token (30 min), refreshed on activity, plus a server-side last-activity check | Simple; works across origins; standard in NestJS (`@nestjs/jwt`, Passport) | Logout needs a check on the server (`last_activity_at` / token version) |
| B. Server session with cookie | Easy to revoke | Needs a session store; cross-origin cookie setup is harder |
| C. External identity provider (M365 SSO) | Single sign-on | Out of scope for R1 (BRD scope); depends on IT |

## Decision
We choose **Option A**:
- `POST /api/v1/auth/login` returns `{ accessToken, expiresIn: 1800, user }`.
  - The token is an HS256 JWT holding `sub`, `role` and `tv` (token version).
- Each authenticated request:
  - checks the signature and expiry;
  - checks that `user.status = Active`;
  - checks that `token_version` matches;
  - checks that `now - last_activity_at ≤ 30 min`;
  - then updates `last_activity_at`.
  - The API sends a fresh token in the `X-Refreshed-Token` response header. The client replaces its token with it (sliding expiration).
- Logout increments `token_version`, which makes old tokens invalid.
- Passwords are hashed with bcrypt, cost 12.
- The token is kept in memory and in `sessionStorage`, never in `localStorage`.

## Consequences
- Positive:
  - No session store is needed.
  - The 30-minute inactivity rule is exact.
- Negative / trade-offs:
  - Each request writes `last_activity_at`. Acceptable at 40 users (NFR-002).
- Follow-up actions:
  - Add `token_version` and `last_activity_at` to TBL-01 in the DDL. These are technical columns; they are justified in `database-design.md`.

## Related
Requirements: NFR-009, NFR-010, BRL-004, BRL-005, BRL-006, US-001, US-002 · Other ADRs: ADR-001
