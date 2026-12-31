import {
  ALL_CHAPTER_STEP_IDS,
  ALL_MISSABLE_LOG_IDS,
  getProgressSummary,
  type ProgressPlatform,
  type ProgressSummary,
} from '../data/progressIds';
import { isPickupId } from './companionStorage';
import type {
  ChapterStep,
  ChapterWalkthroughEntry,
  CutoffCheck,
  CutoffGate,
  PlaystyleMode,
  RecoveryStatus,
} from '../types/guide';

export interface PlaystyleOptionMeta {
  id: PlaystyleMode;
  label: string;
  shortLabel: string;
  badge: string;
  summary: string;
}

export const PLAYSTYLE_OPTIONS: Readonly<Record<PlaystyleMode, PlaystyleOptionMeta>> = {
  story: {
    id: 'story',
    label: 'Story / Casual · Zero Missables',
    shortLabel: 'Story / Casual',
    badge: 'Zero Missables',
    summary:
      'Main Chapters 1–14, every missable and Point of No Return cutoff, and the Ch. 15 dual-save guard. Skips optional dungeons and postgame grinds.',
  },
  platinum: {
    id: 'platinum',
    label: 'Platinum / Trophies',
    shortLabel: 'Platinum',
    badge: 'Trophies',
    summary:
      'Full story plus every obtainable Base Platinum, Royal Pack, and Story DLC trophy (all 13 Royal Arms, endgame bosses, and 76 of 94 Datalogs). Skips optional postgame dungeons, legendary weapon hunts, and the full 102-hunt climb.',
  },
  '100%': {
    id: '100%',
    label: 'True 100%',
    shortLabel: 'True 100%',
    badge: 'Perfect Eos',
    summary:
      'The complete guide: all 64 steps and every optional detour, including postgame dungeons, all 102 hunts, recipes, fishing, Datalogs, Bestiary, and DLC. This checklist tracks guide milestones, not your in-game save percentage.',
  },
};

// Optional non-missable side/postgame detours excluded from Story/Casual mode.
// Permanent missables and Points of No Return are NEVER excluded.
const STORY_OPTIONAL_STEP_IDS: Record<string, true> = {
  'ch06-03': true,
  'ch07-02': true,
  'ch08-02': true,
  'ch09-02': true,
  'ch15-02': true,
  'ch15-03': true,
  'ch15-04': true,
  'ch15-05': true,
  'ch15-06': true,
  'ch15-07': true,
};

// Pure 100% completion steps not required for Platinum / all obtainable achievements.
const PLATINUM_OPTIONAL_STEP_IDS: Record<string, true> = {
  'ch15-04': true,
  'ch15-05': true,
};

const STORY_MANDATORY_ROYAL_ARM_IDS: readonly string[] = [
  'arm-01',
  'arm-02',
  'arm-04',
  'arm-05',
  'arm-11',
  'arm-12',
  'arm-13',
];

const STORY_MISSABLE_QUEST_IDS: readonly string[] = ['sq-13', 'sq-14', 'sq-15', 'sq-16'];
const STORY_MISSABLE_RECIPE_IDS: readonly string[] = ['rec-08', 'rec-09'];
const STORY_ACHIEVEMENT_IDS: readonly string[] = ['ach-xv-02', 'ach-xv-03', 'ach-xv-26'];

const STORY_STEP_IDS: readonly string[] = ALL_CHAPTER_STEP_IDS.filter(
  (id) => !Object.prototype.hasOwnProperty.call(STORY_OPTIONAL_STEP_IDS, id),
);

const PLATINUM_STEP_IDS: readonly string[] = ALL_CHAPTER_STEP_IDS.filter(
  (id) => !Object.prototype.hasOwnProperty.call(PLATINUM_OPTIONAL_STEP_IDS, id),
);

export function isStepInPlaystyle(stepId: string, playstyle: PlaystyleMode): boolean {
  if (playstyle === '100%') return true;
  if (playstyle === 'platinum') {
    return !Object.prototype.hasOwnProperty.call(PLATINUM_OPTIONAL_STEP_IDS, stepId);
  }
  return !Object.prototype.hasOwnProperty.call(STORY_OPTIONAL_STEP_IDS, stepId);
}

/**
 * Permanent missables and Point-of-No-Return cutoffs must NEVER be hidden in Story / Casual mode.
 */
export function isStepRequiredOrGuarded(step: ChapterStep, playstyle: PlaystyleMode): boolean {
  if (isStepInPlaystyle(step.id, playstyle)) return true;
  if (step.recoveryStatus === 'permanent') return true;
  if (step.kind === 'cutoff' || step.missable) return true;
  return false;
}

export function isLockoutStatus(status: RecoveryStatus): boolean {
  return status !== 'umbra';
}

export function isTierIncludedInPlaystyle(
  minPlaystyle: PlaystyleMode | undefined,
  recoveryStatus: RecoveryStatus,
  playstyle: PlaystyleMode,
): boolean {
  if (isLockoutStatus(recoveryStatus)) return true;
  if (playstyle === '100%') return true;
  const tier = minPlaystyle ?? 'story';
  if (playstyle === 'platinum') {
    return tier === 'story' || tier === 'platinum';
  }
  return tier === 'story';
}

export function isCompanionOrTrackableChecked(
  id: string,
  checked: Record<string, true>,
  checkedPickups: Readonly<Record<string, true>>,
): boolean {
  return (isPickupId(id) ? checkedPickups : checked)[id] === true;
}

export interface PlaystyleProgressSummary {
  playstyle: PlaystyleMode;
  base: ProgressSummary;
  stepsDone: number;
  stepsTotal: number;
  stepsPercent: number;
  armsDone: number;
  armsTotal: number;
  missableLogsDone: number;
  missableLogsTotal: number;
  overallDone: number;
  overallTotal: number;
  overallPercent: number;
}

function countChecked(ids: readonly string[], checked: Record<string, true>): number {
  let count = 0;
  for (const id of ids) {
    if (Object.prototype.hasOwnProperty.call(checked, id)) count += 1;
  }
  return count;
}

function toPercent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((done / total) * 100);
}

export function getPlaystyleProgress(
  checked: Record<string, true>,
  platform: ProgressPlatform,
  playstyle: PlaystyleMode,
): PlaystyleProgressSummary {
  const base = getProgressSummary(checked, platform);

  if (playstyle === '100%') {
    return {
      playstyle,
      base,
      stepsDone: base.chaptersDone,
      stepsTotal: base.chaptersTotal,
      stepsPercent: base.chaptersPercent,
      armsDone: base.royalArmsDone,
      armsTotal: base.royalArmsTotal,
      missableLogsDone: base.missableLogsDone,
      missableLogsTotal: base.missableLogsTotal,
      overallDone: base.overallDone,
      overallTotal: base.overallTotal,
      overallPercent: base.overallPercent,
    };
  }

  if (playstyle === 'story') {
    const stepsDone = countChecked(STORY_STEP_IDS, checked);
    const stepsTotal = STORY_STEP_IDS.length;
    const armsDone = countChecked(STORY_MANDATORY_ROYAL_ARM_IDS, checked);
    const armsTotal = STORY_MANDATORY_ROYAL_ARM_IDS.length;
    const missableLogsDone = countChecked(ALL_MISSABLE_LOG_IDS, checked);
    const missableLogsTotal = ALL_MISSABLE_LOG_IDS.length;
    const questsDone = countChecked(STORY_MISSABLE_QUEST_IDS, checked);
    const recipesDone = countChecked(STORY_MISSABLE_RECIPE_IDS, checked);
    const achsDone = countChecked(STORY_ACHIEVEMENT_IDS, checked);

    const overallDone =
      stepsDone + armsDone + missableLogsDone + questsDone + recipesDone + achsDone;
    const overallTotal =
      stepsTotal +
      armsTotal +
      missableLogsTotal +
      STORY_MISSABLE_QUEST_IDS.length +
      STORY_MISSABLE_RECIPE_IDS.length +
      STORY_ACHIEVEMENT_IDS.length;

    return {
      playstyle,
      base,
      stepsDone,
      stepsTotal,
      stepsPercent: toPercent(stepsDone, stepsTotal),
      armsDone,
      armsTotal,
      missableLogsDone,
      missableLogsTotal,
      overallDone,
      overallTotal,
      overallPercent: toPercent(overallDone, overallTotal),
    };
  }

  const stepsDone = countChecked(PLATINUM_STEP_IDS, checked);
  const stepsTotal = PLATINUM_STEP_IDS.length;
  const { royalArmsDone: armsDone, royalArmsTotal: armsTotal, missableLogsDone, missableLogsTotal } = base;
  const { achievementsDone, achievementsTotal } = base;
  // Pursuit of Knowledge needs any 76 logs; individual missable Datalogs are safety checks,
  // not additional trophy requirements. PS4's Platinum itself is also a mode goal.
  const overallDone = stepsDone + armsDone + base.dlcDone + achievementsDone +
    Number(platform === 'ps4' && base.ps4PlatinumDone);
  const overallTotal = stepsTotal + armsTotal + base.dlcTotal + achievementsTotal + Number(platform === 'ps4');

  return {
    playstyle,
    base,
    stepsDone,
    stepsTotal,
    stepsPercent: toPercent(stepsDone, stepsTotal),
    armsDone,
    armsTotal,
    missableLogsDone,
    missableLogsTotal,
    overallDone,
    overallTotal,
    overallPercent: toPercent(overallDone, overallTotal),
  };
}

export function getRecoveryBadgeMeta(
  status: RecoveryStatus,
  chapter?: number,
): {
  label: string;
  shortLabel: string;
  toneClass: string;
} {
  switch (status) {
    case 'permanent':
      return {
        label: 'Permanent — Gone Forever',
        shortLabel: 'Permanent',
        toneClass: 'xv-milepost-crimson',
      };
    case 'chapter-select':
      return chapter !== undefined && chapter < 15
        ? {
            label: 'Missable — Requires Replaying This Chapter Later (Resets Hunts & Quests)',
            shortLabel: 'Chapter Cutoff',
            toneClass: 'xv-milepost-crimson-soft',
          }
        : {
            label: 'Recoverable via Chapter Select (Resets Hunts & Quests)',
            shortLabel: 'Chapter Select',
            toneClass: 'xv-milepost-crimson-soft',
          };
    case 'umbra':
      return chapter !== undefined && chapter < 9
        ? {
            label: 'Can Be Revisited Later (No Reset)',
            shortLabel: 'Revisit Later',
            toneClass: 'xv-milepost-astral',
          }
        : {
            label: 'Recoverable via Umbra (Zero Reset)',
            shortLabel: 'Umbra Safe',
            toneClass: 'xv-milepost-astral',
          };
    case 'ng-plus':
      return {
        label: 'Recoverable via New Game+',
        shortLabel: 'New Game+ Only',
        toneClass: 'xv-milepost-gold-soft',
      };
    case 'episode-replay':
      return {
        label: 'Recoverable by Replaying the Episode',
        shortLabel: 'Episode Replay',
        toneClass: 'xv-milepost-gold-soft',
      };
  }
}

export interface EvaluatedCutoffGate {
  gate: CutoffGate;
  activeChecks: CutoffCheck[];
  remaining: CutoffCheck[];
  remainingLockouts: CutoffCheck[];
  remainingCleanup: CutoffCheck[];
  completedCount: number;
  totalCount: number;
  isSafe: boolean;
}

export function evaluateCutoffGate(
  gate: CutoffGate,
  checked: Record<string, true>,
  checkedPickups: Readonly<Record<string, true>>,
  playstyle: PlaystyleMode,
): EvaluatedCutoffGate {
  const activeChecks = gate.checks.filter((item) =>
    isTierIncludedInPlaystyle(item.minPlaystyle, item.recoveryStatus, playstyle),
  );
  const remaining = activeChecks.filter(
    (item) => !isCompanionOrTrackableChecked(item.id, checked, checkedPickups),
  );
  const remainingLockouts = remaining.filter((item) => isLockoutStatus(item.recoveryStatus));
  const remainingCleanup = remaining.filter((item) => !isLockoutStatus(item.recoveryStatus));
  const totalCount = activeChecks.length;
  const completedCount = totalCount - remaining.length;

  return {
    gate,
    activeChecks,
    remaining,
    remainingLockouts,
    remainingCleanup,
    completedCount,
    totalCount,
    isSafe: remaining.length === 0,
  };
}

export interface UpcomingCutoffSummary {
  chapter: number;
  chapterCode: string;
  stepId: string;
  gateTitle: string;
  placement: 'before' | 'after';
  kind: 'lockout' | 'cleanup';
  remainingCount: number;
  lockoutCount: number;
  cleanupCount: number;
  recoveryStatus?: RecoveryStatus;
}

/**
 * Finds the next unresolved Pre-Cutoff / Departure gate starting at `fromChapter`
 * (prioritizing irreversible/cutoff lockouts first, then Umbra-recoverable route cleanup).
 */
export function findNextUpcomingCutoff(
  chapters: readonly ChapterWalkthroughEntry[],
  checked: Record<string, true>,
  checkedPickups: Readonly<Record<string, true>>,
  fromChapter: number,
  playstyle: PlaystyleMode,
): UpcomingCutoffSummary | null {
  const start = chapters.findIndex((chapter) => chapter.chapter === fromChapter);
  let firstCleanup: UpcomingCutoffSummary | null = null;

  for (let offset = 0; offset < chapters.length; offset += 1) {
    const ch = chapters[(Math.max(0, start) + offset) % chapters.length]!;
    for (const step of ch.steps) {
      if (!isStepRequiredOrGuarded(step, playstyle)) continue;
      for (const placement of ['before', 'after'] as const) {
        const gate = placement === 'before' ? step.beforeGate : step.afterGate;
        if (!gate) continue;
        let lockoutCount = 0;
        let cleanupCount = 0;
        let recoveryStatus: RecoveryStatus | undefined;
        for (const check of gate.checks) {
          if (!isTierIncludedInPlaystyle(check.minPlaystyle, check.recoveryStatus, playstyle) ||
              isCompanionOrTrackableChecked(check.id, checked, checkedPickups)) continue;
          if (isLockoutStatus(check.recoveryStatus)) {
            lockoutCount += 1;
            if (!recoveryStatus || check.recoveryStatus === 'permanent') recoveryStatus = check.recoveryStatus;
          } else {
            cleanupCount += 1;
          }
        }
        if (!lockoutCount && (!cleanupCount || firstCleanup)) continue;
        const candidate: UpcomingCutoffSummary = {
          chapter: ch.chapter,
          chapterCode: ch.chapterCode,
          stepId: step.id,
          gateTitle: gate.title,
          placement,
          kind: lockoutCount ? 'lockout' : 'cleanup',
          remainingCount: lockoutCount + cleanupCount,
          lockoutCount,
          cleanupCount,
          recoveryStatus: recoveryStatus ?? 'umbra',
        };
        if (lockoutCount) return candidate;
        firstCleanup = candidate;
      }
    }
  }
  return firstCleanup;
}
