# PatternApproveReject

Approve and reject with comment: approving takes an optional comment; rejecting requires a reason and a comment.

Web uses a `sm` Modal; mobile uses a BottomSheet. The dialog names the claim, employee and amount. Reject has a reason Select (Receipt missing or unreadable · Over policy limit · Not a business expense · Duplicate claim · Other) plus a required comment shown to the employee. After success: a Toast with Undo (approve) and the badge updates.
