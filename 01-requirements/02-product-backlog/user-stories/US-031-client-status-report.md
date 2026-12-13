# US-031 – Prepare and export the weekly client status report

| Field | Value |
|-------|-------|
| Epic | EP-11 – Client Status Report |
| Source BR | BR-030 |
| Priority (MoSCoW) | Should |
| Estimate | 8 story points |
| Release | R2 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04)
**I want** a weekly status report filled from the system, where I only type the risks and next week's plan, and export it as PDF
**So that** I send the client an accurate report in minutes instead of 3 hours (BO-02)

**Preconditions:** the user is the PM of the project; the project is Active or On Hold.
**Postconditions:** the report texts for the week are saved; a PDF is downloaded. The PM emails it to the client outside the system (INT-03 §11).

## 2. Screen Specification
**Screen:** SCR-22 – Status report · **Entry point:** project detail → "Status report".

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "Status report – {code} {name}"; week selector (default current week); actions Save, Export PDF |
| Main – system data (read-only) | Project code, name, client, start and end dates; status (lifecycle, ASM-22); progress % (BRL-042); milestones table; budget used in hours and USD as % (BRL-049) |
| Main – PM input | "Risks and issues" and "Plan for next week" text areas |
| Preview | Report preview as it will appear in the PDF |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Project data | Read-only text | – | – | – | TBL-03, TBL-04 | – |
| 2 | Status | Badge | – | Lifecycle status | – | TBL-04.status | – |
| 3 | Progress | "60 %" | – | BRL-042 | – | computed | – |
| 4 | Milestones | Table: name, due date, status, achieved date | – | – | – | TBL-07 | – |
| 5 | Budget used | "Hours 58 % · Cost 26 %" | – | BRL-049 | – | computed | – |
| 6 | Risks and issues | Text area | No | 0–2,000 characters (BRL-053) | last week's text | TBL-16.risks_issues | PM |
| 7 | Plan for next week | Text area | No | 0–2,000 characters (BRL-053) | empty | TBL-16.next_week_plan | PM |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Save | Secondary button | PM | Texts changed and valid | Texts saved for the week | – |
| Export PDF | Primary button | PM | Always | Texts saved; PDF "{code}_status_{week}.pdf" downloaded | MSG-059 |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | First report of the project | Texts empty |
| Loading | Loading or generating | Skeleton / busy indicator on Export |
| Error | Failed | Alert MSG-053 |
| Validation error | Text too long | MSG-020 |
| Success | Exported | Toast MSG-059; file downloaded |
| Permission denied | Not the PM | Action hidden; MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Client status report

  # AC-1 Happy path
  Scenario: PM exports the weekly report
    Given I am the PM of active project NW-2027-001
    When I open "Status report" for week 2027-W45, type "Payment provider test account still missing" and "Finish checkout page, start UAT preparation", and press "Export PDF"
    Then the system shows "Status report for NW-2027-001, week 2027-W45, exported as PDF."
    And the PDF contains code, name, client, dates, status, progress, milestones, budget used in hours and USD as %, and my two texts

  # AC-2 System data is current
  Scenario: Values come from the system
    Given 6 of 10 tasks are Done and milestone "Design sign-off" was achieved on 2027-02-10
    When I open the report
    Then progress shows "60 %" and the milestone shows Achieved, 2027-02-10

  # AC-3 Text length
  Scenario: Text too long
    When I type 2,001 characters in "Risks and issues"
    Then the system shows "This field can have at most 2000 characters."

  # AC-4 Permission
  Scenario: Team Member cannot create reports
    Given I am a Team Member of NW-2027-001
    When I open the project
    Then "Status report" is not shown
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-042, BRL-049 | Progress and budget used |
| BRL-053 | Two PM texts, ≤ 2,000 characters |
| MSG-059 | "Status report for {code}, week {week}, exported as PDF." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-030 |
| Roles | ROLE-04 |
| Workflow | – |
| Entities | TBL-03, TBL-04, TBL-07, TBL-16 |
| NFRs | NFR-001 |
| Screens | SCR-22 (03-ui-prototype/screens) |
| APIs | API-060, API-061, API-062 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Pre-filling "Risks and issues" with last week's text saves typing (ASM-32, BRL-053).
