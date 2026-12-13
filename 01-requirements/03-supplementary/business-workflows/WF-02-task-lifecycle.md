# WF-02 – Task lifecycle

| Field | Value |
|-------|-------|
| Trigger | The PM creates a task (US-013) |
| Actors | ROLE-04 Project Manager, ROLE-05 Team Member (assignee) |
| Related stories | US-013, US-014, US-015, US-016, US-017 |
| Related entity | TBL-08 task (status attribute: `status`) |
| Version | 0.1 (2026-12-10) |
| Sources | INT-03 §4–§8, INT-04 §3, OBS-02 §4 |

## 1. Process Flow
```mermaid
flowchart TD
    start([PM creates task]) --> todo[To Do<br/>assignee emailed if set]
    todo --> s[Assignee: start work]
    s --> ip[In Progress]
    ip --> blk{Blocked?}
    blk -- Yes --> cm[Assignee: add comment<br/>no Blocked status]
    cm --> ip
    blk -- No --> rv[Assignee: send to review]
    rv --> ir[In Review]
    ir --> d{PM: review}
    d -- Accept --> done([Done])
    d -- Needs work --> ip
```

## 2. Steps
| # | Step | Actor | Input | Output | Rules | Story |
|---|------|-------|-------|--------|-------|-------|
| 1 | Create task | PM | Title, assignee, estimate, due date, priority, milestone | Task in To Do | BRL-024, BRL-025, BRL-028 | US-013 |
| 2 | Start work | Assignee (or PM) | To Do task | In Progress | BRL-026 | US-014 |
| 3 | Discuss / report blocker | Any member | Question | Comment | BRL-030 | US-015 |
| 4 | Send to review | Assignee (or PM) | In Progress task | In Review | BRL-026 | US-014 |
| 5 | Review | PM | In Review task | Done, or back to In Progress | BRL-026 | US-014 |
| 6 | Delete (mistake) | PM | Task without logged hours | Task removed | BRL-029 | US-016 |

## 3. State Machine
```mermaid
stateDiagram-v2
    [*] --> ToDo: PM creates
    ToDo --> InProgress: Start work (assignee / PM)
    InProgress --> InReview: Send to review (assignee / PM)
    InReview --> Done: Mark done (PM)
    InReview --> InProgress: Send back (PM)
    Done --> [*]
```
Display names: `ToDo` = "To Do", `InProgress` = "In Progress", `InReview` = "In Review".
In addition, the **PM can set any status from any status** (BRL-026), for example reopen a Done task.

| From | To | Event | Who | Guard (rule) |
|------|----|-------|-----|--------------|
| – | To Do | Create | PM | BRL-024 |
| To Do | In Progress | Start work | Assignee or PM | Project editable (BRL-017) |
| In Progress | In Review | Send to review | Assignee or PM | Project editable |
| In Review | Done | Mark done | PM | Project editable |
| In Review | In Progress | Send back | PM | Project editable |
| Any | Any | Set status | PM | Project editable |

**Overdue** (derived, not a status): due date < today and status ≠ Done (BRL-027).

## 4. Exceptions & Alternative Paths
| ID | Situation | Handling |
|----|-----------|----------|
| EX-01 | Non-assignee member tries to move a task | Refused, MSG-029 |
| EX-02 | Assignee tries to set Done | Refused, MSG-029 |
| EX-03 | Project not editable | No moves, MSG-028 |
| EX-04 | Assignee removed from the project | Task keeps the assignee shown as "(removed)" until the PM reassigns it |
| EX-05 | Delete a task with hours | Refused, MSG-038 |

## 5. Notifications
| Event | Recipient | Channel | Message |
|-------|-----------|---------|---------|
| Assignee set or changed | New assignee | Email | MSG-064 |
