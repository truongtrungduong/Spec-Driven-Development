# US-012 – Manage milestones

| Field | Value |
|-------|-------|
| Epic | EP-04 – Milestones and Tasks |
| Source BR | BR-010 |
| Priority (MoSCoW) | Must |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04)
**I want** to define milestones with due dates and mark them Achieved
**So that** everyone sees the key checkpoints of the project

**Preconditions:** the user is the project's PM; the project is Draft, Active or On Hold.
**Postconditions:** milestone saved with status Open, or status changed.

## 2. Screen Specification
**Screen:** SCR-10 – Project detail, Milestones tab · **Entry point:** project detail → "Milestones".

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Tab title "Milestones"; action "Add milestone" (PM) |
| Main | Milestone list ordered by due date |
| Modal | Add / Edit milestone form |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Milestone name | Text input | Yes | 1–100 characters (BRL-023) | – | TBL-07.name | PM |
| 2 | Due date | Date picker | Yes | Valid date; not restricted by project dates (ASM-16) | – | TBL-07.due_date | PM |
| 3 | Status | Badge + toggle action | – | Open, Achieved | Open | TBL-07.status | PM |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Add milestone | Primary button → modal | PM | Project editable | Milestone created as Open | MSG-033 |
| Edit | Row action | PM | Project editable | Name/date updated | MSG-033 |
| Mark achieved | Row action | PM | Status Open | Status Achieved; achieved date recorded | MSG-033 |
| Reopen | Row action | PM | Status Achieved | Status Open (ASM-15) | MSG-033 |

### 2.4 Table / list columns
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Name | TBL-07.name | Text | No | No |
| Due date | TBL-07.due_date | dd/mm/yyyy (ASM-36); red "Overdue" tag if past and Open | Yes (default) | No |
| Status | TBL-07.status | Badge | No | No |
| Tasks | count of TBL-08 with this milestone | "5 / 8 done" | No | No |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No milestones | "No milestones yet." + "Add milestone" (PM) |
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Validation error | Rule broken | MSG-013, MSG-020 |
| Success | Saved | Toast MSG-033 |
| Read-only | Not PM, or project not editable | List only, no actions |

## 4. Acceptance Criteria
```gherkin
Feature: Manage milestones

  # AC-1 Add
  Scenario: PM adds a milestone
    When I add milestone "Design sign-off" due 2027-02-12
    Then the system shows "Milestone Design sign-off saved."
    And it is listed with status Open

  # AC-2 Achieve and reopen
  Scenario: Mark achieved, then reopen
    Given milestone "Design sign-off" is Open
    When I choose "Mark achieved"
    Then its status is Achieved
    When I choose "Reopen"
    Then its status is Open

  # AC-3 Validation
  Scenario: Missing due date
    When I save a milestone without a due date
    Then the Due date field shows "This field is required."

  # AC-4 Permission
  Scenario: Team Member sees milestones read-only
    Given I am a Team Member of the project
    Then I see the milestones but no "Add milestone", "Edit", "Mark achieved" or "Reopen"
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-017 | Project must be editable |
| BRL-023 | Milestone data and status; PM only |
| BRL-028 | Only the PM creates and edits |
| MSG-033 | "Milestone {name} saved." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-010 |
| Roles | ROLE-04, ROLE-05 |
| Workflow | – |
| Entities | TBL-07, TBL-08 |
| NFRs | – |
| Screens | SCR-10 (03-ui-prototype/screens) |
| APIs | API-029, API-030, API-031 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Deleting milestones is not requested by the sources and is not included.
