// Implements: ASM-35 – PMS status → ACME Expense DS badge style, label and icon (screen-inventory.md §4).
// Colour is never the only signal: each badge carries the PMS label and an icon (NFR-014).
import type { IconName } from '../components/ds';

type Entry = [style: string, label: string, icon: IconName];
export const BADGE = {
  project: { DRAFT: ['draft', 'Draft', 'pencil'], PENDING_APPROVAL: ['pending-manager', 'Pending Approval', 'clock'],
    ACTIVE: ['approved', 'Active', 'check-circle'], ON_HOLD: ['pending-director', 'On Hold', 'hourglass'],
    COMPLETED: ['paid', 'Completed', 'check'], CANCELLED: ['rejected', 'Cancelled', 'x-circle'] },
  task: { TO_DO: ['draft', 'To Do', 'pencil'], IN_PROGRESS: ['submitted', 'In Progress', 'refresh'],
    IN_REVIEW: ['pending-manager', 'In Review', 'eye'], DONE: ['approved', 'Done', 'check-circle'] },
  week: { DRAFT: ['draft', 'Draft', 'pencil'], SUBMITTED: ['submitted', 'Submitted', 'send'], FULLY_APPROVED: ['approved', 'Fully approved', 'check-circle'] },
  block: { DRAFT: ['draft', 'Draft', 'pencil'], SUBMITTED: ['submitted', 'Submitted', 'send'],
    APPROVED: ['approved', 'Approved', 'check-circle'], REJECTED: ['rejected', 'Rejected', 'x-circle'] },
  record: { ACTIVE: ['approved', 'Active', 'check-circle'], INACTIVE: ['draft', 'Inactive', 'minus'], LOCKED: ['rejected', 'Locked', 'alert'] },
  milestone: { OPEN: ['submitted', 'Open', 'clock'], ACHIEVED: ['approved', 'Achieved', 'check-circle'] },
  compliance: { ON_TIME: ['approved', 'On time', 'check-circle'], LATE: ['pending-manager', 'Late', 'clock'], NOT_SUBMITTED: ['rejected', 'Not submitted', 'x-circle'] },
} satisfies Record<string, Record<string, Entry>>;
export type BadgeKind = keyof typeof BADGE;

export const TASK_STATUSES = ['TO_DO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'] as const;
export const PROJECT_STATUSES = ['DRAFT', 'PENDING_APPROVAL', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'CANCELLED'] as const;
export const label = (kind: BadgeKind, code: string) => ((BADGE[kind] as Record<string, Entry>)[code]?.[1] ?? code);

export type Role = 'ADMIN' | 'DIRECTOR' | 'PMO_MANAGER' | 'PROJECT_MANAGER' | 'TEAM_MEMBER';
export const ROLE_LABEL: Record<Role, string> = { ADMIN: 'Admin', DIRECTOR: 'Director', PMO_MANAGER: 'PMO Manager', PROJECT_MANAGER: 'Project Manager', TEAM_MEMBER: 'Team Member' };
export const PRIORITY: Record<string, [string, IconName]> = { LOW: ['Low', 'arrow-down'], MEDIUM: ['Medium', 'minus'], HIGH: ['High', 'arrow-up'], URGENT: ['Urgent', 'alert'] };
