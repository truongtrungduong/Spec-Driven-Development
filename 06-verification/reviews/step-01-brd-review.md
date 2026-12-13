# Step 1 – BRD Review (spec-reviewer)

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Review of BRD v0.1 against 00-input | 1.0 | Closed | 2026-12-09 | spec-reviewer subagent (read-only); fixes by BA | BRD v0.1, BRIEF, INT-01…INT-05, WS-01, WS-02, OBS-01…OBS-03 |

## 1. Verdict
**PASS WITH COMMENTS** on v0.1: no blockers, 4 major and 11 minor findings.

Confirmed correct:
- All 30 BRs cite sources, and each cited section supports the BR.
- Priorities and releases match WS-02 §2.
- Scope matches BRIEF §5, INT-01 §8 and WS-02.
- No solution words appear in the BR statements.

All findings are resolved in **BRD v0.2**.

## 2. Findings and resolution
| # | Severity | Finding | Resolution in v0.2 |
|---|----------|---------|--------------------|
| 1 | Major | BO-06 KPI used an invented "4 weeks" horizon | Number removed; KPI deferred to OQ-13 |
| 2 | Major | BO-06 not SMART (qualitative baseline, deferred target) | BO-06 marked *provisional*; OQ-13 raised with the PMO Manager, due before R2 refinement |
| 3 | Major | BO-04/BO-05 measurement dates invented; BO-04 target not numeric | ASM-05 added (measured 1 month after R1 go-live); BO-04 target set to "0 h per week" |
| 4 | Major | Quality expectations from INT-05 and INT-04 missing | CON-07 added, listing them with sources; detailed as NFRs in Step 3 |
| 5 | Minor | BR-030 "status" ambiguous (lifecycle or health status) | OQ-11 raised; BR-030 references it |
| 6 | Minor | BR-009 implied only members see a project | Reworded: Director and PMO Manager see all projects |
| 7 | Minor | BR-017 "submit once" contradicted resubmission | Reworded: "submit all hours at once (and resubmit after a rejection)" |
| 8 | Minor | BR-005 missing the meaning of YYYY | Added: "YYYY = the year the project is created" |
| 9 | Minor | Uncovered facts: no "Blocked" status; client from the Admin's list; monthly hours report | Added to BR-012 and BR-005; OQ-12 raised for the monthly report |
| 10 | Minor | BR-025 priority not from WS-02 | Marked as BA-derived from INT-05 §10, to confirm at sign-off |
| 11 | Minor | RACI and Interest/Influence ratings unsourced | Labelled "BA proposal, to be confirmed at sign-off"; unsourced Sales wording removed |
| 12 | Minor | To-be diagram linked approved hours to the R1 portfolio | Diagram corrected: R1 portfolio uses task data; hours and cost feed it in R2 |
| 13 | Minor | "Three processes" but four listed | Changed to "four" |
| 14 | Minor | Dotted citations (§2.2) did not match the input numbering | Normalised to `§2 (2)`; citation format explained in the header |
| 15 | Minor | BR-001…BR-004 weakly linked to BO-05 | Explained as enablers in §9 |

## 3. New open questions
OQ-11, OQ-12 and OQ-13 were added to `00-input/open-questions-log.md` and to BRD §14.
