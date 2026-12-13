# Step 3 Review – Supplementary Specifications

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Step 3 consistency review | 1.0 | Reviewed | 2026-12-10 | spec-reviewer agent (read-only); fixes by BA (Claude) | 01-requirements/03-supplementary/*, US-001…US-031, BRD v0.3 |

## Verdict
**PASS WITH COMMENTS → all 28 findings resolved.** Step 3 is complete. Step 4 can start once the design system has been provided.

## Checks Performed
| # | Check | Result |
|---|-------|--------|
| 1 | Every BRL cited in the data dictionary, ERD, workflows and matrix exists and has the right meaning | 3 wrong citations fixed (BRL-007 scope, BRL-040 zero-hour week, BRL-033 → BRL-055) |
| 2 | Every TBL and NFR cited in the stories exists with the same meaning | OK. The NFR numbering was fixed before the review (NFR-012 browsers, NFR-013 screen width, NFR-022 authorisation, NFR-023 learnability) |
| 3 | Story fields ↔ data dictionary attributes | OK after fixing US-027 (example amount) and US-029 (eligible statuses) |
| 4 | Workflow states ↔ code lists | OK; "Fully approved" casing aligned |
| 5 | Role/permission matrix ↔ permission ACs | 3 refinements (PM as assignee on other projects, clearing an allocation, status report only for Active or On Hold projects) |
| 6 | ASM register: no duplicate IDs | OK; ASM-26…ASM-34 registered; ASM-20 and ASM-21 added to BRD §11; OQ-14 added to the BRD |

## Changes Made
| Finding | Change |
|---------|--------|
| #1 | BRL-007 now covers new accounts (ASM-27) |
| #2 | New BRL-054 (Admin cannot deactivate self, ASM-28); ASM-29…ASM-32 for the BA proposals in US-009, US-022, US-029 and US-031 |
| #3, #22 | BRL-040 reworded; ASM-34 lets Submitted blocks be decided after On Hold, Completed or Cancelled |
| #4 | New BRL-055 (one time entry per task and day) |
| #7 | Gap closed with BRL-056 / ASM-33 (after submission, rows only for projects whose block is Rejected); WF-03 EX-05; US-018 "Add row" |
| #8–#10 | NFR-014, NFR-015 and NFR-021 added to the affected stories; NFR-016 and NFR-022 declared global |
| #11 | Corrupted BRD H1 repaired |
| #12 | BRL-017 includes task comments |
| #16, #20, #21, #23 | Data dictionary, ERD and BRL-048 aligned |
| #24, #25 | WF-02 label; WF-03 Monday start event |
| #26 | New MSG-073 for a wrong current password (US-002) |
| #27, #28 | Citations corrected in US-013 and US-005 |

## Lesson for Students
The reviewer found **no missing entities**. It found **citation drift**: rule IDs cited with a slightly different meaning, and BA proposals with no ASM ID. Running a read-only reviewer after every step catches this before it turns into code.
