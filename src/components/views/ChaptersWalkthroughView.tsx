import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  EyeOff,
  Fish,
  Focus,
  Map as MapIcon,
  Shield,
  ShieldAlert,
  Smartphone,
  Swords,
  X,
} from 'lucide-react';
import {
  CampfireLadleIcon,
  DlcCrownIcon,
  EngineBladeIcon,
  RingOfLuciiIcon,
  RoyalArmIcon,
  TipsterHuntIcon,
} from '../ui/GameIcons';
import { FFXV_BESTIARY, formatBestiaryHp } from '../../data/bestiary';
import { CHAPTER_META } from '../../data/chapterMeta';
import { CHAPTERS_WALKTHROUGH } from '../../data/chaptersWalkthrough';
import { DLC_EPISODES, FFXV_ACHIEVEMENTS } from '../../data/dlcAndAchievements';
import { FFXV_DATALOG_ARCHIVES, FFXV_SHOPS } from '../../data/gearArchivesShops';
import { HUNT_MILESTONES, SIDE_QUEST_CHAINS } from '../../data/huntsAndQuests';
import { getProgressLabel } from '../../data/progressLabels';
import { KEY_FISH, KEY_RECIPES } from '../../data/recipesAndFishing';
import {
  MENACE_DUNGEONS,
  PITIOSS_CHAMBERS,
  PITIOSS_PREP_NOTES,
  ROYAL_ARMS,
} from '../../data/royalArmsAndMenace';
import { useCompanionState } from '../../hooks/useCompanionState';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { useWakeLock } from '../../hooks/useWakeLock';
import {
  findNextUpcomingCutoff,
  isCompanionOrTrackableChecked,
  isStepRequiredOrGuarded,
  isTierIncludedInPlaystyle,
  PLAYSTYLE_OPTIONS,
} from '../../lib/playstyle';
import { cleanSpoilerText, scrollAndFocusElement } from '../../lib/spoiler';
import type {
  AchievementEntry,
  BestiaryEntry,
  ChapterStep,
  ChapterStepKind,
  DatalogEntry,
  DlcEpisodeEntry,
  FishEntry,
  HuntMilestoneEntry,
  MenaceDungeonEntry,
  RecipeEntry,
  RoyalArmEntry,
  ShopEntry,
  SideQuestChainEntry,
} from '../../types/guide';
import { ChapterPonrFlowSvg } from '../svg/ChapterPonrFlowSvg';
import { EosHighwayBanner } from '../svg/EosHighwayBanner';
import { RegaliaOdometerGauge } from '../svg/RegaliaOdometerGauge';
import {
  BeforeYouLeave,
  BossQuickCard,
  InlineShopStock,
  StepPickupChecklist,
} from '../ui/CompanionFieldCards';
import { PlaystyleSelector } from '../ui/PlaystyleSelector';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import { XvCheckbox } from '../ui/XvCheckbox';
import { handleTabListKeyDown } from './tabListNav';

interface ChaptersWalkthroughViewProps {
  pendingAnchorId: string | null;
  onClearAnchor: () => void;
}

const CHAPTER_TAB_IDS: readonly string[] = CHAPTERS_WALKTHROUGH.map((c) => String(c.chapter));
const CHAPTER_CUTOFF_SET = new Set<number>(
  CHAPTER_META.filter((m) => m.hasCutoff).map((m) => m.chapter),
);

// O(1) module-level lookups for zero-redirect inline dossiers (ChaptersWalkthroughView is lazy-loaded)
const BESTIARY_BY_ID = new Map<string, BestiaryEntry>(FFXV_BESTIARY.map((e) => [e.id, e]));
const ARMS_BY_ID = new Map<string, RoyalArmEntry>(ROYAL_ARMS.map((a) => [a.id, a]));
const MENACE_BY_ID = new Map<string, MenaceDungeonEntry>(MENACE_DUNGEONS.map((m) => [m.id, m]));
const QUESTS_BY_ID = new Map<string, SideQuestChainEntry>(
  SIDE_QUEST_CHAINS.map((q) => [q.id, q]),
);
const HUNTS_BY_ID = new Map<string, HuntMilestoneEntry>(HUNT_MILESTONES.map((h) => [h.id, h]));
const LOGS_BY_ID = new Map<string, DatalogEntry>(FFXV_DATALOG_ARCHIVES.map((l) => [l.id, l]));
const RECIPES_BY_ID = new Map<string, RecipeEntry>(KEY_RECIPES.map((r) => [r.id, r]));
const FISH_BY_ID = new Map<string, FishEntry>(KEY_FISH.map((f) => [f.id, f]));
const DLC_BY_ID = new Map<string, DlcEpisodeEntry>(DLC_EPISODES.map((d) => [d.id, d]));
const ACHIEVEMENTS_BY_ID = new Map<string, AchievementEntry>(
  FFXV_ACHIEVEMENTS.map((a) => [a.id, a]),
);
const SHOPS_BY_ID = new Map<string, ShopEntry>(FFXV_SHOPS.map((s) => [s.id, s]));

function lastRouteStep(steps: readonly ChapterStep[], playstyle: keyof typeof PLAYSTYLE_OPTIONS): ChapterStep {
  for (let index = steps.length - 1; index >= 0; index -= 1) {
    const step = steps[index]!;
    if (isStepRequiredOrGuarded(step, playstyle)) return step;
  }
  return steps[0]!;
}

function hasInlineDossier(id: string): boolean {
  return (
    BESTIARY_BY_ID.has(id) ||
    ARMS_BY_ID.has(id) ||
    MENACE_BY_ID.has(id) ||
    QUESTS_BY_ID.has(id) ||
    HUNTS_BY_ID.has(id) ||
    LOGS_BY_ID.has(id) ||
    RECIPES_BY_ID.has(id) ||
    FISH_BY_ID.has(id) ||
    DLC_BY_ID.has(id) ||
    ACHIEVEMENTS_BY_ID.has(id)
  );
}

function getCheckPillLabel(cid: string, spoilerSafe: boolean): string {
  const arm = ARMS_BY_ID.get(cid);
  if (arm) {
    return `Royal Arm #${arm.number}: ${cleanSpoilerText(arm.name, spoilerSafe)} · ATK ${arm.attack}`;
  }
  const menace = MENACE_BY_ID.get(cid);
  if (menace) {
    return `Menace #${menace.order}: ${cleanSpoilerText(menace.name, spoilerSafe)} (${menace.floors}F · Lv. ${menace.recommendedLevel})`;
  }
  return getProgressLabel(cid, spoilerSafe);
}

interface StepIntelCollections {
  checkIds: string[];
  intelIds: string[];
  intelIdSet: Set<string>;
}

function collectStepInlineIntel(step: ChapterStep): StepIntelCollections {
  const checkIds: string[] = [];
  const checkIdSet = new Set<string>();
  for (const cid of step.checkIds ?? []) {
    if (!checkIdSet.has(cid)) {
      checkIdSet.add(cid);
      checkIds.push(cid);
    }
  }

  const intelIds: string[] = [];
  const intelIdSet = new Set<string>();
  const addIntel = (id: string | undefined) => {
    if (!id || intelIdSet.has(id) || checkIdSet.has(id) || !hasInlineDossier(id)) return;
    intelIdSet.add(id);
    intelIds.push(id);
  };

  // 1. Primary enemy + distinct bosses linked by this step's arm/quest/hunt/menace
  const addEnemy = (enemyId: string | undefined) => {
    if (!enemyId || intelIdSet.has(enemyId) || !BESTIARY_BY_ID.has(enemyId)) return;
    intelIdSet.add(enemyId);
    intelIds.push(enemyId);
  };

  addEnemy(step.linkedBestiaryId);

  if (step.linkedArmId) {
    addEnemy(ARMS_BY_ID.get(step.linkedArmId)?.linkedBestiaryId);
    addEnemy(MENACE_BY_ID.get(step.linkedArmId)?.linkedBestiaryId);
  }
  if (step.linkedQuestId) {
    addEnemy(QUESTS_BY_ID.get(step.linkedQuestId)?.linkedBestiaryId);
    addEnemy(HUNTS_BY_ID.get(step.linkedQuestId)?.linkedBestiaryId);
  }

  const menaceIdsInChecks = checkIds.filter((cid) => MENACE_BY_ID.has(cid));
  for (const cid of checkIds) {
    addEnemy(ARMS_BY_ID.get(cid)?.linkedBestiaryId);
    addEnemy(QUESTS_BY_ID.get(cid)?.linkedBestiaryId);
    addEnemy(HUNTS_BY_ID.get(cid)?.linkedBestiaryId);
    if (menaceIdsInChecks.length <= 2) {
      addEnemy(MENACE_BY_ID.get(cid)?.linkedBestiaryId);
    }
  }

  // 2. Any linked Arm/Menace, Quest/Hunt, or Datalog Archive NOT already represented in checkIds
  addIntel(step.linkedArmId);
  addIntel(step.linkedQuestId);
  addIntel(step.linkedArchiveId);

  return { checkIds, intelIds, intelIdSet };
}

function getIntelButtonMeta(
  id: string,
  spoilerSafe: boolean,
): {
  label: string;
  accentClasses: string;
  icon: 'enemy' | 'arm' | 'quest' | 'log';
} | null {
  const enemy = BESTIARY_BY_ID.get(id);
  if (enemy) {
    const displayName = spoilerSafe
      ? cleanSpoilerText(enemy.spoilerSafeName ?? enemy.name, true)
      : enemy.name;
    const stats: string[] = [];
    if (enemy.level) stats.push(`Lv. ${enemy.level}`);
    if (enemy.hp) stats.push(formatBestiaryHp(enemy.hp));
    const statSuffix = stats.length > 0 ? ` (${stats.join(' · ')})` : '';
    return {
      label: `Enemy Info: ${displayName}${statSuffix}`,
      accentClasses: 'text-[var(--accent-crimson-strong)]',
      icon: 'enemy',
    };
  }

  const arm = ARMS_BY_ID.get(id);
  if (arm) {
    return {
      label: `Royal Arm Intel: ${cleanSpoilerText(arm.name, spoilerSafe)} · ATK ${arm.attack}`,
      accentClasses: 'text-[var(--accent-gold-strong)]',
      icon: 'arm',
    };
  }

  const menace = MENACE_BY_ID.get(id);
  if (menace) {
    return {
      label: `Menace Guide: ${cleanSpoilerText(menace.name, spoilerSafe)} (${menace.floors}F · Lv. ${menace.recommendedLevel})`,
      accentClasses: 'text-[var(--accent-gold-strong)]',
      icon: 'arm',
    };
  }

  const sq = QUESTS_BY_ID.get(id);
  if (sq) {
    return {
      label: `Quest Briefing: ${cleanSpoilerText(sq.chain, spoilerSafe)} (${sq.questCount} ${sq.questCount === 1 ? 'Quest' : 'Quests'})`,
      accentClasses: 'text-[var(--accent-astral-strong)]',
      icon: 'quest',
    };
  }

  const hunt = HUNTS_BY_ID.get(id);
  if (hunt) {
    return {
      label: `Hunt Briefing: ${cleanSpoilerText(hunt.name, spoilerSafe)} (Rank ${hunt.rankRequired} · Lv. ${hunt.level} · ${hunt.stars}★)`,
      accentClasses: 'text-[var(--accent-astral-strong)]',
      icon: 'quest',
    };
  }

  const log = LOGS_BY_ID.get(id);
  if (log) {
    return {
      label: `Datalog Intel: ${cleanSpoilerText(log.title, spoilerSafe)} (${log.category})`,
      accentClasses: 'text-[var(--accent-astral-strong)]',
      icon: 'log',
    };
  }

  return null;
}

function getStepKindBadge(kind: ChapterStepKind): { label: string; classes: string } {
  switch (kind) {
    case 'cutoff':
      return { label: 'Hard Cutoff', classes: 'xv-milepost-crimson' };
    case 'missable':
      return { label: 'Missable', classes: 'xv-milepost-crimson-soft' };
    case 'boss':
      return { label: 'Boss Battle', classes: 'xv-milepost-gold-soft' };
    case 'side':
      return { label: 'Side Priority', classes: 'xv-milepost-astral' };
    case 'postgame':
      return { label: 'Postgame', classes: 'xv-milepost-gold-soft' };
    default:
      return { label: 'Story Route', classes: 'xv-milepost-neutral' };
  }
}

function getUmbraStatusBanner(
  chapterNumber: number,
  status: 'locked' | 'open-lucis' | 'one-way-corridor' | 'full-postgame',
): { label: string; classes: string } | null {
  if (chapterNumber < 9) {
    return null;
  }
  switch (status) {
    case 'locked':
      return null;
    case 'open-lucis':
      return {
        label: 'Open Eos · Safe Umbra Return Available',
        classes: 'xv-milepost-astral',
      };
    case 'one-way-corridor':
      return {
        label: 'ONE-WAY CORRIDOR · NO UMBRA RETURN!',
        classes: 'xv-milepost-crimson-soft',
      };
    case 'full-postgame':
      return {
        label: 'Postgame Open Eos · Full Umbra Access',
        classes: 'xv-milepost-gold-soft',
      };
  }
}

interface InlineEnemyDossierBodyProps {
  enemy: BestiaryEntry;
  spoilerSafe: boolean;
  onClose?: () => void;
  compact?: boolean;
}

function InlineEnemyDossierBody({
  enemy,
  spoilerSafe,
  onClose,
  compact = false,
}: InlineEnemyDossierBodyProps) {
  const displayName = spoilerSafe
    ? cleanSpoilerText(enemy.spoilerSafeName ?? enemy.name, true)
    : enemy.name;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-[2px] border px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider ${
                enemy.category === 'Superboss'
                  ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-[var(--accent-crimson-ink)]'
                  : enemy.category === 'Missable Foe'
                    ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson-strong)]'
                    : enemy.category === 'Story Boss'
                      ? 'border-[var(--border-regal)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-strong)]'
                      : 'border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] text-[var(--accent-astral-strong)]'
              }`}
            >
              {enemy.category}
            </span>
            <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--text-secondary)]">
              {enemy.region}
            </span>
          </div>
          <h4
            className={`font-display font-bold text-[var(--text-primary)] ${
              compact ? 'text-sm' : 'text-sm sm:text-base'
            }`}
          >
            {displayName}
          </h4>
        </div>

        <div className="flex items-start gap-2">
          {(enemy.level || enemy.hp) && (
            <div className="text-right font-mono tabular-nums">
              {enemy.level && (
                <span className="block text-xs font-semibold text-[var(--accent-gold-strong)] sm:text-sm">
                  Lv. {enemy.level}
                </span>
              )}
              {enemy.hp && (
                <span className="block text-xs font-medium text-[var(--text-secondary)]">
                  {formatBestiaryHp(enemy.hp)}
                </span>
              )}
            </div>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={`Collapse ${displayName} enemy details`}
              className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {enemy.missableCutoff && (
        <div className="callout-crimson flex items-start gap-2 p-2.5 text-xs">
          <AlertTriangle
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
            aria-hidden="true"
          />
          <span className="font-semibold text-[var(--text-primary)]">
            Missable Cutoff: {cleanSpoilerText(enemy.missableCutoff, spoilerSafe)}
          </span>
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5">
          <span className="mb-1.5 flex items-center gap-1 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-emerald-strong)]">
            <Swords className="h-3 w-3" aria-hidden="true" />
            <span>Weaknesses</span>
          </span>
          <div className="flex flex-wrap gap-1">
            {enemy.weaknesses.map((w) => (
              <span
                key={w}
                className="rounded-[2px] border border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--accent-emerald-strong)]"
              >
                {w}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5">
          <span className="mb-1.5 flex items-center gap-1 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
            <Shield className="h-3 w-3" aria-hidden="true" />
            <span>Resistances / Immunities</span>
          </span>
          <div className="flex flex-wrap gap-1">
            {enemy.resistances.map((r) => (
              <span
                key={r}
                className="rounded-[2px] border border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--accent-crimson-strong)]"
              >
                {r}
              </span>
            ))}
          </div>
        </div>
      </div>

      <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
        <div>
          <dt className="inline font-semibold text-[var(--text-primary)]">Location: </dt>
          <dd className="inline">{cleanSpoilerText(enemy.location, spoilerSafe)}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-[var(--text-primary)]">Drops: </dt>
          <dd className="inline">{cleanSpoilerText(enemy.drops, spoilerSafe)}</dd>
        </div>
        {enemy.breakDrop && (
          <div>
            <dt className="inline font-semibold text-[var(--accent-gold-strong)]">Break Drop: </dt>
            <dd className="inline font-medium text-[var(--text-primary)]">
              {cleanSpoilerText(enemy.breakDrop, spoilerSafe)}
            </dd>
          </div>
        )}
      </dl>

      <div className="callout-gold p-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
        <strong className="font-hud uppercase tracking-wider text-[var(--accent-gold-strong)]">
          Combat Tactics:{' '}
        </strong>
        {cleanSpoilerText(enemy.tactics, spoilerSafe)}
      </div>
    </div>
  );
}

interface NestedBossToggleProps {
  enemyId: string;
  toggleKey: string;
  spoilerSafe: boolean;
  expandedDossiers: Record<string, boolean>;
  onToggleDossier: (key: string) => void;
}

function NestedBossToggle({
  enemyId,
  toggleKey,
  spoilerSafe,
  expandedDossiers,
  onToggleDossier,
}: NestedBossToggleProps) {
  const enemy = BESTIARY_BY_ID.get(enemyId);
  if (!enemy) return null;

  const isOpen = Boolean(expandedDossiers[toggleKey]);
  const displayName = spoilerSafe
    ? cleanSpoilerText(enemy.spoilerSafeName ?? enemy.name, true)
    : enemy.name;
  const subPanelId = `subdetails-${toggleKey.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
  const statParts: string[] = [];
  if (enemy.level) statParts.push(`Lv. ${enemy.level}`);
  if (enemy.hp) statParts.push(formatBestiaryHp(enemy.hp));
  const statSuffix = statParts.length > 0 ? ` (${statParts.join(' · ')})` : '';

  return (
    <div className="border-t border-[var(--border-subtle)] pt-2.5">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? subPanelId : undefined}
        onClick={() => onToggleDossier(toggleKey)}
        className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
          isOpen
            ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson-strong)]'
            : 'border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--accent-crimson-strong)] hover:border-[var(--accent-gold)]'
        }`}
      >
        <Swords className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>
          Boss Info: {displayName}{statSuffix}
        </span>
        {isOpen ? (
          <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div
          id={subPanelId}
          className="mt-2 rounded-[3px] border border-[var(--border-control)] bg-[var(--bg-surface)] p-3"
        >
          <InlineEnemyDossierBody
            enemy={enemy}
            spoilerSafe={spoilerSafe}
            compact={true}
            onClose={() => onToggleDossier(toggleKey)}
          />
        </div>
      )}
    </div>
  );
}

interface InlineDossierCardProps {
  id: string;
  panelId: string;
  stepId: string;
  stepIntelIdSet: Set<string>;
  spoilerSafe: boolean;
  expandedDossiers: Record<string, boolean>;
  onToggleDossier: (key: string) => void;
  onClose: () => void;
}

function InlineDossierCard({
  id,
  panelId,
  stepId,
  stepIntelIdSet,
  spoilerSafe,
  expandedDossiers,
  onToggleDossier,
  onClose,
}: InlineDossierCardProps) {
  // 1. Enemy Bestiary Dossier
  const enemy = BESTIARY_BY_ID.get(id);
  if (enemy) {
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`Enemy details for ${
          spoilerSafe ? cleanSpoilerText(enemy.spoilerSafeName ?? enemy.name, true) : enemy.name
        }`}
        className="xv-folio-elevated xv-folio-crimson p-3.5"
      >
        <InlineEnemyDossierBody enemy={enemy} spoilerSafe={spoilerSafe} onClose={onClose} />
      </div>
    );
  }

  // 2. Royal Arm Dossier
  const arm = ARMS_BY_ID.get(id);
  if (arm) {
    const armName = cleanSpoilerText(arm.name, spoilerSafe);
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`Royal Arm details for ${armName}`}
        className="xv-folio-elevated space-y-2 border-l-4 border-l-[var(--accent-gold)] p-3.5"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tabular-nums text-[var(--accent-gold-ink)]">
                Royal Arm #{arm.number} · {arm.weaponType}
              </span>
              <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--text-secondary)]">
                {arm.mandatory ? 'Story Mandatory' : 'Optional Tomb'} · {arm.region}
              </span>
            </div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {armName}
            </h4>
          </div>
          <div className="flex items-start gap-2">
            <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent-gold-strong)] sm:text-sm">
              {arm.attack} ATK · {arm.crit} Crit
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Collapse ${armName} details`}
              className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Tomb Location: </dt>
            <dd className="inline">
              {cleanSpoilerText(arm.location, spoilerSafe)} (
              {cleanSpoilerText(arm.chapterWindow, spoilerSafe)})
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Stat Modifiers: </dt>
            <dd className="inline">{arm.statModifiers}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--accent-gold-strong)]">
              Trait &amp; HP-Drain:{' '}
            </dt>
            <dd className="inline text-[var(--text-primary)]">
              {cleanSpoilerText(arm.trait, spoilerSafe)}
            </dd>
          </div>
        </dl>

        {arm.linkedBestiaryId && !stepIntelIdSet.has(arm.linkedBestiaryId) && (
          <NestedBossToggle
            enemyId={arm.linkedBestiaryId}
            toggleKey={`${stepId}::${arm.id}::boss::${arm.linkedBestiaryId}`}
            spoilerSafe={spoilerSafe}
            expandedDossiers={expandedDossiers}
            onToggleDossier={onToggleDossier}
          />
        )}
      </div>
    );
  }

  // 3. Menace Dungeon Dossier
  const menace = MENACE_BY_ID.get(id);
  if (menace) {
    const menaceName = cleanSpoilerText(menace.name, spoilerSafe);
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`Menace dungeon guide for ${menaceName}`}
        className="xv-folio-elevated space-y-2.5 border-l-4 border-l-[var(--accent-gold)] p-3.5"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tabular-nums text-[var(--accent-gold-ink)]">
                Menace #{menace.order} · Rec. Lv. {menace.recommendedLevel}
              </span>
              <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tabular-nums text-[var(--text-secondary)]">
                {menace.floors}F · {menace.camps} {menace.camps === 1 ? 'Camp' : 'Camps'} ·{' '}
                {menace.region}
              </span>
            </div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {menaceName}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${menaceName} guide`}
            className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Final Boss: </dt>
            <dd className="inline font-semibold text-[var(--accent-gold-strong)]">
              {cleanSpoilerText(menace.finalBoss, spoilerSafe)} (Lv. {menace.bossLevel} ·{' '}
              {menace.bossHp} HP)
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Haven Camps: </dt>
            <dd className="inline">{menace.havenFloors.join(' · ')}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">
              Branch Directions:{' '}
            </dt>
            <dd className="inline">{cleanSpoilerText(menace.branchDirections, spoilerSafe)}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Key Loot: </dt>
            <dd className="inline">{cleanSpoilerText(menace.keyLoot, spoilerSafe)}</dd>
          </div>
        </dl>

        {menace.floorLoot.length > 0 && (
          <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5">
            <p className="mb-1.5 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
              Notable Floor-by-Floor Pickups
            </p>
            <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
              {menace.floorLoot.map((loot, idx) => (
                <li key={idx}>
                  <span className="font-mono font-semibold text-[var(--text-primary)]">
                    {loot.floor}:
                  </span>{' '}
                  <strong className="text-[var(--accent-gold-strong)]">{loot.item}</strong>
                  {loot.note ? ` — ${cleanSpoilerText(loot.note, spoilerSafe)}` : ''}
                </li>
              ))}
            </ul>
          </div>
        )}

        {menace.specialRule && (
          <div className="callout-crimson flex items-start gap-2 p-2.5 text-xs">
            <ShieldAlert
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
              aria-hidden="true"
            />
            <span className="font-semibold text-[var(--text-primary)]">
              Special Rule: {cleanSpoilerText(menace.specialRule, spoilerSafe)}
            </span>
          </div>
        )}

        {menace.missableWarning && (
          <div className="callout-crimson flex items-start gap-2 p-2.5 text-xs">
            <AlertTriangle
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
              aria-hidden="true"
            />
            <span className="font-semibold text-[var(--text-primary)]">
              Missable Warning: {cleanSpoilerText(menace.missableWarning, spoilerSafe)}
            </span>
          </div>
        )}

        {menace.tactics.length > 0 && (
          <ul className="space-y-1 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5 text-xs text-[var(--text-secondary)]">
            {menace.tactics.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="font-bold text-[var(--accent-gold-strong)]">•</span>
                <span>{cleanSpoilerText(tip, spoilerSafe)}</span>
              </li>
            ))}
          </ul>
        )}

        <NestedBossToggle
          enemyId={menace.linkedBestiaryId}
          toggleKey={`${stepId}::${menace.id}::boss::${menace.linkedBestiaryId}`}
          spoilerSafe={spoilerSafe}
          expandedDossiers={expandedDossiers}
          onToggleDossier={onToggleDossier}
        />
      </div>
    );
  }

  // 4. Side Quest Chain Briefing
  const sq = QUESTS_BY_ID.get(id);
  if (sq) {
    const chainName = cleanSpoilerText(sq.chain, spoilerSafe);
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`Side quest briefing for ${chainName}`}
        className="xv-folio-elevated xv-folio-astral space-y-2 p-3.5"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="rounded-[2px] border border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-astral-strong)]">
                Side Quest Chain · {sq.questCount} {sq.questCount === 1 ? 'Quest' : 'Quests'}
              </span>
              <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--text-secondary)]">
                {sq.region} · Starts {sq.chapterStart}
              </span>
            </div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {chainName}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${chainName} briefing`}
            className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {sq.cutoffNote && (
          <div className="callout-crimson flex items-start gap-2 p-2.5 text-xs">
            <AlertTriangle
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
              aria-hidden="true"
            />
            <span className="font-semibold text-[var(--text-primary)]">
              Cutoff Warning: {cleanSpoilerText(sq.cutoffNote, spoilerSafe)}
            </span>
          </div>
        )}

        <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Giver: </dt>
            <dd className="inline">{cleanSpoilerText(sq.giver, spoilerSafe)}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--accent-gold-strong)]">Key Rewards: </dt>
            <dd className="inline text-[var(--text-primary)]">
              {cleanSpoilerText(sq.keyRewards, spoilerSafe)}
            </dd>
          </div>
        </dl>

        <p className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Walkthrough Summary: </strong>
          {cleanSpoilerText(sq.walkthroughSummary, spoilerSafe)}
        </p>

        {sq.linkedBestiaryId && !stepIntelIdSet.has(sq.linkedBestiaryId) && (
          <NestedBossToggle
            enemyId={sq.linkedBestiaryId}
            toggleKey={`${stepId}::${sq.id}::boss::${sq.linkedBestiaryId}`}
            spoilerSafe={spoilerSafe}
            expandedDossiers={expandedDossiers}
            onToggleDossier={onToggleDossier}
          />
        )}
      </div>
    );
  }

  // 5. Hunt Milestone Briefing
  const hunt = HUNTS_BY_ID.get(id);
  if (hunt) {
    const huntName = cleanSpoilerText(hunt.name, spoilerSafe);
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`Hunt briefing for ${huntName}`}
        className="xv-folio-elevated xv-folio-astral space-y-2 p-3.5"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="rounded-[2px] border border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tabular-nums text-[var(--accent-astral-strong)]">
                Rank {hunt.rankRequired} Hunt · Lv. {hunt.level} · {hunt.stars}★
              </span>
              <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--text-secondary)]">
                {hunt.region}
              </span>
            </div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {huntName}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${huntName} briefing`}
            className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Target: </dt>
            <dd className="inline">{cleanSpoilerText(hunt.target, spoilerSafe)}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Outpost: </dt>
            <dd className="inline">{cleanSpoilerText(hunt.outpost, spoilerSafe)}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--accent-gold-strong)]">Reward: </dt>
            <dd className="inline text-[var(--text-primary)]">
              {cleanSpoilerText(hunt.reward, spoilerSafe)}
            </dd>
          </div>
        </dl>

        <p className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          {cleanSpoilerText(hunt.notes, spoilerSafe)}
        </p>

        {hunt.linkedBestiaryId && !stepIntelIdSet.has(hunt.linkedBestiaryId) && (
          <NestedBossToggle
            enemyId={hunt.linkedBestiaryId}
            toggleKey={`${stepId}::${hunt.id}::boss::${hunt.linkedBestiaryId}`}
            spoilerSafe={spoilerSafe}
            expandedDossiers={expandedDossiers}
            onToggleDossier={onToggleDossier}
          />
        )}
      </div>
    );
  }

  // 6. Datalog Archive Pickup Dossier
  const log = LOGS_BY_ID.get(id);
  if (log) {
    const logTitle = cleanSpoilerText(log.title, spoilerSafe);
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`Datalog pickup details for ${logTitle}`}
        className={`xv-folio-elevated space-y-2 p-3.5 ${
          log.missable ? 'xv-folio-crimson' : 'xv-folio-astral'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="rounded-[2px] border border-[var(--border-control)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--accent-astral-strong)]">
                Datalog · {log.category}
              </span>
              <span
                className={`rounded-[2px] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider ${
                  log.missable
                    ? 'bg-[var(--accent-crimson)] text-[var(--accent-crimson-ink)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                {log.chapterWindow}
              </span>
            </div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {logTitle}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${logTitle} details`}
            className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Exact Pickup Location: </strong>
          {cleanSpoilerText(log.location, spoilerSafe)}
        </p>
      </div>
    );
  }

  // 7. Recipe Dossier
  const recipe = RECIPES_BY_ID.get(id);
  if (recipe) {
    const recipeName = cleanSpoilerText(recipe.name, spoilerSafe);
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`Recipe details for ${recipeName}`}
        className={`xv-folio-elevated space-y-2 p-3.5 ${
          recipe.missable ? 'xv-folio-crimson' : ''
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--accent-gold-strong)]">
                <CampfireLadleIcon className="h-3 w-3" />
                <span>Recipe · {recipe.category}</span>
              </span>
              {recipe.missable && (
                <span className="rounded-[2px] bg-[var(--accent-crimson)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--accent-crimson-ink)]">
                  Missable
                </span>
              )}
            </div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {recipeName}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${recipeName} details`}
            className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
          <div>
            <dt className="inline font-semibold text-[var(--accent-gold-strong)]">Effects: </dt>
            <dd className="inline text-[var(--text-primary)]">
              {cleanSpoilerText(recipe.effects, spoilerSafe)}
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Ingredients: </dt>
            <dd className="inline">{cleanSpoilerText(recipe.ingredients, spoilerSafe)}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Unlock Method: </dt>
            <dd className="inline">{cleanSpoilerText(recipe.unlockMethod, spoilerSafe)}</dd>
          </div>
        </dl>
      </div>
    );
  }

  // 8. Fish Dossier
  const fish = FISH_BY_ID.get(id);
  if (fish) {
    const fishName = cleanSpoilerText(fish.name, spoilerSafe);
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`Fishing details for ${fishName}`}
        className="xv-folio-elevated xv-folio-astral space-y-2 p-3.5"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--accent-astral-strong)]">
                <Fish className="h-3 w-3" aria-hidden="true" />
                <span>
                  {fish.difficulty} · {fish.region}
                </span>
              </span>
            </div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {fishName}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${fishName} details`}
            className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Fishing Spot: </dt>
            <dd className="inline">{cleanSpoilerText(fish.spot, spoilerSafe)}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Time / Weather: </dt>
            <dd className="inline">{fish.timeOrWeather}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--accent-gold-strong)]">Best Lure: </dt>
            <dd className="inline text-[var(--text-primary)]">{fish.bestLure}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Angler Notes: </dt>
            <dd className="inline">{cleanSpoilerText(fish.notes, spoilerSafe)}</dd>
          </div>
        </dl>
      </div>
    );
  }

  // 9. DLC Episode Dossier
  const dlc = DLC_BY_ID.get(id);
  if (dlc) {
    const dlcTitle = cleanSpoilerText(dlc.title, spoilerSafe);
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`DLC episode guide for ${dlcTitle}`}
        className="xv-folio-elevated space-y-2 border-l-4 border-l-[var(--accent-gold)] p-3.5"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--accent-gold-strong)]">
                <DlcCrownIcon className="h-3 w-3" />
                <span>DLC Episode · {dlc.trophyCount} Trophies</span>
              </span>
              <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--text-secondary)]">
                {dlc.bundledInRoyal ? 'Included in Royal / Windows' : 'Sold Separately'}
              </span>
            </div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {dlcTitle}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${dlcTitle} guide`}
            className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Safe Play Point: </dt>
            <dd className="inline">
              {cleanSpoilerText(dlc.safePlayPoint, spoilerSafe)} (Spoiler Risk: {dlc.spoilerRisk})
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--accent-gold-strong)]">
              Carryover Rewards:{' '}
            </dt>
            <dd className="inline text-[var(--text-primary)]">
              {cleanSpoilerText(dlc.mainRewards, spoilerSafe)}
            </dd>
          </div>
        </dl>

        <div className="callout-gold p-2.5 text-xs text-[var(--text-primary)]">
          <strong>Missables &amp; Rank Note: </strong>
          {cleanSpoilerText(dlc.missableOrRankNote, spoilerSafe)}
        </div>

        <ul className="space-y-1 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5 text-xs text-[var(--text-secondary)]">
          {dlc.checklistSummary.map((line, idx) => (
            <li key={idx}>• {cleanSpoilerText(line, spoilerSafe)}</li>
          ))}
        </ul>

        {dlc.walkthroughSections && dlc.walkthroughSections.length > 0 && (
          <div className="space-y-2 pt-1">
            {dlc.walkthroughSections.map((sec, sIdx) => (
              <div
                key={sIdx}
                className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 text-xs"
              >
                <p className="mb-1 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                  {cleanSpoilerText(sec.title, spoilerSafe)}
                </p>
                <ul className="space-y-1 leading-relaxed text-[var(--text-secondary)]">
                  {sec.items.map((item, iIdx) => (
                    <li key={iIdx}>• {cleanSpoilerText(item, spoilerSafe)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 10. Achievement / Trophy Dossier
  const ach = ACHIEVEMENTS_BY_ID.get(id);
  if (ach) {
    const achName = cleanSpoilerText(ach.name, spoilerSafe);
    const condition = spoilerSafe
      ? cleanSpoilerText(ach.conditionSafe, true)
      : (ach.conditionReal ?? ach.conditionSafe);
    return (
      <div
        id={panelId}
        role="region"
        aria-label={`Achievement briefing for ${achName}`}
        className={`xv-folio-elevated space-y-2 p-3.5 ${
          ach.missable ? 'xv-folio-crimson' : ''
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--accent-gold-strong)]">
                <DlcCrownIcon className="h-3 w-3" />
                <span>{ach.pack}</span>
              </span>
              {ach.missable && (
                <span className="rounded-[2px] bg-[var(--accent-crimson)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--accent-crimson-ink)]">
                  Missable
                </span>
              )}
            </div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
              {achName}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${achName} briefing`}
            className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Condition: </dt>
            <dd className="inline">{condition}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[var(--accent-gold-strong)]">Guide Tip: </dt>
            <dd className="inline text-[var(--text-primary)]">
              {cleanSpoilerText(ach.guideTip, spoilerSafe)}
            </dd>
          </div>
        </dl>
      </div>
    );
  }

  return null;
}

export function ChaptersWalkthroughView({
  pendingAnchorId,
  onClearAnchor,
}: ChaptersWalkthroughViewProps) {
  const {
    state,
    isChecked,
    toggleChecked,
    setCheckedMany,
    setActiveChapter,
    setRouteBookmark,
    setHideCompleted,
  } = useGuideProgress();
  const { companion, toggleFocusMode, updateCompanionMeta } = useCompanionState();
  const wakeLock = useWakeLock();
  const [showFlowSvg, setShowFlowSvg] = useState(false);
  const [optionalRoute, setOptionalRoute] = useState<string | null>(null);
  const [focusedStepId, setFocusedStepId] = useState<string | null>(null);
  const [localAnchorId, setLocalAnchorId] = useState<string | null>(null);
  const [expandedDossiers, setExpandedDossiers] = useState<Record<string, boolean>>({});

  const toggleDossier = useCallback((key: string) => {
    setExpandedDossiers((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  const spoilerSafe = state.preferences.spoilerSafe;
  const hideCompleted = state.preferences.hideCompleted;
  const { playstyle, focusMode, checkedPickups } = companion;
  const activeModeMeta = PLAYSTYLE_OPTIONS[playstyle];
  const chapter = CHAPTERS_WALKTHROUGH[state.preferences.activeChapter - 1]!;
  const routeKey = `${chapter.chapter}:${playstyle}`;
  const showOptionalSteps = optionalRoute === routeKey;

  const includedSteps = useMemo(
    () => playstyle === '100%' ? chapter.steps : chapter.steps.filter((s) => isStepRequiredOrGuarded(s, playstyle)),
    [chapter.steps, playstyle],
  );
  const optionalCount = chapter.steps.length - includedSteps.length;
  const completedInChapter = includedSteps.filter((s) => isChecked(s.id)).length;
  const chapterPercent = Math.round((completedInChapter / includedSteps.length) * 100);

  const gateHasRemaining = (gate: ChapterStep['beforeGate'], completing?: string) =>
    gate?.checks.some((item) =>
      item.id !== completing &&
      isTierIncludedInPlaystyle(item.minPlaystyle, item.recoveryStatus, playstyle) &&
      !isCompanionOrTrackableChecked(item.id, state.checked, checkedPickups),
    ) ?? false;

  const stepNeedsAttention = (step: ChapterStep) =>
    !isChecked(step.id) || gateHasRemaining(step.beforeGate) || gateHasRemaining(step.afterGate);

  const targetStepId = chapter.steps.find((step) => step.id === pendingAnchorId)?.id ?? focusedStepId;
  const targetStep = chapter.steps.find((step) => step.id === targetStepId);
  const focusPool = showOptionalSteps || (targetStep && !isStepRequiredOrGuarded(targetStep, playstyle))
    ? chapter.steps
    : includedSteps;
  const currentStep = targetStep ?? focusPool.find(stepNeedsAttention) ?? focusPool[focusPool.length - 1]!;
  const focusedIndex = focusPool.indexOf(currentStep);
  const visibleSteps = focusMode
    ? [currentStep]
    : hideCompleted
      ? focusPool.filter((step) => step === targetStep || step.recoveryStatus === 'permanent' || stepNeedsAttention(step))
      : focusPool;

  const anchorId = pendingAnchorId ?? localAnchorId;
  useEffect(() => {
    if (!anchorId) return;
    if (pendingAnchorId && targetStep?.id === pendingAnchorId) setFocusedStepId(pendingAnchorId);
    const frame = window.requestAnimationFrame(() => {
      scrollAndFocusElement(anchorId);
      if (pendingAnchorId) onClearAnchor();
      else setLocalAnchorId(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [anchorId, pendingAnchorId, targetStep, onClearAnchor]);

  const nextCutoff = useMemo(
    () => findNextUpcomingCutoff(CHAPTERS_WALKTHROUGH, state.checked, checkedPickups, chapter.chapter, playstyle),
    [state.checked, checkedPickups, chapter.chapter, playstyle],
  );

  // Persist only spoiler-safe labels for the side-by-side companion.
  useEffect(() => {
    updateCompanionMeta({
      currentLabel: `${chapter.chapterCode} · ${cleanSpoilerText(currentStep.safeTitle ?? currentStep.title, true)}`,
      nextCutoff: nextCutoff
        ? `${nextCutoff.chapterCode}: ${cleanSpoilerText(nextCutoff.gateTitle, true)} (${nextCutoff.remainingCount} left)`
        : '',
    });
  }, [chapter.chapterCode, currentStep, nextCutoff, updateCompanionMeta]);

  const selectChapter = (chapterNumber: number) => {
    setFocusedStepId(null);
    setOptionalRoute(null);
    setActiveChapter(chapterNumber);
  };

  const goToStep = (chapterNumber: number, stepId: string, targetId = stepId) => {
    if (chapterNumber !== chapter.chapter) selectChapter(chapterNumber);
    setFocusedStepId(stepId);
    setLocalAnchorId(targetId);
  };

  const handleFocusToggle = () => {
    setFocusedStepId(null);
    toggleFocusMode();
  };

  const handleFocusPrev = () => {
    const previous = focusPool[focusedIndex - 1];
    if (previous) {
      goToStep(chapter.chapter, previous.id);
    } else if (chapter.chapter > 1) {
      const previousChapter = CHAPTERS_WALKTHROUGH[chapter.chapter - 2]!;
      goToStep(previousChapter.chapter, lastRouteStep(previousChapter.steps, playstyle).id);
    }
  };

  const handleFocusNext = () => {
    const next = focusPool[focusedIndex + 1];
    if (next) goToStep(chapter.chapter, next.id);
    else if (chapter.chapter < 15) selectChapter(chapter.chapter + 1);
  };

  const nextUnchecked = focusPool.find((step, index) => index > focusedIndex && stepNeedsAttention(step))
    ?? focusPool.find((step, index) => index < focusedIndex && stepNeedsAttention(step));
  const isStepCompleteAlready = isChecked(currentStep.id);
  const beforeGatePending = gateHasRemaining(currentStep.beforeGate);
  const afterGatePending = gateHasRemaining(currentStep.afterGate, currentStep.id);
  const routeComplete = chapter.chapter === 15 && isStepCompleteAlready &&
    !nextUnchecked && !beforeGatePending && !afterGatePending;

  const handleCompleteAndAdvance = () => {
    if (beforeGatePending) {
      goToStep(chapter.chapter, currentStep.id, `${currentStep.id}-before-gate`);
      return;
    }
    if (!isStepCompleteAlready) setCheckedMany([currentStep.id], true);
    if (afterGatePending) {
      goToStep(chapter.chapter, currentStep.id, `${currentStep.id}-after-gate`);
      return;
    }
    if (nextUnchecked) goToStep(chapter.chapter, nextUnchecked.id);
    else if (chapter.chapter < 15) {
      const nextChapter = CHAPTERS_WALKTHROUGH[chapter.chapter]!;
      const next = nextChapter.steps.find((step) => isStepRequiredOrGuarded(step, playstyle) && stepNeedsAttention(step));
      goToStep(nextChapter.chapter, (next ?? lastRouteStep(nextChapter.steps, playstyle)).id);
    }
  };

  const wakeLockMessage = !wakeLock.supported
    ? 'This browser does not support screen wake lock.'
    : wakeLock.status === 'active'
      ? 'Screen wake lock is active.'
      : wakeLock.status === 'requesting'
        ? 'Requesting screen wake lock…'
        : wakeLock.status === 'unavailable'
          ? 'Screen wake lock is unavailable. You can switch it off and try again.'
          : '';

  const canShowTravelMap = chapter.chapter >= 9;
  const umbraBanner = getUmbraStatusBanner(chapter.chapter, chapter.umbraStatus);

  const chapterTitle = spoilerSafe
    ? cleanSpoilerText(chapter.safeTitle, true)
    : chapter.realTitle;

  const isAtVeryStart = chapter.chapter === 1 && focusedIndex === 0;

  return (
    <div className="space-y-5">
      {/* CHAPTER 1-15 WAI-ARIA TABLIST & COMPANION CONTROLS */}
      <section className="xv-folio space-y-3 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-serif text-base font-normal uppercase tracking-[0.14em] text-[var(--text-primary)] sm:text-lg">
            <EngineBladeIcon className="h-4 w-4 shrink-0 text-[var(--accent-astral-strong)]" />
            <span>Chapters 1–15 Chronological Walkthrough</span>
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={focusMode}
              onClick={handleFocusToggle}
              className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                focusMode
                  ? 'xv-btn-active'
                  : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-astral)]'
              }`}
            >
              <Focus className="h-3.5 w-3.5 text-[var(--accent-astral-strong)]" aria-hidden="true" />
              <span>Focus / Current Step</span>
            </button>

            <button
              type="button"
              disabled={!wakeLock.supported}
              aria-pressed={wakeLock.enabled}
              aria-describedby={wakeLockMessage ? 'companion-wake-status' : undefined}
              onClick={wakeLock.toggle}
              title={
                wakeLock.supported
                  ? 'Keep your phone or tablet screen awake while following the walkthrough'
                  : 'Screen Wake Lock is not supported in this browser'
              }
              className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${
                wakeLock.status === 'active'
                  ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                  : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Keep Screen Awake</span>
            </button>

            {canShowTravelMap && (
              <button
                type="button"
                aria-expanded={showFlowSvg}
                onClick={() => setShowFlowSvg((prev) => !prev)}
                className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold"
              >
                <MapIcon
                  className="h-3.5 w-3.5 text-[var(--accent-gold-strong)]"
                  aria-hidden="true"
                />
                <span>Umbra &amp; Cutoff Flow Map</span>
                {showFlowSvg ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            )}

            {!focusMode && (
              <button
                type="button"
                aria-pressed={hideCompleted}
                onClick={() => setHideCompleted(!hideCompleted)}
                className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  hideCompleted
                    ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                    : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hide Completed</span>
              </button>
            )}
          </div>
        </div>

        {wakeLockMessage && (
          <p id="companion-wake-status" role="status" className="text-xs text-[var(--text-secondary)]">
            {wakeLockMessage}
          </p>
        )}

        {/* PLAYSTYLE MODE BAR (LOCAL-ONLY COMPANION SETTING) */}
        <div className="xv-stitch-divider flex flex-wrap items-center justify-between gap-2 pt-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-strong)]">
              Playstyle:
            </span>
            <PlaystyleSelector compact={true} />
          </div>
          {optionalCount > 0 && (
            <button
              type="button"
              aria-pressed={focusPool === chapter.steps}
              onClick={() => {
                setOptionalRoute(focusPool === chapter.steps ? null : routeKey);
                setFocusedStepId(null);
              }}
              className="xv-btn-ghost xv-touch-target px-2.5 py-1 text-xs font-medium text-[var(--accent-astral-strong)]"
            >
              {focusPool === chapter.steps ? 'Hide' : 'Show'} {optionalCount} Optional {optionalCount === 1 ? 'Step' : 'Steps'}
            </button>
          )}
        </div>

        {/* LIVE "NEXT MISSABLE CUTOFF" CALLOUT */}
        {nextCutoff ? (
          <div
            className={`${
              nextCutoff.kind === 'lockout' ? 'callout-crimson' : 'callout-astral'
            } flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs`}
          >
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
              <ShieldAlert
                className={`h-4 w-4 shrink-0 ${
                  nextCutoff.kind === 'lockout'
                    ? 'text-[var(--accent-crimson-strong)]'
                    : 'text-[var(--accent-astral-strong)]'
                }`}
                aria-hidden="true"
              />
              <span
                className={`font-hud font-bold uppercase tracking-wider ${
                  nextCutoff.kind === 'lockout'
                    ? 'text-[var(--accent-crimson-strong)]'
                    : 'text-[var(--accent-astral-strong)]'
                }`}
              >
                {nextCutoff.kind === 'lockout'
                  ? `${nextCutoff.chapter < chapter.chapter ? 'Earlier' : 'Next'} Missable Cutoff (${nextCutoff.chapterCode}):`
                  : chapter.chapter >= 9
                    ? `Next Umbra Cleanup Gate (${nextCutoff.chapterCode}):`
                    : `Next Optional Cleanup Gate (${nextCutoff.chapterCode}):`}
              </span>
              <span role="status" className="font-semibold text-[var(--text-primary)]">
                {nextCutoff.chapter > chapter.chapter
                  ? 'See the chapter checklist'
                  : <SpoilerText text={nextCutoff.gateTitle} />} · {nextCutoff.remainingCount} remaining
              </span>
              <span
                className={`xv-milepost ${
                  nextCutoff.kind === 'lockout' ? 'xv-milepost-crimson' : 'xv-milepost-astral'
                }`}
              >
                {nextCutoff.kind === 'lockout' && nextCutoff.cleanupCount > 0
                  ? `${nextCutoff.lockoutCount} Cutoff · ${nextCutoff.cleanupCount} Cleanup`
                  : nextCutoff.kind === 'lockout' ? 'Chapter Cutoff' : 'Route Cleanup'}
              </span>
              {nextCutoff.recoveryStatus && (
                <RecoveryBadge status={nextCutoff.recoveryStatus} chapter={chapter.chapter} />
              )}
            </div>
            <button
              type="button"
              onClick={() => goToStep(nextCutoff.chapter, nextCutoff.stepId, `${nextCutoff.stepId}-${nextCutoff.placement}-gate`)}
              className={`xv-btn-ghost xv-touch-target shrink-0 px-2.5 py-1 text-xs font-semibold ${
                nextCutoff.kind === 'lockout'
                  ? 'text-[var(--accent-crimson-strong)]'
                  : 'text-[var(--accent-astral-strong)]'
              }`}
            >
              Jump to {nextCutoff.chapterCode} →
            </button>
          </div>
        ) : (
          <div className="callout-emerald flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs">
            <div className="flex items-center gap-2 font-semibold text-[var(--accent-emerald-strong)]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>All Departure &amp; Cutoff Gates Cleared — Safe Route!</span>
            </div>
          </div>
        )}

        <div
          role="tablist"
          aria-label="Select Chapter 1 through 15"
          onKeyDown={(e) =>
            handleTabListKeyDown(
              e,
              CHAPTER_TAB_IDS,
              String(chapter.chapter),
              (next) => selectChapter(Number(next)),
              'chapter',
            )
          }
          className="flex flex-wrap gap-1.5"
        >
          {CHAPTERS_WALKTHROUGH.map((c) => {
            const selected = c.chapter === chapter.chapter;
            const modeSteps = c.steps.filter((s) => isStepRequiredOrGuarded(s, playstyle));
            const chDone = modeSteps.length > 0 && modeSteps.every((s) => isChecked(s.id));
            const hasCutoff = CHAPTER_CUTOFF_SET.has(c.chapter);
            return (
              <button
                key={c.chapter}
                id={`chapter-tab-${c.chapter}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="chapter-tabpanel"
                aria-label={`Chapter ${c.chapter}${hasCutoff ? ' (Missable Cutoff)' : ''}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectChapter(c.chapter)}
                className={`xv-touch-target relative inline-flex items-center gap-1 rounded-[2px] border px-2.5 py-1.5 font-mono text-xs font-semibold uppercase tabular-nums transition-colors ${
                  selected
                    ? 'border-2 border-[var(--border-regal)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]'
                    : chDone
                      ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                      : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--trim-gold)]'
                }`}
              >
                <span>C{c.chapter}</span>
                {hasCutoff && (
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      selected
                        ? 'bg-[var(--accent-gold-ink)]'
                        : 'bg-[var(--accent-crimson-strong)] ring-1 ring-[var(--bg-surface)]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {canShowTravelMap && showFlowSvg && (
          <div className="mt-4">
            <ChapterPonrFlowSvg chapter={chapter.chapter} />
          </div>
        )}
      </section>

      {/* ACTIVE CHAPTER PANEL */}
      <div
        id="chapter-tabpanel"
        role="tabpanel"
        aria-labelledby={`chapter-tab-${chapter.chapter}`}
        className="space-y-4"
      >
        {/* Chapter Hero Plate (compact in Focus Mode for couch/phone ergonomics) */}
        <section id={`chapter-${chapter.chapter}`} className="xv-folio xv-crest-rule overflow-hidden">
          {!focusMode && (
            <EosHighwayBanner chapter={chapter.chapter} className="h-20 w-full sm:h-24" />
          )}
          <div className="space-y-3 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="xv-milepost xv-milepost-gold">
                  {chapter.chapterCode}
                </span>
                {umbraBanner && (
                  <span className={`xv-milepost ${umbraBanner.classes}`}>
                    {umbraBanner.label}
                  </span>
                )}
                {focusMode && (
                  <span className="xv-milepost xv-milepost-astral">
                    Focus · Step {focusedIndex + 1}/{focusPool.length}
                  </span>
                )}
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent-gold-strong)]">
                {completedInChapter} / {includedSteps.length} {activeModeMeta.shortLabel} Steps (
                {chapterPercent}%)
              </span>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-xl">
                {chapterTitle}
              </h3>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-astral-strong)]">
                {chapter.regions}
              </p>
              {!focusMode && (
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {cleanSpoilerText(chapter.summary, spoilerSafe)}
                </p>
              )}
            </div>

            <RegaliaOdometerGauge
              variant="tachometer"
              tone={chapter.umbraStatus === 'one-way-corridor' ? 'crimson' : 'gold'}
              percent={chapterPercent}
              label={`${chapter.chapterCode} completion ${chapterPercent}%`}
              readout={`${completedInChapter}/${includedSteps.length} · ${chapterPercent}%`}
            />

            {chapter.cutoffWarning && (
              <div className="callout-crimson flex items-start gap-2.5 p-3.5 text-sm">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
                  aria-hidden="true"
                />
                <p className="font-medium text-[var(--text-primary)]">
                  {cleanSpoilerText(chapter.cutoffWarning, spoilerSafe)}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* STEP CARDS (100% ZERO-REDIRECT INLINE COLLAPSIBLE DOSSIERS) */}
        {visibleSteps.length === 0 ? (
          <div className="xv-folio p-6 text-center text-sm text-[var(--text-secondary)]">
            All visible {activeModeMeta.shortLabel} steps are checked. Turn off “Hide Completed” to review them.
          </div>
        ) : (
          <div className="space-y-3">
            {visibleSteps.map((step) => {
              const stepDone = isChecked(step.id);
              const badge = getStepKindBadge(step.kind);
              const bookmarkKey = `ch-${chapter.chapter}:${step.id}`;
              const isBookmarked = state.preferences.routeBookmark === bookmarkKey;
              const displayTitle = spoilerSafe
                ? cleanSpoilerText(step.safeTitle ?? step.title, true)
                : step.title;
              const linkedShops = (step.linkedShopIds ?? [])
                .map((sid) => SHOPS_BY_ID.get(sid))
                .filter((s): s is ShopEntry => Boolean(s));

              const { checkIds, intelIds, intelIdSet } = collectStepInlineIntel(step);
              const openCheckIds = checkIds.filter((cid) =>
                Boolean(expandedDossiers[`${step.id}::${cid}`]),
              );
              const openIntelIds = intelIds.filter((iid) =>
                Boolean(expandedDossiers[`${step.id}::${iid}`]),
              );

              return (
                <div key={step.id} className="space-y-3">
                  {/* Live "Before You Leave / Safe to Advance?" Pre-Step Cutoff Gate */}
                  {step.beforeGate && (
                    <BeforeYouLeave
                      id={`${step.id}-before-gate`}
                      gate={step.beforeGate}
                      chapter={chapter.chapter}
                    />
                  )}

                  <article
                    id={step.id}
                    className={`xv-folio p-4 sm:p-5 ${
                      step.kind === 'cutoff' || step.missable
                        ? 'xv-folio-crimson'
                        : step.kind === 'side'
                          ? 'xv-folio-astral'
                          : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                          <span className={`xv-milepost ${badge.classes}`}>
                            {badge.label}
                          </span>
                          <span className="xv-milepost xv-milepost-neutral">
                            {step.region}
                          </span>
                          {step.recoveryStatus && (
                            <RecoveryBadge status={step.recoveryStatus} chapter={chapter.chapter} />
                          )}
                        </div>
                        <XvCheckbox
                          checked={stepDone}
                          onChange={() => toggleChecked(step.id)}
                          label={displayTitle}
                        />
                      </div>

                      <button
                        type="button"
                        aria-pressed={isBookmarked}
                        onClick={() => setRouteBookmark(isBookmarked ? '' : bookmarkKey)}
                        className={`xv-touch-target inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          isBookmarked
                            ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-strong)]'
                            : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                      </button>
                    </div>

                    {/* Compact Mid-Combat Boss Quick-Card(s) — 100% Spoiler-Safe */}
                    {step.bossQuickCards && step.bossQuickCards.length > 0 && (
                      <div className="mt-3 space-y-2.5">
                        {step.bossQuickCards.map((card) => {
                          const enemy = BESTIARY_BY_ID.get(card.enemyId);
                          const name = card.name ?? enemy?.name ?? card.enemyId;
                          const safeName = enemy?.spoilerSafeName ?? name;
                          return (
                            <BossQuickCard
                              key={card.enemyId}
                              card={card}
                              name={name}
                              safeName={safeName}
                            />
                          );
                        })}
                      </div>
                    )}

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cleanSpoilerText(step.details, spoilerSafe)}
                    </p>

                  {playstyle === 'platinum' && (step.linkedPitioss || step.id === 'ch15-07') && (
                    <p className="callout-astral mt-2 px-2.5 py-2 text-xs text-[var(--text-primary)]">
                      {step.linkedPitioss
                        ? 'Trophy route: stop after Regalia Type-F. Pitioss is optional.'
                        : 'Trophy route: 80 side quests, 76 Datalogs, skills, Ascension and the platform’s obtainable achievements. The full Hunt list is optional.'}
                    </p>
                  )}

                  {step.tactics && step.tactics.length > 0 && (
                    <ul className="mt-3 space-y-1.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {step.tactics.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <AlertTriangle
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold-strong)]"
                            aria-hidden="true"
                          />
                          <span>{cleanSpoilerText(tip, spoilerSafe)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Collapsible Inline Dungeon / Pickup / Puzzle Route Guides (ZERO redirects) */}
                  {step.routeNotes && step.routeNotes.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {step.routeNotes.map((note, nIdx) => {
                        const routeKey = `${step.id}::route::${nIdx}`;
                        const isRouteOpen = Boolean(expandedDossiers[routeKey]);
                        const routePanelId = `route-${step.id}-${nIdx}`;

                        return (
                          <div
                            key={nIdx}
                            className="rounded-[3px] border border-[var(--border-control)] bg-[var(--bg-elevated)]"
                          >
                            <button
                              type="button"
                              aria-expanded={isRouteOpen}
                              aria-controls={isRouteOpen ? routePanelId : undefined}
                              onClick={() => toggleDossier(routeKey)}
                              className="xv-touch-target flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-inset)] sm:text-sm"
                            >
                              <span className="inline-flex items-center gap-2">
                                <MapIcon
                                  className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold-strong)]"
                                  aria-hidden="true"
                                />
                                <span>{cleanSpoilerText(note.heading, spoilerSafe)}</span>
                              </span>
                              {isRouteOpen ? (
                                <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                              )}
                            </button>
                            {isRouteOpen && (
                              <ol
                                id={routePanelId}
                                className="list-decimal space-y-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3 pl-7 pr-3.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                              >
                                {note.steps.map((line, lIdx) => (
                                  <li key={lIdx}>{cleanSpoilerText(line, spoilerSafe)}</li>
                                ))}
                              </ol>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Inline 9-Chamber Pitioss Ruins Walkthrough Toggle (Ch. 15 Step 3 — ZERO redirects) */}
                  {step.linkedPitioss && (
                    <div className="mt-3 rounded-[3px] border border-[var(--accent-crimson)] bg-[var(--bg-elevated)]">
                      <button
                        type="button"
                        aria-expanded={Boolean(expandedDossiers[`${step.id}::pitioss`])}
                        aria-controls={
                          expandedDossiers[`${step.id}::pitioss`]
                            ? `pitioss-inline-${step.id}`
                            : undefined
                        }
                        onClick={() => toggleDossier(`${step.id}::pitioss`)}
                        className="xv-touch-target flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-[var(--accent-crimson-strong)] transition-colors hover:bg-[var(--bg-inset)] sm:text-sm"
                      >
                        <span className="inline-flex items-center gap-2">
                          <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            Inline Pitioss Ruins — All 9 Chambers Step-by-Step Walkthrough
                          </span>
                        </span>
                        {expandedDossiers[`${step.id}::pitioss`] ? (
                          <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                      {expandedDossiers[`${step.id}::pitioss`] && (
                        <div
                          id={`pitioss-inline-${step.id}`}
                          className="space-y-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs"
                        >
                          <div className="callout-crimson p-2.5 font-semibold text-[var(--text-primary)]">
                            {PITIOSS_PREP_NOTES.exitSaveRule}
                          </div>
                          <p className="text-[var(--text-secondary)]">
                            <strong className="text-[var(--text-primary)]">
                              Pre-Entry Inventory Caps:{' '}
                            </strong>
                            {PITIOSS_PREP_NOTES.inventoryCaps}
                          </p>
                          <div className="space-y-2">
                            {PITIOSS_CHAMBERS.map((chamber) => {
                              const cKey = `${step.id}::pitioss::${chamber.id}`;
                              const cOpen = Boolean(expandedDossiers[cKey]);
                              return (
                                <div
                                  key={chamber.id}
                                  className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                                >
                                  <button
                                    type="button"
                                    aria-expanded={cOpen}
                                    onClick={() => toggleDossier(cKey)}
                                    className="xv-touch-target flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-inset)]"
                                  >
                                    <span>
                                      <span className="font-mono text-[var(--accent-gold-strong)]">
                                        Chamber {chamber.number}/9:
                                      </span>{' '}
                                      {chamber.name}
                                    </span>
                                    {cOpen ? (
                                      <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    ) : (
                                      <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    )}
                                  </button>
                                  {cOpen && (
                                    <div className="space-y-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-secondary)]">
                                      <p className="font-medium text-[var(--text-primary)]">
                                        {chamber.summary}
                                      </p>
                                      <p>
                                        <strong className="text-[var(--accent-gold-strong)]">
                                          Key Loot:{' '}
                                        </strong>
                                        {chamber.keyPickups}
                                      </p>
                                      <ol className="list-decimal space-y-1 pl-4 leading-relaxed">
                                        {chamber.steps.map((cStep, sIdx) => (
                                          <li key={sIdx}>{cStep}</li>
                                        ))}
                                      </ol>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Inline New Shop Stock & Recommended Buys (<details> disclosure — ZERO redirects) */}
                  {linkedShops.length > 0 && <InlineShopStock shops={linkedShops} stepId={step.id} />}

                  {/* Inline Checkable Route Pickups & Missable Checks */}
                  {step.pickupChecks && step.pickupChecks.length > 0 && (
                    <StepPickupChecklist pickups={step.pickupChecks} chapter={chapter.chapter} />
                  )}

                  {/* Inline checkIds sub-pills with in-place collapsible detail toggles (ZERO redirects) */}
                  {checkIds.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <p className="font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        Linked Checklist Items — Click Arrow for Details
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {checkIds.map((cid) => {
                          const cidDone = isChecked(cid);
                          const cidLabel = getCheckPillLabel(cid, spoilerSafe);
                          const canExpand = hasInlineDossier(cid);
                          const dossierKey = `${step.id}::${cid}`;
                          const isOpen = Boolean(expandedDossiers[dossierKey]);
                          const panelId = `details-${step.id}-${cid}`;

                          return (
                            <div
                              key={cid}
                              className="inline-flex max-w-full items-stretch overflow-hidden rounded-[3px] border border-[var(--border-control)] bg-[var(--bg-inset)]"
                            >
                              <button
                                type="button"
                                aria-pressed={cidDone}
                                onClick={() => toggleChecked(cid)}
                                className={`xv-touch-target inline-flex min-w-0 items-center gap-1.5 px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                                  cidDone
                                    ? 'bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border ${
                                    cidDone
                                      ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-strong)] text-[var(--bg-surface)]'
                                      : 'border-[var(--border-control)] bg-[var(--bg-surface)] text-transparent'
                                  }`}
                                >
                                  <Check className="h-3 w-3 stroke-[3]" />
                                </span>
                                <span className="truncate">{cidLabel}</span>
                              </button>
                              {canExpand && (
                                <button
                                  type="button"
                                  aria-expanded={isOpen}
                                  aria-controls={isOpen ? panelId : undefined}
                                  aria-label={`${isOpen ? 'Hide' : 'Show'} inline briefing for ${cidLabel}`}
                                  title={`${isOpen ? 'Hide' : 'Show'} inline briefing`}
                                  onClick={() => toggleDossier(dossierKey)}
                                  className={`xv-touch-target inline-flex shrink-0 items-center justify-center border-l border-[var(--border-control)] px-2 transition-colors ${
                                    isOpen
                                      ? 'bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                                      : 'bg-[var(--bg-elevated)] text-[var(--accent-astral-strong)] hover:bg-[var(--accent-astral-soft)]'
                                  }`}
                                >
                                  {isOpen ? (
                                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                                  ) : (
                                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                                  )}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {openCheckIds.length > 0 && (
                        <div className="space-y-2.5 pt-1">
                          {openCheckIds.map((cid) => (
                            <InlineDossierCard
                              key={cid}
                              id={cid}
                              panelId={`details-${step.id}-${cid}`}
                              stepId={step.id}
                              stepIntelIdSet={intelIdSet}
                              spoilerSafe={spoilerSafe}
                              expandedDossiers={expandedDossiers}
                              onToggleDossier={toggleDossier}
                              onClose={() => toggleDossier(`${step.id}::${cid}`)}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Inline Field Intel Dossier Toggles (Enemies + non-checkId Linked Briefings) */}
                  {intelIds.length > 0 && (
                    <div className="mt-3 space-y-2.5 border-t border-[var(--border-subtle)] pt-3">
                      <div className="flex flex-wrap gap-2">
                        {intelIds.map((iid) => {
                          const meta = getIntelButtonMeta(iid, spoilerSafe);
                          if (!meta) return null;
                          const dossierKey = `${step.id}::${iid}`;
                          const isOpen = Boolean(expandedDossiers[dossierKey]);
                          const panelId = `details-${step.id}-${iid}`;

                          return (
                            <button
                              key={iid}
                              type="button"
                              aria-expanded={isOpen}
                              aria-controls={isOpen ? panelId : undefined}
                              onClick={() => toggleDossier(dossierKey)}
                              className={`xv-touch-target inline-flex max-w-full items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-left text-xs font-semibold transition-colors ${
                                isOpen
                                  ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--text-primary)]'
                                  : `border-[var(--border-control)] bg-[var(--bg-elevated)] hover:border-[var(--accent-gold)] ${meta.accentClasses}`
                              }`}
                            >
                              {meta.icon === 'enemy' && (
                                <Swords
                                  className="h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
                                  aria-hidden="true"
                                />
                              )}
                              {meta.icon === 'arm' && (
                                <RoyalArmIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold-strong)]" />
                              )}
                              {meta.icon === 'quest' && (
                                <TipsterHuntIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-astral-strong)]" />
                              )}
                              {meta.icon === 'log' && (
                                <RingOfLuciiIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-astral-strong)]" />
                              )}
                              <span>{meta.label}</span>
                              {isOpen ? (
                                <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {openIntelIds.length > 0 && (
                        <div className="space-y-2.5">
                          {openIntelIds.map((iid) => (
                            <InlineDossierCard
                              key={iid}
                              id={iid}
                              panelId={`details-${step.id}-${iid}`}
                              stepId={step.id}
                              stepIntelIdSet={intelIdSet}
                              spoilerSafe={spoilerSafe}
                              expandedDossiers={expandedDossiers}
                              onToggleDossier={toggleDossier}
                              onClose={() => toggleDossier(`${step.id}::${iid}`)}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  </article>

                  {/* Live "Before You Leave / Safe to Advance?" Post-Step Cutoff Gate */}
                  {step.afterGate && (
                    <BeforeYouLeave
                      id={`${step.id}-after-gate`}
                      gate={step.afterGate}
                      chapter={chapter.chapter}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* FOCUS MODE THUMB-FRIENDLY BOTTOM NAVIGATION BAR OR CHAPTER PREV/NEXT BAR */}
        {focusMode ? (
          <nav aria-label="Current step controls" className="xv-folio xv-folio-astral sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-2 p-2.5">
            <button
              type="button"
              disabled={isAtVeryStart}
              onClick={handleFocusPrev}
              className="xv-btn-ghost xv-touch-target inline-flex min-h-[44px] items-center gap-1 px-2.5 py-2 text-sm font-semibold disabled:opacity-45"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Prev
            </button>
            <button
              type="button"
              disabled={routeComplete}
              onClick={handleCompleteAndAdvance}
              className="xv-regal-cta xv-touch-target inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 px-2.5 py-2 text-xs disabled:opacity-45 sm:flex-none sm:text-sm"
            >
              {routeComplete ? 'Route Complete' : beforeGatePending || (isStepCompleteAlready && afterGatePending)
                ? 'Review Cutoff Checks'
                : isStepCompleteAlready ? 'Advance to Next Step' : 'Complete Step & Advance'}
              {!routeComplete && <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
            </button>
            {!routeComplete && (focusedIndex < focusPool.length - 1 || chapter.chapter < 15) && (
              <button type="button" onClick={handleFocusNext} className="xv-btn-ghost xv-touch-target px-2.5 py-2 text-xs font-semibold">
                Skip for Now
              </button>
            )}
          </nav>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              disabled={chapter.chapter <= 1}
              onClick={() => selectChapter(chapter.chapter - 1)}
              className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold disabled:opacity-45 sm:text-sm"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous Chapter</span>
            </button>
            <button
              type="button"
              disabled={chapter.chapter >= 15}
              onClick={() => selectChapter(chapter.chapter + 1)}
              className="xv-regal-cta xv-touch-target inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm disabled:opacity-45"
            >
              <span>Next Chapter</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Per-chapter Scratchpad */}
        {!focusMode && (
          <ScratchpadBox
            noteKey={`ch-${chapter.chapter}-notes`}
            label={`Chapter ${chapter.chapter} Field Notes`}
            placeholder={`Track your Chapter ${chapter.chapter} pickups, remaining photos, Cid parts, or boss loadouts…`}
          />
        )}
      </div>
    </div>
  );
}

export default ChaptersWalkthroughView;
