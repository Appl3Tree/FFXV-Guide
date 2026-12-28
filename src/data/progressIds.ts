// Pure ID arrays & progress summary calculator — ZERO imports for optimal bundle splitting.

export type ProgressPlatform = 'steam' | 'win-store' | 'ps4' | 'xbox';

function numberedIds(prefix: string, total: number, width: number): string[] {
  return Array.from({ length: total }, (_, i) => `${prefix}-${String(i + 1).padStart(width, '0')}`);
}

export const ALL_CHAPTER_STEP_IDS: string[] = [
  'ch01-01',
  'ch01-02',
  'ch01-03',
  'ch01-04',
  'ch02-01',
  'ch02-02',
  'ch02-03',
  'ch02-04',
  'ch03-01',
  'ch03-02',
  'ch03-03',
  'ch03-04',
  'ch03-05',
  'ch04-01',
  'ch04-02',
  'ch04-03',
  'ch05-01',
  'ch05-02',
  'ch05-03',
  'ch05-04',
  'ch06-01',
  'ch06-02',
  'ch06-03',
  'ch06-04',
  'ch07-01',
  'ch07-02',
  'ch07-03',
  'ch08-01',
  'ch08-02',
  'ch08-03',
  'ch08-04',
  'ch09-01',
  'ch09-02',
  'ch09-03',
  'ch09-04',
  'ch09-05',
  'ch10-01',
  'ch10-02',
  'ch10-03',
  'ch10-04',
  'ch11-01',
  'ch11-02',
  'ch11-03',
  'ch12-01',
  'ch12-02',
  'ch12-03',
  'ch13-01',
  'ch13-02',
  'ch13-03',
  'ch13-04',
  'ch13-05',
  'ch14-01',
  'ch14-02',
  'ch14-03',
  'ch14-04',
  'ch14-05',
  'ch14-06',
  'ch15-01',
  'ch15-02',
  'ch15-03',
  'ch15-04',
  'ch15-05',
  'ch15-06',
  'ch15-07',
];

export const ALL_ROYAL_ARM_IDS: string[] = numberedIds('arm', 13, 2);
export const ALL_MENACE_IDS: string[] = numberedIds('menace', 8, 2);
export const ALL_QUEST_CHAIN_IDS: string[] = numberedIds('sq', 22, 2);
export const ALL_HUNT_MILESTONE_IDS: string[] = numberedIds('hunt', 24, 2);
export const ALL_MISSABLE_LOG_IDS: string[] = numberedIds('log', 24, 2);
export const ALL_RECIPE_IDS: string[] = numberedIds('rec', 28, 2);
export const ALL_FISH_IDS: string[] = numberedIds('fish', 28, 2);
export const ALL_DLC_EPISODE_IDS: string[] = numberedIds('dlc', 4, 2);

export const PS4_PLATINUM_ID = 'ach-xv-01';
export const ALL_ACHIEVEMENT_IDS: string[] = numberedIds('ach-xv', 65, 2);

// The 10 integrated Comrades achievements discontinued on Xbox & current-patch PS4 (obtainable offline on Steam & Win Store).
export const CONSOLE_DISCONTINUED_ACH_IDS: string[] = [
  'ach-xv-56',
  'ach-xv-57',
  'ach-xv-58',
  'ach-xv-59',
  'ach-xv-60',
  'ach-xv-61',
  'ach-xv-62',
  'ach-xv-63',
  'ach-xv-64',
  'ach-xv-65',
];

const CONSOLE_DISCONTINUED_SET: Record<string, true> = Object.create(null);
for (const id of CONSOLE_DISCONTINUED_ACH_IDS) {
  CONSOLE_DISCONTINUED_SET[id] = true;
}

export const SHARED_ACHIEVEMENT_IDS: string[] = ALL_ACHIEVEMENT_IDS.filter(
  (id) => id !== PS4_PLATINUM_ID,
);

export const CONSOLE_OBTAINABLE_ACH_IDS: string[] = SHARED_ACHIEVEMENT_IDS.filter(
  (id) => !CONSOLE_DISCONTINUED_SET[id],
);

export const ALL_TRACKABLE_IDS: string[] = [
  ...ALL_CHAPTER_STEP_IDS,
  ...ALL_ROYAL_ARM_IDS,
  ...ALL_MENACE_IDS,
  ...ALL_QUEST_CHAIN_IDS,
  ...ALL_HUNT_MILESTONE_IDS,
  ...ALL_MISSABLE_LOG_IDS,
  ...ALL_RECIPE_IDS,
  ...ALL_FISH_IDS,
  ...ALL_DLC_EPISODE_IDS,
  ...ALL_ACHIEVEMENT_IDS,
];

export interface ProgressSummary {
  platform: ProgressPlatform;
  chaptersDone: number;
  chaptersTotal: number;
  chaptersPercent: number;
  royalArmsDone: number;
  royalArmsTotal: number;
  royalArmsPercent: number;
  menaceDone: number;
  menaceTotal: number;
  menacePercent: number;
  questsDone: number;
  questsTotal: number;
  questsPercent: number;
  huntsDone: number;
  huntsTotal: number;
  huntsPercent: number;
  missableLogsDone: number;
  missableLogsTotal: number;
  missableLogsPercent: number;
  recipesDone: number;
  recipesTotal: number;
  fishDone: number;
  fishTotal: number;
  recipesFishDone: number;
  recipesFishTotal: number;
  recipesFishPercent: number;
  dlcDone: number;
  dlcTotal: number;
  dlcPercent: number;
  achievementsDone: number;
  achievementsTotal: number;
  achievementsPercent: number;
  ps4PlatinumDone: boolean;
  ps4AchievementsDone: number;
  ps4AchievementsTotal: number;
  discontinuedAchievementsDone: number;
  discontinuedAchievementsTotal: number;
  overallDone: number;
  overallTotal: number;
  overallPercent: number;
}

function countChecked(ids: string[], checked: Record<string, true>): number {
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

export function getProgressSummary(
  checked: Record<string, true>,
  platform: ProgressPlatform = 'steam',
): ProgressSummary {
  const chaptersDone = countChecked(ALL_CHAPTER_STEP_IDS, checked);
  const royalArmsDone = countChecked(ALL_ROYAL_ARM_IDS, checked);
  const menaceDone = countChecked(ALL_MENACE_IDS, checked);
  const questsDone = countChecked(ALL_QUEST_CHAIN_IDS, checked);
  const huntsDone = countChecked(ALL_HUNT_MILESTONE_IDS, checked);
  const missableLogsDone = countChecked(ALL_MISSABLE_LOG_IDS, checked);
  const recipesDone = countChecked(ALL_RECIPE_IDS, checked);
  const fishDone = countChecked(ALL_FISH_IDS, checked);
  const dlcDone = countChecked(ALL_DLC_EPISODE_IDS, checked);

  const isConsole = platform === 'xbox' || platform === 'ps4';
  const activeAchievementIds = isConsole ? CONSOLE_OBTAINABLE_ACH_IDS : SHARED_ACHIEVEMENT_IDS;
  const achievementsDone = countChecked(activeAchievementIds, checked);
  const achievementsTotal = activeAchievementIds.length;

  const ps4PlatinumDone = Object.prototype.hasOwnProperty.call(checked, PS4_PLATINUM_ID);
  const discontinuedAchievementsDone = countChecked(CONSOLE_DISCONTINUED_ACH_IDS, checked);
  const ps4AchievementsDone =
    countChecked(CONSOLE_OBTAINABLE_ACH_IDS, checked) + (ps4PlatinumDone ? 1 : 0);
  const ps4AchievementsTotal = CONSOLE_OBTAINABLE_ACH_IDS.length + 1;

  const recipesFishDone = recipesDone + fishDone;
  const recipesFishTotal = ALL_RECIPE_IDS.length + ALL_FISH_IDS.length;

  // Core 100% denominator excludes PS4-only Platinum (and console-discontinued Comrades on Xbox/PS4)
  // so Steam, Windows Store, Xbox, and PS4/PS5 players can all reach an exact 100% obtainable total.
  const overallDone =
    chaptersDone +
    royalArmsDone +
    menaceDone +
    questsDone +
    huntsDone +
    missableLogsDone +
    recipesFishDone +
    dlcDone +
    achievementsDone;

  const overallTotal =
    ALL_CHAPTER_STEP_IDS.length +
    ALL_ROYAL_ARM_IDS.length +
    ALL_MENACE_IDS.length +
    ALL_QUEST_CHAIN_IDS.length +
    ALL_HUNT_MILESTONE_IDS.length +
    ALL_MISSABLE_LOG_IDS.length +
    recipesFishTotal +
    ALL_DLC_EPISODE_IDS.length +
    achievementsTotal;

  return {
    platform,
    chaptersDone,
    chaptersTotal: ALL_CHAPTER_STEP_IDS.length,
    chaptersPercent: toPercent(chaptersDone, ALL_CHAPTER_STEP_IDS.length),
    royalArmsDone,
    royalArmsTotal: ALL_ROYAL_ARM_IDS.length,
    royalArmsPercent: toPercent(royalArmsDone, ALL_ROYAL_ARM_IDS.length),
    menaceDone,
    menaceTotal: ALL_MENACE_IDS.length,
    menacePercent: toPercent(menaceDone, ALL_MENACE_IDS.length),
    questsDone,
    questsTotal: ALL_QUEST_CHAIN_IDS.length,
    questsPercent: toPercent(questsDone, ALL_QUEST_CHAIN_IDS.length),
    huntsDone,
    huntsTotal: ALL_HUNT_MILESTONE_IDS.length,
    huntsPercent: toPercent(huntsDone, ALL_HUNT_MILESTONE_IDS.length),
    missableLogsDone,
    missableLogsTotal: ALL_MISSABLE_LOG_IDS.length,
    missableLogsPercent: toPercent(missableLogsDone, ALL_MISSABLE_LOG_IDS.length),
    recipesDone,
    recipesTotal: ALL_RECIPE_IDS.length,
    fishDone,
    fishTotal: ALL_FISH_IDS.length,
    recipesFishDone,
    recipesFishTotal,
    recipesFishPercent: toPercent(recipesFishDone, recipesFishTotal),
    dlcDone,
    dlcTotal: ALL_DLC_EPISODE_IDS.length,
    dlcPercent: toPercent(dlcDone, ALL_DLC_EPISODE_IDS.length),
    achievementsDone,
    achievementsTotal,
    achievementsPercent: toPercent(achievementsDone, achievementsTotal),
    ps4PlatinumDone,
    ps4AchievementsDone,
    ps4AchievementsTotal,
    discontinuedAchievementsDone,
    discontinuedAchievementsTotal: CONSOLE_DISCONTINUED_ACH_IDS.length,
    overallDone,
    overallTotal,
    overallPercent: toPercent(overallDone, overallTotal),
  };
}
