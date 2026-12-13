# US-016 – Delete a task

| Field | Value |
|-------|-------|
| Epic | EP-04 – Milestones and Tasks |
| Source BR | BR-014 |
| Priority (MoSCoW) | Must |
| Estimate | 1 story point |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04)
**I want** to delete a task created by mistake
**So that** the board shows only real work, while tasks with logged hours are kept

**Preconditions:** the user is the project's PM; the project is Draft, Active or On Hold.
**Postconditions:** the task and its comments are removed, only if no hours were logged on it (BRL-029).

## 2. Screen Specification
**Screen:** SCR-12 – Task detail · **Entry point:** "Delete" in the task detail menu.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Task detail menu with "Delete task" |
| Modal | Confirmation MSG-037 |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Logged hours | Text (read-only) in task detail | – | – | 0 h | sum TBL-12.hours | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Delete task | Menu item (danger) → confirm | PM | Logged hours = 0 and project editable | Task removed | MSG-037 (confirm); MSG-038 if hours exist |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Loading | Confirm pressed | Busy indicator |
| Error | Failed or hours exist | Alert MSG-038 or MSG-053 |
| Success | Deleted | Panel closes; card removed from the board |
| Disabled | Task has logged hours | "Delete task" disabled with tooltip MSG-038 |
| Permission denied | Not PM | Menu item hidden; API refusal MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Delete a task

  # AC-1 Happy path
  Scenario: Delete a task without hours
    Given task "Duplicate task" has no logged hours and I am the PM
    When I choose "Delete task" and confirm "Delete task Duplicate task? This cannot be undone."
    Then the task no longer appears on the board

  # AC-2 Task with hours is kept
  Scenario: Delete refused when hours exist
    Given task "Checkout page" has 6.5 logged hours
    When a delete request is sent for it
    Then the system shows "This task has logged hours and cannot be deleted."

  # AC-3 Permission
  Scenario: Team Member cannot delete
    Given I am a Team Member of the project
    Then "Delete task" is not shown
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-029 | Only the PM; only without logged hours |
| MSG-037 | "Delete task {title}? This cannot be undone." |
| MSG-038 | "This task has logged hours and cannot be deleted." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-014 |
| Roles | ROLE-04 |
| Workflow | WF-02 |
| Entities | TBL-08, TBL-09, TBL-12 |
| NFRs | – |
| Screens | SCR-12 (03-ui-prototype/screens) |
| APIs | API-037 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- "Logged hours" includes hours in any block status, including Draft.
