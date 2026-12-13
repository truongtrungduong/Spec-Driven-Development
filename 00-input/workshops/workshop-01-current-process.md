# Workshop 01 – Current Process (As-Is)

| Field | Value |
|-------|-------|
| Title | Workshop 01 – As-is process mapping |
| Source ID | WS-01 |
| Version | 1.0 |
| Status | Reviewed (confirmed by participants) |
| Date | 2026-11-12 |
| Author | BA team |
| Participants | Martin Hale (Director), Sofia Reyes (PMO Manager), Daniel Park (PM), a second PM, Priya Nair (Developer), Tom Becker (IT), BA (facilitator) |
| Sources | 2-hour workshop, whiteboard photos transcribed below |

## §1 Purpose
Map how projects, tasks and timesheets are handled today, and mark where the problems are.

## §2 As-is flow A – Project intake and approval
1. Sales emails the signed contract to a PM.
2. The PM copies the details into a personal spreadsheet (see OBS-02).
3. The PM emails the Director with a summary and asks for approval.
4. The Director replies by email: approved, or rejected with comments.
5. If approved, the PM tells the team in chat and starts work.

```mermaid
flowchart LR
  S[Sales: signed contract email] --> P1[PM: copy into own spreadsheet]
  P1 --> P2[PM: email Director for approval]
  P2 --> D{Director decides}
  D -- Approved --> P3[PM: announce in chat, start work]
  D -- Rejected --> P1
```

Problems noted: approval emails get lost; there is no record of when a project was approved; project codes are typed by hand and are sometimes duplicated.

## §3 As-is flow B – Task tracking
1. The PM lists tasks in the personal spreadsheet, one row per task.
2. The PM tells people their tasks in chat or by email.
3. Team members report progress in chat. The PM updates the spreadsheet.
4. On Friday the PMO collects all spreadsheets and builds the portfolio summary by hand.

Problems noted: each PM uses different columns and statuses; team members cannot see their tasks across projects; the portfolio summary takes half a day and is out of date by Monday.

## §4 As-is flow C – Weekly timesheet cycle
1. Staff open the shared timesheet Excel file (see OBS-01) and type hours for the week, usually on Monday.
2. The PMO checks on Monday afternoon who is missing and sends reminders by chat.
3. Each PM filters the file for the project and checks the hours. Questions go by email.
4. There is no formal approval. The PMO copies the hours into the monthly report.

```mermaid
flowchart LR
  T[Staff: type hours in shared Excel] --> M[PMO: check who is missing]
  M --> R[PMO: chat reminders]
  R --> T
  M --> C[PM: filter and check own project hours]
  C --> Rep[PMO: copy hours into monthly report]
```

Problems noted: only 65 % of timesheets arrive by Monday 12:00; the file is often locked by another user; hours are changed after they are checked; there is no record of who approved what.

## §5 Agreed direction (to-be principles)
1. Projects are created in the system as Draft and approved by the Director in the system (confirms INT-01 §4).
2. The system generates the project code NW-YYYY-NNN (confirms INT-02 §3).
3. All tasks live in the system, with the same four statuses for every project (confirms INT-03 §6).
4. Timesheets are logged in the system, submitted weekly by Monday 12:00 and approved per project by the PM by Wednesday 18:00 (confirms INT-03 §9, INT-04 §6).
5. The portfolio view replaces the Friday summary (confirms INT-01 §6, INT-02 §5).
