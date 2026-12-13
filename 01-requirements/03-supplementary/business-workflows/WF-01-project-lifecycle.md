# WF-01 – Project lifecycle

| Field | Value |
|-------|-------|
| Trigger | A Project Manager receives a signed contract from Sales (WS-01 §2) |
| Actors | ROLE-04 Project Manager, ROLE-02 Director |
| Related stories | US-006, US-007, US-008, US-009, US-010, US-011 |
| Related entity | TBL-04 project (status attribute: `status`); history in TBL-06 |
| Version | 0.1 (2026-12-10) |
| Sources | INT-01 §4–§5, INT-02 §2, INT-03 §1–§2, WS-01 §5 |

## 1. Process Flow
```mermaid
flowchart TD
    start([Signed contract received]) --> a[PM: create project as Draft<br/>code generated]
    a --> b[PM: add members, milestones, tasks]
    b --> c[PM: submit for approval]
    c --> d{Director: decision}
    d -- Reject with reason --> e[Project back to Draft<br/>PM emailed with reason]
    e --> b
    d -- Approve --> f[Project Active<br/>members can log time]
    f --> g{PM: delivery situation}
    g -- Paused --> h[On Hold]
    h -- Resume --> f
    g -- Finished --> i([Completed])
    d -. Director cancels .-> x([Cancelled])
    f -. Director cancels .-> x
    h -. Director cancels .-> x
    a -. Director cancels .-> x
```

## 2. Steps
| # | Step | Actor | Input | Output | Rules | Story |
|---|------|-------|-------|--------|-------|-------|
| 1 | Create project | PM | Contract details | Draft project with code NW-YYYY-NNN; PM is a member | BRL-010…BRL-014, BRL-021 | US-006 |
| 2 | Prepare team and plan | PM | Draft project | Members, milestones, tasks | BRL-020, BRL-023, BRL-024 | US-011, US-012, US-013 |
| 3 | Submit | PM | Complete Draft | Pending Approval; Director emailed | BRL-015 | US-007, US-023 |
| 4 | Decide | Director | Pending project | Active, or Draft with reason; PM emailed | BRL-015, BRL-016 | US-008, US-023 |
| 5 | Deliver | PM, members | Active project | Tasks done, hours logged | BRL-035 | US-014, US-018 |
| 6 | Pause / resume | PM | Active / On Hold | On Hold / Active | BRL-015 | US-009 |
| 7 | Complete | PM | Active project | Completed, read-only | BRL-015, BRL-017 | US-009 |
| 8 | Cancel (any time before Completed) | Director | Reason | Cancelled, read-only | BRL-015, BRL-016 | US-009 |

## 3. State Machine
```mermaid
stateDiagram-v2
    [*] --> Draft: PM creates
    Draft --> PendingApproval: Submit (PM)
    PendingApproval --> Active: Approve (Director)
    PendingApproval --> Draft: Reject with reason (Director)
    Active --> OnHold: Put on hold (PM)
    OnHold --> Active: Resume (PM)
    Active --> Completed: Mark completed (PM)
    Draft --> Cancelled: Cancel with reason (Director)
    PendingApproval --> Cancelled: Cancel with reason (Director)
    Active --> Cancelled: Cancel with reason (Director)
    OnHold --> Cancelled: Cancel with reason (Director)
    Completed --> [*]
    Cancelled --> [*]
```
Display names: `PendingApproval` = "Pending Approval", `OnHold` = "On Hold".

| From | To | Event | Who | Guard (rule) |
|------|----|-------|-----|--------------|
| – | Draft | Create | PM | BRL-010…BRL-014 |
| Draft | Pending Approval | Submit | PM of the project | BRL-015 |
| Pending Approval | Active | Approve | Director | BRL-015 |
| Pending Approval | Draft | Reject | Director | Reason 1–500 chars (BRL-016) |
| Active | On Hold | Put on hold | PM of the project | Optional reason |
| On Hold | Active | Resume | PM of the project | – |
| Active | Completed | Mark completed | PM of the project | – |
| Draft, Pending Approval, Active, On Hold | Cancelled | Cancel | Director | Reason 1–500 chars (BRL-016) |

Every transition writes a TBL-06 history row and a TBL-14 audit entry (BRL-019, BRL-046).

## 4. Exceptions & Alternative Paths
| ID | Situation | Handling |
|----|-----------|----------|
| EX-01 | PM tries to edit while Pending Approval | Refused, MSG-028 (BRL-017) |
| EX-02 | Someone tries to log time on a non-Active project | Refused, MSG-029 (BRL-035) |
| EX-03 | Change attempted on Completed or Cancelled | Refused, MSG-028; these states are final |
| EX-04 | Client of the project becomes Inactive | No effect on the existing project (BRL-010 applies only when choosing a client) |

## 5. Notifications
| Event | Recipient | Channel | Message |
|-------|-----------|---------|---------|
| Submitted | Director | Email | MSG-061 |
| Approved | PM | Email | MSG-062 |
| Rejected | PM | Email | MSG-063 |
