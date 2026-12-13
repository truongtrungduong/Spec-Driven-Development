import type * as React from 'react';

/** Documentation-only state override for previews. Do not use in product code. */
export type PreviewState = 'hover' | 'focus' | 'pressed';
export type Platform = 'web' | 'mobile';
export type ClaimStatus = 'draft' | 'submitted' | 'pending-manager' | 'pending-director' | 'approved' | 'rejected' | 'exported' | 'paid';
export type IconName = 'check' | 'x' | 'plus' | 'minus' | 'clock' | 'hourglass' | 'send' | 'pencil' | 'check-circle' | 'x-circle' | 'export' | 'banknote' | 'upload' | 'download' | 'camera' | 'image' | 'calendar' | 'chevron-down' | 'chevron-up' | 'chevron-left' | 'chevron-right' | 'sort' | 'sort-asc' | 'sort-desc' | 'more' | 'home' | 'receipt' | 'inbox' | 'chart' | 'sliders' | 'user' | 'users' | 'search' | 'alert' | 'info' | 'bell' | 'menu' | 'arrow-left' | 'arrow-up' | 'arrow-down' | 'trash' | 'file' | 'eye' | 'filter' | 'refresh' | 'logout';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'tertiary' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  platform?: Platform;
  icon?: IconName; iconRight?: IconName;
  /** Accessible name for icon-only buttons (required then). */
  label?: string;
  loading?: boolean; loadingText?: string;
  /** Message shown under the button after a failed action. */
  error?: string;
  block?: boolean;
  state?: PreviewState;
}
export declare function Button(props: ButtonProps): React.ReactElement;

interface FieldProps { label?: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; required?: boolean; optional?: boolean; platform?: Platform; disabled?: boolean; loading?: boolean; state?: PreviewState; id?: string; className?: string }

export interface TextInputProps extends FieldProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'prefix' | 'size'> { icon?: IconName; prefix?: React.ReactNode; suffix?: React.ReactNode; size?: 'sm' | 'md' | 'lg' }
export declare function TextInput(props: TextInputProps): React.ReactElement;

export interface AmountInputProps extends FieldProps {
  /** Integer VND, or null when empty. */
  value?: number | null; defaultValue?: number | null;
  onChange?: (value: number | null) => void;
  /** Policy limit in VND; shows a warning hint when exceeded. */
  limit?: number;
  placeholder?: string; name?: string; readOnly?: boolean;
}
export declare function AmountInput(props: AmountInputProps): React.ReactElement;

export interface DatePickerProps extends FieldProps {
  /** Date or "dd/mm/yyyy". */
  value?: Date | string; defaultValue?: Date | string;
  onChange?: (date: Date) => void;
  min?: Date | string; max?: Date | string;
  open?: boolean;
}
export declare function DatePicker(props: DatePickerProps): React.ReactElement;

export interface SelectOption { value: string; label: string; disabled?: boolean }
export interface SelectProps extends FieldProps, Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> { options: Array<string | SelectOption>; placeholder?: string; size?: 'sm' | 'md' | 'lg'; open?: boolean }
export declare function Select(props: SelectProps): React.ReactElement;

export interface UploadFile { name: string; size?: number; status: 'done' | 'uploading' | 'error'; progress?: number; error?: string }
export interface FileUploadProps extends FieldProps { files?: UploadFile[]; accept?: string; state?: PreviewState | 'dragover' }
export declare function FileUpload(props: FileUploadProps): React.ReactElement;

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> { label?: React.ReactNode; description?: React.ReactNode; indeterminate?: boolean; error?: boolean; platform?: Platform; state?: PreviewState }
export declare function Checkbox(props: CheckboxProps): React.ReactElement;
export type RadioProps = Omit<CheckboxProps, 'indeterminate'>;
export declare function Radio(props: RadioProps): React.ReactElement;

export interface StatusBadgeProps { status: ClaimStatus; size?: 'sm' | 'md' | 'lg'; className?: string }
export declare function StatusBadge(props: StatusBadgeProps): React.ReactElement;

export interface CardProps { title?: React.ReactNode; subtitle?: React.ReactNode; icon?: IconName; actions?: React.ReactNode; footer?: React.ReactNode; children?: React.ReactNode; onClick?: () => void; href?: string; interactive?: boolean; selected?: boolean; disabled?: boolean; loading?: boolean; error?: React.ReactNode; compact?: boolean; padding?: boolean; platform?: Platform; state?: PreviewState }
export declare function Card(props: CardProps): React.ReactElement;

export interface SummaryCardProps { label: React.ReactNode; value?: React.ReactNode; meta?: React.ReactNode; delta?: string; trend?: 'up' | 'down'; icon?: IconName; iconTone?: string; onClick?: () => void; interactive?: boolean; loading?: boolean; error?: React.ReactNode; compact?: boolean; state?: PreviewState }
export declare function SummaryCard(props: SummaryCardProps): React.ReactElement;

export interface Column<R> { key: string; header: React.ReactNode; sortable?: boolean; align?: 'left' | 'right'; amount?: boolean; numeric?: boolean; width?: number | string; sortValue?: (row: R) => number | string; render?: (row: R) => React.ReactNode }
export interface RowAction<R> { label?: string; icon?: IconName; inline?: boolean; showLabel?: boolean; tone?: 'danger'; separator?: boolean; disabled?: boolean; onClick?: (row: R) => void }
export interface DataTableProps<R = any> { columns: Column<R>[]; rows: R[]; rowKey?: string; caption?: string; sort?: { key: string; dir: 'asc' | 'desc' } | null; defaultSort?: { key: string; dir: 'asc' | 'desc' }; onSort?: (s: { key: string; dir: 'asc' | 'desc' } | null) => void; selectable?: boolean; defaultSelected?: string[]; rowActions?: (row: R) => RowAction<R>[]; loading?: boolean; error?: string; onRetry?: () => void; empty?: React.ReactNode; footer?: React.ReactNode; density?: 'default' | 'compact' }
export declare function DataTable<R>(props: DataTableProps<R>): React.ReactElement;

export interface NavItem { key?: string; label?: string; icon?: IconName; count?: number; section?: string; disabled?: boolean; href?: string }
export interface SideNavProps { items: NavItem[]; active?: string; collapsed?: boolean; onNavigate?: (key: string) => void; footer?: React.ReactNode }
export declare function SideNav(props: SideNavProps): React.ReactElement;
export interface TopBarProps { title: React.ReactNode; breadcrumbs?: { label: string; href?: string }[]; search?: boolean | string; actions?: React.ReactNode; notifications?: number; user?: { initials: string; name: string; role?: string }; onMenu?: () => void }
export declare function TopBar(props: TopBarProps): React.ReactElement;

export interface AppBarAction { icon: IconName; label: string; onClick?: () => void; dot?: boolean }
export interface AppBarProps { title: React.ReactNode; back?: boolean; onBack?: () => void; actions?: AppBarAction[]; tone?: 'inverse' | 'light'; large?: boolean }
export declare function AppBar(props: AppBarProps): React.ReactElement;
export interface TabItem { key: string; label: string; icon: IconName; count?: number; cta?: boolean; disabled?: boolean }
export interface BottomTabBarProps { items: TabItem[]; active?: string; onChange?: (key: string) => void }
export declare function BottomTabBar(props: BottomTabBarProps): React.ReactElement;

export interface ModalProps { open?: boolean; title: React.ReactNode; children?: React.ReactNode; footer?: React.ReactNode; onClose?: () => void; size?: 'sm' | 'md' | 'lg'; tone?: 'danger'; loading?: boolean; /** Render inside the nearest positioned parent (previews). */ contained?: boolean }
export declare function Modal(props: ModalProps): React.ReactElement | null;
export type BottomSheetProps = Omit<ModalProps, 'size' | 'tone' | 'loading'>;
export declare function BottomSheet(props: BottomSheetProps): React.ReactElement | null;

export interface ToastProps { tone?: 'success' | 'error' | 'warning' | 'info'; title: React.ReactNode; message?: React.ReactNode; actionLabel?: string; onAction?: () => void; onClose?: (() => void) | false; platform?: Platform }
export declare function Toast(props: ToastProps): React.ReactElement;

export interface EmptyStateProps { icon?: IconName; title: React.ReactNode; message?: React.ReactNode; action?: React.ReactNode; secondaryAction?: React.ReactNode; size?: 'sm' | 'md'; tone?: 'error' }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;

export interface IconProps { name: IconName; size?: number; label?: string; strokeWidth?: number; className?: string; style?: React.CSSProperties }
export declare function Icon(props: IconProps): React.ReactElement;

/** 5000000 → "5.000.000 ₫" (pass {symbol:false} to omit ₫). */
export declare function formatVND(n: number, opts?: { symbol?: boolean }): string;
export declare function parseVND(s: string): number | null;
/** Date | ISO | "dd/mm/yyyy" → "dd/mm/yyyy". */
export declare function formatDate(d: Date | string): string;

declare global { interface Window { AcmeDS: { Button: typeof Button; TextInput: typeof TextInput; AmountInput: typeof AmountInput; DatePicker: typeof DatePicker; Select: typeof Select; FileUpload: typeof FileUpload; Checkbox: typeof Checkbox; Radio: typeof Radio; StatusBadge: typeof StatusBadge; Card: typeof Card; SummaryCard: typeof SummaryCard; DataTable: typeof DataTable; SideNav: typeof SideNav; TopBar: typeof TopBar; AppBar: typeof AppBar; BottomTabBar: typeof BottomTabBar; Modal: typeof Modal; BottomSheet: typeof BottomSheet; Toast: typeof Toast; EmptyState: typeof EmptyState; Icon: typeof Icon; formatVND: typeof formatVND; parseVND: typeof parseVND; formatDate: typeof formatDate } } }
