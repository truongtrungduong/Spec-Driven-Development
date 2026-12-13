# Interview 02 – PMO Manager

| Field | Value |
|-------|-------|
| Title | Interview 02 – PMO Manager |
| Source ID | INT-02 |
| Version | 1.0 |
| Status | Reviewed (confirmed by interviewee) |
| Date | 2026-11-05 |
| Author | BA team |
| Participants | Sofia Reyes (PMO Manager), BA (interviewer) |
| Sources | 75-minute interview, meeting room 2 |

## Notes

**§1 Q: What does the PMO do today?**
A: I oversee all projects. Every Friday I collect the PMs' spreadsheets and build a portfolio summary for the Director. It takes me half a day. I also chase late timesheets and plan who works on which project.

**§2 Q: Which project statuses do you use?**
A: In the new system we agreed on six: **Draft**, **Pending Approval**, **Active**, **On Hold**, **Completed** and **Cancelled**. The PM creates a Draft and submits it, which makes it Pending Approval. The Director approves it, so it becomes Active, or rejects it, so it goes back to Draft with the reason. Active and On Hold can switch both ways; the PM does that. The PM marks an Active project Completed. The Director can cancel any project that is not Completed.

**§3 Q: What information does a project need?**
A: A project code, a name, the client, the type (Fixed-price or T&M), a start date and an end date, the PM, the budget in hours and the budget amount in USD, and the list of members. The code is created by the system in the format NW-YYYY-NNN, for example NW-2027-001. YYYY is the year the project is created and NNN restarts at 001 each year. The end date cannot be before the start date. The name has at most 100 characters. Budget hours and budget amount are both required for every project type.

**§4 Q: Who maintains the list of clients?**
A: The Admin keeps the client list: client name, contact person, contact email and phone. A PM picks the client from that list when creating a project. A client with projects cannot be deleted, only deactivated.

**§5 Q: What do you need to see?**
A: The same portfolio view as the Director: all projects, with filters by status and PM. I also need a timesheet compliance report: for a chosen week, who submitted on time, who submitted late and who has not submitted.

**§6 Q: What counts as "late" for a timesheet?**
A: The week runs Monday to Sunday. The timesheet for a week must be submitted by Monday 12:00 of the following week. After that, the person can still submit, but the system marks it late. The on-time percentage is our KPI.

**§7 Q: Release 2 – how should resource allocation work?**
A: I plan people across projects. For each person, project and week, I enter an allocation in percent of a full week, for example 50 %. If a person's total for a week goes above 100 %, the system must warn me, but I can still save. I want a grid: people down the side, weeks across the top, with the total per week. PMs can view the allocations for their own projects but not change them.

**§8 Q: Release 2 – budget versus actual?**
A: Actual cost is approved hours multiplied by the hourly cost rate of the person's job role. Only approved hours count. The Admin maintains one cost rate per job role. When a project reaches 80 % of its budget amount or of its budget hours, the system must email the PM and me, and highlight the project in the portfolio view.

**§9 Q: Do you approve anything?**
A: Yes, one thing. PMs also log time on their own projects, and somebody must approve a PM's own hours. That is me, the PMO Manager. I do not approve projects; that is the Director.

**§10 Q: What history do you need?**
A: For each project, who changed the status, when, and the reason if one was given. For timesheets, who approved or rejected them, and when.
