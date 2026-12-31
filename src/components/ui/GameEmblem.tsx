import { memo, useId, type ReactNode } from 'react';

interface GameEmblemCompactProps {
  variant: 'compact';
  className?: string;
}

interface GameEmblemHeroProps {
  variant: 'hero';
  overallPercent: number;
  overallDone: number;
  overallTotal: number;
  activeChapter: number;
  royalArmsDone: number;
  menaceDone: number;
  actions?: ReactNode;
  className?: string;
}

export type GameEmblemProps = GameEmblemCompactProps | GameEmblemHeroProps;

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

/**
 * Hand-crafted original Final Fantasy XV Royal Edition title-screen emblem:
 * - `compact`: 32×32 minimalist Crescent Moon, Astral Star-Ring, Crossed Engine Blade & Lucis Crown crest.
 * - `hero`: Open, borderless cinematic starry twilight title-screen lockup where wide-tracked serif
 *   `FINAL FANTASY XV` overlaps/intersects the asymmetric Crescent Moon & Lucis Crown-Ring artwork,
 *   paired with a razor-thin silver horizontal rule and minimal bottom-hairline telemetry strip.
 */
export const GameEmblem = memo(function GameEmblem(props: GameEmblemProps) {
  const uid = useId().replace(/:/g, '');

  if (props.variant === 'compact') {
    const gradId = `xv-emblem-compact-${uid}`;
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={props.className ?? 'h-7 w-7 shrink-0'}
      >
        <defs>
          <linearGradient id={gradId} x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent-astral-strong)" />
            <stop offset="100%" stopColor="var(--accent-gold-strong)" />
          </linearGradient>
        </defs>
        <circle
          cx="20"
          cy="20"
          r="17"
          stroke="var(--accent-astral-strong)"
          strokeOpacity="0.58"
          strokeWidth="1.15"
        />
        <path
          d="M17.2 6.8 A13.2 13.2 0 1 0 30.8 29.4 A10.2 10.2 0 1 1 17.2 6.8 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.24"
          stroke="var(--accent-astral-strong)"
          strokeWidth="1.1"
        />
        <path
          d="M10.2 29.8 L29.8 10.2 M29.8 29.8 L10.2 10.2"
          stroke="var(--text-secondary)"
          strokeOpacity="0.62"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M13.5 24.4 L15 17.4 L18 20.5 L20 15.2 L22 20.5 L25 17.4 L26.5 24.4 Z"
          fill="var(--bg-header)"
          fillOpacity="0.88"
          stroke="var(--accent-gold-strong)"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <line
          x1="13.5"
          y1="26.4"
          x2="26.5"
          y2="26.4"
          stroke="var(--accent-gold-strong)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M20 8.8 L20.9 11.1 L23.2 12 L20.9 12.9 L20 15.2 L19.1 12.9 L16.8 12 L19.1 11.1 Z"
          fill="var(--accent-astral-strong)"
        />
      </svg>
    );
  }

  const safePercent = clampPercent(props.overallPercent);
  const fillWidth = Math.round((safePercent / 100) * 156);
  const moonGlowId = `xv-moon-glow-${uid}`;
  const crescentId = `xv-crescent-grad-${uid}`;
  const sweepId = `xv-sweep-grad-${uid}`;
  const horizonId = `xv-horizon-grad-${uid}`;

  return (
    <section
      aria-label="Final Fantasy XV Royal Edition Title Emblem"
      className={`xv-title-lockup relative overflow-hidden ${props.className ?? ''}`}
    >
      {/* OPEN, BORDERLESS ASYMMETRIC TWILIGHT & ASTRAL CREST ARTWORK (feathered cleanly into page sky) */}
      <div className="relative min-h-[154px] sm:min-h-[196px] lg:min-h-[224px]">
        <svg
          viewBox="0 0 960 240"
          preserveAspectRatio="xMinYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute inset-0 h-full w-full select-none"
        >
          <defs>
            <radialGradient id={moonGlowId} cx="215" cy="112" r="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--xv-emblem-glow)" stopOpacity="0.34" />
              <stop offset="48%" stopColor="var(--accent-astral)" stopOpacity="0.11" />
              <stop offset="100%" stopColor="var(--accent-astral)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={crescentId} x1="125" y1="26" x2="295" y2="195" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--xv-emblem-silver)" stopOpacity="0.92" />
              <stop offset="56%" stopColor="var(--accent-astral-strong)" stopOpacity="0.68" />
              <stop offset="100%" stopColor="var(--accent-gold-strong)" stopOpacity="0.52" />
            </linearGradient>
            <linearGradient id={sweepId} x1="185" y1="68" x2="880" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--accent-astral-strong)" stopOpacity="0.5" />
              <stop offset="52%" stopColor="var(--xv-emblem-silver)" stopOpacity="0.24" />
              <stop offset="84%" stopColor="var(--accent-gold-strong)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--accent-gold-strong)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={horizonId} x1="0" y1="176" x2="960" y2="176" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--accent-astral)" stopOpacity="0" />
              <stop offset="22%" stopColor="var(--accent-astral)" stopOpacity="0.1" />
              <stop offset="68%" stopColor="var(--accent-gold)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="var(--accent-gold)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft radial moonlight halo & delicate twilight horizon mist — completely borderless */}
          <circle cx="215" cy="112" r="112" fill={`url(#${moonGlowId})`} />
          <path
            d="M24 196 Q250 172 510 190 T936 184 L936 226 Q620 232 340 226 T24 224 Z"
            fill={`url(#${horizonId})`}
          />

          {/* Sweeping asymmetric celestial stardust ribbons drifting left-to-right */}
          <path
            d="M192 54 C300 46, 424 88, 574 146 C676 184, 780 198, 912 188"
            stroke={`url(#${sweepId})`}
            strokeWidth="1.2"
          />
          <path
            d="M214 38 C346 44, 476 102, 636 164 C728 198, 814 210, 924 204"
            stroke={`url(#${sweepId})`}
            strokeWidth="0.85"
            strokeOpacity="0.68"
          />
          <path
            d="M168 170 C294 158, 422 172, 574 196 C684 214, 784 220, 892 214"
            stroke={`url(#${sweepId})`}
            strokeWidth="0.8"
            strokeOpacity="0.54"
            strokeDasharray="18 7 4 7"
          />

          {/* Ethereal sunburst rays radiating softly from upper-left Moon/Star-Ring */}
          <g stroke="var(--accent-astral-strong)" strokeOpacity="0.24" strokeWidth="0.9">
            <line x1="214" y1="112" x2="214" y2="18" />
            <line x1="214" y1="112" x2="304" y2="26" />
            <line x1="214" y1="112" x2="124" y2="32" />
            <line x1="214" y1="112" x2="88" y2="100" />
            <line x1="214" y1="112" x2="138" y2="202" />
            <line x1="214" y1="112" x2="350" y2="78" />
          </g>

          {/* Concentric Ethereal Astral Star-Ring */}
          <circle
            cx="214"
            cy="112"
            r="80"
            stroke="var(--accent-astral-strong)"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <circle
            cx="214"
            cy="112"
            r="68"
            stroke="var(--xv-emblem-silver)"
            strokeOpacity="0.42"
            strokeWidth="1.05"
            strokeDasharray="46 12 10 12"
          />
          <circle
            cx="214"
            cy="112"
            r="53"
            stroke="var(--accent-astral-strong)"
            strokeOpacity="0.24"
            strokeWidth="0.85"
          />

          {/* Luminous Crescent Moon cradling the Astral Star-Ring */}
          <path
            d="M198 40 A70 70 0 1 0 264 162 A55 55 0 1 1 198 40 Z"
            fill={`url(#${crescentId})`}
            fillOpacity="0.2"
            stroke={`url(#${crescentId})`}
            strokeWidth="1.15"
          />

          {/* Secondary bright lunar orb at upper-left crest */}
          <circle
            cx="173"
            cy="61"
            r="15"
            fill="var(--xv-emblem-glow)"
            fillOpacity="0.14"
            stroke="var(--xv-emblem-silver)"
            strokeOpacity="0.64"
            strokeWidth="1"
          />

          {/* Crossed Engine Blade Silhouette behind the Royal Lucis Crown-Crest */}
          <g
            stroke="var(--xv-emblem-silver)"
            strokeOpacity="0.48"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M148 178 L286 40 L290 51 L162 178" strokeWidth="1.35" />
            <path d="M164 150 L186 172" strokeWidth="1.75" />
            <rect
              x="160"
              y="154"
              width="11"
              height="6.5"
              rx="1.4"
              transform="rotate(-45 160 154)"
              strokeWidth="1.15"
            />
            <path d="M136 190 L166 160" strokeWidth="1.5" />

            <path d="M280 178 L142 40 L138 51 L266 178" strokeWidth="1.25" strokeOpacity="0.44" />
            <path d="M264 150 L242 172" strokeWidth="1.65" strokeOpacity="0.48" />
            <path d="M292 190 L262 160" strokeWidth="1.4" strokeOpacity="0.46" />
          </g>

          {/* Royal Lucis Crown-Crest cradled at the center of the Moon & Star-Ring */}
          <g>
            <path
              d="M180 133 L187 93 L200 110 L214 82 L228 110 L241 93 L248 133 Z"
              fill="var(--bg-ground)"
              fillOpacity="0.46"
              stroke="var(--accent-gold-strong)"
              strokeOpacity="0.76"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <line
              x1="181"
              y1="140"
              x2="247"
              y2="140"
              stroke="var(--accent-gold-strong)"
              strokeOpacity="0.74"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M214 108 L219 117 L214 126 L209 117 Z"
              fill="var(--accent-astral-strong)"
              fillOpacity="0.34"
              stroke="var(--xv-emblem-silver)"
              strokeOpacity="0.75"
              strokeWidth="0.95"
            />
          </g>

          {/* Starry twilight constellation dots & 4-point Astral star glints */}
          <g fill="var(--xv-emblem-silver)">
            <path
              d="M214 52 L215.9 60.5 L224.4 62.4 L215.9 64.3 L214 72.8 L212.1 64.3 L203.6 62.4 L212.1 60.5 Z"
              fillOpacity="0.88"
            />
            <path
              d="M368 46 L369.3 51.2 L374.5 52.5 L369.3 53.8 L368 59 L366.7 53.8 L361.5 52.5 L366.7 51.2 Z"
              fill="var(--accent-astral-strong)"
              fillOpacity="0.7"
            />
            <path
              d="M792 52 L793.2 56.5 L797.7 57.7 L793.2 58.9 L792 63.4 L790.8 58.9 L786.3 57.7 L790.8 56.5 Z"
              fill="var(--accent-gold-strong)"
              fillOpacity="0.74"
            />
            <circle cx="94" cy="52" r="1.3" fillOpacity="0.6" />
            <circle cx="132" cy="146" r="1.1" fillOpacity="0.52" />
            <circle cx="304" cy="44" r="1.4" fillOpacity="0.68" />
            <circle cx="446" cy="36" r="1.2" fillOpacity="0.56" />
            <circle cx="534" cy="66" r="1.1" fillOpacity="0.46" />
            <circle cx="650" cy="42" r="1.4" fillOpacity="0.62" />
            <circle cx="724" cy="74" r="1.1" fillOpacity="0.44" />
            <circle cx="868" cy="48" r="1.4" fillOpacity="0.6" />
            <circle cx="908" cy="124" r="1.2" fillOpacity="0.48" />
            <circle cx="606" cy="184" r="1.2" fill="var(--accent-gold-strong)" fillOpacity="0.56" />
            <circle cx="748" cy="198" r="1.3" fill="var(--accent-gold-strong)" fillOpacity="0.5" />
          </g>
        </svg>

        {/* FOREGROUND OVERLAPPING / INTERSECTING CLASSICAL SERIF TITLE LOCKUP */}
        <div className="relative z-10 flex flex-col justify-center px-2 pb-6 pt-8 sm:px-6 sm:pb-8 sm:pt-12 lg:px-10 lg:pb-10 lg:pt-14 xl:pl-36 xl:pr-8">
          <div className="mx-auto w-full min-w-0 max-w-[680px] xl:mx-0">
            <p className="xv-title-caption mb-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--accent-astral-strong)] sm:text-[11px] sm:tracking-[0.34em]">
              A Fantasy Based on Reality
            </p>
            <h2 className="xv-title-wordmark m-0 whitespace-nowrap font-serif font-normal uppercase leading-none text-[var(--text-primary)]">
              <span>FINAL FANTASY</span>
              <span className="ml-[0.26em] text-[var(--accent-astral-strong)]">XV</span>
            </h2>

            {/* FFXV signature razor-thin silver horizontal title rule */}
            <div className="mt-2.5 flex items-center gap-2 sm:mt-3">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 border border-[var(--accent-astral-strong)] bg-[var(--accent-astral-soft)]"
              />
              <span aria-hidden="true" className="xv-title-rule h-px flex-1" />
            </div>

            {/* Right-aligned Royal Edition subtitle directly beneath the rule */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.24em] sm:text-xs sm:tracking-[0.28em]">
              <span className="xv-title-caption font-sans font-medium text-[var(--text-secondary)]">
                100% Eos Field Journal
              </span>
              <span className="xv-title-caption font-sans font-semibold text-[var(--accent-gold-strong)]">
                ROYAL EDITION
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SLEEK MINIMAL PROGRESS STRIP TUCKED DIRECTLY ALONG THE BOTTOM HAIRLINE RULE */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 border-b border-t border-[var(--border-hairline)] py-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-strong)]">
              ODO
            </span>
            <div
              role="progressbar"
              aria-label={`Overall Final Fantasy XV journal completion ${safePercent}%`}
              aria-valuenow={safePercent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2.5 w-32 shrink-0 sm:w-44"
            >
              <svg
                viewBox="0 0 160 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
                className="block h-full w-full"
              >
                <line x1="1" y1="1" x2="1" y2="9" stroke="var(--border-hairline-strong)" strokeWidth="1.2" />
                <line x1="159" y1="1" x2="159" y2="9" stroke="var(--border-hairline-strong)" strokeWidth="1.2" />
                <rect x="2" y="3.5" width="156" height="3" fill="var(--border-subtle)" />
                {fillWidth > 0 && (
                  <rect
                    x="2"
                    y="3.5"
                    width={fillWidth}
                    height="3"
                    fill={safePercent >= 100 ? 'var(--accent-emerald-strong)' : 'var(--accent-astral-strong)'}
                  />
                )}
              </svg>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-primary)]">
              {safePercent}%
            </span>
            <span className="hidden font-mono text-[11px] tabular-nums text-[var(--text-muted)] sm:inline">
              ({props.overallDone}/{props.overallTotal})
            </span>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-3 w-px bg-[var(--border-hairline)] sm:inline-block"
          />

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            <span>
              <span className="font-sans font-light uppercase tracking-[0.16em] text-[var(--text-muted)]">
                CH{' '}
              </span>
              {props.activeChapter}
            </span>
            {props.activeChapter >= 2 && (
              <span>
                <span className="font-sans font-light uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  ARMS{' '}
                </span>
                {props.royalArmsDone}/13
              </span>
            )}
            {props.activeChapter >= 15 && (
              <span>
                <span className="font-sans font-light uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  MENACE{' '}
                </span>
                {props.menaceDone}/8
              </span>
            )}
          </div>
        </div>

        {props.actions && <div className="flex flex-wrap items-center gap-2">{props.actions}</div>}
      </div>
    </section>
  );
});
