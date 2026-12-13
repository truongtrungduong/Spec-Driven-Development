# Patterns

Live versions are the **Pattern** cards in Components.

## Claim form — web (`PatternClaimFormWeb`)

Two columns: a *Details* card (Purpose, Category, Receipt date, Amount, Merchant, Project, Billable) and a *Receipts* card on the left; a sticky *Summary* on the right with approver, route, total, **Submit claim** (accent) and **Save draft** (secondary). Validate on blur and on submit; on submit, scroll to and focus the first error. Show the route rule ("over 10.000.000 ₫ also needs a director") before submitting.

## Claim form — mobile (`PatternClaimFormMobile`)

Receipt first. Step 1: *Take photo* (camera) or *Choose file*; OCR pre-fills amount and date. Step 2: single column of 48pt fields with the OCR values marked "Read from receipt — check it.", a confirmation checkbox, and a sticky action area with **Submit claim** and **Save draft**. Leaving the flow saves a draft automatically.

## Approval list → claim detail (`PatternApprovalFlow`)

List: filters (default "Waiting for me"), sortable DataTable with selection, inline *Approve* and a row menu (Reject…, Request changes, View details), bulk **Approve N selected** with the selected total. Detail: top bar with Request changes · Reject · Approve; claim summary with policy warnings and status; receipts; history timeline including comments. After a decision, return to the list with a Toast and the next claim focused.

## Approve / reject with comment (`PatternApproveReject`)

Approve: confirm dialog, optional comment, states where it goes next. Reject: reason (Select) + required comment visible to the employee; the main button repeats the verb ("Reject claim"). Web uses a `sm` Modal; mobile a BottomSheet. Success shows a Toast (Undo for approve).

## Dashboard summary (`PatternDashboard`)

Up to four SummaryCards — Waiting for you, Pending director, Approved this month, Paid this month — each linking to its filtered list, then spend by status (StatusBadge + bar + amount). Mobile home: two compact cards (In progress, To be paid) above the latest claims, with *New* in the tab bar.
