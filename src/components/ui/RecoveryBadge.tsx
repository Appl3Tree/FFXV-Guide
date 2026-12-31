import { getRecoveryBadgeMeta } from '../../lib/playstyle';
import type { RecoveryStatus } from '../../types/guide';

export function RecoveryBadge({
  status,
  compact = false,
  chapter,
}: {
  status: RecoveryStatus;
  compact?: boolean;
  chapter?: number;
}) {
  const { label, shortLabel, toneClass } = getRecoveryBadgeMeta(status, chapter);
  return (
    <span className={`xv-milepost ${toneClass}`} title={compact ? label : undefined}>
      {compact ? shortLabel : label}
    </span>
  );
}
