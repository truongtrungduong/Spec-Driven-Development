# EP-03 – Project Management

| Field | Value |
|-------|-------|
| Source BR | BR-005, BR-006, BR-007, BR-008, BR-009 |
| Business objective | BO-05 |
| Priority | Must |
| Release | R1 |
| Owner | Product owner (Sofia Reyes, PMO Manager – BA proposal) |
| Stories / points | 6 / 19 |

## 1. Goal
Create projects in one standard way, approve them in the system and control their lifecycle and team.

## 2. Scope
- In: Project creation with generated code, Director approval, lifecycle statuses, history, members.
- Out: Changing the PM of a project (ASM-19); deleting projects (BRL-018).

## 3. User Stories
| ID | Title | Role | Priority | Points | Status |
|----|-------|------|----------|--------|--------|
| [US-006](../user-stories/US-006-create-and-edit-project.md) | Create and edit a project | ROLE-04 | Must | 5 | Ready |
| [US-007](../user-stories/US-007-submit-project-for-approval.md) | Submit a project for approval | ROLE-04 | Must | 2 | Ready |
| [US-008](../user-stories/US-008-approve-or-reject-project.md) | Approve or reject a project | ROLE-02 | Must | 3 | Ready |
| [US-009](../user-stories/US-009-change-project-status.md) | Put on hold, resume, complete or cancel a project | ROLE-02, ROLE-04 | Must | 3 | Ready |
| [US-010](../user-stories/US-010-view-projects.md) | View my projects and a project's details | ROLE-04, ROLE-05 | Must | 3 | Ready |
| [US-011](../user-stories/US-011-manage-project-members.md) | Manage project members | ROLE-04 | Must | 3 | Ready |

## 4. Related Specifications
| Type | IDs |
|------|-----|
| Workflows | WF-01 |
| Entities | TBL-03, TBL-04, TBL-05, TBL-06 |
| Business rules | BRL-011…BRL-022 |
| NFRs | NFR-001, NFR-011 |

## 5. Acceptance (epic level)
All stories above meet the Definition of Done, and every acceptance criterion has a passing test.
