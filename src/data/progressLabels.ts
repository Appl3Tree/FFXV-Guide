import { CHAPTERS_WALKTHROUGH } from './chaptersWalkthrough';
import { DLC_EPISODES, FFXV_ACHIEVEMENTS } from './dlcAndAchievements';
import { FFXV_DATALOG_ARCHIVES } from './gearArchivesShops';
import { HUNT_MILESTONES, SIDE_QUEST_CHAINS } from './huntsAndQuests';
import { KEY_FISH, KEY_RECIPES } from './recipesAndFishing';
import { MENACE_DUNGEONS, ROYAL_ARMS } from './royalArmsAndMenace';
import { cleanSpoilerText } from '../lib/spoiler';

interface LabelPair {
  safe: string;
  full: string;
}

let cachedLabels: Map<string, LabelPair> | null = null;

function buildLabelMap(): Map<string, LabelPair> {
  if (cachedLabels) return cachedLabels;
  const map = new Map<string, LabelPair>();

  for (const ch of CHAPTERS_WALKTHROUGH) {
    for (const step of ch.steps) {
      const safeTitle = cleanSpoilerText(step.safeTitle ?? step.title, true);
      map.set(step.id, {
        safe: `${ch.chapterCode} · ${safeTitle}`,
        full: `${ch.chapterCode} · ${step.title}`,
      });
    }
  }

  for (const arm of ROYAL_ARMS) {
    const safeName = cleanSpoilerText(arm.name, true);
    map.set(arm.id, {
      safe: `Royal Arm #${arm.number}: ${safeName}`,
      full: `Royal Arm #${arm.number}: ${arm.name}`,
    });
  }

  for (const menace of MENACE_DUNGEONS) {
    const safeName = cleanSpoilerText(menace.name, true);
    map.set(menace.id, {
      safe: `Menace #${menace.order}: ${safeName} (${menace.floors}F)`,
      full: `Menace #${menace.order}: ${menace.name} (${menace.floors}F)`,
    });
  }

  for (const sq of SIDE_QUEST_CHAINS) {
    const safeName = cleanSpoilerText(sq.chain, true);
    map.set(sq.id, {
      safe: `Side Quest: ${safeName}`,
      full: `Side Quest: ${sq.chain}`,
    });
  }

  for (const hunt of HUNT_MILESTONES) {
    const safeName = cleanSpoilerText(hunt.name, true);
    map.set(hunt.id, {
      safe: `Hunt (Rank ${hunt.rankRequired}): ${safeName}`,
      full: `Hunt (Rank ${hunt.rankRequired}): ${hunt.name}`,
    });
  }

  for (const log of FFXV_DATALOG_ARCHIVES) {
    const safeTitle = cleanSpoilerText(log.title, true);
    map.set(log.id, {
      safe: `Datalog (${log.category}): ${safeTitle}`,
      full: `Datalog (${log.category}): ${log.title}`,
    });
  }

  for (const rec of KEY_RECIPES) {
    const safeName = cleanSpoilerText(rec.name, true);
    map.set(rec.id, {
      safe: `Recipe: ${safeName}`,
      full: `Recipe: ${rec.name}`,
    });
  }

  for (const fish of KEY_FISH) {
    const safeName = cleanSpoilerText(fish.name, true);
    map.set(fish.id, {
      safe: `Fish: ${safeName} (${fish.region})`,
      full: `Fish: ${fish.name} (${fish.region})`,
    });
  }

  for (const dlc of DLC_EPISODES) {
    const safeTitle = cleanSpoilerText(dlc.title, true);
    map.set(dlc.id, {
      safe: `DLC: ${safeTitle}`,
      full: `DLC: ${dlc.title}`,
    });
  }

  for (const ach of FFXV_ACHIEVEMENTS) {
    const safeName = cleanSpoilerText(ach.name, true);
    map.set(ach.id, {
      safe: `Achievement (${ach.pack}): ${safeName}`,
      full: `Achievement (${ach.pack}): ${ach.name}`,
    });
  }

  cachedLabels = map;
  return map;
}

export function getProgressLabel(id: string, spoilerSafe: boolean = true): string {
  const entry = buildLabelMap().get(id);
  if (entry) return spoilerSafe ? entry.safe : entry.full;
  return cleanSpoilerText(id, spoilerSafe);
}
