# ADR-003 – API error model

| Status | Date | Deciders |
|--------|------|----------|
| Accepted | 2026-12-10 | Solution Architect |

## Context
- Stories show exact user messages (MSG-xxx) for every rule violation.
- The front end must show the message next to the right field, and tests must be able to check which rule failed.

## Options considered
| Option | Pros | Cons |
|--------|------|------|
| A. Own JSON body `{ code, message, details[] }` with `code` = the BRL-xxx (or a generic code) and `message` = the MSG text | Traceable to rules; simple for the front end; tests can assert on `code` | Not a public standard |
| B. RFC 7807 Problem Details | Standard | Needs an extension anyway to carry the rule ID and the field list |

## Decision
We choose **Option A**. Schema `Error` in `openapi.yaml`:
```json
{ "code": "BRL-013", "message": "End date must be on or after the start date.", "messageId": "MSG-0xx",
  "details": [ { "field": "endDate", "code": "BRL-013", "message": "…" } ] }
```

| HTTP | When | `code` |
|------|------|--------|
| 400 | Malformed request, DTO validation (type, length, required) | `VALIDATION` or the field's BRL |
| 401 | No token, invalid or expired token, session timed out | `UNAUTHENTICATED` |
| 403 | Role or data scope does not allow the action | `FORBIDDEN` |
| 404 | Item does not exist, or exists outside the user's data scope (hides existence) | `NOT_FOUND` |
| 409 | Uniqueness or state conflict (for example a status transition not allowed in the current state) | The BRL-xxx |
| 422 | Business rule violated by valid data (for example a day total > 12 h) | The BRL-xxx |
| 423 | Account locked at sign-in (BRL-005); used only by API-001 | `BRL-005` |

- A NestJS global exception filter builds the body. Domain code throws `BusinessRuleException(brlId, msgId, details?)`.
- Message texts live in one catalogue file generated from business-rules.md §3.

## Consequences
- Positive:
  - Every error is traceable to a rule and a message.
- Negative / trade-offs:
  - The message catalogue must be kept in sync with business-rules.md.

## Related
Requirements: business-rules.md (MSG catalogue), NFR-022 · Other ADRs: ADR-001
