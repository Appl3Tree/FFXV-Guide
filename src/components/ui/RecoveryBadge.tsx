import { getRecoveryBadgeMeta } from '../../lib/playstyle';
import type { RecoveryStatus } from '../../types/guide';

export function RecoveryBadge({ status, compact = false }: { status: RecoveryStatus; compact?: boolean }) {
  const { label, shortLabel, toneClass } = getRecoveryBadgeMeta(status);
  return <span className={`xv-milepost ${toneClass}`} title={compact ? label : undefined}>{compact ? shortLabel : label}</span>;
}
