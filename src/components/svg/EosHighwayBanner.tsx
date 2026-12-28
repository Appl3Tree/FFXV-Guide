import { memo } from 'react';

interface EosHighwayBannerProps {
  chapter: number;
  className?: string;
}

type HorizonBiome = 'leide' | 'duscae' | 'cleigne' | 'altissia' | 'niflheim' | 'insomnia';

function getBiomeForChapter(chapter: number): HorizonBiome {
  if (chapter <= 2) return 'leide';
  if (chapter <= 5) return 'duscae';
  if (chapter <= 8) return 'cleigne';
  if (chapter === 9) return 'altissia';
  if (chapter <= 13) return 'niflheim';
  return 'insomnia';
}

export const EosHighwayBanner = memo(function EosHighwayBanner({
  chapter,
  className = 'h-24 sm:h-28 w-full',
}: EosHighwayBannerProps) {
  const biome = getBiomeForChapter(chapter);
  const gradId = `eos-sky-${biome}-${chapter}`;
  const roadId = `eos-road-${biome}-${chapter}`;

  return (
    <svg
      viewBox="0 0 960 140"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="960" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--bg-inset)" />
          <stop offset="52%" stopColor="var(--bg-elevated)" />
          <stop offset="100%" stopColor="var(--bg-inset)" />
        </linearGradient>
        <linearGradient id={roadId} x1="0" y1="0" x2="960" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-astral)" stopOpacity="0.12" />
          <stop offset="50%" stopColor="var(--accent-gold)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--accent-crimson)" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {/* Atmospheric sky plate */}
      <rect x="0" y="0" width="960" height="140" fill={`url(#${gradId})`} />

      {/* Subtle astral grid horizon lines */}
      <line x1="0" y1="106" x2="960" y2="106" stroke="var(--border-subtle)" strokeWidth="1" />
      <line x1="0" y1="126" x2="960" y2="126" stroke={`url(#${roadId})`} strokeWidth="2" />

      {/* Starlight / Astral constellation pips */}
      <circle cx="92" cy="24" r="1.6" fill="var(--accent-gold-strong)" />
      <circle cx="174" cy="40" r="1.2" fill="var(--accent-astral-strong)" />
      <circle cx="318" cy="19" r="1.8" fill="var(--accent-gold-strong)" />
      <circle cx="486" cy="28" r="1.4" fill="var(--accent-astral-strong)" />
      <circle cx="642" cy="18" r="1.6" fill="var(--accent-gold-strong)" />
      <circle cx="814" cy="32" r="1.5" fill="var(--accent-astral-strong)" />
      <circle cx="892" cy="22" r="1.2" fill="var(--accent-gold-strong)" />

      {/* LEIDE (Ch. 1-2): Red-rock mesas, natural arch & Hammerhead service canopy */}
      {biome === 'leide' && (
        <g>
          {/* Distant desert sun/moon */}
          <circle
            cx="770"
            cy="44"
            r="22"
            fill="var(--accent-gold-soft)"
            stroke="var(--accent-gold)"
            strokeWidth="1.2"
          />
          {/* Flat-topped Leide mesas */}
          <path
            d="M0 106 L0 74 L58 74 L82 48 L192 48 L224 78 L310 78 L342 54 L424 54 L452 84 L554 84 L596 62 L696 62 L734 86 L868 86 L902 68 L960 68 L960 106 Z"
            fill="var(--bg-surface)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          {/* Stone Arch silhouette */}
          <path
            d="M466 106 C474 72, 522 72, 530 106 L512 106 C508 88, 488 88, 484 106 Z"
            fill="var(--bg-elevated)"
            stroke="var(--border-regal)"
            strokeWidth="1.2"
          />
          {/* Hammerhead Service Canopy & Fuel Sign */}
          <path
            d="M620 106 V78 H708 V106 M634 78 V106 M694 78 V106 M612 78 L624 68 H704 L716 78 Z"
            fill="var(--bg-inset)"
            stroke="var(--accent-gold)"
            strokeWidth="1.5"
          />
          <line x1="728" y1="106" x2="728" y2="54" stroke="var(--accent-gold)" strokeWidth="2" />
          <rect
            x="714"
            y="44"
            width="28"
            height="12"
            fill="var(--accent-crimson-soft)"
            stroke="var(--accent-crimson)"
            strokeWidth="1.2"
          />
          {/* Regalia highway vanishing perspective */}
          <path
            d="M360 140 L458 106 L502 106 L600 140 Z"
            fill="var(--bg-inset)"
            stroke="var(--border-subtle)"
            strokeWidth="1"
          />
          <line
            x1="480"
            y1="108"
            x2="480"
            y2="138"
            stroke="var(--accent-gold)"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
        </g>
      )}

      {/* DUSCAE (Ch. 3-5): Disc of Cauthess meteor crater rim & rolling wooded hills */}
      {biome === 'duscae' && (
        <g>
          {/* Floating Meteor / Disc of Cauthess core */}
          <circle
            cx="480"
            cy="52"
            r="34"
            fill="var(--accent-astral-soft)"
            stroke="var(--accent-astral-strong)"
            strokeWidth="1.5"
          />
          <polygon
            points="480,26 504,48 494,78 466,78 456,48"
            fill="var(--bg-inset)"
            stroke="var(--accent-gold)"
            strokeWidth="1.4"
          />
          {/* Crater Rim & Rolling Duscae basin */}
          <path
            d="M0 106 L0 80 Q130 56 260 76 L354 66 L418 92 L542 92 L606 66 L710 78 Q835 58 960 80 L960 106 Z"
            fill="var(--bg-surface)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          {/* Storm lightning arcs around Disc */}
          <path
            d="M428 32 L442 46 L434 52 L448 68 M532 30 L518 46 L526 54 L512 68"
            stroke="var(--accent-astral-strong)"
            strokeWidth="1.4"
          />
          {/* Timber pines silhouette */}
          <path
            d="M90 106 L100 84 L110 106 M124 106 L136 78 L148 106 M820 106 L832 80 L844 106 M856 106 L866 86 L876 106"
            fill="var(--bg-inset)"
            stroke="var(--border-control)"
            strokeWidth="1.1"
          />
        </g>
      )}

      {/* CLEIGNE (Ch. 6-8): Lestallum EXINERIS spire, canyon viaduct & Cape Caem lighthouse */}
      {biome === 'cleigne' && (
        <g>
          {/* Canyon ridges */}
          <path
            d="M0 106 L0 64 L160 64 L218 86 L410 86 L466 56 L620 56 L680 86 L840 76 L960 76 L960 106 Z"
            fill="var(--bg-surface)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          {/* Lestallum EXINERIS Power Spire */}
          <path
            d="M498 106 L516 26 L534 106 Z"
            fill="var(--bg-inset)"
            stroke="var(--accent-gold)"
            strokeWidth="1.5"
          />
          <circle
            cx="516"
            cy="32"
            r="9"
            fill="var(--accent-gold-soft)"
            stroke="var(--accent-gold-strong)"
            strokeWidth="1.4"
          />
          {/* Terraced Lestallum cityscape */}
          <rect
            x="456"
            y="72"
            width="32"
            height="34"
            fill="var(--bg-elevated)"
            stroke="var(--border-regal)"
            strokeWidth="1.1"
          />
          <rect
            x="546"
            y="66"
            width="38"
            height="40"
            fill="var(--bg-elevated)"
            stroke="var(--border-regal)"
            strokeWidth="1.1"
          />
          {/* Arched Cleigne highway viaduct */}
          <path
            d="M210 106 V86 H420 V106 M236 106 A18 18 0 0 1 272 106 M296 106 A18 18 0 0 1 332 106 M356 106 A18 18 0 0 1 392 106"
            stroke="var(--border-control)"
            strokeWidth="1.4"
          />
          {/* Cape Caem Lighthouse */}
          <path
            d="M848 106 L856 44 H872 L880 106 Z"
            fill="var(--bg-inset)"
            stroke="var(--accent-astral-strong)"
            strokeWidth="1.4"
          />
          <line
            x1="876"
            y1="50"
            x2="940"
            y2="36"
            stroke="var(--accent-gold)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
        </g>
      )}

      {/* ALTISSIA (Ch. 9): Venetian domes, arched canal bridges & Royal Vessel */}
      {biome === 'altissia' && (
        <g>
          {/* Cascading waterfall backdrop */}
          <path
            d="M152 38 H222 V106 H152 Z"
            fill="var(--accent-astral-soft)"
            stroke="var(--accent-astral-strong)"
            strokeWidth="1"
          />
          <line x1="174" y1="42" x2="174" y2="104" stroke="var(--accent-astral-strong)" strokeWidth="1" strokeDasharray="6 4" />
          <line x1="198" y1="46" x2="198" y2="104" stroke="var(--accent-astral-strong)" strokeWidth="1" strokeDasharray="5 5" />
          {/* Altissia terraced cathedral domes */}
          <path
            d="M270 106 V68 A34 26 0 0 1 338 68 V106 Z M414 106 V58 A48 34 0 0 1 510 58 V106 Z M582 106 V70 A32 24 0 0 1 646 70 V106 Z"
            fill="var(--bg-surface)"
            stroke="var(--border-regal)"
            strokeWidth="1.3"
          />
          <line x1="462" y1="24" x2="462" y2="14" stroke="var(--accent-gold-strong)" strokeWidth="1.8" />
          {/* Canal bridge & water reflections */}
          <path
            d="M342 106 A34 20 0 0 1 410 106 M514 106 A32 18 0 0 1 578 106"
            stroke="var(--accent-gold)"
            strokeWidth="1.4"
          />
          {/* Royal Vessel silhouette */}
          <path
            d="M742 112 L758 124 H844 L860 110 H794 L780 96 H756 Z"
            fill="var(--bg-inset)"
            stroke="var(--accent-astral-strong)"
            strokeWidth="1.4"
          />
          <line x1="60" y1="118" x2="680" y2="118" stroke="var(--accent-astral-strong)" strokeWidth="1" strokeDasharray="16 10" />
        </g>
      )}

      {/* NIFLHEIM (Ch. 10-13): Nocturnal Imperial railway, viaducts & Zegnautus fortress */}
      {biome === 'niflheim' && (
        <g>
          {/* Jagged snowy Niflheim peaks */}
          <path
            d="M0 106 L74 44 L148 82 L236 32 L334 86 L432 42 L538 84 L654 36 L754 78 L868 46 L960 76 L960 106 Z"
            fill="var(--bg-surface)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          {/* Zegnautus Keep monolithic silhouette */}
          <path
            d="M664 106 V44 L692 22 L720 44 V106 Z M638 106 V62 H664 M720 62 H748 V106"
            fill="var(--bg-inset)"
            stroke="var(--accent-crimson)"
            strokeWidth="1.5"
          />
          {/* Imperial Express Train silhouette */}
          <rect
            x="164"
            y="84"
            width="284"
            height="18"
            rx="2"
            fill="var(--bg-elevated)"
            stroke="var(--accent-gold)"
            strokeWidth="1.4"
          />
          <path
            d="M448 84 L474 92 L474 102 L448 102 Z"
            fill="var(--accent-crimson-soft)"
            stroke="var(--accent-crimson)"
            strokeWidth="1.3"
          />
          {/* Lit train windows */}
          <rect x="182" y="89" width="22" height="6" fill="var(--accent-gold)" />
          <rect x="218" y="89" width="22" height="6" fill="var(--accent-gold)" />
          <rect x="254" y="89" width="22" height="6" fill="var(--accent-gold)" />
          <rect x="290" y="89" width="22" height="6" fill="var(--accent-gold)" />
          <rect x="326" y="89" width="22" height="6" fill="var(--accent-gold)" />
          <rect x="362" y="89" width="22" height="6" fill="var(--accent-gold)" />
          <rect x="398" y="89" width="22" height="6" fill="var(--accent-gold)" />
          {/* Railway sleepers */}
          <line x1="0" y1="114" x2="960" y2="114" stroke="var(--accent-crimson)" strokeWidth="1.4" strokeDasharray="10 8" />
        </g>
      )}

      {/* INSOMNIA (Ch. 14-15): Crown City Citadel twin spires, skyscrapers & dawn glow */}
      {biome === 'insomnia' && (
        <g>
          {/* Astral dawn halo behind Citadel */}
          <circle
            cx="480"
            cy="88"
            r="68"
            fill="var(--accent-gold-soft)"
            stroke="var(--border-regal)"
            strokeWidth="1"
          />
          {/* Insomnia metropolitan towers */}
          <path
            d="M0 106 V78 H64 V58 H114 V106 M136 106 V50 H188 V106 M214 106 V64 H276 V106 M684 106 V62 H744 V106 M766 106 V48 H822 V106 M848 106 V68 H960 V106"
            fill="var(--bg-surface)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          {/* The Citadel Twin Spires */}
          <path
            d="M412 106 V46 L432 16 L452 46 V68 H508 V46 L528 16 L548 46 V106 Z"
            fill="var(--bg-inset)"
            stroke="var(--accent-gold)"
            strokeWidth="1.7"
          />
          <rect
            x="458"
            y="52"
            width="44"
            height="54"
            fill="var(--bg-elevated)"
            stroke="var(--accent-astral-strong)"
            strokeWidth="1.3"
          />
          {/* Central Citadel beacon */}
          <line x1="480" y1="10" x2="480" y2="52" stroke="var(--accent-astral-strong)" strokeWidth="1.6" />
          <polygon points="480,8 485,15 480,22 475,15" fill="var(--accent-gold-strong)" />
        </g>
      )}
    </svg>
  );
});
