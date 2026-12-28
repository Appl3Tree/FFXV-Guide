import { memo, useId } from 'react';

export const RoyalArmsMenaceMapSvg = memo(function RoyalArmsMenaceMapSvg() {
  const titleId = useId();
  const descId = useId();

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="13 Royal Arms to Armiger Unleashed and 8 Menace Beneath Lucis Progression Schematic"
      className="overflow-x-auto rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3"
    >
      <svg
        viewBox="0 0 960 374"
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        xmlns="http://www.w3.org/2000/svg"
        className="w-full min-w-[800px] h-auto block"
      >
        <title id={titleId}>13 Royal Arms &amp; 8 Menace Beneath Lucis Unlock Schematic</title>
        <desc id={descId}>
          Two-tier completion schematic. Tier A maps 7 story-mandatory Royal Arms and 6 optional
          Royal Arms converging on the Keycatrich Statue to unlock Founder King Sigil and Armiger
          Unleashed. Tier B maps 4 prerequisite dungeons unlocking Ezma Sealbreaker Key and all 8
          Menace Beneath Lucis dungeons, highlighting Steyliff 100F wing-break and Costlemark 60F
          No-Items.
        </desc>

        <defs>
          <marker
            id="xv-map-gold"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 1 L9 5 L0 9 Z" fill="var(--accent-gold)" />
          </marker>
          <marker
            id="xv-map-astral"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 1 L9 5 L0 9 Z" fill="var(--accent-astral-strong)" />
          </marker>
        </defs>

        <g aria-hidden="true">
          {/* ===============================================================
              TIER A: 13 ROYAL ARMS -> ARMIGER UNLEASHED
             =============================================================== */}
          <text
            x="18"
            y="24"
            fill="var(--accent-gold-strong)"
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="14"
            fontWeight="700"
            letterSpacing="1.6"
          >
            TIER A · ALL 13 ROYAL ARMS → FOUNDER KING’S SIGIL (ARMIGER UNLEASHED)
          </text>

          {/* 7 Mandatory Royal Arms */}
          <rect
            x="18"
            y="38"
            width="284"
            height="118"
            rx="3"
            fill="var(--bg-surface)"
            stroke="var(--accent-astral)"
            strokeWidth="1.5"
          />
          <rect x="18" y="38" width="284" height="24" rx="2" fill="var(--accent-astral-soft)" />
          <text
            x="160"
            y="54"
            textAnchor="middle"
            fill="var(--accent-astral-strong)"
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.8"
          >
            7 STORY-MANDATORY ROYAL ARMS
          </text>
          <text x="30" y="81" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="11">
            #1 Wise &amp; #2 Conqueror (Ch. 2 · Leide)
          </text>
          <text x="30" y="100" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            #4 Wanderer (Ch. 3) · #5 Mystic (Ch. 4)
          </text>
          <text x="30" y="119" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            #11 Katana of the Warrior (Ch. 10)
          </text>
          <text x="30" y="138" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            #12 Trident (Ch. 12) · #13 Father (Ch. 13)
          </text>

          {/* Plus symbol */}
          <text
            x="315"
            y="102"
            textAnchor="middle"
            fill="var(--accent-gold-strong)"
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="22"
            fontWeight="700"
          >
            +
          </text>

          {/* 6 Optional Royal Arms */}
          <rect
            x="328"
            y="38"
            width="284"
            height="118"
            rx="3"
            fill="var(--bg-surface)"
            stroke="var(--border-control)"
            strokeWidth="1.5"
          />
          <rect x="328" y="38" width="284" height="24" rx="2" fill="var(--bg-elevated)" />
          <text
            x="470"
            y="54"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.8"
          >
            6 OPTIONAL TOMBS (CH. 1–15 / UMBRA)
          </text>
          <text x="340" y="81" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="11">
            #3 Bow of the Clever (Balouve Mines)
          </text>
          <text x="340" y="100" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            #6 Shield of the Just (Open Tomb · No Boss)
          </text>
          <text x="340" y="119" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            #7 Fierce (Ravatogh) · #8 Pious (Malmalam)
          </text>
          <text x="340" y="138" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            #9 Rogue (Myrlwood) · #10 Tall (Costlemark)
          </text>

          {/* Arrow -> Founder King's Sigil */}
          <line
            x1="612"
            y1="97"
            x2="646"
            y2="97"
            stroke="var(--accent-gold)"
            strokeWidth="2.2"
            markerEnd="url(#xv-map-gold)"
          />

          {/* Keycatrich Statue -> Armiger Unleashed */}
          <rect
            x="650"
            y="38"
            width="292"
            height="118"
            rx="3"
            fill="var(--accent-gold-soft)"
            stroke="var(--accent-gold)"
            strokeWidth="1.8"
          />
          <rect x="650" y="38" width="292" height="24" rx="2" fill="var(--accent-gold)" />
          <text
            x="796"
            y="54"
            textAnchor="middle"
            fill="var(--accent-gold-ink)"
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.8"
          >
            KEYCATRICH STATUE → ARMIGER UNLEASHED
          </text>
          <text x="662" y="82" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="700">
            Inspect Statue outside Keycatrich Trench
          </text>
          <text x="662" y="102" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            • Grants Founder King’s Sigil (Accessory)
          </text>
          <text x="662" y="121" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            • Pierces Omega’s physical immunity
          </text>
          <text x="662" y="140" fill="var(--accent-gold-strong)" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
            • Unlocks The Power Within achievement
          </text>

          {/* Divider */}
          <line x1="18" y1="176" x2="942" y2="176" stroke="var(--border-subtle)" strokeWidth="1" />

          {/* ===============================================================
              TIER B: 8 MENACE BENEATH LUCIS SEALED DUNGEONS
             =============================================================== */}
          <text
            x="18"
            y="200"
            fill="var(--accent-astral-strong)"
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="14"
            fontWeight="700"
            letterSpacing="1.6"
          >
            TIER B · 4 PREREQ DUNGEONS → EZMA’S SEALBREAKER’S KEY → 8 MENACE BENEATH LUCIS (CH. 15)
          </text>

          {/* 4 Prereq Dungeons */}
          <rect
            x="18"
            y="214"
            width="196"
            height="140"
            rx="3"
            fill="var(--bg-surface)"
            stroke="var(--border-control)"
            strokeWidth="1.5"
          />
          <rect x="18" y="214" width="196" height="24" rx="2" fill="var(--bg-elevated)" />
          <text
            x="116"
            y="230"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="12.5"
            fontWeight="700"
            letterSpacing="0.8"
          >
            4 PREREQ DUNGEONS
          </text>
          <text x="30" y="260" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            1. Balouve Mines
          </text>
          <text x="30" y="282" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            2. Crestholm Channels
          </text>
          <text x="30" y="304" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            3. Daurell Caverns
          </text>
          <text x="30" y="326" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="11">
            4. Costlemark Tower
          </text>
          <text x="30" y="345" fill="var(--accent-gold-strong)" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">
            + Clear Story (Ch. 15 Save)
          </text>

          {/* Arrow Prereq -> Ezma */}
          <line
            x1="214"
            y1="284"
            x2="240"
            y2="284"
            stroke="var(--accent-astral-strong)"
            strokeWidth="2"
            markerEnd="url(#xv-map-astral)"
          />

          {/* Ezma Sealbreaker's Key */}
          <rect
            x="244"
            y="214"
            width="156"
            height="140"
            rx="3"
            fill="var(--accent-astral-soft)"
            stroke="var(--accent-astral)"
            strokeWidth="1.6"
          />
          <rect x="244" y="214" width="156" height="24" rx="2" fill="var(--accent-astral)" />
          <text
            x="322"
            y="230"
            textAnchor="middle"
            fill="var(--accent-astral-ink)"
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="12.5"
            fontWeight="700"
            letterSpacing="0.8"
          >
            EZMA AUBURNBRIE
          </text>
          <text x="256" y="262" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="700">
            Meldacio Hunter HQ
          </text>
          <text x="256" y="284" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="10.5">
            Grants Sealbreaker’s
          </text>
          <text x="256" y="300" fill="var(--text-secondary)" fontFamily="Inter, sans-serif" fontSize="10.5">
            Key for all 8 doors.
          </text>
          <text x="256" y="326" fill="var(--accent-astral-strong)" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="600">
            Clear all 8 →
          </text>
          <text x="256" y="342" fill="var(--accent-gold-strong)" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="700">
            Hunter’s Medal
          </text>

          {/* Arrow Ezma -> Menace Grid */}
          <line
            x1="400"
            y1="284"
            x2="426"
            y2="284"
            stroke="var(--accent-gold)"
            strokeWidth="2"
            markerEnd="url(#xv-map-gold)"
          />

          {/* 8 MENACE DUNGEONS 2x4 GRID (x=430..942, 4 cols x 122px + 8px gap = 512px) */}
          {/* Row 1 (y=214, h=64) */}
          <rect x="430" y="214" width="122" height="64" rx="3" fill="var(--bg-surface)" stroke="var(--border-control)" strokeWidth="1.3" />
          <text x="440" y="233" fill="var(--accent-gold-strong)" fontFamily="Barlow Condensed, sans-serif" fontSize="12.5" fontWeight="700">
            1. KEYCATRICH
          </text>
          <text x="440" y="250" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="10.5">Lv. 55 · 20F</text>
          <text x="440" y="266" fill="var(--text-muted)" fontFamily="Inter, sans-serif" fontSize="10">Lakhmu Flan</text>

          <rect x="560" y="214" width="122" height="64" rx="3" fill="var(--bg-surface)" stroke="var(--border-control)" strokeWidth="1.3" />
          <text x="570" y="233" fill="var(--accent-gold-strong)" fontFamily="Barlow Condensed, sans-serif" fontSize="12.5" fontWeight="700">
            2. GREYSHIRE
          </text>
          <text x="570" y="250" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="10.5">Lv. 65 · 30F</text>
          <text x="570" y="266" fill="var(--text-muted)" fontFamily="Inter, sans-serif" fontSize="10">Boss: Kengo</text>

          <rect x="690" y="214" width="122" height="64" rx="3" fill="var(--bg-surface)" stroke="var(--border-control)" strokeWidth="1.3" />
          <text x="700" y="233" fill="var(--accent-gold-strong)" fontFamily="Barlow Condensed, sans-serif" fontSize="12.5" fontWeight="700">
            3. FOCIAUGH
          </text>
          <text x="700" y="250" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="10.5">Lv. 65 · 20F</text>
          <text x="700" y="266" fill="var(--text-muted)" fontFamily="Inter, sans-serif" fontSize="10">Chandravarma</text>

          <rect x="820" y="214" width="122" height="64" rx="3" fill="var(--bg-surface)" stroke="var(--border-control)" strokeWidth="1.3" />
          <text x="830" y="233" fill="var(--accent-gold-strong)" fontFamily="Barlow Condensed, sans-serif" fontSize="12.5" fontWeight="700">
            4. DAURELL
          </text>
          <text x="830" y="250" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="10.5">Lv. 72 · 30F</text>
          <text x="830" y="266" fill="var(--text-muted)" fontFamily="Inter, sans-serif" fontSize="10">Boss: Mahanaga</text>

          {/* Row 2 (y=288, h=66) */}
          <rect x="430" y="288" width="122" height="66" rx="3" fill="var(--bg-surface)" stroke="var(--border-control)" strokeWidth="1.3" />
          <text x="440" y="307" fill="var(--accent-gold-strong)" fontFamily="Barlow Condensed, sans-serif" fontSize="12.5" fontWeight="700">
            5. BALOUVE
          </text>
          <text x="440" y="324" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="10.5">Lv. 78 · 20F</text>
          <text x="440" y="341" fill="var(--text-muted)" fontFamily="Inter, sans-serif" fontSize="10">Psychomancer</text>

          {/* 6. Steyliff — Highlighted Wing-Break Warning */}
          <rect x="560" y="288" width="122" height="66" rx="3" fill="var(--accent-crimson-soft)" stroke="var(--accent-crimson)" strokeWidth="1.7" />
          <text x="570" y="307" fill="var(--accent-crimson-strong)" fontFamily="Barlow Condensed, sans-serif" fontSize="12.5" fontWeight="700">
            6. STEYLIFF
          </text>
          <text x="570" y="324" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="700">Lv. 86 · 100F!</text>
          <text x="570" y="341" fill="var(--accent-crimson-strong)" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">Wing-Break Drop!</text>

          <rect x="690" y="288" width="122" height="66" rx="3" fill="var(--bg-surface)" stroke="var(--border-control)" strokeWidth="1.3" />
          <text x="700" y="307" fill="var(--accent-gold-strong)" fontFamily="Barlow Condensed, sans-serif" fontSize="12.5" fontWeight="700">
            7. CRESTHOLM
          </text>
          <text x="700" y="324" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="10.5">Lv. 92 · 30F</text>
          <text x="700" y="341" fill="var(--text-muted)" fontFamily="Inter, sans-serif" fontSize="10">Boss: Manxom</text>

          {/* 8. Costlemark — Highlighted No-Items Warning */}
          <rect x="820" y="288" width="122" height="66" rx="3" fill="var(--accent-crimson-soft)" stroke="var(--accent-crimson)" strokeWidth="1.7" />
          <text x="830" y="307" fill="var(--accent-crimson-strong)" fontFamily="Barlow Condensed, sans-serif" fontSize="12.5" fontWeight="700">
            8. COSTLEMARK
          </text>
          <text x="830" y="324" fill="var(--text-primary)" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="700">Lv. 99 · 60F!</text>
          <text x="830" y="341" fill="var(--accent-crimson-strong)" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">NO ITEMS ALLOWED</text>
        </g>
      </svg>
    </div>
  );
});
