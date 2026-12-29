import { Compass } from 'lucide-react';
import { useCompanionState } from '../../hooks/useCompanionState';
import { PLAYSTYLE_OPTIONS } from '../../lib/playstyle';

const OPTIONS = Object.values(PLAYSTYLE_OPTIONS);

interface PlaystyleSelectorProps {
  compact?: boolean;
  showSummary?: boolean;
}

export function PlaystyleSelector({
  compact = false,
  showSummary = false,
}: PlaystyleSelectorProps) {
  const { companion, setPlaystyle } = useCompanionState();
  const activeOption = PLAYSTYLE_OPTIONS[companion.playstyle];

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {!compact && (
          <div>
            <h2 className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)]">
              <Compass
                className="h-4 w-4 text-[var(--accent-astral-strong)]"
                aria-hidden="true"
              />
              <span>Playstyle Mode</span>
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Recalculates visible completion % and counts for your run without hiding permanent
              missables or Points of No Return.
            </p>
          </div>
        )}

        <div
          role="group"
          aria-label="Choose playthrough completion mode"
          className="flex flex-wrap gap-1.5"
        >
          {OPTIONS.map((opt) => {
            const selected = companion.playstyle === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setPlaystyle(opt.id)}
                className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                  selected
                    ? 'xv-btn-active'
                    : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-astral)]'
                }`}
              >
                <span>{compact ? opt.shortLabel : opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {showSummary && (
        <div className="callout-gold flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs">
          <p className="text-[var(--text-secondary)]">
            <strong className="text-[var(--accent-gold-strong)]">{activeOption.label}: </strong>
            {activeOption.summary}
          </p>
          <span className="xv-milepost xv-milepost-gold-soft shrink-0">
            {activeOption.badge}
          </span>
        </div>
      )}
    </div>
  );
}
