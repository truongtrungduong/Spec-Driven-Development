# Interview 05 – IT Administrator

| Field | Value |
|-------|-------|
| Title | Interview 05 – IT Administrator |
| Source ID | INT-05 |
| Version | 1.0 |
| Status | Reviewed (confirmed by interviewee) |
| Date | 2026-11-10 |
| Author | BA team |
| Participants | Tom Becker (IT Administrator), BA (interviewer) |
| Sources | 60-minute interview, IT room |

## Notes

**§1 Q: Where will the system run?**
A: On a Linux virtual machine on our own server in the office. Staff reach it over HTTPS, from the office and from home. No public cloud.

**§2 Q: Which technology must the team use?**
A: PostgreSQL 16 for the database, a NestJS back-end with a REST/JSON API, and a React front-end. The API must have Swagger documentation so we can test it. The front-end must use the company design system.

**§3 Q: Who manages user accounts?**
A: I do, as the Admin. I create accounts with full name, email, job role and system role. The email is the login name and must be unique. Each user has exactly one system role: Admin, Director, PMO Manager, Project Manager or Team Member. An account is Active or Inactive. We never delete accounts, because hours and history point to them. An inactive user cannot log in.

**§4 Q: How do people log in?**
A: With email and password. A password has at least 10 characters, with at least one letter and one digit. After 5 failed attempts in a row the account is locked for 15 minutes; I can also unlock it. A session ends after 30 minutes without activity. There is no self-service password reset in Release 1: I reset the password, and the user must change it at the next login. Passwords are stored hashed, never in plain text.

**§5 Q: How many users and how fast must it be?**
A: About 60 users, with up to 40 at the same time. 95 % of pages and API calls must answer in less than 2 seconds. About 20 active projects, each with up to 300 tasks.

**§6 Q: When must it be available?**
A: Monday to Friday, 08:00 to 19:00, with 99 % availability in those hours. Maintenance happens outside those hours.

**§7 Q: Backup and retention?**
A: A full database backup every night. We can lose at most 24 hours of data, and we must be able to restore within 4 hours. Project data, including tasks and hours, is kept for 5 years after the project is Completed or Cancelled.

**§8 Q: Which devices and browsers?**
A: Desktop and laptop only, screens 1366 pixels wide or more. The latest versions of Chrome and Edge. No mobile app and no tablet support needed.

**§9 Q: Email?**
A: The system sends email through our Microsoft 365 SMTP relay. I will give the team a service account.

**§10 Q: Security and audit expectations?**
A: Every API call except login needs a valid token. Users must only see data their role allows: a Team Member sees only the projects they are a member of. Key actions must be logged with user and time: login, failed login, project status changes and timesheet approvals and rejections.

**§11 Q: Accessibility?**
A: We target WCAG 2.1 level AA for the main screens. Everything must work with the keyboard.

**§12 Q: Your role in Release 2?**
A: I maintain the hourly cost rate per job role: Developer, Designer, QA Engineer, Business Analyst and Project Manager. Only the Admin can see and change the rates.
