import { FFXV_BESTIARY, formatBestiaryHp } from '../data/bestiary';
import { CHAPTERS_WALKTHROUGH } from '../data/chaptersWalkthrough';
import { DLC_EPISODES, FFXV_ACHIEVEMENTS } from '../data/dlcAndAchievements';
import {
  FFXV_ACCESSORIES,
  FFXV_DATALOG_ARCHIVES,
  FFXV_SHOPS,
  FFXV_WEAPONS,
  TOTOMOSTRO_PRIZES,
} from '../data/gearArchivesShops';
import { ALL_102_HUNTS, HUNT_MILESTONES, SIDE_QUEST_CHAINS } from '../data/huntsAndQuests';
import { KEY_FISH, KEY_RECIPES } from '../data/recipesAndFishing';
import { MENACE_DUNGEONS, PITIOSS_CHAMBERS, ROYAL_ARMS } from '../data/royalArmsAndMenace';
import type { ScopeTag, SearchResultItem } from '../types/guide';
import { cleanSpoilerText } from './spoiler';

function foldSearch(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑–—]/g, '-')
    .replace(/Ω/g, 'omega')
    .toLowerCase();
}

export function buildSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  function pushItem(raw: {
    id: string;
    title: string;
    subtitle: string;
    badge: string;
    targetView: SearchResultItem['targetView'];
    targetChapter?: number;
    targetAnchorId?: string;
    keywords: string;
    tags: ScopeTag[];
  }): void {
    const title = cleanSpoilerText(raw.title, spoilerSafe);
    const subtitle = cleanSpoilerText(raw.subtitle, spoilerSafe);
    const badge = cleanSpoilerText(raw.badge, spoilerSafe);
    const cleanedKeywords = cleanSpoilerText(
      `${title} ${subtitle} ${badge} ${raw.keywords}`,
      spoilerSafe,
    );

    items.push({
      id: raw.id,
      title,
      subtitle,
      badge,
      targetView: raw.targetView,
      targetChapter: raw.targetChapter,
      targetAnchorId: raw.targetAnchorId,
      searchText: foldSearch(cleanedKeywords),
      tags: raw.tags,
    });
  }

  // 1. All 15 Chapters & 64 Walkthrough Steps
  for (const ch of CHAPTERS_WALKTHROUGH) {
    const chTitle = spoilerSafe ? ch.safeTitle : ch.realTitle;
    const chTags: ScopeTag[] = ch.chapter === 15 ? ['postgame'] : ['base'];
    if (ch.cutoffWarning) chTags.push('missable');

    pushItem({
      id: `search-ch-${String(ch.chapter).padStart(2, '0')}`,
      title: `${ch.chapterCode}: ${chTitle}`,
      subtitle: `${ch.regions} — ${ch.summary}`,
      badge: ch.cutoffWarning ? 'Chapter · Cutoff' : 'Chapter',
      targetView: 'chapters',
      targetChapter: ch.chapter,
      targetAnchorId: `chapter-${ch.chapter}`,
      keywords: `chapter ${ch.chapter} ${ch.chapterCode} walkthrough ${ch.regions} ${ch.cutoffWarning ?? ''} ${ch.umbraStatus}`,
      tags: chTags,
    });

    for (const step of ch.steps) {
      const stepTitle = spoilerSafe ? step.safeTitle ?? step.title : step.title;
      const stepTags: ScopeTag[] = [];
      if (step.kind === 'postgame') stepTags.push('postgame');
      else stepTags.push('base');
      if (step.missable || step.kind === 'cutoff' || step.kind === 'missable') {
        stepTags.push('missable');
      }

      const routeText =
        step.routeNotes?.map((r) => `${r.heading} ${r.steps.join(' ')}`).join(' ') ?? '';
      pushItem({
        id: `search-step-${step.id}`,
        title: stepTitle,
        subtitle: `${ch.chapterCode} · ${step.region} — ${step.details}`,
        badge: step.kind === 'cutoff' ? `${ch.chapterCode} Cutoff` : `${ch.chapterCode} Step`,
        targetView: 'chapters',
        targetChapter: ch.chapter,
        targetAnchorId: step.id,
        keywords: `walkthrough step ${ch.chapterCode} chapter ${ch.chapter} ${step.region} ${step.kind} ${step.details} ${step.tactics?.join(' ') ?? ''} ${routeText}`,
        tags: stepTags,
      });
    }
  }

  // 2. All 13 Royal Arms
  for (const arm of ROYAL_ARMS) {
    pushItem({
      id: `search-${arm.id}`,
      title: arm.name,
      subtitle: `Royal Arm #${arm.number} (${arm.weaponType}, ${arm.attack} ATK) · ${arm.location}`,
      badge: arm.mandatory ? 'Royal Arm · Story' : 'Royal Arm · Optional',
      targetView: 'arms-menace',
      targetAnchorId: arm.id,
      keywords: `royal arm tomb ${arm.number} ${arm.weaponType} ${arm.attack} ${arm.statModifiers} ${arm.trait} ${arm.region} ${arm.chapterWindow} founder king sigil armiger unleashed`,
      tags: arm.tags,
    });
  }

  // 3. All 8 Menace Beneath Lucis Dungeons
  for (const menace of MENACE_DUNGEONS) {
    const floorLootText = menace.floorLoot
      .map((l) => `${l.floor} ${l.item} ${l.note ?? ''}`)
      .join(' ');
    pushItem({
      id: `search-${menace.id}`,
      title: menace.name,
      subtitle: `Menace #${menace.order} (Lv. ${menace.recommendedLevel}, ${menace.floors}F / ${menace.camps} camps) · Boss: ${menace.finalBoss} · ${menace.keyLoot}`,
      badge: `Menace ${menace.floors}F`,
      targetView: 'arms-menace',
      targetAnchorId: menace.id,
      keywords: `menace beneath lucis sealed dungeon ezma sealbreaker key ${menace.region} ${menace.havenFloors.join(' ')} ${menace.branchDirections} ${menace.finalBoss} ${menace.bossHp} ${menace.keyLoot} ${floorLootText} ${menace.specialRule ?? ''} ${menace.missableWarning ?? ''} ${menace.tactics.join(' ')}`,
      tags: menace.tags,
    });
  }

  // 3b. All 9 Pitioss Ruins Sequential Chambers
  for (const chamber of PITIOSS_CHAMBERS) {
    pushItem({
      id: `search-${chamber.id}`,
      title: `Pitioss Chamber ${chamber.number}: ${chamber.name}`,
      subtitle: `${chamber.summary} · Loot: ${chamber.keyPickups}`,
      badge: `Pitioss ${chamber.number}/9`,
      targetView: 'arms-menace',
      targetAnchorId: chamber.id,
      keywords: `pitioss ruins stealing the past black hood genji gloves platforming chamber ${chamber.number} ${chamber.name} ${chamber.keyPickups} ${chamber.steps.join(' ')}`,
      tags: ['postgame'],
    });
  }

  // 4. All 24 Tracked Hunt Milestones
  for (const hunt of HUNT_MILESTONES) {
    pushItem({
      id: `search-${hunt.id}`,
      title: hunt.name,
      subtitle: `Rank ${hunt.rankRequired} Hunt (${hunt.stars}★, Lv. ${hunt.level}) · ${hunt.target} · ${hunt.outpost} — ${hunt.reward}`,
      badge: `Hunt R${hunt.rankRequired}`,
      targetView: 'hunts-quests',
      targetAnchorId: hunt.id,
      keywords: `hunt bounty tipster hunter rank ${hunt.rankRequired} ${hunt.target} ${hunt.outpost} ${hunt.region} ${hunt.reward} ${hunt.notes}`,
      tags: hunt.tags,
    });
  }

  // 4b. Complete 102 Tipster Hunts Directory
  for (const th of ALL_102_HUNTS) {
    pushItem({
      id: `search-${th.id}`,
      title: th.name,
      subtitle: `Tipster Hunt #${th.number} (${th.stars}★, Lv. ${th.level}, ${th.timeOfDay}) · ${th.target} · ${th.outpost} — ${th.reward}`,
      badge: `Hunt #${th.number}`,
      targetView: 'hunts-quests',
      targetAnchorId: th.id,
      keywords: `hunt bounty tipster directory ${th.outpost} ${th.tipster} ${th.region} ${th.target} ${th.timeOfDay} ${th.rankOrPrereq} rank ${th.rankRequired} ${th.reward}`,
      tags: th.rankRequired >= 7 || th.level >= 55 ? ['postgame'] : ['base'],
    });
  }

  // 5. All 22 Side Quest Chains
  for (const sq of SIDE_QUEST_CHAINS) {
    pushItem({
      id: `search-${sq.id}`,
      title: sq.chain,
      subtitle: `${sq.giver} (${sq.region}, ${sq.chapterStart}) · ${sq.keyRewards}`,
      badge: sq.cutoffNote ? 'Side Quest · Missable' : 'Side Quest',
      targetView: 'hunts-quests',
      targetAnchorId: sq.id,
      keywords: `side quest sidequest chain ${sq.giver} ${sq.region} ${sq.chapterStart} ${sq.keyRewards} ${sq.cutoffNote ?? ''} ${sq.walkthroughSummary}`,
      tags: sq.tags,
    });
  }

  // 6. All 28 Key Recipes
  for (const rec of KEY_RECIPES) {
    pushItem({
      id: `search-${rec.id}`,
      title: rec.name,
      subtitle: `${rec.category} · ${rec.effects} — ${rec.unlockMethod}`,
      badge: rec.missable ? 'Recipe · Missable' : 'Recipe',
      targetView: 'recipes-fishing',
      targetAnchorId: rec.id,
      keywords: `recipe cooking ignis meal food ${rec.category} ${rec.effects} ${rec.ingredients} ${rec.unlockMethod}`,
      tags: rec.tags,
    });
  }

  // 7. All 28 Key Fish
  for (const fish of KEY_FISH) {
    pushItem({
      id: `search-${fish.id}`,
      title: fish.name,
      subtitle: `${fish.difficulty} (${fish.region}) · ${fish.spot} · Lure: ${fish.bestLure}`,
      badge: fish.difficulty === 'Royal Vessel' ? 'Fish · Boat' : 'Fish',
      targetView: 'recipes-fishing',
      targetAnchorId: fish.id,
      keywords: `fish fishing angling noctis lure rod reel ${fish.region} ${fish.spot} ${fish.timeOrWeather} ${fish.bestLure} ${fish.difficulty} ${fish.notes}`,
      tags: fish.tags,
    });
  }

  // 8. Bestiary Entries
  for (const enemy of FFXV_BESTIARY) {
    const enemyName = spoilerSafe ? enemy.spoilerSafeName ?? enemy.name : enemy.name;
    const statParts: string[] = [];
    if (enemy.level) statParts.push(`Lv. ${enemy.level}`);
    if (enemy.hp) statParts.push(formatBestiaryHp(enemy.hp));
    const statLabel = statParts.length > 0 ? ` (${statParts.join(', ')})` : '';
    pushItem({
      id: `search-${enemy.id}`,
      title: enemyName,
      subtitle: `${enemy.category}${statLabel} · ${enemy.category === 'Astral' ? enemy.weaknesses.join(', ') : `Weak: ${enemy.weaknesses.join(', ')}`} · ${enemy.location}`,
      badge: enemy.category,
      targetView: 'bestiary',
      targetAnchorId: enemy.id,
      keywords: `bestiary enemy boss almanac ${enemy.category} ${enemy.region} ${enemy.level ?? ''} ${enemy.hp ?? ''} ${enemy.weaknesses.join(' ')} ${enemy.resistances.join(' ')} ${enemy.drops} ${enemy.breakDrop ?? ''} ${enemy.location} ${enemy.missableCutoff ?? ''} ${enemy.tactics}`,
      tags: enemy.tags,
    });
  }

  // 9. All 41 Weapons
  for (const wpn of FFXV_WEAPONS) {
    pushItem({
      id: `search-${wpn.id}`,
      title: wpn.name,
      subtitle: `${wpn.category} (${wpn.weaponClass}) · ${wpn.source}${wpn.materialOrCost ? ` · ${wpn.materialOrCost}` : ''}`,
      badge: wpn.category,
      targetView: 'gear-archives',
      targetAnchorId: wpn.id,
      keywords: `weapon gear arm ${wpn.category} ${wpn.weaponClass} ${wpn.source} ${wpn.materialOrCost ?? ''} ${wpn.notes} ${wpn.droppedBy?.map((d) => d.enemyName).join(' ') ?? ''}`,
      tags: wpn.tags,
    });
  }

  // 10. All 22 Accessories
  for (const acc of FFXV_ACCESSORIES) {
    pushItem({
      id: `search-${acc.id}`,
      title: acc.name,
      subtitle: `${acc.effect} · ${acc.source}`,
      badge: 'Accessory',
      targetView: 'gear-archives',
      targetAnchorId: acc.id,
      keywords: `accessory equipment gear ${acc.effect} ${acc.source} ${acc.notes ?? ''} ${acc.droppedBy?.map((d) => d.enemyName).join(' ') ?? ''}`,
      tags: acc.tags,
    });
  }

  // 11. All 31 Datalog Archive Entries (24 Missables + 7 Category Milestones = 94 Total)
  for (const log of FFXV_DATALOG_ARCHIVES) {
    pushItem({
      id: `search-${log.id}`,
      title: log.title,
      subtitle: `Datalog · ${log.category} (${log.chapterWindow}) — ${log.location}`,
      badge: log.missable ? 'Datalog · Missable' : `Datalog · ${log.category}`,
      targetView: 'gear-archives',
      targetAnchorId: log.id,
      keywords: `datalog archive pursuit of knowledge ${log.category} ${log.chapterWindow} ${log.location}`,
      tags: log.tags,
    });
  }

  // 12. Shops & Outposts
  for (const shop of FFXV_SHOPS) {
    const stock = shop.notableStock.map((note) => typeof note === 'string' ? note : note.text);
    pushItem({
      id: `search-${shop.id}`,
      title: shop.name,
      subtitle: `${shop.region} (${shop.chapterAccess}) · ${stock[0] ?? ''}`,
      badge: 'Shop',
      targetView: 'gear-archives',
      targetAnchorId: shop.id,
      keywords: `shop merchant vendor outpost store ${shop.region} ${shop.chapterAccess} ${stock.join(' ')} ${shop.tip}`,
      tags: ['base'],
    });
  }

  // 13. All 13 Totomostro Prizes
  for (const toto of TOTOMOSTRO_PRIZES) {
    pushItem({
      id: `search-${toto.id}`,
      title: toto.prize,
      subtitle: `Totomostro Arena · ${toto.medals} (${toto.worthIt}) — ${toto.notes}`,
      badge: 'Totomostro',
      targetView: 'gear-archives',
      targetAnchorId: toto.id,
      keywords: `totomostro arena altissia medals bet prize ${toto.medals} ${toto.worthIt} ${toto.notes}`,
      tags: ['base'],
    });
  }

  // 14. All 4 DLC Episodes
  for (const dlc of DLC_EPISODES) {
    const guideText =
      dlc.walkthroughSections?.map((s) => `${s.title} ${s.items.join(' ')}`).join(' ') ?? '';
    pushItem({
      id: `search-${dlc.id}`,
      title: dlc.title,
      subtitle: `Safe Point: ${dlc.safePlayPoint} · ${dlc.trophyCount} Trophies · ${dlc.mainRewards}`,
      badge: dlc.bundledInRoyal ? 'DLC · Bundled' : 'DLC · Separate',
      targetView: 'dlc-trophies',
      targetAnchorId: dlc.id,
      keywords: `dlc episode expansion ${dlc.safePlayPoint} ${dlc.spoilerRisk} ${dlc.mainRewards} ${dlc.missableOrRankNote} ${dlc.checklistSummary.join(' ')} ${guideText}`,
      tags: dlc.tags,
    });
  }

  // 15. All 65 Achievements / Trophies
  for (const ach of FFXV_ACHIEVEMENTS) {
    const condition = spoilerSafe ? ach.conditionSafe : ach.conditionReal ?? ach.conditionSafe;
    pushItem({
      id: `search-${ach.id}`,
      title: ach.name,
      subtitle: `${ach.pack} · ${condition}`,
      badge: ach.ps4Only
        ? 'PS4 Platinum'
        : ach.consoleDiscontinued
          ? 'Comrades · Platform Split'
          : ach.pack,
      targetView: 'dlc-trophies',
      targetAnchorId: ach.id,
      keywords: `achievement trophy ${ach.pack} ${condition} ${ach.guideTip}`,
      tags: ach.tags,
    });
  }

  return items;
}

const cachedIndexes: [SearchResultItem[]?, SearchResultItem[]?] = [];

export function getSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const slot = spoilerSafe ? 0 : 1;
  return (cachedIndexes[slot] ??= buildSearchIndex(spoilerSafe));
}

export function runSearch(
  index: SearchResultItem[],
  query: string,
  limit = 30,
): SearchResultItem[] {
  const q = foldSearch(query.trim().slice(0, 120));
  if (!q) {
    return index.filter((item) => item.id.startsWith('search-ch-')).slice(0, limit);
  }

  const tokens = Array.from(new Set(q.split(/\s+/).filter(Boolean))).slice(0, 8);
  const scored: { item: SearchResultItem; score: number }[] = [];

  for (const item of index) {
    const titleLower = foldSearch(item.title);
    let score = 0;

    if (titleLower === q) score += 160;
    else if (titleLower.startsWith(q)) score += 105;
    else if (titleLower.includes(q)) score += 65;
    else if (item.searchText.includes(q)) score += 32;

    let allMatch = true;
    for (const tok of tokens) {
      if (titleLower.includes(tok)) score += 22;
      else if (item.searchText.includes(tok)) score += 10;
      else allMatch = false;
    }

    if (allMatch && tokens.length > 1) score += 35;

    if (score > 0) {
      const priorityAdjust = item.id.startsWith('search-step-')
        ? -4
        : item.targetView === 'bestiary' ||
            item.targetView === 'arms-menace' ||
            item.targetView === 'gear-archives' ||
            item.targetView === 'recipes-fishing' ||
            item.targetView === 'hunts-quests' ||
            item.targetView === 'dlc-trophies'
          ? 4
          : 0;
      scored.push({ item, score: score + priorityAdjust });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((entry) => entry.item);
}
