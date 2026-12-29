import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Compass,
  Crown,
  Flame,
  ShieldAlert,
  Swords,
} from 'lucide-react';
import {
  BESTIARY_TOTAL_COUNT,
  CHAPTER_META,
  CRITICAL_CUTOFF_WATCHLIST,
  DATALOG_TOTAL_COUNT,
  FISH_TOTAL_SUMMARY,
  HUNT_TOTAL_COUNT,
  HUNT_TOTAL_STARS,
  RECIPE_TOTAL_SUMMARY,
  UMBRA_AND_CHAPTER_SELECT_GUIDE,
} from '../../data/chapterMeta';
import { getProgressSummary } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText } from '../../lib/spoiler';
import { parseRouteBookmark } from '../../lib/storage';
import type { GuidePlatform } from '../../types/guide';
import { EosHighwayBanner } from '../svg/EosHighwayBanner';
import { RegaliaOdometerGauge } from '../svg/RegaliaOdometerGauge';
import { handleTabListKeyDown, type CrossViewJump } from './tabListNav';

interface RoadbookHubViewProps {
  onNavigate: (jump: CrossViewJump) => void;
}

type PrimerKey = 'umbra' | 'chapterSelect' | 'regalia' | 'pitioss';
const PRIMER_KEYS: readonly PrimerKey[] = ['umbra', 'chapterSelect', 'regalia', 'pitioss'];

interface PlatformSummary {
  id: GuidePlatform;
  shortLabel: string;
  fullLabel: string;
  ratio: string;
  note: string;
}

const PLATFORM_OPTIONS: readonly PlatformSummary[] = [
  {
    id: 'steam',
    shortLabel: 'Steam',
    fullLabel: 'Steam (Windows Edition)',
    ratio: '97 / 97 Obtainable',
    note: 'All 97 achievements (50 Base + 47 DLC) remain 100% obtainable—built-in Comrades stays inside the main client and clears offline with AI bots.',
  },
  {
    id: 'win-store',
    shortLabel: 'Windows Store',
    fullLabel: 'Windows Store (PC)',
    ratio: '97 / 97 Obtainable',
    note: 'All 97 achievements (50 Base + 47 DLC) remain 100% obtainable offline with AI companions inside the built-in Comrades mode.',
  },
  {
    id: 'ps4',
    shortLabel: 'PS4 / PS5',
    fullLabel: 'PS4 / PS5 (Royal Edition)',
    ratio: '88 / 98 Current Patch (Platinum Obtainable)',
    note: 'Base Platinum (51 Base trophies) is 100% obtainable. On current patches, 10 integrated Comrades trophies are discontinued without an older v1.26 patch rollback; Standalone Comrades uses a separate list.',
  },
  {
    id: 'xbox',
    shortLabel: 'Xbox',
    fullLabel: 'Xbox One / Series X|S',
    ratio: '87 / 97 Obtainable',
    note: 'Base game + all 4 Story Episodes + Royal Pack (87 achievements) are fully obtainable; 10 integrated Comrades achievements were permanently discontinued after the 2018 standalone split.',
  },
];

function getUmbraStatusLabel(
  status: 'locked' | 'open-lucis' | 'one-way-corridor' | 'full-postgame',
): { label: string; toneClass: string } {
  switch (status) {
    case 'locked':
      return {
        label: 'Early Lucis · Umbra Locked',
        toneClass: 'xv-milepost-neutral',
      };
    case 'open-lucis':
      return {
        label: 'Open Eos · Umbra Safe',
        toneClass: 'xv-milepost-astral',
      };
    case 'one-way-corridor':
      return {
        label: 'ONE-WAY CORRIDOR · NO UMBRA RETURN',
        toneClass: 'xv-milepost-crimson-soft',
      };
    case 'full-postgame':
      return {
        label: 'Postgame Open Eos · Full Umbra Access',
        toneClass: 'xv-milepost-gold-soft',
      };
  }
}

export function RoadbookHubView({ onNavigate }: RoadbookHubViewProps) {
  const { state, setPlatform, toggleReviewedCutoff, setActiveChapter } = useGuideProgress();
  const [primerTab, setPrimerTab] = useState<PrimerKey>('umbra');

  const spoilerSafe = state.preferences.spoilerSafe;
  const activePlatform = state.preferences.platform;
  const reviewedSet = useMemo(
    () => new Set(state.preferences.reviewedCutoffs),
    [state.preferences.reviewedCutoffs],
  );

  const summary = useMemo(
    () => getProgressSummary(state.checked, activePlatform),
    [state.checked, activePlatform],
  );

  const activeChapterMeta = useMemo(
    () =>
      CHAPTER_META.find((c) => c.chapter === state.preferences.activeChapter) ?? CHAPTER_META[0]!,
    [state.preferences.activeChapter],
  );

  const bookmark = useMemo(
    () => parseRouteBookmark(state.preferences.routeBookmark),
    [state.preferences.routeBookmark],
  );

  const activePlatformMeta =
    PLATFORM_OPTIONS.find((p) => p.id === activePlatform) ?? PLATFORM_OPTIONS[0]!;

  const activePrimer = UMBRA_AND_CHAPTER_SELECT_GUIDE[primerTab];
  const umbraBadge = getUmbraStatusLabel(activeChapterMeta.umbraStatus);

  const activeChapterTitle = spoilerSafe
    ? cleanSpoilerText(activeChapterMeta.safeTitle, true)
    : activeChapterMeta.realTitle;

  const activeChapterDone = activeChapterMeta.stepIds.filter((id) =>
    Object.prototype.hasOwnProperty.call(state.checked, id),
  ).length;

  const completionCells = [
    {
      label: 'Walkthrough',
      value: `${summary.chaptersDone}/${summary.chaptersTotal}`,
      percent: summary.chaptersPercent,
      detail: 'Ch. 1–15 Steps',
      jump: { view: 'chapters' as const, chapter: activeChapterMeta.chapter },
    },
    {
      label: 'Royal Arms & Menace',
      value: `${summary.royalArmsDone}/13 · ${summary.menaceDone}/8`,
      percent: Math.round(
        ((summary.royalArmsDone + summary.menaceDone) /
          (summary.royalArmsTotal + summary.menaceTotal)) *
          100,
      ),
      detail: 'Tombs & Sealed Doors',
      jump: { view: 'arms-menace' as const },
    },
    {
      label: 'Hunts & Quests',
      value: `${summary.huntsDone}/24 · ${summary.questsDone}/22`,
      percent: Math.round(
        ((summary.huntsDone + summary.questsDone) /
          (summary.huntsTotal + summary.questsTotal)) *
          100,
      ),
      detail: `${HUNT_TOTAL_COUNT} Hunts (${HUNT_TOTAL_STARS}★)`,
      jump: { view: 'hunts-quests' as const },
    },
    {
      label: 'Recipes & Fishing',
      value: `${summary.recipesDone}/28 · ${summary.fishDone}/28`,
      percent: summary.recipesFishPercent,
      detail: '115+1 Meals · 104 Fish',
      jump: { view: 'recipes-fishing' as const },
    },
    {
      label: 'Missable Datalogs',
      value: `${summary.missableLogsDone}/${summary.missableLogsTotal}`,
      percent: summary.missableLogsPercent,
      detail: `${DATALOG_TOTAL_COUNT} Total (76 for Trophy)`,
      jump: { view: 'gear-archives' as const, gearTab: 'datalog' as const },
    },
    {
      label: 'DLC & Achievements',
      value:
        activePlatform === 'ps4'
          ? `${summary.dlcDone}/4 · ${summary.ps4AchievementsDone}/${summary.ps4AchievementsTotal}`
          : `${summary.dlcDone}/4 · ${summary.achievementsDone}/${summary.achievementsTotal}`,
      percent: summary.achievementsPercent,
      detail: activePlatform === 'ps4' ? 'Incl. PS4 Platinum' : activePlatformMeta.shortLabel,
      jump: { view: 'dlc-trophies' as const },
    },
  ];

  return (
    <div className="space-y-6">
      {/* ACTIVE CHAPTER HERO */}
      <section className="xv-folio xv-crest-rule overflow-hidden">
        <div className="border-b border-[var(--border-subtle)]">
          <EosHighwayBanner chapter={activeChapterMeta.chapter} className="h-24 w-full sm:h-28" />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="xv-milepost xv-milepost-gold">
                Route Milepost · {activeChapterMeta.chapterCode}
              </span>
              <span className={`xv-milepost ${umbraBadge.toneClass}`}>
                {umbraBadge.label}
              </span>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent-gold-strong)]">
              ODO {summary.overallPercent}% ({summary.overallDone}/{summary.overallTotal})
            </span>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 flex-1 space-y-2">
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-2xl">
                {activeChapterTitle}
              </h2>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-astral-strong)]">
                {activeChapterMeta.regions} ·{' '}
                <span className="font-mono">
                  {activeChapterDone}/{activeChapterMeta.stepCount}
                </span>{' '}
                chapter steps complete
              </p>
              <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {cleanSpoilerText(activeChapterMeta.summary, spoilerSafe)}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: 'chapters', chapter: activeChapterMeta.chapter })
                }
                className="xv-regal-cta xv-touch-target inline-flex items-center gap-2 px-5 py-2.5 text-sm"
              >
                <span>Open {activeChapterMeta.chapterCode} Walkthrough</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {bookmark && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      view: 'chapters',
                      chapter: bookmark.chapter,
                      anchorId: bookmark.stepId,
                    })
                  }
                  className="xv-btn-ghost xv-touch-target inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-semibold text-[var(--accent-gold-strong)]"
                >
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  <span>Resume Ch. {bookmark.chapter} Bookmark</span>
                </button>
              )}
            </div>
          </div>

          {/* Full Regalia Dashboard Odometer / Tachometer Cluster */}
          <RegaliaOdometerGauge
            variant="tachometer"
            percent={summary.overallPercent}
            label={`Overall Final Fantasy XV journal completion ${summary.overallPercent}%`}
            readout={`${summary.overallPercent}%`}
          />

          {activeChapterMeta.cutoffWarning && (
            <div className="callout-crimson flex items-start gap-2.5 p-3.5 text-sm">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <p className="font-medium text-[var(--text-primary)]">
                {cleanSpoilerText(activeChapterMeta.cutoffWarning, spoilerSafe)}
              </p>
            </div>
          )}

          {/* Quick Reference Telemetry */}
          <div className="xv-stitch-divider grid grid-cols-2 gap-2 pt-3 text-xs text-[var(--text-secondary)] sm:grid-cols-4">
            <div>
              <span className="block font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Bestiary Coverage
              </span>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'bestiary' })}
                className="xv-touch-target inline-flex items-center gap-1 font-semibold text-[var(--accent-astral-strong)] hover:underline"
              >
                <span>{BESTIARY_TOTAL_COUNT} Detailed Profiles (209 Almanac)</span>
              </button>
            </div>
            <div>
              <span className="block font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Ignis Recipes
              </span>
              <span className="font-medium text-[var(--text-primary)]">
                {RECIPE_TOTAL_SUMMARY}
              </span>
            </div>
            <div>
              <span className="block font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Noctis Fishing Log
              </span>
              <span className="font-medium text-[var(--text-primary)]">{FISH_TOTAL_SUMMARY}</span>
            </div>
            <div>
              <span className="block font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Cutoffs Reviewed
              </span>
              <span className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-gold-strong)]">
                {reviewedSet.size} / {CRITICAL_CUTOFF_WATCHLIST.length} Guarded
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* EDITION / PLATFORM SELECTOR */}
      <section className="xv-folio xv-folio-astral p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)]">
              <Crown className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
              <span>Edition &amp; Platform Target</span>
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Tailors your 100% obtainable denominator for PS4 Platinum and the 2018 Comrades
              platform split.
            </p>
          </div>
          <div
            role="group"
            aria-label="Choose your game platform"
            className="flex flex-wrap gap-1.5"
          >
            {PLATFORM_OPTIONS.map((opt) => {
              const selected = activePlatform === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPlatform(opt.id)}
                  className={`xv-touch-target rounded-[3px] border px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
                    selected
                      ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                      : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="callout-astral mt-3 flex flex-col gap-1 p-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <div>
            <span className="font-bold text-[var(--text-primary)]">
              {activePlatformMeta.fullLabel}:{' '}
            </span>
            <span className="font-hud font-bold uppercase tracking-wider text-[var(--accent-astral-strong)]">
              {activePlatformMeta.ratio}
            </span>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {activePlatformMeta.note}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'dlc-trophies' })}
            className="xv-btn-ghost xv-touch-target mt-2 shrink-0 px-3 py-1.5 text-xs font-semibold sm:mt-0"
          >
            View Split Matrix →
          </button>
        </div>
      </section>

      {/* 6-CELL COMPLETION BAR */}
      <section aria-labelledby="hub-completion-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="hub-completion-heading"
            className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)]"
          >
            Royal Completion Ledger
          </h2>
          <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)]">
            {summary.overallDone} / {summary.overallTotal} Tracked Milestones
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {completionCells.map((cell, idx) => (
            <button
              key={cell.label}
              type="button"
              onClick={() => onNavigate(cell.jump)}
              className={`xv-trim-tile xv-touch-target group flex flex-col justify-between p-4 text-left ${
                idx % 2 === 1 ? 'xv-folio-astral' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="block font-display text-xs font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                    {cell.label}
                  </span>
                  <span className="mt-0.5 block font-mono text-base font-semibold tabular-nums text-[var(--text-primary)]">
                    {cell.value}
                  </span>
                </div>
                <span className="xv-milepost xv-milepost-neutral font-mono">
                  {cell.percent}%
                </span>
              </div>

              <div className="mt-3 space-y-1.5">
                <RegaliaOdometerGauge
                  variant="standard"
                  tone={idx % 2 === 1 ? 'astral' : 'gold'}
                  percent={cell.percent}
                  label={`${cell.label} progress ${cell.percent}%`}
                />
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>{cell.detail}</span>
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[var(--accent-astral-strong)] group-hover:underline">
                    Open →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* CHAPTER 1-15 MILEPOST MATRIX */}
      <section aria-labelledby="hub-matrix-heading" className="xv-folio p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="hub-matrix-heading"
              className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)]"
            >
              <Compass className="h-4 w-4 text-[var(--accent-astral-strong)]" aria-hidden="true" />
              <span>Chapter 1–15 Milepost Matrix</span>
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Crimson badges mark hard missable cutoffs or one-way chapters with no Umbra return.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)]">
            {summary.chaptersDone} / {summary.chaptersTotal} Steps Done
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {CHAPTER_META.map((ch) => {
            const done = ch.stepIds.filter((id) =>
              Object.prototype.hasOwnProperty.call(state.checked, id),
            ).length;
            const isComplete = done === ch.stepCount;
            const isActive = ch.chapter === activeChapterMeta.chapter;
            const title = spoilerSafe ? cleanSpoilerText(ch.safeTitle, true) : ch.realTitle;
            const trimClass =
              ch.hasCutoff || ch.umbraStatus === 'one-way-corridor'
                ? 'border-l-[var(--trim-crimson)]'
                : isComplete
                  ? 'border-l-[var(--accent-emerald-strong)]'
                  : isActive
                    ? 'border-l-[var(--trim-gold)]'
                    : 'border-l-[var(--accent-astral)]';

            return (
              <button
                key={ch.chapter}
                type="button"
                onClick={() => {
                  setActiveChapter(ch.chapter);
                  onNavigate({ view: 'chapters', chapter: ch.chapter });
                }}
                className={`xv-touch-target flex flex-col justify-between rounded-[3px] border border-l-4 p-3 text-left transition-colors ${trimClass} ${
                  isActive
                    ? 'border-[var(--trim-gold)] bg-[var(--accent-gold-soft)]'
                    : 'border-[var(--border-control)] bg-[var(--bg-elevated)] hover:border-[var(--trim-gold)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                      {ch.chapterCode}
                    </span>
                    <div className="flex items-center gap-1">
                      {ch.hasCutoff && (
                        <span
                          title="Contains a critical missable cutoff"
                          className="rounded-[2px] border border-[var(--accent-crimson)] bg-[var(--accent-crimson)] px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-[var(--accent-crimson-ink)]"
                        >
                          Cutoff
                        </span>
                      )}
                      {ch.umbraStatus === 'one-way-corridor' && (
                        <span className="rounded-[2px] border border-[var(--accent-crimson)] bg-[var(--bg-inset)] px-1 py-0.5 font-display text-[10px] font-bold uppercase text-[var(--accent-crimson-strong)]">
                          1-Way
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs font-semibold leading-snug text-[var(--text-primary)]">
                    {title}
                  </p>
                </div>

                <div className="xv-stitch-divider mt-2.5 flex items-center justify-between pt-1.5 text-[11px] font-medium">
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      isComplete
                        ? 'text-[var(--accent-emerald-strong)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {done}/{ch.stepCount} steps
                  </span>
                  {isActive && (
                    <span className="font-display font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                      Active
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* CRITICAL CUTOFFS & CHAPTER SELECT WATCHLIST */}
      <section
        aria-labelledby="hub-cutoffs-heading"
        className="xv-folio xv-folio-crimson p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="hub-cutoffs-heading"
              className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)]"
            >
              <AlertTriangle
                className="h-4 w-4 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <span>Critical Cutoffs &amp; Chapter Select Watchlist</span>
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Review and mark each irreversible gate as you clear it so nothing slips through.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent-gold-strong)]">
            {reviewedSet.size}/{CRITICAL_CUTOFF_WATCHLIST.length} Reviewed
          </span>
        </div>

        <div className="grid gap-2.5 md:grid-cols-2">
          {CRITICAL_CUTOFF_WATCHLIST.map((item) => {
            const reviewed = reviewedSet.has(item.id);
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between gap-2.5 rounded-[3px] border border-l-4 p-3.5 ${
                  reviewed
                    ? 'border-[var(--border-subtle)] border-l-[var(--accent-emerald-strong)] bg-[var(--bg-inset)]'
                    : 'border-[var(--accent-crimson)] border-l-[var(--trim-crimson)] bg-[var(--bg-elevated)]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="xv-milepost xv-milepost-gold-soft">
                      Chapter {item.chapter}
                    </span>
                    <span className="text-[11px] font-semibold text-[var(--accent-crimson-strong)]">
                      {cleanSpoilerText(item.cutoffPoint, spoilerSafe)}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                    {cleanSpoilerText(item.title, spoilerSafe)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cleanSpoilerText(item.summary, spoilerSafe)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2">
                  <button
                    type="button"
                    aria-pressed={reviewed}
                    onClick={() => toggleReviewedCutoff(item.id)}
                    className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      reviewed
                        ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                        : 'border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{reviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveChapter(item.chapter);
                      onNavigate({ view: 'chapters', chapter: item.chapter });
                    }}
                    className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[var(--accent-astral-strong)]"
                  >
                    <span>Jump to Ch. {item.chapter}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* WAI-ARIA TABBED ESSENTIAL MECHANICS PRIMER */}
      <section aria-labelledby="hub-primer-heading" className="xv-folio p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="hub-primer-heading"
            className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)]"
          >
            <Swords className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
            <span>Essential Royal / Windows Edition Systems Primer</span>
          </h2>
          <span className="text-xs text-[var(--text-muted)]">
            Umbra · Chapter Select · Regalia · Pitioss
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Essential Final Fantasy XV systems"
          onKeyDown={(e) =>
            handleTabListKeyDown(e, PRIMER_KEYS, primerTab, setPrimerTab, 'primer')
          }
          className="flex flex-wrap gap-1.5 border-b border-[var(--border-subtle)] pb-3"
        >
          {PRIMER_KEYS.map((key) => {
            const section = UMBRA_AND_CHAPTER_SELECT_GUIDE[key];
            const selected = primerTab === key;
            return (
              <button
                key={key}
                id={`primer-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`primer-panel-${key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setPrimerTab(key)}
                className={`xv-touch-target rounded-[3px] border px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
                  selected
                    ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                    : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {section.label}
              </button>
            );
          })}
        </div>

        <div
          id={`primer-panel-${primerTab}`}
          role="tabpanel"
          aria-labelledby={`primer-tab-${primerTab}`}
          className="mt-4 space-y-3"
        >
          <h3 className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
            {activePrimer.headline}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {cleanSpoilerText(activePrimer.summary, spoilerSafe)}
          </p>
          <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
            {activePrimer.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Flame
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold-strong)]"
                  aria-hidden="true"
                />
                <span>{cleanSpoilerText(bullet, spoilerSafe)}</span>
              </li>
            ))}
          </ul>
          {activePrimer.warning && (
            <div className="callout-crimson flex items-start gap-2.5 p-3.5 text-sm">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <p className="font-medium text-[var(--text-primary)]">
                {cleanSpoilerText(activePrimer.warning, spoilerSafe)}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
