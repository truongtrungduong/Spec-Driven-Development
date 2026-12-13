# WF-04 – User account and sign-in

| Field | Value |
|-------|-------|
| Trigger | The Admin creates an account (US-003) |
| Actors | ROLE-01 Admin, any user |
| Related stories | US-001, US-002, US-003, US-004 |
| Related entity | TBL-01 user (`status`, `failed_attempts`, `locked_until`, `must_change_password`) |
| Version | 0.1 (2026-12-10) |
| Sources | INT-05 §3–§4, §10 |

## 1. Process Flow
```mermaid
flowchart TD
    start([Admin creates account<br/>with temporary password]) --> si[User: sign in]
    si --> act{Account Active?}
    act -- No --> e1[MSG-003] --> stop([End])
    act -- Yes --> lk{Locked?}
    lk -- Yes --> e2[MSG-002] --> stop
    lk -- No --> pw{Password correct?}
    pw -- No --> cnt[Failed attempts + 1<br/>audit SIGN_IN_FAILED]
    cnt --> five{5 in a row?}
    five -- Yes --> lock[Lock 15 minutes] --> e2
    five -- No --> e3[MSG-001] --> si
    pw -- Yes --> rst[Reset count<br/>audit SIGN_IN]
    rst --> mc{Must change password?}
    mc -- Yes --> chg[User: change password] --> home
    mc -- No --> home([Home page for the role])
    home -. 30 min idle .-> to[Session ends, MSG-004] --> si
```

## 2. Steps
| # | Step | Actor | Input | Output | Rules | Story |
|---|------|-------|-------|--------|-------|-------|
| 1 | Create account | Admin | Name, email, roles, temporary password | Active account, must change password | BRL-001, BRL-002, BRL-004, BRL-007 | US-003 |
| 2 | Sign in | User | Email, password | Session, or error | BRL-003, BRL-005, BRL-046 | US-001 |
| 3 | Change password | User | Current and new password | New password | BRL-004, BRL-007 | US-002 |
| 4 | Session timeout | System | 30 min idle | Session ended | BRL-006 | US-001 |
| 5 | Unlock / reset | Admin | Locked or forgotten account | Unlocked / temporary password | BRL-005, BRL-007 | US-004 |
| 6 | Deactivate / activate | Admin | Leaver / returner | Inactive / Active | BRL-003 | US-004 |

## 3. State Machine
```mermaid
stateDiagram-v2
    [*] --> Active: Admin creates
    Active --> Locked: 5th failed attempt in a row
    Locked --> Active: 15 minutes pass, or Admin unlocks
    Active --> Inactive: Admin deactivates
    Locked --> Inactive: Admin deactivates
    Inactive --> Active: Admin activates
```
"Locked" is derived from `locked_until > now`; the stored status is only Active or Inactive.

| From | To | Event | Who | Guard (rule) |
|------|----|-------|-----|--------------|
| – | Active | Create | Admin | BRL-001, BRL-002 |
| Active | Locked | Failed sign-in #5 | System | BRL-005 |
| Locked | Active | Time passes / Unlock | System / Admin | BRL-005 |
| Active, Locked | Inactive | Deactivate | Admin | Not own account (BRL-054) |
| Inactive | Active | Activate | Admin | – |

## 4. Exceptions & Alternative Paths
| ID | Situation | Handling |
|----|-----------|----------|
| EX-01 | Unknown email | MSG-001 (same as wrong password); audit SIGN_IN_FAILED with the attempted email |
| EX-02 | User forgets password | Asks the Admin; Admin resets (no self-service in R1) |

## 5. Notifications
| Event | Recipient | Channel | Message |
|-------|-----------|---------|---------|
| – | – | – | No emails in this workflow (temporary passwords are handed over by the Admin) |
