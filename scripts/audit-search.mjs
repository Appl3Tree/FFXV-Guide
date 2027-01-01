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
    `ffxv-audit-search-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`,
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
  { buildSearchIndex, runSearch },
  walkthrough,
  armsMenace,
  huntsQuests,
  recipesFishing,
  bestiary,
  gearArchives,
  dlcAchievements,
] = await Promise.all([
  loadModule('lib/search'),
  loadModule('data/chaptersWalkthrough'),
  loadModule('data/royalArmsAndMenace'),
  loadModule('data/huntsAndQuests'),
  loadModule('data/recipesAndFishing'),
  loadModule('data/bestiary'),
  loadModule('data/gearArchivesShops'),
  loadModule('data/dlcAndAchievements'),
]);

const safe = buildSearchIndex(true);
const full = buildSearchIndex(false);

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

const validViews = new Set([
  'hub',
  'chapters',
  'arms-menace',
  'hunts-quests',
  'recipes-fishing',
  'bestiary',
  'gear-archives',
  'dlc-trophies',
]);

// 1. Structure & unique IDs in both safe and full modes
for (const [mode, index] of [
  ['safe', safe],
  ['full', full],
]) {
  check(index.length >= 400, `[${mode}] Expected 400+ search items, got ${index.length}`);
  const seen = new Set();
  for (const item of index) {
    check(Boolean(item.id && item.title && item.subtitle && item.searchText), `[${mode}] Incomplete item ${item.id}`);
    check(validViews.has(item.targetView), `[${mode}] Invalid targetView "${item.targetView}" on ${item.id}`);
    if (seen.has(item.id)) errors.push(`[${mode}] Duplicate search ID "${item.id}"`);
    seen.add(item.id);
  }
}

// 2. ZERO protected spoiler leaks in buildSearchIndex(true)
const normalize = (text) =>
  String(text ?? '')
    .normalize('NFC')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑–—]/g, '-');

const unguardedSpoilerPatterns = [
  [/\bArdyn\s+Lucis\s+Caelum\b/i, 'Ardyn Lucis Caelum'],
  [/\bSomnus\b/i, 'Somnus'],
  [/\bIedolas\b/i, 'Iedolas'],
  [/\bWorld\s+of\s+Ruin\b/i, 'World of Ruin'],
  [/\b(?:10|ten)-year\s+(?:time\s*skip|reunion)\b/i, '10-year time skip'],
  [/\bLuna(?:freya)?'s\s+death\b/i, "Luna's death"],
  [/\bIgnis(?:'s|')\s+(?:permanent\s+)?blindness\b/i, "Ignis's blindness"],
  [/\bForas\b/i, 'Foras'],
  [/\bdefeat\s+Imperial\s+Chancellor\b/i, 'defeat Imperial Chancellor'],
  [/\bRavus\b/i, 'Ravus'],
  [/\bIfrit\b/i, 'Ifrit'],
  [/(?<!sniper rifle )\bCerberus\b(?!(?:['’]s)?(?: sniper| scope))/i, 'Cerberus (unguarded)'],
  [/(?<!Blade of |Tomb of )\bThe\s+Mystic\b/i, 'The Mystic (unguarded)'],
  [/(?<!Mace of |Tomb of )\bThe\s+Fierce\b/i, 'The Fierce (unguarded)'],
  [/(?<!Star of |Tomb of )\bThe\s+Rogue\b/i, 'The Rogue (unguarded)'],
  [/(?<!Big Blaze )\bBahamut\b/i, 'Bahamut (unguarded)'],
  [/(?<!Episode )\bArdyn\b/i, 'Ardyn (unguarded)'],
];

for (const item of safe) {
  const combined = normalize(`${item.title} ${item.subtitle} ${item.badge} ${item.searchText}`);
  for (const [pat, label] of unguardedSpoilerPatterns) {
    if (pat.test(combined)) {
      errors.push(`Spoiler leak (${label}) in safe search item "${item.id}" (${item.title})`);
    }
  }
}

// 3. Verify guarded legitimate phrases ARE preserved intact in buildSearchIndex(true)
const safeJoined = normalize(safe.map((i) => `${i.title} ${i.subtitle} ${i.searchText}`).join('\n'));
for (const preservedPhrase of [
  'Blade of the Mystic',
  'Mace of the Fierce',
  'Star of the Rogue',
  'Big Blaze Bahamut',
  'Episode Ardyn',
]) {
  check(
    safeJoined.includes(preservedPhrase),
    `Safe search index MUST preserve guarded phrase "${preservedPhrase}"`,
  );
}
check(
  safeJoined.toLowerCase().includes('sniper rifle cerberus') &&
    safeJoined.toLowerCase().includes('cerberus scope'),
  'Safe search index MUST preserve guarded firearm phrases "sniper rifle Cerberus" and "Cerberus scope"',
);

// 4. Verify full mode DOES retain unredacted names so full search works
const fullJoined = normalize(full.map((i) => `${i.title} ${i.subtitle}`).join('\n'));
for (const fullTerm of [
  'Ardyn',
  'Foras',
  'Ifrit',
  'Cerberus',
  'Ravus',
  'The Fierce',
  'The Rogue',
  'The Mystic',
  'World of Ruin',
]) {
  check(fullJoined.includes(fullTerm), `Full search index missing expected unredacted term "${fullTerm}"`);
}

// 5. Verify every targetAnchorId exists in its targetView catalog
const validAnchorsByView = {
  chapters: new Set([
    ...walkthrough.CHAPTERS_WALKTHROUGH.map((c) => `chapter-${c.chapter}`),
    ...walkthrough.CHAPTERS_WALKTHROUGH.flatMap((c) => c.steps.map((s) => s.id)),
  ]),
  'arms-menace': new Set([
    ...armsMenace.ROYAL_ARMS.map((a) => a.id),
    ...armsMenace.MENACE_DUNGEONS.map((m) => m.id),
    ...armsMenace.PITIOSS_CHAMBERS.map((p) => p.id),
  ]),
  'hunts-quests': new Set([
    ...huntsQuests.HUNT_MILESTONES.map((h) => h.id),
    ...huntsQuests.ALL_102_HUNTS.map((t) => t.id),
    ...huntsQuests.SIDE_QUEST_CHAINS.map((q) => q.id),
  ]),
  'recipes-fishing': new Set([
    ...recipesFishing.KEY_RECIPES.map((r) => r.id),
    ...recipesFishing.KEY_FISH.map((f) => f.id),
  ]),
  bestiary: new Set(bestiary.FFXV_BESTIARY.map((e) => e.id)),
  'gear-archives': new Set([
    ...gearArchives.FFXV_WEAPONS.map((w) => w.id),
    ...gearArchives.FFXV_ACCESSORIES.map((a) => a.id),
    ...gearArchives.FFXV_DATALOG_ARCHIVES.map((l) => l.id),
    ...gearArchives.FFXV_SHOPS.map((s) => s.id),
    ...gearArchives.TOTOMOSTRO_PRIZES.map((t) => t.id),
  ]),
  'dlc-trophies': new Set([
    ...dlcAchievements.DLC_EPISODES.map((d) => d.id),
    ...dlcAchievements.FFXV_ACHIEVEMENTS.map((a) => a.id),
  ]),
};

for (const [mode, index] of [
  ['safe', safe],
  ['full', full],
]) {
  for (const item of index) {
    check(Boolean(item.targetAnchorId), `[${mode}] Item ${item.id} missing targetAnchorId`);
    const validSet = validAnchorsByView[item.targetView];
    check(
      Boolean(validSet && validSet.has(item.targetAnchorId)),
      `[${mode}] Item ${item.id}: targetAnchorId "${item.targetAnchorId}" not found in view "${item.targetView}"`,
    );
  }
}

// 6. Top-5 relevance & targetView checks across all views (both safe & full modes)
const relevanceCases = [
  ['Mace of the Fierce', 'search-arm-07', 'arms-menace', safe],
  ['Star of the Rogue', 'search-arm-09', 'arms-menace', safe],
  ['Sword of the Father', 'search-arm-13', 'arms-menace', safe],
  ['Costlemark', 'search-menace-08', 'arms-menace', safe],
  ['Rotten Splinterbone', 'search-enemy-mictlantecihuatl', 'bestiary', safe],
  ['Adamantoise', 'search-enemy-adamantoise', 'bestiary', safe],
  ['Omega', 'search-enemy-omega', 'bestiary', safe],
  ['MA-X Angelus-0', 'search-enemy-max-angelus-0', 'bestiary', safe],
  ['Melusine', 'search-enemy-melusine', 'bestiary', safe],
  ['Zwill Crossblades', 'search-wpn-20', 'gear-archives', safe],
  ['Ultima Blade', 'search-wpn-03', 'gear-archives', safe],
  ['Magitek Suit V2', 'search-acc-01', 'gear-archives', safe],
  ['The Grand Chamberlain', 'search-acc-15', 'gear-archives', safe],
  ['Wallbreaker Wave Test Report 1', 'search-log-20', 'gear-archives', safe],
  ['Llymlaen', 'search-toto-01', 'gear-archives', safe],
  ['Golden Tail Soup', 'search-rec-01', 'recipes-fishing', safe],
  ['Chilled Food Tin', 'search-rec-08', 'recipes-fishing', safe],
  ['Pink Jade Gar', 'search-fish-05', 'recipes-fishing', safe],
  ['Styrial Bluefin Tuna', 'search-fish-01', 'recipes-fishing', safe],
  ['Big Blaze Bahamut', 'search-fish-07', 'recipes-fishing', safe],
  ['Pilgrimage', 'search-sq-14', 'hunts-quests', safe],
  ['Dead General Strikes Down the King', 'search-hunt-20', 'hunts-quests', safe],
  ['Verinas Mart Under Threat', 'search-th-089', 'hunts-quests', safe],
  ['Daemonwall', 'search-enemy-daemonwall', 'bestiary', safe],
  ['Goddess’ Sanctum', 'search-pitioss-07', 'arms-menace', safe],
  ['Hypno Crown', 'search-menace-08', 'arms-menace', safe],
  ['Episode Ardyn', 'search-dlc-04', 'dlc-trophies', safe],
  ['Pursuit of Knowledge', 'search-ach-xv-23', 'dlc-trophies', safe],
  ['Ifrit', 'search-enemy-ifrit', 'bestiary', full],
  ['Cerberus', 'search-enemy-cerberus', 'bestiary', full],
  ['Ardyn', 'search-enemy-ardyn', 'bestiary', full],
];

for (const [query, expectedId, expectedView, index] of relevanceCases) {
  const results = runSearch(index, query, 5);
  const hit = results.find((r) => r.id === expectedId && r.targetView === expectedView);
  if (!hit) {
    errors.push(
      `Relevance miss for "${query}": expected ${expectedId} (${expectedView}) in top 5, got [${results.map((r) => r.id).join(', ')}]`,
    );
  }
}

if (errors.length) {
  console.error(`AUDIT:SEARCH FAILED (${errors.length} error(s)):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

console.log(
  `AUDIT:SEARCH PASSED — ${safe.length} indexed entries, ${relevanceCases.length} top-5 relevance & targetAnchorId queries verified, guarded phrases preserved (Mace of the Fierce / Star of the Rogue / Big Blaze Bahamut / Episode Ardyn), ZERO protected spoiler leaks across buildSearchIndex(true).`,
);
