# US-xxx – <Short title, verb + object>

| Field | Value |
|-------|-------|
| Epic | EP-xx – <epic name> |
| Source BR | BR-xxx, BR-xxx |
| Priority (MoSCoW) | Must / Should / Could / Won't |
| Estimate | <n> story points |
| Release | R1 / R2 |
| Status | Draft / Ready / In progress / Done |
| Version | 0.1 |

## 1. Story
**As a** <ROLE-xx role name>
**I want** <capability>
**So that** <business benefit>

**Preconditions:** <for example: user is logged in; project is in status "Active">
**Postconditions:** <for example: task is saved with status "To Do"; assignee is notified>

## 2. Screen Specification
**Screen:** SCR-xx – <screen name> (filled in at Step 4) · **Entry point:** <menu / button / link>

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | <page title, breadcrumb, primary action> |
| Filter bar | <filters, search> |
| Main | <form / table / board / cards> |
| Side panel / Modal | <details, confirm dialogs> |
| Footer | <pagination, form buttons> |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source (TBL.attribute) | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-----------------------------|-------------|
| 1 | Task name | Text input | Yes | 3–150 chars, trimmed | – | task.name | PM, Member |
| 2 | Assignee | Select (searchable) | No | Must be a project member (BRL-xxx) | Current user | task.assignee_id → user | PM |
| 3 | Due date | Date picker | No | ≥ today; ≤ project end date (BRL-xxx) | – | task.due_date | PM, Member |

### 2.3 Actions
| Action | Control | Visible to (ROLE) | Enabled when | Result | Message |
|--------|---------|-------------------|--------------|--------|---------|
| Save | Primary button | PM, Member | Form valid | Task created; return to board | MSG-xxx (toast success) |
| Cancel | Secondary button | All | Always | Discard; confirm if dirty | MSG-xxx (confirm) |

### 2.4 Table / list columns (if the screen shows a list)
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No records | <illustration + text MSG-xxx + primary CTA> |
| Loading | Data fetch in progress | <skeleton / spinner> |
| Error | API/network error | <inline alert MSG-xxx + retry> |
| Validation error | Invalid input | <field-level error text from the rules> |
| Success | Action completed | <toast MSG-xxx, redirect> |
| Permission denied | Role lacks right | <action hidden / read-only / 403 page> |

## 4. Acceptance Criteria
```gherkin
Feature: <story title>

  # AC-1 Happy path
  Scenario: <title>
    Given <context>
    When <action>
    Then <observable outcome>

  # AC-2 Validation
  Scenario: <title>
    Given ...
    When ...
    Then the system shows "MSG-xxx: <exact text>"

  # AC-3 Permission
  Scenario: <title>
    Given I am logged in as <role without permission>
    When ...
    Then ...
```

## 5. Business Rules & Messages
| ID | Summary (see business-rules.md for the full definition) |
|----|----------------------------------------------------------|
| BRL-xxx | |
| MSG-xxx | "<exact message text>" |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-xxx |
| Roles | ROLE-xx |
| Workflow | WF-xx (step / transition) |
| Entities | TBL-xx |
| NFRs | NFR-xxx |
| Screens | SCR-xx (Step 4) |
| APIs | API-xxx (Step 5) |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- OQ-xx: …
