# Open Questions Log

| Field | Value |
|-------|-------|
| Title | Open Questions Log – Northwind PMS |
| Source ID | OQ |
| Version | 0.3 |
| Status | Draft |
| Date | 2026-12-10 |
| Author | BA team |
| Sources | BRIEF, INT-01…INT-05, WS-01, WS-02, OBS-01…OBS-03 |

This is the only file in `00-input/` that is updated during Step 0. Add one row per conflict or gap found while reviewing the inputs.

**Status "Assumed"** means the product owner instructed the team (2026-12-10) to proceed on a documented
assumption instead of waiting for an answer. Each assumption (ASM-xx) can still be overruled by its owner;
if it is, the affected specs are updated through change control.

| ID | Question | Raised from (source §) | Owner | Status (Open/Answered/Assumed) | Answer / Decision |
|----|----------|------------------------|-------|------------------------|-------------------|
| OQ-01 | Is the PM of a project automatically a project member? (Only members can see a project and log time, and PMs log time on their own projects.) | INT-03 §3, INT-02 §9, INT-04 §5 | PMO Manager | Assumed | ASM-01: yes; the PM is a member automatically and cannot be removed (BRL-021). |
| OQ-02 | Who may create and edit tasks: only the PM, or project members too? | INT-03 §4, §5 | Project Manager | Assumed | ASM-14: only the PM creates and edits tasks and milestones (BRL-028). Assignees change only status. |
| OQ-03 | Can a milestone marked Achieved be set back to Open? | INT-03 §4 | Project Manager | Assumed | ASM-15: yes, the PM can set it back to Open (BRL-023). |
| OQ-04 | Must task and milestone due dates fall within the project's start and end dates? | INT-02 §3, INT-03 §4–§5 | PMO Manager | Assumed | ASM-16: no; due dates are not restricted by the project dates. |
| OQ-05 | Can time be logged on a task whose status is Done? | INT-04 §5, INT-03 §6 | Project Manager | Assumed | ASM-17: yes; task status does not restrict time logging (late bookings for finished work are allowed). |
| OQ-06 | What happens when a PM has not finished approvals by Wednesday 18:00 (reminder, escalation to PMO)? | INT-03 §9 | PMO Manager | Assumed | ASM-18: no escalation in R1; blocks still waiting after the deadline are marked "Overdue" in the PM's approval list (BRL-039). |
| OQ-07 | Can the PM assigned to a project be changed, and if so, by whom? | INT-02 §3 | Director | Assumed | ASM-19: the PM who creates the project is its PM; changing the PM is not supported in R1. |
| OQ-08 | What delivery risks of the PMS project itself should the BRD record? None were discussed. | BRIEF §7, INT-01 §10 | Director | Assumed | ASM-20: the draft risk list in BRD §12 is accepted. |
| OQ-09 | Is there a budget or cost estimate for building the PMS (for the cost/benefit section)? | BRIEF §7 | Director | Assumed | ASM-21: cost/benefit stays qualitative in the BRD. |
| OQ-10 | Must existing data (running projects, tasks, past timesheets in OBS-01/OBS-02) be migrated into the system, or are only running projects entered by hand at go-live? | OBS-01, OBS-02, BRIEF §5 | PMO Manager | Assumed | ASM-04: no migration of history; projects running at go-live are entered by hand. |
| OQ-11 | In the client status report (R2), is "status" the project lifecycle status (Active, On Hold …) or a health status such as "On track" as in today's email? | INT-03 §11, OBS-03 §1 | Project Manager | Assumed | ASM-22: the project lifecycle status, because INT-03 §11 says everything except the two texts comes from the system. |
| OQ-12 | Today the PMO copies hours into a monthly report. Does that report stay, get dropped, or need replacing by the system? | WS-01 §4 | PMO Manager | Assumed | ASM-23: out of scope; the monthly report is replaced by approved hours in the system and the compliance report. |
| OQ-13 | What measurable target and planning horizon should the resource-planning objective (BO-06) have? | INT-02 §7, OBS-03 §2 | PMO Manager | Assumed | ASM-24: KPI = % of Active PMs and Team Members with allocations entered for each of the next 4 weeks; target 90 %. |
| OQ-14 | For actual cost (R2), which hourly rate applies when a job role's rate changes: the rate on the day the hours were approved, or the current rate? | INT-02 §8, INT-05 §12 | PMO Manager | Assumed | ASM-25: the rate valid on the day the hours were approved; later rate changes do not alter past costs. Raised in Step 3. |
