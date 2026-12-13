# US-005 – Manage the client list

| Field | Value |
|-------|-------|
| Epic | EP-02 – Client Management |
| Source BR | BR-004 |
| Priority (MoSCoW) | Must |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** Admin (ROLE-01)
**I want** to create, edit, deactivate and delete clients
**So that** Project Managers pick clients from one correct list

**Preconditions:** signed in as Admin.
**Postconditions:** the client list is updated; clients with projects are never deleted (BRL-009).

## 2. Screen Specification
**Screen:** SCR-05 – Clients (list + modal form) · **Entry point:** main navigation "Clients" (Admin only).

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "Clients"; primary action "Create client" |
| Filter bar | Search (client name), Status select (All, Active, Inactive) |
| Main | Clients list |
| Modal | Create / Edit client form; delete confirmation |
| Footer | Pagination, 20 rows per page |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Client name | Text input | Yes | 1–100 characters | – | TBL-03.name | Admin |
| 2 | Contact person | Text input | Yes | 1–100 characters | – | TBL-03.contact_person | Admin |
| 3 | Contact email | Text input (email) | Yes | Valid email, ≤ 254 | – | TBL-03.contact_email | Admin |
| 4 | Phone | Text input | No | ≤ 30 characters; digits, spaces, +, -, ( ) | – | TBL-03.phone | Admin |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Create client | Primary button | Admin | Always | Opens empty form | – |
| Save | Primary button (modal) | Admin | Form valid | Client saved as Active | MSG-015 |
| Edit | Row action | Admin | Always | Opens filled form | – |
| Deactivate / Activate | Row action | Admin | Depends on status | Status toggled | MSG-070 |
| Delete | Row action (danger) → confirm | Admin | Client has no projects | Client removed | MSG-017 (confirm); MSG-016 if it has projects |

### 2.4 Table / list columns
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Client name | TBL-03.name | Text | Yes (default A–Z) | Search |
| Contact person | TBL-03.contact_person | Text | No | No |
| Contact email | TBL-03.contact_email | Text | No | No |
| Phone | TBL-03.phone | Text | No | No |
| Projects | count of TBL-04 | Number | Yes | No |
| Status | TBL-03.status | Badge | Yes | Yes |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No clients yet | "No clients yet." with "Create client" |
| Loading | List loading | Skeleton rows |
| Error | Load/save failed | Alert MSG-053 |
| Validation error | Invalid field | MSG-013, MSG-014, MSG-020 |
| Success | Saved / status changed | Toast MSG-015 / MSG-070 |
| Permission denied | Non-Admin | Menu hidden; direct access MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Manage the client list

  # AC-1 Create
  Scenario: Admin adds a client
    When I create client "Acme Retail Ltd." with contact "John Smith", "john@acme.example", phone "+84 28 1234 5678"
    Then the system shows "Client Acme Retail Ltd. saved."
    And the client is Active and can be chosen for new projects

  # AC-2 Cannot delete a client with projects
  Scenario: Delete blocked
    Given "Acme Retail Ltd." has 2 projects
    When I try to delete it
    Then the system shows "This client has projects and cannot be deleted. You can deactivate it instead."

  # AC-3 Deactivate
  Scenario: Deactivated client cannot be chosen
    Given "Beta Bank" is Active
    When I deactivate it
    Then the system shows "Client Beta Bank is now Inactive."
    And it is not offered when a PM creates a project (BRL-010)

  # AC-4 Delete a client without projects
  Scenario: Delete allowed
    Given "Typo Client" has no projects
    When I delete it and confirm
    Then it no longer appears in the list

  # AC-5 Validation
  Scenario: Invalid contact email
    When I save a client with contact email "john@"
    Then the system shows "Enter a valid email address."

  # AC-6 Permission
  Scenario: PM cannot edit clients
    Given I am signed in as Project Manager
    When I open the clients page address
    Then the system shows "You do not have permission to do this."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-009 | Clients with projects cannot be deleted |
| BRL-010 | Inactive clients cannot be chosen |
| MSG-015 | "Client {name} saved." |
| MSG-016 | "This client has projects and cannot be deleted. You can deactivate it instead." |
| MSG-017 | "Delete client {name}? This cannot be undone." |
| MSG-070 | "Client {name} is now {Active/Inactive}." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-004 |
| Roles | ROLE-01 |
| Workflow | – |
| Entities | TBL-03, TBL-04 |
| NFRs | – |
| Screens | SCR-05 (03-ui-prototype/screens) |
| APIs | API-014, API-015, API-016, API-017, API-018 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Contact person and contact email are mandatory because INT-02 §4 lists them as client data; phone is optional (INT-02 §4 lists it without stating it is mandatory). Client name uniqueness is not required by the sources.
