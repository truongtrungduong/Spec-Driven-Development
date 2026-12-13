// Implements: ADR-005 – typed wrappers over window.AcmeDS. Pages import DS components from here only.
// The DS bundle is loaded by ds-bootstrap.ts before any page module is evaluated.
import type * as DS from '@ds/components/index';

const A = window.AcmeDS;
export type { IconName, Column, RowAction, SelectOption, NavItem } from '@ds/components/index';

export const Button: typeof DS.Button = A.Button;
export const TextInput: typeof DS.TextInput = A.TextInput;
export const DatePicker: typeof DS.DatePicker = A.DatePicker;
export const Select: typeof DS.Select = A.Select;
export const Checkbox: typeof DS.Checkbox = A.Checkbox;
export const Radio: typeof DS.Radio = A.Radio;
export const Card: typeof DS.Card = A.Card;
export const SummaryCard: typeof DS.SummaryCard = A.SummaryCard;
export const DataTable: typeof DS.DataTable = A.DataTable;
export const SideNav: typeof DS.SideNav = A.SideNav;
export const TopBar: typeof DS.TopBar = A.TopBar;
export const Modal: typeof DS.Modal = A.Modal;
export const Toast: typeof DS.Toast = A.Toast;
export const EmptyState: typeof DS.EmptyState = A.EmptyState;
export const Icon: typeof DS.Icon = A.Icon;
export const formatDate: typeof DS.formatDate = A.formatDate;
