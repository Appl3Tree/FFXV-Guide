import { memo, useId } from 'react';

export const ChapterPonrFlowSvg = memo(function ChapterPonrFlowSvg({
  chapter,
}: { chapter: number }) {
  const titleId = useId();
  const descId = useId();
  const showPostgame = chapter >= 15;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={
        showPostgame
          ? 'Chapter 1 to 15 Point of No Return, Umbra Time Travel, and Chapter Select Flow Diagram'
          : 'Chapter 1 to 14 Story Route and Umbra Time Travel Flow Diagram'
      }
      className="overflow-x-auto rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3"
    >
      <svg
        viewBox={showPostgame ? '0 0 960 326' : '0 0 788 326'}
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        xmlns="http://www.w3.org/2000/svg"
        className={
          showPostgame
            ? 'w-full min-w-[780px] h-auto block'
            : 'w-full min-w-[660px] h-auto block'
        }
      >
        <title id={titleId}>
          {showPostgame
            ? 'Final Fantasy XV Chapter Progression, Umbra Return & Chapter Select Flow'
            : 'Final Fantasy XV Chapter Progression & Umbra Return Flow'}
        </title>
        <desc id={descId}>
          {showPostgame
            ? 'Flow diagram showing Chapters 1 to 8 Open Lucis moving to Chapter 9 Altissia where Umbra unlocks, entering the Chapters 10 to 13 One-Way Corridor with no Umbra return, continuing to Chapter 14 Insomnia and Chapter 15 Postgame, comparing safe Umbra Time Travel against Chapter Select which resets quests, hunts, map, and Sealbreaker Key.'
            : 'Flow diagram showing Chapters 1 to 8 Open Lucis moving to Chapter 9 Altissia where Umbra unlocks, entering the Chapters 10 to 13 One-Way Corridor with no Umbra return, and continuing to Chapter 14 Insomnia.'}
        </desc>

        <defs>
          <marker
            id="xv-arrow-gold"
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
            id="xv-arrow-crimson"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 1 L9 5 L0 9 Z" fill="var(--accent-crimson)" />
          </marker>
          <marker
            id="xv-arrow-astral"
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
          {/* Header strip */}
          <text
            x="18"
            y="24"
            fill="var(--accent-gold-strong)"
            fontFamily="var(--font-display)"
            fontSize="14"
            fontWeight="700"
            letterSpacing="1.6"
          >
            {showPostgame
              ? 'STORY ROUTE & POINT-OF-NO-RETURN TIMELINE (CHAPTERS 1–15)'
              : 'STORY ROUTE & UMBRA TIME TRAVEL TIMELINE (CHAPTERS 1–14)'}
          </text>

          {/* NODE 1: Ch 1-8 Open Lucis */}
          <rect
            x="18"
            y="40"
            width="168"
            height="114"
            rx="3"
            fill="var(--bg-surface)"
            stroke="var(--border-control)"
            strokeWidth="1.5"
          />
          <rect x="18" y="40" width="168" height="24" rx="2" fill="var(--accent-astral-soft)" />
          <text
            x="102"
            y="56"
            textAnchor="middle"
            fill="var(--accent-astral-strong)"
            fontFamily="var(--font-display)"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.8"
          >
            CH. 1–8 · OPEN LUCIS
          </text>
          <text x="28" y="84" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600">
            Leide · Duscae · Cleigne
          </text>
          <text x="28" y="104" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            • Ch.2 Lv.6/18 Bannerman
          </text>
          <text x="28" y="122" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            • Ch.3 Pilgrimage + Photo
          </text>
          <text x="28" y="140" fill="var(--accent-crimson-strong)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
            • Ch.8 Cor 2nd Talk Flask
          </text>

          {/* Arrow 1 -> 2 */}
          <line
            x1="186"
            y1="97"
            x2="210"
            y2="97"
            stroke="var(--accent-gold)"
            strokeWidth="2"
            markerEnd="url(#xv-arrow-gold)"
          />

          {/* NODE 2: Ch 9 Altissia */}
          <rect
            x="214"
            y="40"
            width="160"
            height="114"
            rx="3"
            fill="var(--bg-surface)"
            stroke="var(--accent-astral)"
            strokeWidth="1.6"
          />
          <rect x="214" y="40" width="160" height="24" rx="2" fill="var(--accent-astral-soft)" />
          <text
            x="294"
            y="56"
            textAnchor="middle"
            fill="var(--accent-astral-strong)"
            fontFamily="var(--font-display)"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.8"
          >
            CH. 9 · ALTISSIA
          </text>
          <text x="224" y="84" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600">
            Umbra Unlocks (Leville)
          </text>
          <text x="224" y="104" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            • Royal Vessel + Bismarck
          </text>
          <text x="224" y="122" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            • Totomostro + Alessio
          </text>
          <text x="224" y="140" fill="var(--accent-crimson-strong)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
            • The Summit: 27 Pts!
          </text>

          {/* Arrow 2 -> 3 */}
          <line
            x1="374"
            y1="97"
            x2="398"
            y2="97"
            stroke="var(--accent-crimson)"
            strokeWidth="2.2"
            markerEnd="url(#xv-arrow-crimson)"
          />

          {/* NODE 3: Ch 10-13 ONE-WAY CORRIDOR */}
          <rect
            x="402"
            y="36"
            width="184"
            height="128"
            rx="3"
            fill="var(--accent-crimson-soft)"
            stroke="var(--accent-crimson)"
            strokeWidth="2"
          />
          <rect x="402" y="36" width="184" height="26" rx="2" fill="var(--accent-crimson)" />
          <text
            x="494"
            y="53"
            textAnchor="middle"
            fill="var(--accent-crimson-ink)"
            fontFamily="var(--font-display)"
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="0.8"
          >
            CH. 10–13 · ONE-WAY!
          </text>
          <text x="412" y="82" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
            NO UMBRA RETURN!
          </text>
          <text x="412" y="100" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            • Ch.10: Tin + 2 Quests + 2 Logs
          </text>
          <text x="412" y="118" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            • Ch.12: 3 Tenebrae Datalogs
          </text>
          <text x="412" y="136" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            • Ch.13: Noctis Route + 17 Logs
          </text>
          <text x="412" y="154" fill="var(--accent-crimson-strong)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
            (Play Verse 2 from Menu Later)
          </text>

          {/* Arrow 3 -> 4 */}
          <line
            x1="586"
            y1="97"
            x2="610"
            y2="97"
            stroke="var(--accent-gold)"
            strokeWidth="2"
            markerEnd="url(#xv-arrow-gold)"
          />

          {/* NODE 4: Ch 14 Insomnia */}
          <rect
            x="614"
            y="40"
            width="156"
            height="114"
            rx="3"
            fill="var(--bg-surface)"
            stroke="var(--border-regal)"
            strokeWidth="1.5"
          />
          <rect x="614" y="40" width="156" height="24" rx="2" fill="var(--accent-gold-soft)" />
          <text
            x="692"
            y="56"
            textAnchor="middle"
            fill="var(--accent-gold-strong)"
            fontFamily="var(--font-display)"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.8"
          >
            CH. 14 · INSOMNIA
          </text>
          <text x="624" y="84" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600">
            Final Cutoffs &amp; Citadel
          </text>
          <text x="624" y="104" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            • 2 Diner Logs + 3 Quests
          </text>
          <text x="624" y="122" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            • Courtyard Boss (Normal)
          </text>
          <text x="624" y="140" fill="var(--accent-crimson-strong)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
            • Ulric’s Kukris Spawn!
          </text>

          {showPostgame && (
            <>
              {/* Arrow 4 -> 5 */}
              <line
                x1="770"
                y1="97"
                x2="794"
                y2="97"
                stroke="var(--accent-gold)"
                strokeWidth="2"
                markerEnd="url(#xv-arrow-gold)"
              />

              {/* NODE 5: Ch 15 Postgame */}
              <rect
                x="798"
                y="40"
                width="144"
                height="114"
                rx="3"
                fill="var(--bg-surface)"
                stroke="var(--accent-gold)"
                strokeWidth="1.8"
              />
              <rect x="798" y="40" width="144" height="24" rx="2" fill="var(--accent-gold)" />
              <text
                x="870"
                y="56"
                textAnchor="middle"
                fill="var(--accent-gold-ink)"
                fontFamily="var(--font-display)"
                fontSize="13"
                fontWeight="700"
                letterSpacing="0.8"
              >
                CH. 15 · POSTGAME
              </text>
              <text x="808" y="84" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600">
                Open World Clear Save
              </text>
              <text x="808" y="104" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
                • 8 Menace + Type-F
              </text>
              <text x="808" y="122" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
                • Armiger Unleashed
              </text>
              <text x="808" y="140" fill="var(--accent-gold-strong)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
                • Pitioss Ruins &amp; Omega
              </text>
            </>
          )}

          {/* UMBRA RETURN CURVE (bypassing Ch 10-13) */}
          <path
            d={showPostgame ? 'M846 154 V180 H102 V158' : 'M692 154 V180 H102 V158'}
            fill="none"
            stroke="var(--accent-astral-strong)"
            strokeWidth="2"
            strokeDasharray="6 4"
            markerEnd="url(#xv-arrow-astral)"
          />
          <line
            x1="294"
            y1="180"
            x2="294"
            y2="158"
            stroke="var(--accent-astral-strong)"
            strokeWidth="1.8"
            markerEnd="url(#xv-arrow-astral)"
          />
          {showPostgame && (
            <line
              x1="692"
              y1="180"
              x2="692"
              y2="158"
              stroke="var(--accent-astral-strong)"
              strokeWidth="1.8"
              markerEnd="url(#xv-arrow-astral)"
            />
          )}
          <rect
            x="388"
            y="170"
            width="212"
            height="20"
            rx="2"
            fill="var(--bg-inset)"
            stroke="var(--accent-crimson)"
            strokeWidth="1.2"
          />
          <text
            x="494"
            y="184"
            textAnchor="middle"
            fill="var(--accent-crimson-strong)"
            fontFamily="var(--font-display)"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="0.8"
          >
            UMBRA SKIPS CH. 10–13 (NO RETURN!)
          </text>

          {/* BOTTOM COMPARISON CARDS */}
          {/* Left: Umbra Time Travel */}
          <rect
            x="18"
            y="204"
            width={showPostgame ? '454' : '752'}
            height="108"
            rx="3"
            fill="var(--accent-astral-soft)"
            stroke="var(--accent-astral)"
            strokeWidth="1.5"
          />
          <text
            x="32"
            y="226"
            fill="var(--accent-astral-strong)"
            fontFamily="var(--font-display)"
            fontSize="14"
            fontWeight="700"
            letterSpacing="1"
          >
            {showPostgame
              ? 'UMBRA TIME TRAVEL — SAFE REVISIT (CH. 9 / 14 / 15)'
              : 'UMBRA TIME TRAVEL — SAFE REVISIT (CH. 9+)'}
          </text>
          <text x="32" y="248" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600">
            {showPostgame
              ? 'Revisits Past Lucis, Past Altissia & Present Insomnia anytime.'
              : 'Revisits Past Lucis and Past Altissia from any lodging that lets you Call Umbra.'}
          </text>
          <text x="32" y="268" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="11">
            {showPostgame
              ? '• Preserves 100% of Quests, Hunts, Hunter Rank, Map & Ezma’s Key.'
              : '• Preserves 100% of Quests, Hunts, Hunter Rank, and Map progress.'}
          </text>
          <text x="32" y="288" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="11">
            • Cannot enter Ch. 10–13 or teach Chilled Food Tin (requires present camp).
          </text>

          {/* Right: Chapter Select Warning (Postgame Only) */}
          {showPostgame && (
            <>
              <rect
                x="488"
                y="204"
                width="454"
                height="108"
                rx="3"
                fill="var(--accent-crimson-soft)"
                stroke="var(--accent-crimson)"
                strokeWidth="1.5"
              />
              <text
                x="502"
                y="226"
                fill="var(--accent-crimson-strong)"
                fontFamily="var(--font-display)"
                fontSize="14"
                fontWeight="700"
                letterSpacing="1"
              >
                CHAPTER SELECT — WORLD RESET TRAP (BACK UP 2 SLOTS FIRST!)
              </text>
              <text x="502" y="248" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600">
                KEEPS: Levels, Gear, Royal Arms, Recipes, Fish, Bestiary &amp; Datalogs.
              </text>
              <text x="502" y="268" fill="var(--accent-crimson-strong)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
                RESETS: ALL Quests, 102 Hunts, Hunter Rank (→1), Map &amp; Type-D/F!
              </text>
              <text x="502" y="288" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="11">
                • Never overwrite your primary Ch. 15 save after launching Chapter Select.
              </text>
            </>
          )}
        </g>
      </svg>
    </div>
  );
});
