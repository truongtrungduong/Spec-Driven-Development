# US-015 – Comment on a task

| Field | Value |
|-------|-------|
| Epic | EP-04 – Milestones and Tasks |
| Source BR | BR-013 |
| Priority (MoSCoW) | Must |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** project member (ROLE-04, ROLE-05)
**I want** to add comments to a task and edit or delete my own comments
**So that** questions and blockers are discussed where the work is

**Preconditions:** the user is a current member of the project; the project is Draft, Active or On Hold.
**Postconditions:** comment saved with author and time.

## 2. Screen Specification
**Screen:** SCR-12 – Task detail, Comments section · **Entry point:** task detail side panel (US-014).

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Main | Comment thread, oldest first |
| Footer | New comment box with "Add comment" |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Comment | Text area | Yes | 1–2,000 characters (BRL-030) | – | TBL-09.body | Author |
| 2 | Author | Avatar + name (read-only) | – | – | Current user | TBL-09.author_id → TBL-01 | – |
| 3 | Posted | Date-time (read-only); "(edited)" if changed | – | – | now | TBL-09.created_at, updated_at | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Add comment | Primary button | Current members | Text not empty | Comment added at the end | MSG-039 |
| Edit | Comment menu | Author only | Project editable | Inline edit, Save/Cancel | – |
| Delete | Comment menu (danger) → confirm | Author only | Project editable | Comment removed | MSG-040 (confirm) |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No comments | "No comments yet." |
| Loading | Posting | Busy indicator on the button |
| Error | Failed | Alert MSG-053; text kept in the box |
| Validation error | Empty or too long | MSG-013, MSG-020 |
| Success | Added | Toast MSG-039 |
| Read-only | Not a member, or project not editable | Thread visible; no comment box |

## 4. Acceptance Criteria
```gherkin
Feature: Comment on a task

  # AC-1 Add
  Scenario: Member asks a question
    Given I am a member of NW-2027-001
    When I add the comment "Payment provider test account still missing" to task "Checkout page"
    Then the system shows "Comment added."
    And the comment shows my name and the current date-time

  # AC-2 Edit own
  Scenario: Author edits a comment
    Given I wrote a comment
    When I edit it and save
    Then the new text is shown with "(edited)"

  # AC-3 Cannot edit others' comments
  Scenario: Other member's comment
    Given Daniel Park wrote a comment
    Then I see no "Edit" or "Delete" on it
    And a delete request for it is refused with "You do not have permission to do this."

  # AC-4 Validation
  Scenario: Empty comment
    When I press "Add comment" with no text
    Then the system shows "This field is required."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-017 | Project must be editable |
| BRL-030 | Members comment; author edits/deletes own |
| MSG-039 | "Comment added." |
| MSG-040 | "Delete this comment?" |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-013 |
| Roles | ROLE-04, ROLE-05 |
| Workflow | – |
| Entities | TBL-09 |
| NFRs | – |
| Screens | SCR-12 (03-ui-prototype/screens) |
| APIs | API-034, API-038, API-039, API-040, API-041 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Comments are plain text; attachments are not requested by the sources.
