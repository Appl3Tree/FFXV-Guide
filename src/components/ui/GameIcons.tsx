import { memo } from 'react';

export interface GameIconProps {
  className?: string;
}

/**
 * FFXV crisp white right-pointing sword-tip / triangle selection pointer (▸).
 */
export const LucianCursorIcon = memo(function LucianCursorIcon({
  className = 'h-3.5 w-3.5',
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <line
        x1="0.8"
        y1="8"
        x2="4.6"
        y2="8"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M3.5 3.1 L14.2 8 L3.5 12.9 L6.1 8 Z" fill="currentColor" />
    </svg>
  );
});

/**
 * Regalia luxury coupe winged steering crest — Roadbook Hub.
 */
export const RegaliaCrestIcon = memo(function RegaliaCrestIcon({
  className = 'h-4 w-4',
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M4.2 10.8 L9.8 11.6 M19.8 10.8 L14.2 11.6 M12 14.2 V20.2"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M7.6 6.4 L12 8.2 L16.4 6.4"
        stroke="currentColor"
        strokeOpacity="0.72"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

/**
 * Noctis's Engine Blade with mechanical piston-cylinder guard — Walkthrough & Chapters.
 */
export const EngineBladeIcon = memo(function EngineBladeIcon({
  className = 'h-4 w-4',
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Stepped mechanical Engine Blade edge */}
      <path
        d="M9.6 14.4 L19.8 4.2 L20.4 6.9 L16.6 10.7 L15.4 10.7 L11.4 14.7"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Spine fuller */}
      <path
        d="M11.6 12.4 L17.6 6.4"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Engine cylinder guard */}
      <path
        d="M7.3 11.2 L12.8 16.7"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <rect
        x="6.2"
        y="12.2"
        width="3.2"
        height="2.1"
        rx="0.6"
        transform="rotate(-45 6.2 12.2)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Grip & pommel */}
      <path
        d="M8.8 15.2 L4.4 19.6 M3.6 18.8 L5.2 20.4"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
});

/**
 * Floating Royal Arm ringed by an ethereal Astral phantom halo — Royal Arms & Menace.
 */
export const RoyalArmIcon = memo(function RoyalArmIcon({
  className = 'h-4 w-4',
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Ethereal Astral phantom ring */}
      <path
        d="M5.4 14.2 A7.2 7.2 0 1 1 18.6 14.2"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Central Royal Blade */}
      <path
        d="M12 2.4 L13.7 5.6 V15 H10.3 V5.6 Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      {/* Winged Lucian crossguard */}
      <path
        d="M6.8 15.4 L12 14.1 L17.2 15.4"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hilt & diamond pommel */}
      <path
        d="M12 15.2 V19.6 M12 19.6 L13.3 20.9 L12 22.1 L10.7 20.9 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

/**
 * Tipster Hunt monster-paw / triple claw crest inside minimal bounty frame — Hunts & Quests.
 */
export const TipsterHuntIcon = memo(function TipsterHuntIcon({
  className = 'h-4 w-4',
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Minimalist bounty reticle corners */}
      <path
        d="M3.5 7.5 V3.5 H7.5 M16.5 3.5 H20.5 V7.5 M20.5 16.5 V20.5 H16.5 M7.5 20.5 H3.5 V16.5"
        stroke="currentColor"
        strokeOpacity="0.62"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Monster paw pad */}
      <path
        d="M8.6 15.2 C8.6 12.8 15.4 12.8 15.4 15.2 C15.4 16.9 14 17.8 12 17.8 C10 17.8 8.6 16.9 8.6 15.2 Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      {/* Three arched claw marks */}
      <path
        d="M7.6 11.4 L8.4 7.6 M12 10.6 L12 6.4 M16.4 11.4 L15.6 7.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
});

/**
 * Haven Campfire & Ignis Cooking Ladle — Recipes & Fishing.
 */
export const CampfireLadleIcon = memo(function CampfireLadleIcon({
  className = 'h-4 w-4',
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Haven campfire flame */}
      <path
        d="M10.4 4.2 C12.4 6.7 13.7 8.4 13.4 11.1 C13.2 13 11.9 14.3 10.4 14.6 C8.9 14.3 7.6 13 7.4 11.1 C7.2 9.1 8.6 7.3 10.4 4.2 Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      {/* Crossed hearth logs */}
      <path
        d="M4.4 19.2 L16.8 16.2 M4.4 16.2 L16.8 19.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Ignis cooking ladle */}
      <path
        d="M20.2 4.6 L16.4 11.8 A2.3 2.3 0 1 0 19.8 13.8 L16.4 11.8"
        stroke="currentColor"
        strokeOpacity="0.88"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

/**
 * Astral Constellation Star within celestial hairline ring — Bestiary.
 */
export const AstralStarIcon = memo(function AstralStarIcon({
  className = 'h-4 w-4',
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <circle
        cx="12"
        cy="12"
        r="8.4"
        stroke="currentColor"
        strokeOpacity="0.52"
        strokeWidth="1.2"
      />
      <path
        d="M12 2.4 L13.7 10.3 L21.6 12 L13.7 13.7 L12 21.6 L10.3 13.7 L2.4 12 L10.3 10.3 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 7.5 L9.3 9.3 M16.5 7.5 L14.7 9.3 M7.5 16.5 L9.3 14.7 M16.5 16.5 L14.7 14.7"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
});

/**
 * Noctis's Ring of the Lucii signet & crystal setting — Gear, Archives & Datalog.
 */
export const RingOfLuciiIcon = memo(function RingOfLuciiIcon({
  className = 'h-4 w-4',
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Sculpted signet band */}
      <ellipse cx="12" cy="14.5" rx="6.6" ry="5.3" stroke="currentColor" strokeWidth="1.45" />
      <path
        d="M7.6 14.5 A4.4 3.4 0 0 0 16.4 14.5"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.1"
      />
      {/* Royal bezel & crystal-eye jewel */}
      <path
        d="M8.8 10.1 L10.2 7.2 H13.8 L15.2 10.1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 5.4 L13.8 8.2 L12 10.6 L10.2 8.2 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Whisper-thin astral aura rays */}
      <path
        d="M12 2.2 V3.6 M7.3 4.3 L8.4 5.3 M16.7 4.3 L15.6 5.3"
        stroke="currentColor"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
});

/**
 * Royal Lucis Episode Crown topped with an Astral star point — DLC & Trophies.
 */
export const DlcCrownIcon = memo(function DlcCrownIcon({
  className = 'h-4 w-4',
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M4.2 17.2 L5.6 9.2 L9.3 13 L12 7.2 L14.7 13 L18.4 9.2 L19.8 17.2 Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <line
        x1="4.4"
        y1="19.8"
        x2="19.6"
        y2="19.8"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M12 2.4 L13.1 4.2 L12 6 L10.9 4.2 Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
});
