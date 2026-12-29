import { memo } from 'react';

interface RegaliaOdometerGaugeProps {
  percent: number;
  label: string;
  variant?: 'compact' | 'standard' | 'tachometer';
  tone?: 'gold' | 'astral' | 'crimson';
  readout?: string;
  className?: string;
}

const COMPACT_SEGMENTS = 16;
const STANDARD_SEGMENTS = 20;
const TACHO_SEGMENTS = 25;

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function getActiveFill(percent: number, tone: 'gold' | 'astral' | 'crimson', segIndex: number, total: number): string {
  if (percent >= 100) return 'var(--accent-emerald-strong)';
  if (tone === 'crimson') return 'var(--accent-crimson)';
  if (tone === 'astral') return 'var(--accent-astral)';
  // Signature Regalia Tachometer sweep: Royal Gold shifting to Astral Cyan in upper RPM band
  if (segIndex >= Math.floor(total * 0.8)) return 'var(--accent-astral)';
  return 'var(--accent-gold)';
}

export const RegaliaOdometerGauge = memo(function RegaliaOdometerGauge({
  percent,
  label,
  variant = 'standard',
  tone = 'gold',
  readout,
  className,
}: RegaliaOdometerGaugeProps) {
  const safePercent = clampPercent(percent);

  if (variant === 'compact') {
    const litCount = Math.round((safePercent / 100) * COMPACT_SEGMENTS);
    return (
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={safePercent}
        aria-valuemin={0}
        aria-valuemax={100}
        className={className ?? 'h-4 w-32 shrink-0'}
      >
        <svg
          viewBox="0 0 192 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
          className="block h-full w-full"
        >
          {/* Bezel frame */}
          <rect
            x="0.75"
            y="0.75"
            width="190.5"
            height="16.5"
            rx="2"
            fill="var(--bg-inset)"
            stroke="var(--border-control)"
            strokeWidth="1.2"
          />
          {/* Top metallic hairline */}
          <line x1="2" y1="2.2" x2="190" y2="2.2" stroke="var(--bevel-top)" strokeWidth="0.9" />
          {/* Segmented slanted tachometer bars */}
          {Array.from({ length: COMPACT_SEGMENTS }, (_, i) => {
            const isLit = i < litCount;
            const x = 5 + i * 11.4;
            const fill = isLit
              ? getActiveFill(safePercent, tone, i, COMPACT_SEGMENTS)
              : 'var(--border-subtle)';
            const isMajor = i % 4 === 0 || i === COMPACT_SEGMENTS - 1;
            return (
              <g key={i}>
                <polygon
                  points={`${x + 1.5},4.5 ${x + 9.4},4.5 ${x + 7.9},13.5 ${x},13.5`}
                  fill={fill}
                />
                {isMajor && (
                  <line
                    x1={x + 4.5}
                    y1="14.5"
                    x2={x + 4.5}
                    y2="16.5"
                    stroke={isLit ? 'var(--accent-gold-strong)' : 'var(--border-control)'}
                    strokeWidth="1"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (variant === 'tachometer') {
    const litCount = Math.round((safePercent / 100) * TACHO_SEGMENTS);
    const displayReadout = readout ?? `${String(safePercent).padStart(3, '0')}%`;

    return (
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={safePercent}
        aria-valuemin={0}
        aria-valuemax={100}
        className={className ?? 'w-full'}
      >
        <svg
          viewBox="0 0 640 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
          className="block h-10 w-full sm:h-11"
        >
          {/* Instrument cluster housing */}
          <rect
            x="0.75"
            y="0.75"
            width="638.5"
            height="42.5"
            rx="2.5"
            fill="var(--bg-inset)"
            stroke="var(--border-control)"
            strokeWidth="1.25"
          />
          {/* Left Regalia gold trim accent */}
          <rect x="1" y="1" width="4" height="42" fill="var(--trim-gold)" />
          {/* Top chrome bevel */}
          <line x1="6" y1="2.2" x2="638" y2="2.2" stroke="var(--bevel-top)" strokeWidth="1" />

          {/* Left odometer plate label */}
          <text
            x="16"
            y="18"
            fill="var(--accent-gold-strong)"
            fontFamily="var(--font-display)"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.3"
          >
            REGALIA ODO
          </text>
          <text
            x="16"
            y="33"
            fill="var(--text-muted)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fontWeight="500"
          >
            EOS TRIP METER
          </text>

          {/* Divider */}
          <line x1="112" y1="6" x2="112" y2="38" stroke="var(--border-subtle)" strokeWidth="1" />

          {/* 25 angled tachometer segments */}
          {Array.from({ length: TACHO_SEGMENTS }, (_, i) => {
            const isLit = i < litCount;
            const x = 124 + i * 16.2;
            // Subtle progressive tachometer height ramp
            const topY = i >= 20 ? 7.5 : i >= 15 ? 9 : 10.5;
            const botY = 27.5;
            const fill = isLit
              ? getActiveFill(safePercent, tone, i, TACHO_SEGMENTS)
              : 'var(--border-subtle)';
            return (
              <polygon
                key={i}
                points={`${x + 2.5},${topY} ${x + 13.5},${topY} ${x + 11},${botY} ${x},${botY}`}
                fill={fill}
              />
            );
          })}

          {/* Baseline rule + 0/25/50/75/100 major tick scale */}
          <line x1="124" y1="30.5" x2="528" y2="30.5" stroke="var(--border-control)" strokeWidth="1" />
          {[
            { pct: '0', x: 125 },
            { pct: '25', x: 226 },
            { pct: '50', x: 326 },
            { pct: '75', x: 426 },
            { pct: '100', x: 521 },
          ].map((tick) => (
            <g key={tick.pct}>
              <line
                x1={tick.x}
                y1="28.5"
                x2={tick.x}
                y2="32.5"
                stroke="var(--accent-gold-strong)"
                strokeWidth="1.2"
              />
              <text
                x={tick.x}
                y="40"
                textAnchor={tick.pct === '0' ? 'start' : tick.pct === '100' ? 'end' : 'middle'}
                fill="var(--text-muted)"
                fontFamily="var(--font-mono)"
                fontSize="8.5"
                fontWeight="500"
              >
                {tick.pct}
              </text>
            </g>
          ))}

          {/* Right digital odometer drum readout */}
          <rect
            x="540"
            y="6"
            width="92"
            height="32"
            rx="2"
            fill="var(--bg-surface)"
            stroke="var(--border-regal)"
            strokeWidth="1.4"
          />
          <text
            x="586"
            y="26.5"
            textAnchor="middle"
            fill="var(--accent-gold-strong)"
            fontFamily="var(--font-mono)"
            fontSize="13.5"
            fontWeight="600"
          >
            {displayReadout}
          </text>
        </svg>
      </div>
    );
  }

  // Default 'standard' 20-segment odometer bar (cards / ledger tiles)
  const litCount = Math.round((safePercent / 100) * STANDARD_SEGMENTS);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={safePercent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={className ?? 'w-full'}
    >
      <svg
        viewBox="0 0 320 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className="block h-5 w-full"
      >
        <rect
          x="0.75"
          y="0.75"
          width="318.5"
          height="14.5"
          rx="2"
          fill="var(--bg-inset)"
          stroke="var(--border-control)"
          strokeWidth="1.1"
        />
        {Array.from({ length: STANDARD_SEGMENTS }, (_, i) => {
          const isLit = i < litCount;
          const x = 5 + i * 15.6;
          const fill = isLit
            ? getActiveFill(safePercent, tone, i, STANDARD_SEGMENTS)
            : 'var(--border-subtle)';
          return (
            <polygon
              key={i}
              points={`${x + 2},3.5 ${x + 13.4},3.5 ${x + 11.4},12.5 ${x},12.5`}
              fill={fill}
            />
          );
        })}
        {/* Quarter tick marks */}
        {[5, 83, 161, 239, 315].map((x, idx) => (
          <line
            key={x}
            x1={x}
            y1="16"
            x2={x}
            y2={idx % 2 === 0 ? '21' : '19.5'}
            stroke={idx === 4 ? 'var(--accent-astral-strong)' : 'var(--border-control)'}
            strokeWidth="1.2"
          />
        ))}
      </svg>
    </div>
  );
});
