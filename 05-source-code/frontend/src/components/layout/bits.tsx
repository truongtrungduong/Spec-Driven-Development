// Implements: ASM-35 (badges), BRL-050 (progress warning), NFR-014 – small composites from proto.js built on DS classes.
import type { ReactNode } from 'react';
import { Icon, EmptyState, type IconName } from '../ds';
import { BADGE, PRIORITY, type BadgeKind } from '../../utils/status';

export function Badge({ kind, code, size = 'sm' }: { kind: BadgeKind; code: string; size?: 'sm' | 'md' | 'lg' }) {
  const b = (BADGE[kind] as Record<string, [string, string, IconName]>)[code];
  if (!b) return <span>{code}</span>;
  return <span className={`ax-badge ax-badge-${size} ax-badge-${b[0]}`}><Icon name={b[2]} size={14} strokeWidth={2} />{b[1]}</span>;
}
/** Non-status tags ("Overdue", "Late") use warning text + icon, never a status colour. */
export function WarnTag({ children }: { children: ReactNode }) {
  return <span className="pt-warn pt-small"><Icon name="alert" size={14} />{children}</span>;
}
export function Priority({ value }: { value: string }) {
  const [text, icon] = PRIORITY[value] ?? [value, 'minus'];
  return <span className="pt-row-center pt-small"><Icon name={icon} size={14} />{text}</span>;
}
export function Progress({ pct, warn, text }: { pct: number; warn?: boolean; text?: ReactNode }) {
  const w = Math.max(0, Math.min(100, pct));
  return (
    <div className="pt-meter">
      {text != null && <span className={warn ? 'pt-warn pt-small ax-num' : 'pt-small ax-num'}>{warn && <Icon name="alert" size={14} />}{text}</span>}
      <div className={'ax-progress' + (warn ? ' pt-progress-warn' : '')} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: w + '%' }} /></div>
    </div>
  );
}
export function InlineAlert({ tone, icon, children }: { tone: 'danger' | 'info' | 'warning' | 'success'; icon: IconName; children: ReactNode }) {
  return <div className={`ax-inline-alert ax-inline-alert-${tone}`} role={tone === 'danger' ? 'alert' : 'status'}><Icon name={icon} size={16} /><div>{children}</div></div>;
}
/** MSG-029 view for routes outside the user's roles (frontend-design.md §3). */
export function Denied() {
  return <div className="ax-page"><EmptyState icon="alert" title="You do not have permission to do this." /></div>;
}
