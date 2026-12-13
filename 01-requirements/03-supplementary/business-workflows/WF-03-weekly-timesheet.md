# WF-03 – Weekly timesheet cycle

| Field | Value |
|-------|-------|
| Trigger | A new week starts (Monday 00:00, UTC+7) |
| Actors | ROLE-05 Team Member, ROLE-04 Project Manager (as logger and approver), ROLE-03 PMO Manager (approver of PMs' hours), System (reminders) |
| Related stories | US-018, US-019, US-020, US-022, US-023, US-024, US-027, US-028 |
| Related entities | TBL-10 timesheet week (`status`, `is_late`); TBL-11 project block (`status`); TBL-12 time entry; TBL-13 approval history |
| Version | 0.1 (2026-12-10) |
| Sources | INT-02 §6, §9; INT-03 §9; INT-04 §5–§8; WS-01 §5; WS-02 §3 |

## 1. Process Flow
```mermaid
flowchart TD
    start([Week starts Monday]) --> log[Person: log hours during the week<br/>0.25 h steps, max 12 h/day, no future days]
    log --> fri{Friday 15:00:<br/>submitted?}
    fri -- No --> r1[System: Friday reminder] --> sub
    fri -- Yes --> wait
    sub[Person: submit whole week] --> late{After Monday 12:00?}
    late -- No --> ont[Week Submitted – on time]
    late -- Yes --> lt[Week Submitted – late]
    monstart([Monday 09:00]) --> mon
    mon{Monday 09:00:<br/>previous week submitted?} -- No --> r2[System: Monday reminder] --> sub
    ont --> wait[Blocks per project: Submitted<br/>approver emailed]
    lt --> wait
    wait --> ap{Approver decides<br/>by Wednesday 18:00}
    ap -- Approve --> ok[Block Approved – locked]
    ap -- Reject with comment --> rej[Block Rejected<br/>person emailed]
    rej --> fix[Person: fix hours, resubmit block] --> wait
    ok --> all{All blocks Approved?}
    all -- Yes --> full([Week fully approved])
    all -- No --> wait
```

## 2. Steps
| # | Step | Actor | Input | Output | Rules | Story |
|---|------|-------|-------|--------|-------|-------|
| 1 | Log hours | PM / Team Member | Tasks, hours per day | Draft entries | BRL-031…BRL-035 | US-018 |
| 2 | Friday reminder | System | Unsubmitted current week | Email MSG-067 | BRL-045 | US-024 |
| 3 | Submit week | PM / Team Member | All hours of the week (or 0) | Week Submitted, on time or late; blocks Submitted | BRL-036 | US-019 |
| 4 | Monday reminder | System | Unsubmitted previous week | Email MSG-068 | BRL-045 | US-024 |
| 5 | Notify approver | System | Submitted block | Email MSG-065 to PM, or PMO Manager for a PM's own block | BRL-044, DT-02 | US-023 |
| 6 | Approve / reject | Project's PM; PMO Manager for PMs | Submitted block | Approved (locked) or Rejected with comment | BRL-038, BRL-039 | US-020 |
| 7 | Fix and resubmit | PM / Team Member | Rejected block | Block Submitted again | BRL-037 | US-019 |
| 8 | (R2) Budget check | System | Newly approved hours | Cost recalculated; 80 % warning | BRL-048…BRL-050 | US-027, US-028 |

## 3. State Machine

### 3.1 Timesheet week (TBL-10)
```mermaid
stateDiagram-v2
    [*] --> Draft: first hours saved or week opened
    Draft --> Submitted: Submit week (owner)
    Submitted --> FullyApproved: last block Approved (system)
    FullyApproved --> [*]
```
Approved blocks are final (BRL-037), so a fully approved week never goes back.
`is_late` is set once at the first submission (BRL-036, ASM-10). A zero-hour week moves directly to Submitted and has no blocks; it counts as submitted and, having nothing to approve, is shown as Submitted.

### 3.2 Project block (TBL-11)
```mermaid
stateDiagram-v2
    [*] --> Draft: hours logged for the project
    Draft --> Submitted: Submit week (owner)
    Submitted --> Approved: Approve (approver)
    Submitted --> Rejected: Reject with comment (approver)
    Rejected --> Submitted: Resubmit (owner)
    Approved --> [*]
```

| From | To | Event | Who | Guard (rule) |
|------|----|-------|-----|--------------|
| Draft | Submitted | Submit week | Owner | Grid valid (BRL-033…BRL-035) |
| Submitted | Approved | Approve | Project's PM; PMO Manager if owner is the PM | BRL-038 |
| Submitted | Rejected | Reject | Same as above | Comment 1–500 chars (BRL-038) |
| Rejected | Submitted | Resubmit | Owner | Grid valid |

## 4. Exceptions & Alternative Paths
| ID | Situation | Handling |
|----|-----------|----------|
| EX-01 | Person on leave all week | Submits a zero-hour week (BRL-036) |
| EX-02 | Submission after Monday 12:00 | Accepted and marked late (MSG-047) |
| EX-03 | Approver has not decided by Wednesday 18:00 | Block shows "Overdue" in the approver's list; no escalation in R1 (ASM-18) |
| EX-04 | Project put On Hold, Completed or Cancelled after hours were logged | Already-logged hours stay; new hours cannot be added (BRL-035); Submitted blocks can still be approved or rejected (ASM-34) |
| EX-05 | Week Submitted, one block Rejected, person wants to log hours on another project | Not allowed: rows can be added only for projects whose block is Rejected (BRL-056) |
| EX-05 | Member removed after logging hours | Hours kept and still approvable (BRL-022) |
| EX-06 | Attempt to change Submitted/Approved hours | Refused, MSG-028 (BRL-037) |

## 5. Notifications
| Event | Recipient | Channel | Message |
|-------|-----------|---------|---------|
| Friday 15:00, current week not submitted | Person | Email | MSG-067 |
| Monday 09:00, previous week not submitted | Person | Email | MSG-068 |
| Block submitted | Project's PM (PMO Manager for PM's own block) | Email | MSG-065 |
| Block rejected | Person | Email | MSG-066 |
| (R2) Project reaches 80 % of budget | Project's PM and PMO Manager | Email | MSG-069 |
