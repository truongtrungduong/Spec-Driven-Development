# US-013 – Create and edit a task

| Field | Value |
|-------|-------|
| Epic | EP-04 – Milestones and Tasks |
| Source BR | BR-011 |
| Priority (MoSCoW) | Must |
| Estimate | 5 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04)
**I want** to create tasks in my project and edit them
**So that** the work is planned with clear owners, estimates and due dates

**Preconditions:** the user is the project's PM; the project is Draft, Active or On Hold.
**Postconditions:** the task is saved; a new task has status To Do (BRL-026). When the assignee is set or changed, the new assignee is emailed (MSG-064, US-023).

## 2. Screen Specification
**Screen:** SCR-12 – Task form (side panel) · **Entry point:** "Add task" on the Tasks tab (US-014); "Edit" in the task detail.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | "New task" or "Edit task" |
| Main | Form |
| Footer | Save, Cancel |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Title | Text input | Yes | 1–150 characters (BRL-024) | – | TBL-08.title | PM |
| 2 | Description | Text area | No | ≤ 4,000 characters (ASM-06) | – | TBL-08.description | PM |
| 3 | Assignee | Select (searchable) | No | Current project member (BRL-024, MSG-035) | – | TBL-08.assignee_id → TBL-01 | PM |
| 4 | Milestone | Select | No | Milestones of this project | – | TBL-08.milestone_id → TBL-07 | PM |
| 5 | Priority | Select | Yes | Low, Medium, High, Urgent (BRL-025) | Medium | TBL-08.priority | PM |
| 6 | Estimate (hours) | Number input | No | > 0, steps of 0.25 (BRL-024, MSG-041) | – | TBL-08.estimate_hours | PM |
| 7 | Due date | Date picker | No | Valid date (ASM-16) | – | TBL-08.due_date | PM |
| 8 | Status | Badge (read-only here) | – | Set via US-014 | To Do | TBL-08.status | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Save | Primary button | PM | Form valid | Task saved | MSG-034 |
| Cancel | Secondary button | PM | Always | Panel closes; confirm if changed | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | New task | Empty form, Priority = Medium |
| Loading | Save pressed | Busy indicator |
| Error | Failed | Alert MSG-053 |
| Validation error | Rule broken | MSG-013, MSG-020, MSG-035, MSG-041 |
| Success | Saved | Toast MSG-034; task appears on the board in To Do |
| Read-only | Not PM, or project not editable | Fields shown as text; no Save |

## 4. Acceptance Criteria
```gherkin
Feature: Create and edit a task

  # AC-1 Happy path
  Scenario: PM creates an assigned task
    Given I am the PM of active project NW-2027-001 and Priya Nair is a member
    When I create task "Checkout page" assigned to Priya Nair, priority High, estimate 16, due 2027-03-19, milestone "UAT complete"
    Then the system shows "Task saved."
    And the task has status To Do
    And Priya Nair receives "[PMS] Task assigned to you: Checkout page"

  # AC-2 Default priority
  Scenario: Priority defaults to Medium
    When I open "Add task"
    Then Priority shows Medium

  # AC-3 Title length
  Scenario: Title too long
    When I enter a title of 151 characters
    Then the system shows "This field can have at most 150 characters."

  # AC-4 Estimate steps
  Scenario: Estimate not in quarter hours
    When I enter estimate 2.3
    Then the system shows "Hours must be in steps of 0.25 (for example 0.25, 0.5, 1.75)."

  # AC-5 Assignee must be a member
  Scenario: Non-member assignee refused by the server
    Given "Lan Tran" is not a member of NW-2027-001
    When a request assigns the task to Lan Tran
    Then the system shows "The assignee must be a member of this project."

  # AC-6 Permission
  Scenario: Team Member cannot edit task details
    Given I am the assignee, a Team Member
    When I open the task
    Then I see its details as read-only and no "Edit" action
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-017 | Project must be editable |
| BRL-024, BRL-025 | Task fields and priority |
| BRL-028 | Only the PM creates and edits tasks |
| MSG-034 | "Task saved." |
| MSG-035 | "The assignee must be a member of this project." |
| MSG-041 | "Hours must be in steps of 0.25 (for example 0.25, 0.5, 1.75)." |
| MSG-064 | "[PMS] Task assigned to you: {title}" |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-011, BR-023 |
| Roles | ROLE-04 |
| Workflow | WF-02 (create in To Do) |
| Entities | TBL-07, TBL-08 |
| NFRs | – |
| Screens | SCR-12, SCR-11 (03-ui-prototype/screens) |
| APIs | API-033, API-034, API-035 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- ASM-09: only Title is mandatory. ASM-14: only the PM creates and edits tasks.
