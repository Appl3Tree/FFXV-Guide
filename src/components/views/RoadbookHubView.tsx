import { useMemo, useState, type ComponentType } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import {
  BESTIARY_PROFILE_COUNT,
  CHAPTER_META,
  CRITICAL_CUTOFF_WATCHLIST,
  DATALOG_TOTAL_COUNT,
  ENEMY_ALMANAC_TOTAL,
  FISH_TOTAL_SUMMARY,
  HUNT_TOTAL_COUNT,
  HUNT_TOTAL_STARS,
  RECIPE_TOTAL_SUMMARY,
  UMBRA_AND_CHAPTER_SELECT_GUIDE,
} from '../../data/chapterMeta';
import { useCompanionState } from '../../hooks/useCompanionState';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import {
  getPlaystyleProgress,
  isStepInPlaystyle,
  PLAYSTYLE_OPTIONS,
} from '../../lib/playstyle';
import { cleanSpoilerText } from '../../lib/spoiler';
import { parseRouteBookmark } from '../../lib/storage';
import type { GuidePlatform } from '../../types/guide';
import { EosHighwayBanner } from '../svg/EosHighwayBanner';
import { RegaliaOdometerGauge } from '../svg/RegaliaOdometerGauge';
import { GameEmblem } from '../ui/GameEmblem';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { PlaystyleSelector } from '../ui/PlaystyleSelector';
import {
  AstralStarIcon,
  CampfireLadleIcon,
  DlcCrownIcon,
  EngineBladeIcon,
  LucianCursorIcon,
  RegaliaCrestIcon,
  RingOfLuciiIcon,
  RoyalArmIcon,
  TipsterHuntIcon,
  type GameIconProps,
} from '../ui/GameIcons';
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
    note: 'Base Platinum (51 Base trophies) is 100% obtainable. On current updates, 10 integrated Comrades trophies are discontinued without rolling back to game update 1.26; Standalone Comrades uses a separate list.',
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
  chapter: number,
  status: 'locked' | 'open-lucis' | 'one-way-corridor' | 'full-postgame',
): { label: string; toneClass: string } | null {
  if (chapter < 9) {
    return status === 'open-lucis'
      ? {
          label: 'Open Lucis',
          toneClass: 'xv-milepost-astral',
        }
      : null;
  }
  switch (status) {
    case 'locked':
      return null;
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
  const { companion } = useCompanionState();
  const [primerTab, setPrimerTab] = useState<PrimerKey>('umbra');

  const spoilerSafe = state.preferences.spoilerSafe;
  const activePlatform = state.preferences.platform;
  const reviewedSet = useMemo(
    () => new Set(state.preferences.reviewedCutoffs),
    [state.preferences.reviewedCutoffs],
  );

  const modeProgress = useMemo(
    () => getPlaystyleProgress(state.checked, activePlatform, companion.playstyle),
    [state.checked, activePlatform, companion.playstyle],
  );
  const summary = modeProgress.base;
  const activeModeMeta = PLAYSTYLE_OPTIONS[companion.playstyle];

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

  const activeChapterNum = activeChapterMeta.chapter;
  const isPostgame = activeChapterNum >= 15;
  const effectivePrimerTab = isPostgame ? primerTab : 'umbra';
  const activePrimer = UMBRA_AND_CHAPTER_SELECT_GUIDE[effectivePrimerTab];
  const visibleCutoffs = CRITICAL_CUTOFF_WATCHLIST.filter(
    (item) => item.chapter <= Math.max(activeChapterNum, 2),
  );
  const showMenaceOverview = isPostgame && companion.playstyle === '100%';

  const umbraBadge = getUmbraStatusLabel(
    activeChapterMeta.chapter,
    activeChapterMeta.umbraStatus,
  );

  const activeChapterTitle = spoilerSafe
    ? cleanSpoilerText(activeChapterMeta.safeTitle, true)
    : activeChapterMeta.realTitle;

  const activeChapterModeSteps = activeChapterMeta.stepIds.filter((id) =>
    isStepInPlaystyle(id, companion.playstyle),
  );
  const activeChapterDone = activeChapterModeSteps.filter((id) =>
    Object.prototype.hasOwnProperty.call(state.checked, id),
  ).length;

  const completionCells: readonly {
    label: string;
    value: string;
    percent: number;
    detail: string;
    icon: ComponentType<GameIconProps>;
    jump: CrossViewJump;
  }[] = [
    {
      label: 'Walkthrough',
      value: `${modeProgress.stepsDone}/${modeProgress.stepsTotal}`,
      percent: modeProgress.stepsPercent,
      detail: `${activeModeMeta.shortLabel} Steps`,
      icon: EngineBladeIcon,
      jump: { view: 'chapters', chapter: activeChapterMeta.chapter },
    },
    {
      label: showMenaceOverview ? 'Royal Arms & Menace' : 'Royal Arms',
      value: showMenaceOverview
        ? `${summary.royalArmsDone}/13 · ${summary.menaceDone}/8`
        : `${modeProgress.armsDone}/${modeProgress.armsTotal}`,
      percent: showMenaceOverview
        ? Math.round(
            ((summary.royalArmsDone + summary.menaceDone) /
              (summary.royalArmsTotal + summary.menaceTotal)) *
              100,
          )
        : Math.round((modeProgress.armsDone / modeProgress.armsTotal) * 100),
      detail: showMenaceOverview
        ? 'Tombs & Sealed Doors'
        : companion.playstyle === 'story' ? '7 Story Tombs' : 'All 13 Tombs',
      icon: RoyalArmIcon,
      jump: { view: 'arms-menace' },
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
      icon: TipsterHuntIcon,
      jump: { view: 'hunts-quests' },
    },
    {
      label: 'Recipes & Fishing',
      value: `${summary.recipesDone}/28 · ${summary.fishDone}/28`,
      percent: summary.recipesFishPercent,
      detail: '115+1 Meals · 104 Fish',
      icon: CampfireLadleIcon,
      jump: { view: 'recipes-fishing' },
    },
    {
      label: 'Missable Datalogs',
      value: `${summary.missableLogsDone}/${summary.missableLogsTotal}`,
      percent: summary.missableLogsPercent,
      detail: `${DATALOG_TOTAL_COUNT} Total (76 for Trophy)`,
      icon: RingOfLuciiIcon,
      jump: { view: 'gear-archives', gearTab: 'datalog' },
    },
    {
      label: 'DLC & Achievements',
      value:
        activePlatform === 'ps4'
          ? `${summary.dlcDone}/4 · ${summary.ps4AchievementsDone}/${summary.ps4AchievementsTotal}`
          : `${summary.dlcDone}/4 · ${summary.achievementsDone}/${summary.achievementsTotal}`,
      percent: summary.achievementsPercent,
      detail: activePlatform === 'ps4' ? 'Incl. PS4 Platinum' : activePlatformMeta.shortLabel,
      icon: DlcCrownIcon,
      jump: { view: 'dlc-trophies' },
    },
  ];

  return (
    <div className="space-y-6">
      {/* OPEN, BORDERLESS CINEMATIC STARRY TWILIGHT TITLE-SCREEN LOCKUP */}
      <GameEmblem
        variant="hero"
        overallPercent={modeProgress.overallPercent}
        overallDone={modeProgress.overallDone}
        overallTotal={modeProgress.overallTotal}
        activeChapter={activeChapterMeta.chapter}
        royalArmsDone={summary.royalArmsDone}
        menaceDone={summary.menaceDone}
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                onNavigate({ view: 'chapters', chapter: activeChapterMeta.chapter })
              }
              className="xv-btn-active xv-touch-target inline-flex items-center gap-2 px-3.5 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em]"
            >
              <LucianCursorIcon className="xv-cmd-cursor h-3 w-3" />
              <span>Open {activeChapterMeta.chapterCode}</span>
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
                className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--accent-gold-strong)]"
              >
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ch. {bookmark.chapter} Bookmark</span>
              </button>
            )}
          </>
        }
      />

      {/* ACTIVE CHAPTER FIELD BRIEFING */}
      <section className="xv-folio xv-crest-rule overflow-hidden">
        <div className="border-b border-[var(--border-hairline)]">
          <EosHighwayBanner chapter={activeChapterMeta.chapter} className="h-20 w-full sm:h-24" />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 sm:px-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="xv-milepost xv-milepost-gold">
                Active Route · {activeChapterMeta.chapterCode}
              </span>
              {umbraBadge && (
                <span className={`xv-milepost ${umbraBadge.toneClass}`}>
                  {umbraBadge.label}
                </span>
              )}
            </div>
            <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent-astral-strong)]">
              {activeChapterDone}/{activeChapterModeSteps.length} {activeModeMeta.shortLabel} steps
            </span>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 flex-1 space-y-1.5">
              <h3 className="font-serif text-lg font-normal uppercase tracking-[0.1em] text-[var(--text-primary)] sm:text-xl">
                {activeChapterTitle}
              </h3>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-astral-strong)]">
                {activeChapterMeta.regions}
              </p>
              <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {cleanSpoilerText(activeChapterMeta.summary, spoilerSafe)}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: 'chapters', chapter: activeChapterMeta.chapter })
                }
                className="xv-regal-cta xv-touch-target inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm"
              >
                <EngineBladeIcon className="h-4 w-4" />
                <span>{activeChapterMeta.chapterCode} Walkthrough</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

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
          <div className="xv-stitch-divider grid grid-cols-2 gap-3 pt-3 text-xs text-[var(--text-secondary)] sm:grid-cols-4">
            <div>
              <span className="block font-sans text-[10px] font-light uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Bestiary Coverage
              </span>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'bestiary' })}
                className="xv-touch-target mt-0.5 inline-flex items-center gap-1.5 font-medium text-[var(--accent-astral-strong)] hover:underline"
              >
                <AstralStarIcon className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {BESTIARY_PROFILE_COUNT} Profiles ({ENEMY_ALMANAC_TOTAL} Almanac)
                </span>
              </button>
            </div>
            <div>
              <span className="block font-sans text-[10px] font-light uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Ignis Recipes
              </span>
              <span className="mt-0.5 block font-medium text-[var(--text-primary)]">
                {RECIPE_TOTAL_SUMMARY}
              </span>
            </div>
            <div>
              <span className="block font-sans text-[10px] font-light uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Noctis Fishing Log
              </span>
              <span className="mt-0.5 block font-medium text-[var(--text-primary)]">
                {FISH_TOTAL_SUMMARY}
              </span>
            </div>
            <div>
              <span className="block font-sans text-[10px] font-light uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Cutoffs Reviewed
              </span>
              <span className="mt-0.5 block font-mono text-sm font-medium tabular-nums text-[var(--accent-gold-strong)]">
                {reviewedSet.size} / {CRITICAL_CUTOFF_WATCHLIST.length} Guarded
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PLAYSTYLE MODE SELECTOR (LOCAL-ONLY COMPANION SETTING) */}
      <section className="xv-folio xv-crest-rule p-4 sm:p-5">
        <PlaystyleSelector showSummary={true} />
      </section>

      {/* EDITION / PLATFORM SELECTOR */}
      <section className="xv-folio xv-folio-astral p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)]">
              <DlcCrownIcon className="h-4 w-4 text-[var(--accent-gold-strong)]" />
              <span>Edition &amp; Platform Target</span>
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Adjusts your 100% completion total for your platform, including the PS4 Platinum and
              Comrades availability.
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
                  className={`xv-touch-target rounded-[2px] border px-3 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    selected
                      ? 'xv-btn-active'
                      : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-astral)]'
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
            <span className="font-semibold text-[var(--text-primary)]">
              {activePlatformMeta.fullLabel}:{' '}
            </span>
            <span className="font-sans font-semibold uppercase tracking-[0.1em] text-[var(--accent-astral-strong)]">
              {activePlatformMeta.ratio}
            </span>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {activePlatformMeta.note}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'dlc-trophies' })}
            className="xv-btn-ghost xv-touch-target mt-2 shrink-0 px-3 py-1.5 text-xs font-medium tracking-wider sm:mt-0"
          >
            View Platform Breakdown →
          </button>
        </div>
      </section>

      {/* 6-CELL COMPLETION OVERVIEW */}
      <section aria-labelledby="hub-completion-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
          <h2
            id="hub-completion-heading"
            className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-strong)]"
          >
            Royal Completion Overview
          </h2>
          <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
            {activeModeMeta.shortLabel}: {modeProgress.overallDone} / {modeProgress.overallTotal}{' '}
            Milestones ({modeProgress.overallPercent}%)
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {completionCells.map((cell, idx) => {
            const Icon = cell.icon;
            return (
              <button
                key={cell.label}
                type="button"
                onClick={() => onNavigate(cell.jump)}
                className={`xv-trim-tile xv-touch-target group flex flex-col justify-between p-4 text-left ${
                  idx % 2 === 1 ? 'xv-folio-astral' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-astral-strong)]" />
                    <div>
                      <span className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-strong)]">
                        {cell.label}
                      </span>
                      <span className="mt-0.5 block font-mono text-base font-medium tabular-nums text-[var(--text-primary)]">
                        {cell.value}
                      </span>
                    </div>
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
                    <span className="inline-flex items-center gap-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-astral-strong)] group-hover:underline">
                      <span>Open</span>
                      <LucianCursorIcon className="h-2.5 w-2.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* CHAPTER 1-15 MILEPOST MATRIX */}
      <section aria-labelledby="hub-matrix-heading" className="xv-folio p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
          <div>
            <h2
              id="hub-matrix-heading"
              className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
            >
              <RegaliaCrestIcon className="h-4 w-4 text-[var(--accent-astral-strong)]" />
              <span>Chapter 1–15 Milepost Matrix</span>
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Red tags mark chapters with missable cutoffs or one-way sections you cannot revisit
              later.
            </p>
          </div>
          <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
            {modeProgress.stepsDone} / {modeProgress.stepsTotal} {activeModeMeta.shortLabel} Steps
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {CHAPTER_META.map((ch) => {
            const modeIds = ch.stepIds.filter((id) => isStepInPlaystyle(id, companion.playstyle));
            const done = modeIds.filter((id) =>
              Object.prototype.hasOwnProperty.call(state.checked, id),
            ).length;
            const isComplete = modeIds.length > 0 && done === modeIds.length;
            const isActive = ch.chapter === activeChapterMeta.chapter;
            const title = spoilerSafe ? cleanSpoilerText(ch.safeTitle, true) : ch.realTitle;
            const trimClass =
              ch.hasCutoff || ch.umbraStatus === 'one-way-corridor'
                ? 'border-l-2 border-l-[var(--trim-crimson)]'
                : isComplete
                  ? 'border-l-2 border-l-[var(--accent-emerald-strong)]'
                  : isActive
                    ? 'border-l-2 border-l-[var(--accent-astral-strong)]'
                    : 'border-l-2 border-l-[var(--border-hairline-strong)]';

            return (
              <button
                key={ch.chapter}
                type="button"
                onClick={() => {
                  setActiveChapter(ch.chapter);
                  onNavigate({ view: 'chapters', chapter: ch.chapter });
                }}
                className={`xv-touch-target flex flex-col justify-between rounded-[2px] border p-3 text-left transition-colors ${trimClass} ${
                  isActive
                    ? 'xv-btn-active'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--accent-astral)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-strong)]">
                      {ch.chapterCode}
                    </span>
                    <div className="flex items-center gap-1">
                      {ch.hasCutoff && (
                        <span
                          title="Contains a critical missable cutoff"
                          className="rounded-[1px] border border-[var(--accent-crimson)] bg-[var(--accent-crimson)] px-1.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-crimson-ink)]"
                        >
                          Cutoff
                        </span>
                      )}
                      {ch.umbraStatus === 'one-way-corridor' && (
                        <span className="rounded-[1px] border border-[var(--accent-crimson)] bg-[var(--bg-inset)] px-1 py-0.5 font-sans text-[10px] font-semibold uppercase text-[var(--accent-crimson-strong)]">
                          1-Way
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs font-medium leading-snug text-[var(--text-primary)]">
                    {title}
                  </p>
                </div>

                <div className="xv-stitch-divider mt-2.5 flex items-center justify-between pt-1.5 text-[11px] font-medium">
                  <span
                    className={`font-mono font-medium tabular-nums ${
                      isComplete
                        ? 'text-[var(--accent-emerald-strong)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {done}/{modeIds.length} steps
                  </span>
                  {isActive && (
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-astral-strong)]">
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
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
          <div>
            <h2
              id="hub-cutoffs-heading"
              className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
            >
              <AlertTriangle
                className="h-4 w-4 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <span>Missable Cutoffs</span>
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Review these warnings as you go. More appear as you move through the story.
            </p>
          </div>
          <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent-gold-strong)]">
            {visibleCutoffs.filter((item) => reviewedSet.has(item.id)).length}/{visibleCutoffs.length} Reviewed
          </span>
        </div>

        <div className="grid gap-2.5 md:grid-cols-2">
          {visibleCutoffs.map((item) => {
            const reviewed = reviewedSet.has(item.id);
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between gap-2.5 rounded-[2px] border border-l-2 p-3.5 ${
                  reviewed
                    ? 'border-[var(--border-hairline)] border-l-[var(--accent-emerald-strong)] bg-[var(--bg-inset)]'
                    : 'border-[var(--accent-crimson)] border-l-[var(--trim-crimson)] bg-[var(--bg-elevated)]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="xv-milepost xv-milepost-gold-soft">
                        Chapter {item.chapter}
                      </span>
                      <RecoveryBadge status={item.recoveryStatus} chapter={activeChapterNum} />
                    </div>
                    <span className="text-[11px] font-semibold text-[var(--accent-crimson-strong)]">
                      {cleanSpoilerText(item.cutoffPoint, spoilerSafe)}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {cleanSpoilerText(item.title, spoilerSafe)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cleanSpoilerText(item.summary, spoilerSafe)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2">
                  <button
                    type="button"
                    aria-pressed={reviewed}
                    onClick={() => toggleReviewedCutoff(item.id)}
                    className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                      reviewed
                        ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                        : 'border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-astral)]'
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
                    className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[var(--accent-astral-strong)]"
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

      {activeChapterNum >= 9 && (
        <section aria-labelledby="hub-primer-heading" className="xv-folio p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="hub-primer-heading"
              className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
            >
              <EngineBladeIcon className="h-4 w-4 text-[var(--accent-gold-strong)]" />
              <span>{isPostgame ? 'Travel & Replay Tips' : 'Umbra Time Travel Guide'}</span>
            </h2>
          </div>

          {isPostgame && (
            <div
              role="tablist"
              aria-label="Travel and replay tips"
              onKeyDown={(e) =>
                handleTabListKeyDown(e, PRIMER_KEYS, effectivePrimerTab, setPrimerTab, 'primer')
              }
              className="flex flex-wrap gap-1.5 border-b border-[var(--border-hairline)] pb-3"
            >
              {PRIMER_KEYS.map((key) => {
                const section = UMBRA_AND_CHAPTER_SELECT_GUIDE[key];
                const selected = effectivePrimerTab === key;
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
                    className={`xv-touch-target rounded-[2px] border px-3 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                      selected
                        ? 'xv-btn-active'
                        : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-astral)]'
                    }`}
                  >
                    {section.label}
                  </button>
                );
              })}
            </div>
          )}

          <div
            id={`primer-panel-${effectivePrimerTab}`}
            role={isPostgame ? 'tabpanel' : undefined}
            aria-labelledby={isPostgame ? `primer-tab-${effectivePrimerTab}` : undefined}
            className="mt-4 space-y-3"
          >
            <h3 className="font-serif text-base font-normal tracking-[0.06em] text-[var(--text-primary)] sm:text-lg">
              {activePrimer.headline}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {cleanSpoilerText(activePrimer.summary, spoilerSafe)}
            </p>
            <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
              {activePrimer.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <LucianCursorIcon className="mt-1 h-3 w-3 shrink-0 text-[var(--accent-astral-strong)]" />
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
      )}
    </div>
  );
}
