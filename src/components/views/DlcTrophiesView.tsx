import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  EyeOff,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { DlcCrownIcon, RoyalArmIcon } from '../ui/GameIcons';
import {
  DLC_EPISODES,
  FFXV_ACHIEVEMENTS,
  PLATFORM_COMRADES_MATRIX,
} from '../../data/dlcAndAchievements';
import { getProgressSummary } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollAndFocusElement } from '../../lib/spoiler';
import type { AchievementEntry, GuidePlatform } from '../../types/guide';
import { RegaliaOdometerGauge } from '../svg/RegaliaOdometerGauge';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { XvCheckbox } from '../ui/XvCheckbox';

interface DlcTrophiesViewProps {
  pendingAnchorId: string | null;
  onClearAnchor: () => void;
}

const PACK_FILTERS: readonly ('All' | AchievementEntry['pack'])[] = [
  'All',
  'Base Game',
  'Royal Pack',
  'Episode Gladiolus',
  'Episode Prompto',
  'Episode Ignis',
  'Episode Ardyn',
  'July 2017 Update',
  'Comrades (Platform Split)',
];

// Precompute lowercase haystacks once at module load
const ACHIEVEMENT_SEARCH_ROWS = FFXV_ACHIEVEMENTS.map((ach) => ({
  ach,
  safeHaystack: cleanSpoilerText(
    `${ach.name} ${ach.pack} ${ach.conditionSafe} ${ach.guideTip}`,
    true,
  ).toLowerCase(),
  fullHaystack:
    `${ach.name} ${ach.pack} ${ach.conditionSafe} ${ach.conditionReal ?? ''} ${ach.guideTip}`.toLowerCase(),
}));

export function DlcTrophiesView({ pendingAnchorId, onClearAnchor }: DlcTrophiesViewProps) {
  const { state, isChecked, toggleChecked, setPlatform, setHideCompleted } = useGuideProgress();
  const [packFilter, setPackFilter] = useState<'All' | AchievementEntry['pack']>('All');
  const [query, setQuery] = useState('');
  const [openDlcGuides, setOpenDlcGuides] = useState<Record<string, boolean>>({});

  const spoilerSafe = state.preferences.spoilerSafe;
  const activePlatform = state.preferences.platform;
  const hideCompleted = state.preferences.hideCompleted;

  useEffect(() => {
    if (!pendingAnchorId) return;
    setPackFilter('All');
    setQuery('');
    if (hideCompleted && isChecked(pendingAnchorId)) {
      setHideCompleted(false);
    }
    const timer = window.setTimeout(() => {
      scrollAndFocusElement(pendingAnchorId);
      onClearAnchor();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pendingAnchorId, hideCompleted, isChecked, setHideCompleted, onClearAnchor]);

  const summary = useMemo(
    () => getProgressSummary(state.checked, activePlatform),
    [state.checked, activePlatform],
  );

  const trimmedQuery = query.trim().toLowerCase();

  const filteredAchievements = useMemo(() => {
    return ACHIEVEMENT_SEARCH_ROWS.filter(({ ach, safeHaystack, fullHaystack }) => {
      if (packFilter !== 'All' && ach.pack !== packFilter) return false;
      if (hideCompleted && isChecked(ach.id)) return false;
      if (trimmedQuery) {
        const hay = spoilerSafe ? safeHaystack : fullHaystack;
        if (!hay.includes(trimmedQuery)) return false;
      }
      return true;
    }).map((r) => r.ach);
  }, [packFilter, hideCompleted, isChecked, trimmedQuery, spoilerSafe]);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <section className="xv-folio xv-crest-rule space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-serif text-lg font-normal uppercase tracking-[0.12em] text-[var(--text-primary)] sm:text-xl">
              <DlcCrownIcon className="h-5 w-5 shrink-0 text-[var(--accent-gold-strong)]" />
              <span>Story DLC Episodes (4) &amp; Platform Achievements / Trophies</span>
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              Spoiler-safe play order for Gladiolus, Prompto, Ignis (+ Verse 2), and Ardyn, plus the
              exact PC vs. Console Comrades achievement split.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="dlc-platform-select"
              className="font-hud text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]"
            >
              Platform:
            </label>
            <select
              id="dlc-platform-select"
              value={activePlatform}
              onChange={(e) => setPlatform(e.target.value as GuidePlatform)}
              className="xv-control xv-touch-target px-3 py-1.5 text-xs font-semibold sm:text-sm"
            >
              <option value="steam">Steam (Windows Edition)</option>
              <option value="win-store">Windows Store (PC)</option>
              <option value="ps4">PS4 / PS5 (Royal Edition)</option>
              <option value="xbox">Xbox One / Series X|S</option>
            </select>
          </div>
        </div>

        {/* Platform Split Summary Strip */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="xv-milepost xv-milepost-gold-soft font-mono">
            DLC Episodes: {summary.dlcDone}/{summary.dlcTotal}
          </span>
          <span className="xv-milepost xv-milepost-astral font-mono">
            {activePlatform === 'ps4'
              ? `PS4 Obtainable: ${summary.ps4AchievementsDone}/${summary.ps4AchievementsTotal} (Incl. Platinum)`
              : `Obtainable: ${summary.achievementsDone}/${summary.achievementsTotal}`}
          </span>
          {(activePlatform === 'xbox' || activePlatform === 'ps4') && (
            <span className="xv-milepost xv-milepost-crimson-soft">
              10 Integrated Comrades Discontinued on Console
            </span>
          )}
        </div>

        <RegaliaOdometerGauge
          variant="tachometer"
          tone="astral"
          percent={summary.achievementsPercent}
          label={`Achievements and trophies completion ${summary.achievementsPercent}%`}
          readout={`${summary.achievementsPercent}%`}
        />
      </section>

      {/* ALL 4 STORY DLC EPISODES */}
      <section aria-labelledby="dlc-episodes-heading" className="space-y-3">
        <h3
          id="dlc-episodes-heading"
          className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)] sm:text-base"
        >
          <RoyalArmIcon className="h-4 w-4 text-[var(--accent-gold-strong)]" />
          <span>Story DLC Episodes — Safe Play Order &amp; 100% Checklists</span>
        </h3>

        <div className="grid gap-4 lg:grid-cols-2">
          {DLC_EPISODES.map((dlc) => (
            <article
              key={dlc.id}
              id={dlc.id}
              className="xv-folio flex flex-col justify-between space-y-3 p-4 sm:p-5"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-[2px] border px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider ${
                        dlc.bundledInRoyal
                          ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                          : 'border-[var(--border-regal)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-strong)]'
                      }`}
                    >
                      {dlc.bundledInRoyal
                        ? 'Included in Royal / Windows'
                        : 'Sold Separately (Not Bundled)'}
                    </span>
                    <span
                      className={`rounded-[2px] border px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider ${
                        dlc.spoilerRisk === 'Low (Ch. 8+)'
                          ? 'border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] text-[var(--accent-astral-strong)]'
                          : 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson-strong)]'
                      }`}
                    >
                      Spoiler Risk: {dlc.spoilerRisk}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent-gold-strong)]">
                    {dlc.trophyCount} Trophies
                  </span>
                </div>

                <XvCheckbox
                  checked={isChecked(dlc.id)}
                  onChange={() => toggleChecked(dlc.id)}
                  label={dlc.title}
                  sublabel={`Safe Play Point: ${cleanSpoilerText(dlc.safePlayPoint, spoilerSafe)}`}
                />

                <p className="text-xs text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Main-Game Carryover: </strong>
                  {cleanSpoilerText(dlc.mainRewards, spoilerSafe)}
                </p>

                <div className="callout-crimson flex items-start gap-2 p-2.5 text-xs">
                  <AlertTriangle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-[var(--text-primary)]">
                    {cleanSpoilerText(dlc.missableOrRankNote, spoilerSafe)}
                  </span>
                </div>

                <ul className="space-y-1 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {dlc.checklistSummary.map((line, i) => (
                    <li key={i}>• {cleanSpoilerText(line, spoilerSafe)}</li>
                  ))}
                </ul>

                {dlc.walkthroughSections && dlc.walkthroughSections.length > 0 && (
                  <div className="space-y-2 pt-1">
                    {dlc.walkthroughSections.map((sec, sIdx) => {
                      const guideKey = `${dlc.id}::${sIdx}`;
                      const isOpen = Boolean(openDlcGuides[guideKey]);
                      return (
                        <div
                          key={sIdx}
                          className="rounded-[3px] border border-[var(--border-control)] bg-[var(--bg-elevated)]"
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setOpenDlcGuides((prev) => ({
                                ...prev,
                                [guideKey]: !prev[guideKey],
                              }))
                            }
                            className="xv-touch-target flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-[var(--accent-gold-strong)] hover:bg-[var(--bg-inset)]"
                          >
                            <span>{cleanSpoilerText(sec.title, spoilerSafe)}</span>
                            {isOpen ? (
                              <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            )}
                          </button>
                          {isOpen && (
                            <ul className="space-y-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                              {sec.items.map((item, iIdx) => (
                                <li key={iIdx}>• {cleanSpoilerText(item, spoilerSafe)}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPLICIT COMRADES PLATFORM SPLIT MATRIX */}
      <section aria-labelledby="platform-split-heading" className="xv-folio space-y-3 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <ShieldAlert
            className="h-5 w-5 shrink-0 text-[var(--accent-crimson-strong)]"
            aria-hidden="true"
          />
          <h3
            id="platform-split-heading"
            className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg"
          >
            Comrades &amp; Platform Achievement Split Matrix
          </h3>
        </div>
        <p className="text-xs text-[var(--text-secondary)] sm:text-sm">
          In December 2018, Multiplayer Expansion: Comrades was split into a standalone app on PS4
          and Xbox One, permanently discontinuing 10 integrated Comrades achievements on console
          while Steam &amp; Windows Store retained offline AI Comrades inside the main game.
        </p>

        <div
          tabIndex={0}
          role="region"
          aria-label="Platform and Comrades Achievement Split Matrix"
          className="overflow-x-auto rounded-[3px] border border-[var(--border-subtle)]"
        >
          <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-[var(--bg-elevated)] font-hud uppercase tracking-wider text-[var(--accent-gold-strong)]">
              <tr>
                <th className="border-b border-[var(--border-subtle)] px-3 py-2">Platform</th>
                <th className="border-b border-[var(--border-subtle)] px-3 py-2">Total Listed</th>
                <th className="border-b border-[var(--border-subtle)] px-3 py-2">Obtainable Now</th>
                <th className="border-b border-[var(--border-subtle)] px-3 py-2">Discontinued</th>
                <th className="border-b border-[var(--border-subtle)] px-3 py-2">
                  Comrades &amp; Platinum Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {PLATFORM_COMRADES_MATRIX.map((row) => {
                const isSelected = row.platform === activePlatform;
                return (
                  <tr
                    key={row.platform}
                    className={isSelected ? 'bg-[var(--accent-astral-soft)]' : ''}
                  >
                    <td className="px-3 py-2.5 font-semibold text-[var(--text-primary)]">
                      {row.label}
                      {isSelected && (
                        <span className="ml-1.5 rounded-[2px] bg-[var(--accent-astral)] px-1.5 py-0.5 font-hud text-[10px] font-bold uppercase text-[var(--accent-astral-ink)]">
                          Active
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 font-mono font-semibold tabular-nums text-[var(--text-secondary)]">
                      {row.totalDisplayed} ({row.baseCount}+{row.dlcCount})
                    </td>
                    <td className="px-3 py-2.5 font-mono font-semibold tabular-nums text-[var(--accent-emerald-strong)]">
                      {row.obtainableNow} / {row.totalDisplayed}
                    </td>
                    <td
                      className={`px-3 py-2.5 font-mono font-semibold tabular-nums ${
                        row.discontinuedCount > 0
                          ? 'text-[var(--accent-crimson-strong)]'
                          : 'text-[var(--accent-emerald-strong)]'
                      }`}
                    >
                      {row.discontinuedCount}
                    </td>
                    <td className="px-3 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {row.comradesNote}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ACHIEVEMENTS / TROPHIES CHECKLIST (65 ENTRIES) */}
      <section aria-labelledby="achievements-heading" className="space-y-3">
        <div className="xv-folio flex flex-col gap-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              id="achievements-heading"
              className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)] sm:text-base"
            >
              <DlcCrownIcon className="h-4 w-4 text-[var(--accent-gold-strong)]" />
              <span>Achievements &amp; Trophies Checklist ({filteredAchievements.length})</span>
            </h3>
            <button
              type="button"
              aria-pressed={hideCompleted}
              onClick={() => setHideCompleted(!hideCompleted)}
              className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-xs font-semibold ${
                hideCompleted
                  ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                  : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
              }`}
            >
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hide Completed</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[210px] flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                maxLength={100}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search trophy name, A+ rank, Pursuit of Knowledge, Comrades…"
                aria-label="Search achievements and trophies"
                className="xv-control w-full py-2 pl-9 pr-3 text-sm"
              />
            </div>
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <div role="group" aria-label="Filter achievements by pack" className="flex flex-wrap gap-1.5">
            {PACK_FILTERS.map((pack) => (
              <button
                key={pack}
                type="button"
                aria-pressed={packFilter === pack}
                onClick={() => setPackFilter(pack)}
                className={`xv-touch-target rounded-[3px] border px-2.5 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors ${
                  packFilter === pack
                    ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                    : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {pack}
              </button>
            ))}
          </div>
        </div>

        {filteredAchievements.length === 0 ? (
          <div className="xv-folio p-5 text-center text-sm text-[var(--text-secondary)]">
            No achievements match your current filter.
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filteredAchievements.map((ach) => {
              const condition = spoilerSafe
                ? cleanSpoilerText(ach.conditionSafe, true)
                : ach.conditionReal ?? ach.conditionSafe;

              return (
                <article
                  key={ach.id}
                  id={ach.id}
                  className={`xv-folio p-4 ${
                    ach.consoleDiscontinued || ach.missable
                      ? 'xv-folio-crimson'
                      : ach.ps4Only
                        ? 'xv-folio-astral'
                        : ''
                  }`}
                >
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="xv-milepost xv-milepost-gold-soft">
                      {ach.pack}
                    </span>
                    {ach.ps4Only && (
                      <span className="xv-milepost xv-milepost-astral">
                        PS4 / PS5 Platinum Only
                      </span>
                    )}
                    {ach.consoleDiscontinued && (
                      <span className="xv-milepost xv-milepost-crimson-soft">
                        {activePlatform === 'steam' || activePlatform === 'win-store'
                          ? 'PC Offline AI Obtainable'
                          : 'Console Discontinued'}
                      </span>
                    )}
                    {ach.missable && (
                      <span className="xv-milepost xv-milepost-crimson">
                        Missable
                      </span>
                    )}
                  </div>

                  <XvCheckbox
                    checked={isChecked(ach.id)}
                    onChange={() => toggleChecked(ach.id)}
                    label={ach.name}
                    sublabel={condition}
                  />

                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Tip: </strong>
                    {cleanSpoilerText(ach.guideTip, spoilerSafe)}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <ScratchpadBox
        noteKey="dlc-trophies-notes"
        label="DLC Episodes & Achievement Notes"
        placeholder="Track Score Attack personal bests, A+ Episode Ardyn attempts, or remaining trophies…"
      />
    </div>
  );
}

export default DlcTrophiesView;
