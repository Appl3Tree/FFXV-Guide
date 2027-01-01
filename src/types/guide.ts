export type ScopeTag =
  | 'base'
  | 'missable'
  | 'postgame'
  | 'dlc'
  | 'ng-plus'
  | 'platform-specific';

export type GuidePlatform = 'steam' | 'win-store' | 'ps4' | 'xbox';

export type ActiveView =
  | 'hub'
  | 'chapters'
  | 'arms-menace'
  | 'hunts-quests'
  | 'recipes-fishing'
  | 'bestiary'
  | 'gear-archives'
  | 'dlc-trophies';

export type EosRegion =
  | 'Leide'
  | 'Duscae'
  | 'Cleigne'
  | 'Accordo'
  | 'Niflheim'
  | 'Insomnia'
  | 'Global';

export type ChapterStepKind = 'story' | 'missable' | 'cutoff' | 'boss' | 'side' | 'postgame';
export type RecoveryStatus = 'permanent' | 'chapter-select' | 'umbra' | 'ng-plus' | 'episode-replay';
export type PlaystyleMode = 'story' | 'platinum' | '100%';

export interface StepPickupCheck {
  id: string;
  label: string;
  recoveryStatus: RecoveryStatus;
  minPlaystyle?: PlaystyleMode;
}

export interface CutoffCheck {
  id: string;
  label?: string;
  recoveryStatus: RecoveryStatus;
  minPlaystyle?: PlaystyleMode;
}

export interface CutoffGate {
  title: string;
  recoveryStatus?: RecoveryStatus;
  note?: string;
  checks: readonly CutoffCheck[];
}

export interface BossQuickCard {
  enemyId: string;
  name?: string;
  weakness: string;
  resist: string;
  keyDrop: string;
  breakTrigger: string;
  danger: string;
}

export interface ChapterRouteNote {
  heading: string;
  steps: string[];
}

export interface ChapterStep {
  id: string;
  title: string;
  safeTitle?: string;
  region: EosRegion;
  kind: ChapterStepKind;
  details: string;
  tactics?: string[];
  routeNotes?: ChapterRouteNote[];
  checkIds?: string[];
  pickupChecks?: StepPickupCheck[];
  missable?: boolean;
  recoveryStatus?: RecoveryStatus;
  beforeGate?: CutoffGate;
  afterGate?: CutoffGate;
  bossQuickCards?: BossQuickCard[];
  linkedShopIds?: string[];
  linkedBestiaryId?: string;
  linkedArmId?: string;
  linkedQuestId?: string;
  linkedArchiveId?: string;
  linkedPitioss?: boolean;
}

export interface ChapterWalkthroughEntry {
  chapter: number;
  chapterCode: string;
  safeTitle: string;
  realTitle: string;
  regions: string;
  summary: string;
  cutoffWarning?: string;
  umbraStatus: 'locked' | 'open-lucis' | 'one-way-corridor' | 'full-postgame';
  steps: ChapterStep[];
}

export interface ChapterMetaEntry {
  chapter: number;
  chapterCode: string;
  safeTitle: string;
  realTitle: string;
  regions: string;
  summary: string;
  cutoffWarning?: string;
  umbraStatus: 'locked' | 'open-lucis' | 'one-way-corridor' | 'full-postgame';
  stepCount: number;
  stepIds: string[];
  hasCutoff: boolean;
}

export interface RoyalArmEntry {
  id: string;
  number: number;
  name: string;
  weaponType: string;
  attack: number;
  crit: number;
  statModifiers: string;
  trait: string;
  location: string;
  region: EosRegion;
  chapterWindow: string;
  mandatory: boolean;
  linkedBestiaryId?: string;
  tags: ScopeTag[];
}

export interface MenaceFloorLoot {
  floor: string;
  item: string;
  note?: string;
}

export interface MenaceDungeonEntry {
  id: string;
  order: number;
  name: string;
  region: EosRegion;
  recommendedLevel: number;
  floors: number;
  camps: number;
  havenFloors: string[];
  branchDirections: string;
  finalBoss: string;
  bossLevel: number;
  bossHp: string;
  keyLoot: string;
  floorLoot: MenaceFloorLoot[];
  specialRule?: string;
  missableWarning?: string;
  tactics: string[];
  linkedBestiaryId: string;
  tags: ScopeTag[];
}

export interface PitiossChamberEntry {
  id: string;
  number: number;
  name: string;
  summary: string;
  keyPickups: string;
  steps: string[];
}

export interface HuntMilestoneEntry {
  id: string;
  name: string;
  target: string;
  outpost: string;
  region: EosRegion;
  rankRequired: number;
  level: number;
  stars: number;
  reward: string;
  notes: string;
  linkedBestiaryId?: string;
  tags: ScopeTag[];
}

export interface TipsterHuntEntry {
  id: string;
  number: number;
  name: string;
  target: string;
  timeOfDay: 'All' | 'Day' | 'Night' | 'Day / Rain';
  outpost: string;
  tipster: string;
  region: EosRegion;
  rankOrPrereq: string;
  rankRequired: number;
  level: number;
  stars: number;
  reward: string;
  linkedBestiaryId?: string;
}

export interface SideQuestChainEntry {
  id: string;
  chain: string;
  giver: string;
  region: EosRegion;
  chapterStart: string;
  questCount: number;
  keyRewards: string;
  cutoffNote?: string;
  recoveryStatus?: RecoveryStatus;
  walkthroughSummary: string;
  linkedBestiaryId?: string;
  tags: ScopeTag[];
}

export interface RecipeEntry {
  id: string;
  name: string;
  category: 'Endgame Buff' | 'Missable / Unique' | 'Skill & Story' | 'DLC';
  effects: string;
  ingredients: string;
  unlockMethod: string;
  missable?: boolean;
  tags: ScopeTag[];
}

export interface FishEntry {
  id: string;
  name: string;
  region: EosRegion;
  spot: string;
  timeOrWeather: string;
  bestLure: string;
  difficulty: 'Standard' | 'Hard' | 'Boss Fish' | 'Royal Vessel';
  notes: string;
  tags: ScopeTag[];
}

export type FfxvBestiaryCategory =
  | 'Story Boss'
  | 'Superboss'
  | 'Menace Boss'
  | 'Randolph Boss'
  | 'Missable Foe'
  | 'Beast'
  | 'Daemon'
  | 'Imperial'
  | 'Astral'
  | 'DLC Boss'
  | 'Enemy Family';

export interface BestiaryEntry {
  id: string;
  name: string;
  spoilerSafeName?: string;
  category: FfxvBestiaryCategory;
  region: EosRegion;
  level?: string;
  hp?: string;
  weaknesses: string[];
  resistances: string[];
  drops: string;
  breakDrop?: string;
  location: string;
  missableCutoff?: string;
  tactics: string;
  tags: ScopeTag[];
}

export interface GearDropLink {
  enemyId: string;
  enemyName: string;
}

export interface WeaponEntry {
  id: string;
  name: string;
  category: 'Cid Upgrade' | 'Randolph Legendary' | 'Vortex (FFXIV)' | 'Menace / Endgame' | 'Special';
  weaponClass: string;
  source: string;
  materialOrCost?: string;
  notes: string;
  droppedBy?: GearDropLink[];
  tags: ScopeTag[];
}

export interface AccessoryEntry {
  id: string;
  name: string;
  effect: string;
  source: string;
  notes?: string;
  droppedBy?: GearDropLink[];
  tags: ScopeTag[];
}

export interface DatalogEntry {
  id: string;
  title: string;
  category: 'Cosmogony' | 'Almanac' | 'Chronicles' | 'Letters' | 'Reports' | 'Monoliths' | 'Ω-Files';
  chapterWindow: string;
  location: string;
  missable: boolean;
  tags: ScopeTag[];
}

export type ShopStockNote = string | { text: string; stepIds: readonly string[] };

export interface ShopEntry {
  id: string;
  name: string;
  region: EosRegion;
  chapterAccess: string;
  notableStock: readonly ShopStockNote[];
  tip: string;
}

export interface TotomostroPrizeEntry {
  id: string;
  prize: string;
  medals: string;
  worthIt: 'High Priority' | 'Situational' | 'Skip (Easier Elsewhere)';
  notes: string;
}

export interface DlcWalkthroughSection {
  title: string;
  items: string[];
}

export interface DlcEpisodeEntry {
  id: string;
  title: string;
  safePlayPoint: string;
  spoilerRisk: 'Low (Ch. 8+)' | 'High (Post-Ch. 13)' | 'Full Endgame (Postgame Only)';
  bundledInRoyal: boolean;
  trophyCount: number;
  mainRewards: string;
  missableOrRankNote: string;
  checklistSummary: string[];
  walkthroughSections?: DlcWalkthroughSection[];
  tags: ScopeTag[];
}

export interface AchievementEntry {
  id: string;
  name: string;
  pack:
    | 'Base Game'
    | 'Royal Pack'
    | 'Episode Gladiolus'
    | 'Episode Prompto'
    | 'Episode Ignis'
    | 'Episode Ardyn'
    | 'July 2017 Update'
    | 'Comrades (Platform Split)';
  conditionSafe: string;
  conditionReal?: string;
  guideTip: string;
  missable?: boolean;
  recoveryStatus?: RecoveryStatus;
  ps4Only?: boolean;
  consoleDiscontinued?: boolean;
  tags: ScopeTag[];
}

export interface GuidePreferences {
  spoilerSafe: boolean;
  theme: 'dark' | 'light';
  platform: GuidePlatform;
  reviewedCutoffs: string[];
  activeChapter: number;
  routeBookmark: string;
  hideCompleted: boolean;
  activeScopes: ScopeTag[];
}

export interface GuidePersistedState {
  schemaVersion: 2;
  guideSlug: 'ff15';
  checked: Record<string, true>;
  notes: Record<string, string>;
  preferences: GuidePreferences;
}

export type SyncStatus =
  | 'local-only'
  | 'loading-cloud'
  | 'saved'
  | 'saving'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  localState: GuidePersistedState;
  cloudState: GuidePersistedState;
  addedLocalIds: string[];
  addedCloudIds: string[];
  differingNoteKeys: string[];
  differingCutoffIds: string[];
}

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  targetView: ActiveView;
  targetChapter?: number;
  targetAnchorId?: string;
  searchText: string;
  tags: ScopeTag[];
}
