# US-014 – View project tasks and move their status

| Field | Value |
|-------|-------|
| Epic | EP-04 – Milestones and Tasks |
| Source BR | BR-012 |
| Priority (MoSCoW) | Must |
| Estimate | 5 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** project member (ROLE-04, ROLE-05)
**I want** to see the project's tasks by status and move a task to its next status
**So that** everyone knows the state of the work without asking

**Preconditions:** the user can see the project (BRL-008).
**Postconditions:** the task status is changed according to WF-02.

## 2. Screen Specification
**Screen:** SCR-11 – Project detail, Tasks tab (board and list views); SCR-12 – Task detail (side panel) · **Entry point:** project detail → "Tasks".

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | View switch Board / List; "Add task" (PM, US-013) |
| Filter bar | Assignee, Priority, Milestone, "Overdue only" toggle; search by title |
| Main (board) | Four columns To Do, In Progress, In Review, Done, each with a count; task cards |
| Main (list) | Task table |
| Side panel | Task detail: all task fields, status actions, comments (US-015), Delete (PM, US-016) |

### 2.2 Fields (task card)
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Title | Card title | – | – | – | TBL-08.title | – |
| 2 | Assignee | Avatar + name | – | – | "Unassigned" | TBL-01.full_name | – |
| 3 | Priority | Badge | – | – | – | TBL-08.priority | – |
| 4 | Due date | Date; "Overdue" tag (BRL-027) | – | – | – | TBL-08.due_date | – |
| 5 | Comments | Count icon | – | – | 0 | count TBL-09 | – |

### 2.3 Actions (status moves – WF-02, BRL-026)
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Start work | Button in task detail; or drag card | Assignee; PM | To Do | In Progress | MSG-036 |
| Send to review | Button / drag | Assignee; PM | In Progress | In Review | MSG-036 |
| Mark done | Button / drag | PM | In Review | Done | MSG-036 |
| Send back | Button / drag | PM | In Review | In Progress | MSG-036 |
| Set status | Status select | PM | Any status | Any status | MSG-036 |

All status moves need the project to be editable (Draft, Active or On Hold, BRL-017).

### 2.4 Table / list columns (list view)
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Title | TBL-08.title | Text | Yes | Search |
| Assignee | TBL-01.full_name | Text | Yes | Yes |
| Milestone | TBL-07.name | Text | Yes | Yes |
| Priority | TBL-08.priority | Badge | Yes | Yes |
| Status | TBL-08.status | Badge | Yes | No (board shows it) |
| Estimate | TBL-08.estimate_hours | 16 h | Yes | No |
| Due date | TBL-08.due_date | dd/mm/yyyy (ASM-36) + Overdue tag | Yes (default) | Overdue only |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No tasks | MSG-055 "This project has no tasks yet." + "Add task" (PM) |
| Loading | Loading | Column skeletons |
| Error | Failed | Alert MSG-053; a refused drag returns the card to its column |
| Success | Moved | Toast MSG-036; card in the new column |
| Permission denied | Move not allowed for the user | Card cannot be dragged there; API refusal MSG-029 |
| Read-only | Project Pending Approval, Completed, Cancelled | No moves |

## 4. Acceptance Criteria
```gherkin
Feature: Task board and status

  # AC-1 Assignee moves forward
  Scenario: Assignee starts and finishes work
    Given task "Checkout page" is To Do and assigned to me
    When I choose "Start work"
    Then the system shows "Task moved to In Progress."
    When I choose "Send to review"
    Then the task is In Review

  # AC-2 PM reviews
  Scenario: PM sends a task back
    Given task "Checkout page" is In Review and I am the PM
    When I choose "Send back"
    Then the task is In Progress

  # AC-3 Assignee cannot mark done
  Scenario: Assignee tries to mark done
    Given task "Checkout page" is In Review and assigned to me, a Team Member
    Then "Mark done" is not shown
    And a request to set Done is refused with "You do not have permission to do this."

  # AC-4 Other members cannot move someone else's task
  Scenario: Non-assignee member
    Given task "Checkout page" is assigned to Priya Nair
    When another Team Member tries to move it
    Then the move is refused with "You do not have permission to do this."

  # AC-5 Overdue
  Scenario: Overdue tag
    Given today is 2027-03-22 and task "Checkout page" is due 2027-03-19 with status In Progress
    Then its card shows the tag "Overdue"
    And a task due 2027-03-19 with status Done shows no tag

  # AC-6 PM can set any status
  Scenario: PM sets any status
    Given a task is Done and I am the PM
    When I set its status to To Do
    Then the task is To Do
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-017 | Project must be editable |
| BRL-026 | Transitions and actors; no Blocked status |
| BRL-027 | Overdue definition |
| MSG-036 | "Task moved to {status}." |
| MSG-055 | "This project has no tasks yet." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-012 |
| Roles | ROLE-04, ROLE-05 |
| Workflow | WF-02 |
| Entities | TBL-07, TBL-08, TBL-09 |
| NFRs | NFR-001, NFR-018, NFR-014, NFR-015 |
| Screens | SCR-11, SCR-12 (03-ui-prototype/screens) |
| APIs | API-032, API-034, API-036 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Directors and PMO Managers can open the board read-only.
