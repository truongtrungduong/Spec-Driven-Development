# Project Brief – Northwind Project Management System (PMS)

| Field | Value |
|-------|-------|
| Title | Project Brief – Northwind PMS |
| Source ID | BRIEF |
| Version | 1.0 |
| Status | Approved |
| Date | 2026-11-02 |
| Author | Martin Hale (CEO / Director), with the BA team |
| Sources | Management meeting of 2026-10-28 |

## §1 Company background
1. Northwind Digital Agency builds websites and mobile apps for business clients.
2. The agency has about 60 staff, all in one office time zone (UTC+7). Staff work in a hybrid model, partly from home.
3. Staff hold one of these job roles: Developer, Designer, QA Engineer, Business Analyst, Project Manager. The agency also has a Director (the CEO), a PMO Manager and an IT Administrator.
4. At any time the agency runs 15–20 client projects. Projects last from 1 to 12 months.
5. Projects are sold as **Fixed-price** or **Time & Materials (T&M)**. All money is in USD.

## §2 Problem statement
1. Today, projects are tracked in Excel files, email and the company chat. Each Project Manager (PM) keeps a different spreadsheet.
2. Staff record their hours in a shared timesheet Excel file. Only 65 % of timesheets arrive on time. PMs spend time chasing them.
3. PMs spend about 3 hours per week each building client status reports by hand.
4. Management has no single view of all projects. Budget overruns are found too late: in 4 of the last 10 closed projects, the overrun was only found after the project closed.
5. Nobody can see quickly who is free or overloaded across projects.

## §3 Sponsor and goals
1. Sponsor: Martin Hale, CEO and Director.
2. Goal G1: one system where all projects, milestones and tasks are planned and tracked.
3. Goal G2: timesheets are logged in the system, submitted weekly and approved by PMs.
4. Goal G3: management sees the status of the whole portfolio on one screen.
5. Goal G4 (Release 2): budget versus actual cost, resource allocation and client status reports come from the system.

## §4 Success measures (KPIs)
| KPI | Baseline (today) | Target | When measured |
|-----|------------------|--------|---------------|
| Timesheets submitted on time (by Monday 12:00) | 65 % | 95 % | 6 months after Release 1 go-live |
| PM time to prepare the weekly status report | 3 h per PM per week | 0.5 h | 6 months after Release 2 go-live |
| Closed projects whose budget overrun was found only after closing | 4 of the last 10 | 0 | 6 months after Release 2 go-live |

## §5 Scope and phasing
| Release | Capabilities | Target go-live |
|---------|--------------|----------------|
| Release 1 (R1) | User accounts and roles; client list; projects with approval; milestones; tasks with comments; weekly timesheets with PM approval; portfolio overview; email notifications | 2027-06-01 |
| Release 2 (R2) | Resource allocation; budget versus actual; weekly client status report (PDF) | 2027-10-01 |

Out of scope for both releases: invoicing, payroll, a client login or portal, a mobile app, and integration with accounting software.

## §6 Users and roles
| System role | Who | Approx. number |
|-------------|-----|----------------|
| Admin | IT Administrator | 1 |
| Director | CEO | 1 |
| PMO Manager | Head of the Project Management Office | 1 |
| Project Manager | PMs | 6 |
| Team Member | Developers, Designers, QA Engineers, Business Analysts | about 50 |

## §7 Constraints
1. The system is a web application hosted on the agency's own server. Staff reach it over HTTPS from the office and from home.
2. IT has fixed the technology: PostgreSQL database, NestJS back-end API, React front-end (see INT-05).
3. The front-end must use the agency's design system.
4. The build is done by an internal team of 4 developers and 1 BA.

## §8 Stakeholders interviewed
| Source ID | Person | Role |
|-----------|--------|------|
| INT-01 | Martin Hale | CEO / Director (sponsor) |
| INT-02 | Sofia Reyes | PMO Manager |
| INT-03 | Daniel Park | Project Manager |
| INT-04 | Priya Nair | Developer (Team Member) |
| INT-05 | Tom Becker | IT Administrator |
