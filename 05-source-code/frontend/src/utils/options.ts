// Select options shared by several screens (data dictionary enums).
import type { SelectOption } from '../components/ds';
import { ROLE_LABEL, BADGE, type Role } from './status';

export const SYSTEM_ROLE_OPTIONS: SelectOption[] = (Object.keys(ROLE_LABEL) as Role[]).map((r) => ({ value: r, label: ROLE_LABEL[r] }));
export const RECORD_STATUS_OPTIONS: SelectOption[] = [{ value: '', label: 'All' }, { value: 'ACTIVE', label: 'Active' }, { value: 'INACTIVE', label: 'Inactive' }];
export const withAll = (o: SelectOption[]): SelectOption[] => [{ value: '', label: 'All' }, ...o];
export const statusOptions = (kind: keyof typeof BADGE): SelectOption[] =>
  Object.entries(BADGE[kind]).map(([value, v]) => ({ value, label: (v as unknown as [string, string])[1] }));
