import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText } from '../../lib/spoiler';

interface SpoilerTextProps {
  text?: string;
  safeText?: string;
  realText?: string;
  className?: string;
}

export function SpoilerText({ text, safeText, realText, className }: SpoilerTextProps) {
  const { state } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;
  const resolved =
    safeText !== undefined && realText !== undefined
      ? spoilerSafe
        ? cleanSpoilerText(safeText, true)
        : realText
      : cleanSpoilerText(text ?? safeText ?? realText ?? '', spoilerSafe);

  return <span className={className}>{resolved}</span>;
}
