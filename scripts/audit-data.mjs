import { build } from 'esbuild';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function loadModule(relPath) {
  const entryPath = path.join(ROOT, 'src', `${relPath}.ts`);
  const tmpFile = path.join(
    os.tmpdir(),
    `ffxv-audit-data-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`,
  );
  await build({
    entryPoints: [entryPath],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: tmpFile,
  });
  try {
    return await import(pathToFileURL(tmpFile).href);
  } finally {
    await fs.unlink(tmpFile).catch(() => {});
  }
}

const [
  walkthrough,
  chapterMeta,
  armsMenace,
  huntsQuests,
  recipesFishing,
  bestiary,
  gearArchives,
  dlcAchievements,
  progress,
  progressLabels,
  storage,
] = await Promise.all([
  loadModule('data/chaptersWalkthrough'),
  loadModule('data/chapterMeta'),
  loadModule('data/royalArmsAndMenace'),
  loadModule('data/huntsAndQuests'),
  loadModule('data/recipesAndFishing'),
  loadModule('data/bestiary'),
  loadModule('data/gearArchivesShops'),
  loadModule('data/dlcAndAchievements'),
  loadModule('data/progressIds'),
  loadModule('data/progressLabels'),
  loadModule('lib/storage'),
]);

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

function checkUniqueIds(label, entries) {
  const seen = new Set();
  for (const item of entries) {
    check(Boolean(item?.id), `${label}: missing id`);
    if (seen.has(item.id)) errors.push(`${label}: duplicate id "${item.id}"`);
    seen.add(item.id);
  }
  return seen;
}

function checkIdParity(label, expected, actual) {
  const a = [...expected];
  const b = [...actual];
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    const expSet = new Set(a);
    const actSet = new Set(b);
    const missing = a.filter((x) => !actSet.has(x));
    const extra = b.filter((x) => !expSet.has(x));
    errors.push(
      `${label}: ID parity mismatch (missing=${JSON.stringify(missing)}, extra=${JSON.stringify(extra)}, orderMatch=${a.length === b.length})`,
    );
  }
}

// 1. Bundle-splitting static guards
const progressIdsSource = await fs.readFile(path.join(ROOT, 'src', 'data', 'progressIds.ts'), 'utf8');
check(
  !/^\s*import\s+/m.test(progressIdsSource),
  'src/data/progressIds.ts MUST have ZERO import statements for bundle splitting',
);

const chapterMetaSource = await fs.readFile(path.join(ROOT, 'src', 'data', 'chapterMeta.ts'), 'utf8');
check(
  !/chaptersWalkthrough|bestiary|gearArchivesShops/.test(chapterMetaSource),
  'src/data/chapterMeta.ts MUST NOT import heavy datasets',
);

// 2. 15 Chapters (1..15) + CHAPTER_META 1:1 parity
const chapters = walkthrough.CHAPTERS_WALKTHROUGH;
check(chapters.length === 15, `Expected 15 chapters (1..15), got ${chapters.length}`);
for (let i = 0; i < 15; i += 1) {
  const ch = chapters[i];
  check(ch.chapter === i + 1, `Chapter index ${i}: expected chapter=${i + 1}, got ${ch.chapter}`);
  check(ch.steps.length >= 3, `Chapter ${ch.chapter}: expected >=3 steps, got ${ch.steps.length}`);
}

const allSteps = chapters.flatMap((c) => c.steps);
check(allSteps.length >= 55 && allSteps.length <= 70, `Expected 55-70 steps, got ${allSteps.length}`);
const stepIds = checkUniqueIds('Chapter steps', allSteps);
checkIdParity('Chapter steps progressIds parity', allSteps.map((s) => s.id), progress.ALL_CHAPTER_STEP_IDS);

for (const ch of chapters) {
  for (const step of ch.steps) {
    const bookmark = `ch-${ch.chapter}:${step.id}`;
    check(
      storage.ROUTE_BOOKMARK_PATTERN.test(bookmark),
      `Step ${step.id} fails ROUTE_BOOKMARK_PATTERN (${bookmark})`,
    );
  }
}

const metaList = chapterMeta.CHAPTER_META;
check(metaList.length === chapters.length, `CHAPTER_META length mismatch: ${metaList.length} vs ${chapters.length}`);
for (let i = 0; i < chapters.length; i += 1) {
  const ch = chapters[i];
  const meta = metaList[i];
  check(meta.chapter === ch.chapter, `CHAPTER_META[${i}].chapter mismatch`);
  check(meta.chapterCode === ch.chapterCode, `CHAPTER_META[${i}].chapterCode mismatch`);
  check(meta.safeTitle === ch.safeTitle, `CHAPTER_META[${i}].safeTitle mismatch`);
  check(meta.realTitle === ch.realTitle, `CHAPTER_META[${i}].realTitle mismatch`);
  check(meta.regions === ch.regions, `CHAPTER_META[${i}].regions mismatch`);
  check(meta.summary === ch.summary, `CHAPTER_META[${i}].summary mismatch`);
  check(meta.cutoffWarning === ch.cutoffWarning, `CHAPTER_META[${i}].cutoffWarning mismatch`);
  check(meta.umbraStatus === ch.umbraStatus, `CHAPTER_META[${i}].umbraStatus mismatch`);
  check(meta.stepCount === ch.steps.length, `CHAPTER_META[${i}].stepCount mismatch`);
  check(
    JSON.stringify(meta.stepIds) === JSON.stringify(ch.steps.map((s) => s.id)),
    `CHAPTER_META[${i}].stepIds mismatch`,
  );
}
check(
  JSON.stringify(walkthrough.UMBRA_AND_CHAPTER_SELECT_GUIDE) ===
    JSON.stringify(chapterMeta.UMBRA_AND_CHAPTER_SELECT_GUIDE),
  'chaptersWalkthrough.ts must re-export UMBRA_AND_CHAPTER_SELECT_GUIDE from chapterMeta.ts',
);
checkIdParity(
  'CRITICAL_CUTOFF_WATCHLIST vs storage.VALID_CUTOFF_IDS',
  storage.VALID_CUTOFF_IDS,
  chapterMeta.CRITICAL_CUTOFF_WATCHLIST.map((c) => c.id),
);

// 3. 13 Royal Arms + 8 Menace Dungeons
const arms = armsMenace.ROYAL_ARMS;
check(arms.length === 13, `Expected 13 Royal Arms, got ${arms.length}`);
const armIds = checkUniqueIds('Royal Arms', arms);
checkIdParity('Royal Arms progressIds parity', arms.map((a) => a.id), progress.ALL_ROYAL_ARM_IDS);
check(arms.filter((a) => a.mandatory).length === 7, 'Expected 7 mandatory Royal Arms');
check(arms.filter((a) => !a.mandatory).length === 6, 'Expected 6 optional Royal Arms');

check(arms.find((a) => a.id === 'arm-04')?.region === 'Cleigne', 'Greyshire Glacial Grotto Royal Arm (arm-04) region must be Cleigne');

const menaces = armsMenace.MENACE_DUNGEONS;
check(menaces.length === 8, `Expected 8 Menace dungeons, got ${menaces.length}`);
const menaceIds = checkUniqueIds('Menace Dungeons', menaces);
checkIdParity('Menace progressIds parity', menaces.map((m) => m.id), progress.ALL_MENACE_IDS);
check(menaces.find((m) => m.id === 'menace-06')?.floors === 100, 'Steyliff Menace must be 100 floors');
check(menaces.find((m) => m.id === 'menace-08')?.floors === 60, 'Costlemark Menace must be 60 floors');
const monolithHavenTotal = menaces.reduce((sum, m) => sum + (m.havenFloors?.length ?? 0), 0);
check(monolithHavenTotal === 23, `Expected 23 Menace Haven floors/Monoliths total, got ${monolithHavenTotal}`);

const pitiossChambers = armsMenace.PITIOSS_CHAMBERS;
check(pitiossChambers.length === 9, `Expected 9 Pitioss Ruins chambers, got ${pitiossChambers.length}`);
const pitiossIds = checkUniqueIds('Pitioss Chambers', pitiossChambers);

// 4. Hunter Ranks (293 stars across 102 hunts), 24 Hunt Milestones, 22 Side Quest Chains
const ranks = huntsQuests.HUNTER_RANKS;
check(ranks.length === 10, `Expected 10 Hunter Ranks, got ${ranks.length}`);
const expectedStarSteps = [0, 5, 15, 30, 50, 40, 40, 40, 30, 43];
check(
  JSON.stringify(ranks.map((r) => r.starsToReach)) === JSON.stringify(expectedStarSteps),
  `Hunter Rank stars mismatch: ${JSON.stringify(ranks.map((r) => r.starsToReach))}`,
);
const totalStars = ranks.reduce((sum, r) => sum + r.starsToReach, 0);
check(totalStars === 293, `Expected 293 Hunter Rank stars, got ${totalStars}`);
check(
  ranks.every((r) => !/\bGil\b/i.test(r.reward)),
  'Hunter Rank tier rewards must be one-time accessories only (zero Gil)',
);
check(huntsQuests.HUNT_TOTAL_COUNT === 102 && chapterMeta.HUNT_TOTAL_COUNT === 102, 'HUNT_TOTAL_COUNT must be 102');
check(huntsQuests.HUNT_TOTAL_STARS === 293 && chapterMeta.HUNT_TOTAL_STARS === 293, 'HUNT_TOTAL_STARS must be 293');

const hunts = huntsQuests.HUNT_MILESTONES;
check(hunts.length === 24, `Expected 24 Hunt Milestones, got ${hunts.length}`);
const huntIds = checkUniqueIds('Hunt Milestones', hunts);
checkIdParity('Hunts progressIds parity', hunts.map((h) => h.id), progress.ALL_HUNT_MILESTONE_IDS);

const all102Hunts = huntsQuests.ALL_102_HUNTS;
check(all102Hunts.length === 102, `Expected 102 Tipster Hunts in ALL_102_HUNTS, got ${all102Hunts.length}`);
const tipsterHuntIds = checkUniqueIds('All 102 Tipster Hunts', all102Hunts);
const all102StarSum = all102Hunts.reduce((sum, h) => sum + h.stars, 0);
check(all102StarSum === 293, `Expected ALL_102_HUNTS star sum === 293, got ${all102StarSum}`);

const quests = huntsQuests.SIDE_QUEST_CHAINS;
check(quests.length === 22, `Expected 22 Side Quest Chains, got ${quests.length}`);
const questIds = checkUniqueIds('Side Quest Chains', quests);
checkIdParity('Quests progressIds parity', quests.map((q) => q.id), progress.ALL_QUEST_CHAIN_IDS);

// 5. Recipes & Fish
const recipes = recipesFishing.KEY_RECIPES;
check(recipes.length === 28, `Expected 28 Key Recipes, got ${recipes.length}`);
const recipeIds = checkUniqueIds('Key Recipes', recipes);
checkIdParity('Recipes progressIds parity', recipes.map((r) => r.id), progress.ALL_RECIPE_IDS);
check(
  recipesFishing.RECIPE_COMPLETION_SUMMARY.numberedTotal === 115 &&
    recipesFishing.RECIPE_COMPLETION_SUMMARY.dlcBonusCount === 1,
  'Recipe summary must be 115 numbered + 1 DLC',
);

const fishList = recipesFishing.KEY_FISH;
check(fishList.length === 28, `Expected 28 Key Fish, got ${fishList.length}`);
const fishIds = checkUniqueIds('Key Fish', fishList);
checkIdParity('Fish progressIds parity', fishList.map((f) => f.id), progress.ALL_FISH_IDS);
const boatFish = fishList.filter((f) => f.difficulty === 'Royal Vessel');
check(boatFish.length === 4, `Expected 4 Royal Vessel exclusive fish, got ${boatFish.length}`);

// 6. Bestiary
const enemies = bestiary.FFXV_BESTIARY;
check(enemies.length >= 150, `Expected 150+ Bestiary entries, got ${enemies.length}`);
const enemyIds = checkUniqueIds('Bestiary', enemies);
const enemyById = new Map(enemies.map((e) => [e.id, e]));
check(
  chapterMeta.BESTIARY_PROFILE_COUNT === enemies.length,
  `BESTIARY_PROFILE_COUNT (${chapterMeta.BESTIARY_PROFILE_COUNT}) must equal FFXV_BESTIARY.length (${enemies.length})`,
);
check(
  chapterMeta.ENEMY_ALMANAC_TOTAL === 219,
  `ENEMY_ALMANAC_TOTAL (${chapterMeta.ENEMY_ALMANAC_TOTAL}) must be 219 (Royal/Windows Edition Almanac total: 209 Base + 10 Royal Pack)`,
);
const expectedCategories = [
  'Story Boss',
  'Superboss',
  'Menace Boss',
  'Randolph Boss',
  'Missable Foe',
  'Beast',
  'Daemon',
  'Imperial',
  'Astral',
  'DLC Boss',
  'Enemy Family',
];
for (const cat of expectedCategories) {
  check(
    enemies.some((e) => e.category === cat),
    `Bestiary missing category "${cat}"`,
  );
}
check(/5,624,400/.test(enemyById.get('enemy-adamantoise')?.hp ?? ''), 'Adamantoise HP must be 5,624,400');
check(/555,300/.test(enemyById.get('enemy-omega')?.hp ?? ''), 'Omega HP must be 555,300');
check(/647,900/.test(enemyById.get('enemy-bilrost')?.hp ?? ''), 'Bilröst HP must be 647,900');
check(/9,100/.test(enemyById.get('enemy-bloodhorn')?.hp ?? ''), 'Bloodhorn HP must be 9,100');
check(/238,200/.test(enemyById.get('enemy-jabberwock')?.hp ?? ''), 'Jabberwock HP must be 238,200');
check(/667,400/.test(enemyById.get('enemy-ayakashi')?.hp ?? ''), 'Ayakashi HP must be 667,400');
check(/69,800/.test(enemyById.get('enemy-rogue-behemoth')?.hp ?? ''), 'Rogue Behemoth HP must be 69,800');
check(/2,200 \/ 5,500/.test(enemyById.get('enemy-bannerman-missable')?.hp ?? ''), 'Missable Magitek Bannerman HP must be 2,200 / 5,500');
check(/5,000/.test(enemyById.get('enemy-cactuar')?.hp ?? ''), 'Cactuar HP must be 5,000');
for (const requiredAlmanacId of [
  'enemy-dualhorn-female',
  'enemy-dualhorn-male',
  'enemy-malboro-brat',
  'enemy-malboro-sprout',
  'enemy-garchimacera',
  'enemy-kokyangwuti',
  'enemy-iseultalon',
  'enemy-ziggurat',
  'enemy-bannerman-lv44',
  'enemy-ma-hoplomachus-formouth',
  'enemy-max-cuirass-formouth',
  'enemy-max-maniple-insomnia',
  'enemy-astral-ramuh',
  'enemy-astral-shiva',
  'enemy-astral-bahamut',
]) {
  check(enemyById.has(requiredAlmanacId), `Missing Royal/Windows Enemy Almanac profile "${requiredAlmanacId}"`);
}
check(enemyById.get('enemy-psychomancer')?.level === '85', 'Insomnia Psychomancer level must be 85');
check(/Rotten Splinterbone/i.test(enemyById.get('enemy-mictlantecihuatl')?.breakDrop ?? ''), 'Mictlantecihuatl must list Rotten Splinterbone break drop');

// 7. Gear, Datalogs (94 total / 24 missables), Shops (8), Totomostro (13)
const weapons = gearArchives.FFXV_WEAPONS;
check(weapons.length >= 38, `Expected 38+ Weapons, got ${weapons.length}`);
const weaponIds = checkUniqueIds('Weapons', weapons);
check(weapons.filter((w) => w.category === 'Cid Upgrade').length === 15, 'Expected all 15 Cid upgrades');
check(weapons.filter((w) => w.category === 'Randolph Legendary').length === 5, 'Expected all 5 Randolph weapons');
check(weapons.filter((w) => w.category === 'Vortex (FFXIV)').length === 4, 'Expected all 4 Vortex weapons');

const accessories = gearArchives.FFXV_ACCESSORIES;
check(accessories.length >= 22, `Expected 22+ Accessories, got ${accessories.length}`);
const accessoryIds = checkUniqueIds('Accessories', accessories);

const logs = gearArchives.FFXV_DATALOG_ARCHIVES;
const logIds = checkUniqueIds('Datalog Archives', logs);
const missableLogs = logs.filter((l) => l.missable);
check(missableLogs.length === 24, `Expected exactly 24 missable Datalogs, got ${missableLogs.length}`);
checkIdParity('Missable Datalogs progressIds parity', missableLogs.map((l) => l.id), progress.ALL_MISSABLE_LOG_IDS);
const datalogCategorySum = gearArchives.DATALOG_CATEGORY_TOTALS.categories.reduce(
  (sum, c) => sum + c.total,
  0,
);
const datalogMissableSum = gearArchives.DATALOG_CATEGORY_TOTALS.categories.reduce(
  (sum, c) => sum + c.missable,
  0,
);
check(
  datalogCategorySum === 94 &&
    gearArchives.DATALOG_CATEGORY_TOTALS.total === 94 &&
    chapterMeta.DATALOG_TOTAL_COUNT === 94,
  `Datalog total must be 94 (sum=${datalogCategorySum})`,
);
check(
  datalogMissableSum === 24 && gearArchives.DATALOG_CATEGORY_TOTALS.trophyThreshold === 76,
  `Datalog missables must be 24 and trophy threshold 76`,
);

const shops = gearArchives.FFXV_SHOPS;
check(shops.length === 14, `Expected 14 Shops, got ${shops.length}`);
const shopIds = checkUniqueIds('Shops', shops);
for (const shop of shops) {
  const linked = allSteps.filter((step) => step.linkedShopIds?.includes(shop.id));
  check(linked.length > 0, `Shop ${shop.id}: no walkthrough stop`);
  for (const note of shop.notableStock) {
    if (typeof note === 'string') continue;
    for (const stepId of note.stepIds) {
      check(linked.some((step) => step.id === stepId), `Shop ${shop.id}: scoped stock at ${stepId} is unlinked`);
    }
  }
}
for (let vol = 1; vol <= 9; vol += 1) {
  const found = shops.some((s) =>
    s.notableStock.some((note) =>
      (typeof note === 'string' ? note : note.text).includes(`Iron Shelf Recipes, Vol. ${vol}`),
    ),
  );
  check(found, `FFXV_SHOPS missing Iron Shelf Recipes, Vol. ${vol}`);
}

const totomostro = gearArchives.TOTOMOSTRO_PRIZES;
check(totomostro.length === 13, `Expected 13 Totomostro prizes, got ${totomostro.length}`);
const totoIds = checkUniqueIds('Totomostro Prizes', totomostro);

// 8. DLC Episodes, Platform Matrix & 65 Achievements
const dlcs = dlcAchievements.DLC_EPISODES;
check(dlcs.length === 4, `Expected 4 DLC Episodes, got ${dlcs.length}`);
const dlcIds = checkUniqueIds('DLC Episodes', dlcs);
checkIdParity('DLC progressIds parity', dlcs.map((d) => d.id), progress.ALL_DLC_EPISODE_IDS);
check(
  dlcs.find((d) => d.id === 'dlc-04')?.bundledInRoyal === false,
  'Episode Ardyn must set bundledInRoyal: false (sold separately)',
);

const matrix = dlcAchievements.PLATFORM_COMRADES_MATRIX;
check(matrix.length === 4, 'PLATFORM_COMRADES_MATRIX must cover all 4 platforms');
check(matrix.find((r) => r.platform === 'steam')?.obtainableNow === 97, 'Steam must be 97/97 obtainable');
check(matrix.find((r) => r.platform === 'win-store')?.obtainableNow === 97, 'Win Store must be 97/97 obtainable');
check(matrix.find((r) => r.platform === 'xbox')?.discontinuedCount === 10, 'Xbox must flag 10 discontinued');
check(
  matrix.find((r) => r.platform === 'ps4')?.totalDisplayed === 98 &&
    matrix.find((r) => r.platform === 'ps4')?.discontinuedCount === 10,
  'PS4 must show 98 total (incl. Plat) and 10 discontinued on current patch',
);

const achievements = dlcAchievements.FFXV_ACHIEVEMENTS;
check(achievements.length === 65, `Expected 65 Achievements, got ${achievements.length}`);
const achIds = checkUniqueIds('Achievements', achievements);
checkIdParity('Achievements progressIds parity', achievements.map((a) => a.id), progress.ALL_ACHIEVEMENT_IDS);
const ps4OnlyAchs = achievements.filter((a) => a.ps4Only);
check(
  ps4OnlyAchs.length === 1 && ps4OnlyAchs[0].id === progress.PS4_PLATINUM_ID,
  'Exactly 1 ps4Only achievement matching PS4_PLATINUM_ID required',
);
const consoleDiscontinuedAchs = achievements.filter((a) => a.consoleDiscontinued);
check(consoleDiscontinuedAchs.length === 10, `Expected 10 consoleDiscontinued Comrades achievements, got ${consoleDiscontinuedAchs.length}`);
checkIdParity(
  'Console discontinued achievement parity',
  consoleDiscontinuedAchs.map((a) => a.id),
  progress.CONSOLE_DISCONTINUED_ACH_IDS,
);

// 9. Cross-reference integrity, route pickup checks & gate release invariant
const validTrackableSet = new Set(progress.ALL_TRACKABLE_IDS);
const seenTerminalCheckIds = new Map();
const pickupIdPattern = /^pickup-[a-z0-9-]{1,80}$/;
const allPickupIds = new Set();

for (const step of allSteps) {
  for (const p of step.pickupChecks ?? []) {
    check(
      pickupIdPattern.test(p.id),
      `Step ${step.id}: invalid pickupCheck id "${p.id}" (must match ${pickupIdPattern})`,
    );
    check(Boolean(p.label && p.label.trim()), `Step ${step.id}: pickupCheck "${p.id}" missing label`);
    if (allPickupIds.has(p.id)) {
      errors.push(`Duplicate pickupCheck id "${p.id}" on step ${step.id}`);
    }
    allPickupIds.add(p.id);
  }
}

for (const ch of chapters) {
  for (let i = 0; i < ch.steps.length; i += 1) {
    const step = ch.steps[i];
    const laterGateIds = new Set();
    for (let j = i; j < ch.steps.length; j += 1) {
      const target = ch.steps[j];
      for (const gate of [target.beforeGate, target.afterGate]) {
        if (!gate) continue;
        for (const item of gate.checks) {
          laterGateIds.add(item.id);
        }
      }
    }
    for (const p of step.pickupChecks ?? []) {
      check(
        laterGateIds.has(p.id),
        `Gate release invariant failed: Chapter ${ch.chapter} pickupCheck "${p.id}" (${step.id}) is not represented in a beforeGate/afterGate at or after ${step.id}`,
      );
    }
  }
}

for (const step of allSteps) {
  if (step.linkedBestiaryId) {
    check(
      enemyIds.has(step.linkedBestiaryId),
      `Step ${step.id}: invalid linkedBestiaryId "${step.linkedBestiaryId}"`,
    );
  }
  if (step.linkedArmId) {
    check(armIds.has(step.linkedArmId), `Step ${step.id}: invalid linkedArmId "${step.linkedArmId}"`);
  }
  if (step.linkedQuestId) {
    check(questIds.has(step.linkedQuestId), `Step ${step.id}: invalid linkedQuestId "${step.linkedQuestId}"`);
  }
  if (step.linkedArchiveId) {
    check(logIds.has(step.linkedArchiveId), `Step ${step.id}: invalid linkedArchiveId "${step.linkedArchiveId}"`);
  }
  for (const sid of step.linkedShopIds ?? []) {
    check(shopIds.has(sid), `Step ${step.id}: invalid linkedShopId "${sid}"`);
  }
  for (const card of step.bossQuickCards ?? []) {
    check(
      enemyIds.has(card.enemyId),
      `Step ${step.id}: invalid bossQuickCard enemyId "${card.enemyId}"`,
    );
  }
  for (const gate of [step.beforeGate, step.afterGate]) {
    if (!gate) continue;
    for (const item of gate.checks) {
      check(
        validTrackableSet.has(item.id) || allPickupIds.has(item.id),
        `Step ${step.id}: gate check "${item.id}" not in ALL_TRACKABLE_IDS or step pickupChecks`,
      );
    }
  }
  for (const cid of step.checkIds ?? []) {
    check(validTrackableSet.has(cid), `Step ${step.id}: checkId "${cid}" not in ALL_TRACKABLE_IDS`);
    if (seenTerminalCheckIds.has(cid)) {
      errors.push(
        `Duplicate terminal checkId "${cid}" in steps ${seenTerminalCheckIds.get(cid)} and ${step.id}`,
      );
    } else {
      seenTerminalCheckIds.set(cid, step.id);
    }
  }
}

for (const arm of arms) {
  if (arm.linkedBestiaryId) {
    check(enemyIds.has(arm.linkedBestiaryId), `Royal Arm ${arm.id}: invalid linkedBestiaryId "${arm.linkedBestiaryId}"`);
  }
}
for (const m of menaces) {
  check(enemyIds.has(m.linkedBestiaryId), `Menace ${m.id}: invalid linkedBestiaryId "${m.linkedBestiaryId}"`);
}
for (const h of hunts) {
  if (h.linkedBestiaryId) {
    check(enemyIds.has(h.linkedBestiaryId), `Hunt ${h.id}: invalid linkedBestiaryId "${h.linkedBestiaryId}"`);
  }
}
for (const th of all102Hunts) {
  if (th.linkedBestiaryId) {
    check(enemyIds.has(th.linkedBestiaryId), `Tipster Hunt ${th.id}: invalid linkedBestiaryId "${th.linkedBestiaryId}"`);
  }
}
for (const q of quests) {
  if (q.linkedBestiaryId) {
    check(enemyIds.has(q.linkedBestiaryId), `Side Quest ${q.id}: invalid linkedBestiaryId "${q.linkedBestiaryId}"`);
  }
}

let totalDropLinks = 0;
for (const [label, list] of [
  ['Weapons', weapons],
  ['Accessories', accessories],
]) {
  for (const item of list) {
    for (const link of item.droppedBy ?? []) {
      totalDropLinks += 1;
      check(
        enemyIds.has(link.enemyId),
        `${label} ${item.id}: invalid droppedBy enemyId "${link.enemyId}"`,
      );
    }
  }
}
check(totalDropLinks >= 35, `Expected 35+ droppedBy Bestiary links, got ${totalDropLinks}`);

// 10. Global ID uniqueness across all catalogs + MAX_CHECKED_KEYS ceiling
const globalIds = new Set();
for (const [label, ids] of [
  ['Chapter Steps', stepIds],
  ['Royal Arms', armIds],
  ['Menace Dungeons', menaceIds],
  ['Pitioss Chambers', pitiossIds],
  ['Hunt Milestones', huntIds],
  ['All 102 Tipster Hunts', tipsterHuntIds],
  ['Side Quest Chains', questIds],
  ['Recipes', recipeIds],
  ['Fish', fishIds],
  ['Bestiary', enemyIds],
  ['Weapons', weaponIds],
  ['Accessories', accessoryIds],
  ['Datalog Archives', logIds],
  ['Shops', shopIds],
  ['Totomostro', totoIds],
  ['DLC Episodes', dlcIds],
  ['Achievements', achIds],
]) {
  for (const id of ids) {
    if (globalIds.has(id)) {
      errors.push(`Global ID collision across catalogs: "${id}" (${label})`);
    }
    globalIds.add(id);
  }
}
check(
  storage.MAX_CHECKED_KEYS === 320 &&
    storage.VALID_NOTE_KEYS.length === 20 &&
    storage.MAX_NOTE_KEYS === 20,
  `Storage caps must match firestore.rules (checked<=320, notes<=20)`,
);
check(
  progress.ALL_TRACKABLE_IDS.length <= storage.MAX_CHECKED_KEYS,
  `ALL_TRACKABLE_IDS (${progress.ALL_TRACKABLE_IDS.length}) exceeds storage.MAX_CHECKED_KEYS (${storage.MAX_CHECKED_KEYS})`,
);

// 11. ProgressSummary 100% math across all 4 platforms + progressLabels coverage
const allNonPlatChecked = Object.fromEntries(
  progress.ALL_TRACKABLE_IDS.filter((id) => id !== progress.PS4_PLATINUM_ID).map((id) => [id, true]),
);
const steamSummary = progress.getProgressSummary(allNonPlatChecked, 'steam');
check(
  steamSummary.overallDone === steamSummary.overallTotal &&
    steamSummary.overallPercent === 100 &&
    steamSummary.achievementsTotal === 64 &&
    steamSummary.royalArmsTotal === 13 &&
    steamSummary.menaceTotal === 8,
  `Steam 100% summary mismatch: ${JSON.stringify(steamSummary)}`,
);

const consoleObtainableChecked = Object.fromEntries(
  progress.ALL_TRACKABLE_IDS.filter(
    (id) =>
      id !== progress.PS4_PLATINUM_ID && !progress.CONSOLE_DISCONTINUED_ACH_IDS.includes(id),
  ).map((id) => [id, true]),
);
const xboxSummary = progress.getProgressSummary(consoleObtainableChecked, 'xbox');
const ps4Summary = progress.getProgressSummary(consoleObtainableChecked, 'ps4');
check(
  xboxSummary.overallPercent === 100 && xboxSummary.achievementsTotal === 54,
  `Xbox obtainable 100% summary mismatch: ${JSON.stringify(xboxSummary)}`,
);
check(
  ps4Summary.overallPercent === 100 &&
    ps4Summary.achievementsTotal === 54 &&
    ps4Summary.ps4AchievementsTotal === 55 &&
    ps4Summary.ps4AchievementsDone === 54,
  `PS4 obtainable 100% summary mismatch: ${JSON.stringify(ps4Summary)}`,
);

const platOnlySummary = progress.getProgressSummary({ [progress.PS4_PLATINUM_ID]: true }, 'ps4');
check(
  platOnlySummary.overallDone === 0 && platOnlySummary.ps4AchievementsDone === 1,
  'PS4 Platinum must NOT inflate core 100% denominator',
);

for (const id of progress.ALL_TRACKABLE_IDS) {
  const safeLabel = progressLabels.getProgressLabel(id, true);
  const fullLabel = progressLabels.getProgressLabel(id, false);
  check(safeLabel && safeLabel !== id, `Missing safe progressLabel for "${id}"`);
  check(fullLabel && fullLabel !== id, `Missing full progressLabel for "${id}"`);
}

// 12. ZERO forbidden developer/verification jargon in any runtime data string
const serialized = JSON.stringify([
  walkthrough,
  chapterMeta,
  armsMenace,
  huntsQuests,
  recipesFishing,
  bestiary,
  gearArchives,
  dlcAchievements,
]);
const forbiddenPatterns = [
  [/\bverified\b/i, 'Verified'],
  [/\bfirebase\b/i, 'Firebase'],
  [/\bfirestore\b/i, 'Firestore'],
  [/\blocalstorage\b/i, 'localStorage'],
  [/\bjson\b/i, 'JSON'],
  [/\buid\b/i, 'UID'],
  [/\bvault\b/i, 'Vault'],
  [/\blocal mode\b/i, 'Local Mode'],
  [/\b(?:TODO|TBD|FIXME|PLACEHOLDER)\b/, 'TODO/TBD/FIXME/PLACEHOLDER'],
];
for (const [regex, name] of forbiddenPatterns) {
  const match = serialized.match(regex);
  check(!match, `Forbidden jargon "${name}" found in data (matched: "${match?.[0]}")`);
}

if (errors.length) {
  console.error(`AUDIT:DATA FAILED (${errors.length} error(s)):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

console.log(
  `AUDIT:DATA PASSED — 15 chapters (${allSteps.length} steps, CHAPTER_META synced), 13 Royal Arms (7/6), 8 Menace dungeons, 102 Hunts / 293 stars (24 milestones), 22 Side Quest chains, 28 Recipes + 28 Fish (4 boat), ${enemies.length} Bestiary profiles (${chapterMeta.ENEMY_ALMANAC_TOTAL} Almanac), ${weapons.length} Weapons, ${accessories.length} Accessories, 94 Datalogs (24 missable), ${shops.length} Shops (incl. Iron Shelf Vol. 1-9 & Ch. 10-14 vendors), 13 Totomostro prizes, 4 DLCs, 65 Achievements (platform-aware 100% math), ${totalDropLinks} drop links, zero imports in progressIds.ts, zero forbidden jargon.`,
);
