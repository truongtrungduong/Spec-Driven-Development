# US-011 – Manage project members

| Field | Value |
|-------|-------|
| Epic | EP-03 – Project Management |
| Source BR | BR-009 |
| Priority (MoSCoW) | Must |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04)
**I want** to add people to my project and remove them
**So that** exactly the right people can see the project, take its tasks and log time on it

**Preconditions:** the user is the project's PM; the project is Draft, Active or On Hold (BRL-017).
**Postconditions:** membership updated; removed members keep their logged hours (BRL-022).

## 2. Screen Specification
**Screen:** SCR-09 – Project detail, Members tab · **Entry point:** project detail → "Members".

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Tab title "Members ({count})"; action "Add member" (PM) |
| Main | Members list |
| Modal | Add member: searchable user picker; Remove confirmation MSG-031 |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Person | Select (searchable, multi-select) | Yes | Active users with system role Project Manager or Team Member who are not current members (BRL-020) | – | TBL-05.user_id → TBL-01 | PM |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Add member | Primary button → modal | PM of the project | Project editable | Selected people become members | MSG-030 |
| Remove | Row action (danger) → confirm | PM of the project | Project editable; row is not the PM | Member removed; hours kept | MSG-031 (confirm); MSG-032 for the PM row |

### 2.4 Table / list columns
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Name | TBL-01.full_name | Text; "(PM)" tag for the project's PM | Yes | No |
| Job role | TBL-02.name | Text | Yes | No |
| Email | TBL-01.email | Text | No | No |
| Member since | TBL-05.added_at | dd/mm/yyyy (ASM-36) | Yes | No |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | Only the PM | "Only you are a member. Add people to start working together." |
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Success | Added / removed | Toast MSG-030; row removed after confirmation |
| Read-only | Project Pending Approval, Completed, Cancelled; or user not PM | No Add/Remove actions |
| Permission denied | API call by non-PM | MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Manage project members

  # AC-1 Add
  Scenario: PM adds a developer
    Given I am the PM of NW-2027-001 and Priya Nair is an Active Team Member
    When I add Priya Nair
    Then the system shows "Priya Nair added to the project."
    And she can see the project and log time on it once it is Active

  # AC-2 Remove keeps hours
  Scenario: Remove a member who logged hours
    Given Priya Nair logged 16 hours on NW-2027-001
    When I remove her and confirm
    Then she is no longer a member
    And her 16 hours remain on the project
    And she cannot log new time on it

  # AC-3 PM cannot be removed
  Scenario: Remove the PM
    When I try to remove myself, the PM
    Then the system shows "The project manager cannot be removed from the project."

  # AC-4 Eligible people only
  Scenario: Director and inactive users are not offered
    When I open "Add member"
    Then the Director, the PMO Manager, the Admin and Inactive users are not in the list

  # AC-5 Permission
  Scenario: Team Member cannot add members
    Given I am a Team Member of NW-2027-001
    Then "Add member" is not shown
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-017 | Changes only while Draft, Active or On Hold |
| BRL-020 | Eligible users; no duplicates |
| BRL-021 | PM is a member and cannot be removed |
| BRL-022 | Removed members keep hours, lose access |
| MSG-030 | "{full name} added to the project." |
| MSG-031 | "Remove {full name} from the project? Hours already logged are kept." |
| MSG-032 | "The project manager cannot be removed from the project." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-009 |
| Roles | ROLE-04 |
| Workflow | – |
| Entities | TBL-01, TBL-05 |
| NFRs | – |
| Screens | SCR-09 (03-ui-prototype/screens) |
| APIs | API-025, API-026, API-027, API-028 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Removing a member who is the assignee of open tasks leaves the tasks assigned; the PM reassigns them (US-013). Their assignee shows "(removed)".
