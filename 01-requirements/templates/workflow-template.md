# WF-xx – <Workflow name>

| Field | Value |
|-------|-------|
| Trigger | <event that starts the workflow> |
| Actors | ROLE-xx, ROLE-xx |
| Related stories | US-xxx |
| Related entity | TBL-xx (status attribute: <name>) |

## 1. Process Flow
```mermaid
flowchart TD
    start([Start]) --> a[Step 1 – Actor]
    a --> d{Decision?}
    d -- Yes --> b[Step 2]
    d -- No --> c[Step 3]
    b --> e([End])
    c --> e
```

## 2. Steps
| # | Step | Actor | Input | Output | Rules | Story |
|---|------|-------|-------|--------|-------|-------|

## 3. State Machine
```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Active: Start (PM)
    Active --> Completed: Close (PM)
    Completed --> [*]
```

| From | To | Event | Who | Guard (rule) |
|------|----|-------|-----|--------------|

## 4. Exceptions & Alternative Paths
| ID | Situation | Handling |
|----|-----------|----------|

## 5. Notifications
| Event | Recipient | Channel | Message |
|-------|-----------|---------|---------|
