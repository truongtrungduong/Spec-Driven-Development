# Observation 01 – Shared Timesheet Spreadsheet

| Field | Value |
|-------|-------|
| Title | Observation 01 – Current timesheet Excel file |
| Source ID | OBS-01 |
| Version | 1.0 |
| Status | Reviewed |
| Date | 2026-11-09 |
| Author | BA team |
| Sources | File `Timesheets_2026.xlsx` on the shared drive, opened with Priya Nair (INT-04) and Sofia Reyes (INT-02) |

## §1 Structure
One sheet per month. One row per person, per project, per day.

| Column | Example | Notes |
|--------|---------|-------|
| Week | 2026-W44 | Typed by hand |
| Date | 2026-10-27 | |
| Employee | Priya Nair | Free text; spelling varies |
| Project | Acme web shop | Free text; no project code |
| Task | Checkout page | Free text, optional |
| Hours | 7.5 | Any number; we saw 0.1 and 14 |
| Comment | Bug fixing | Optional |
| Checked by PM | x | An "x" when the PM has looked at it; often empty |

## §2 Observed problems
1. Project names are typed differently ("Acme webshop", "ACME web shop"), so totals per project are wrong.
2. Hours are not limited: we found entries of 14 hours in one day and of 0.1 hours.
3. Rows can be changed after the PM has checked them. There is no history.
4. The file is locked when someone else has it open.
5. There is no deadline in the file; the PMO checks on Monday afternoon by hand.

## §3 Link to the agreed rules
The new system fixes these problems with: projects and tasks chosen from lists (INT-04 §5), 0.25-hour steps and at most 12 hours per day (INT-04 §5), submission by Monday 12:00 (INT-02 §6), approval per project and locking of approved hours (INT-03 §9).
