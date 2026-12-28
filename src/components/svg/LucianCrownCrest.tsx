import { memo } from 'react';

interface LucianCrownCrestProps {
  className?: string;
}

export const LucianCrownCrest = memo(function LucianCrownCrest({
  className = 'h-7 w-7',
}: LucianCrownCrestProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Outer octagonal compass bezel */}
      <polygon
        points="24,3 38.8,9.2 45,24 38.8,38.8 24,45 9.2,38.8 3,24 9.2,9.2"
        fill="var(--bg-inset)"
        stroke="var(--border-regal)"
        strokeWidth="1.8"
      />
      {/* Inner astral starlight compass ticks */}
      <path
        d="M24 6.5V11M24 37V41.5M6.5 24H11M37 24H41.5"
        stroke="var(--accent-astral-strong)"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      {/* Swept Lucian wings */}
      <path
        d="M8.5 22.5L15.5 18.5L18 24.5L12 26.5L8.5 22.5Z"
        fill="var(--accent-astral)"
        stroke="var(--accent-astral-strong)"
        strokeWidth="1"
      />
      <path
        d="M39.5 22.5L32.5 18.5L30 24.5L36 26.5L39.5 22.5Z"
        fill="var(--accent-astral)"
        stroke="var(--accent-astral-strong)"
        strokeWidth="1"
      />
      {/* Central Lucian Crown */}
      <path
        d="M14.5 31L16.5 18.5L21.5 24L24 13.5L26.5 24L31.5 18.5L33.5 31H14.5Z"
        fill="var(--accent-gold)"
        stroke="var(--border-regal)"
        strokeWidth="1.4"
        strokeLinejoin="miter"
      />
      {/* Royal crimson jewel & crown base band */}
      <rect
        x="14.5"
        y="31.5"
        width="19"
        height="3.2"
        fill="var(--accent-gold-strong)"
        stroke="var(--border-regal)"
        strokeWidth="1"
      />
      <polygon
        points="24,20.5 26.4,24.5 24,28.5 21.6,24.5"
        fill="var(--accent-crimson)"
        stroke="var(--bg-surface)"
        strokeWidth="0.8"
      />
      {/* Starlight apex diamond */}
      <polygon
        points="24,8.2 25.6,10.8 24,13.4 22.4,10.8"
        fill="var(--accent-gold-strong)"
      />
    </svg>
  );
});
