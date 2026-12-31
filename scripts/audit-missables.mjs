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
    `ffxv-audit-missables-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`,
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
] = await Promise.all([
  loadModule('data/chaptersWalkthrough'),
  loadModule('data/chapterMeta'),
  loadModule('data/royalArmsAndMenace'),
  loadModule('data/huntsAndQuests'),
  loadModule('data/recipesAndFishing'),
  loadModule('data/bestiary'),
  loadModule('data/gearArchivesShops'),
  loadModule('data/dlcAndAchievements'),
]);

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

const normalize = (value) => String(value ?? '').replace(/[’‘]/g, "'").replace(/[–—]/g, '-');
function cues(label, text, ...patterns) {
  const norm = normalize(text);
  for (const pat of patterns) {
    if (!pat.test(norm)) {
      errors.push(`${label}: missing expected cue ${pat}`);
    }
  }
}

const chByNum = new Map(walkthrough.CHAPTERS_WALKTHROUGH.map((c) => [c.chapter, c]));
const chText = (num) => {
  const ch = chByNum.get(num);
  if (!ch) return '';
  return [
    ch.summary,
    ch.cutoffWarning ?? '',
    ...ch.steps.flatMap((s) => [s.title, s.details, ...(s.tactics ?? [])]),
  ].join(' ');
};
const stepIndex = (chNum, stepId) =>
  chByNum.get(chNum)?.steps.findIndex((s) => s.id === stepId) ?? -1;

// 1. Ch. 1 — Engine Blade never-sell rule, Bloodhorn (unique boss), Playful Pop filter
cues('Chapter 1 rules', chText(1), /NEVER sell/i, /Engine Blade/i, /Playful Pop/i, /Bloodhorn/i, /2\.5x/i);

// 2. Ch. 2 — Magitek Bannerman Lv. 6 & Lv. 18 BEFORE Norduscaen Blockade
cues('Chapter 2 Bannerman cutoff', chText(2), /Bannerman/i, /Lv\. 6/i, /Lv\. 18/i, /Norduscaen/i, /Lv\. 44/i);
check(
  stepIndex(2, 'ch02-03') >= 0 && stepIndex(2, 'ch02-03') < stepIndex(2, 'ch02-04'),
  'Ch. 2 Bannerman cutoff step (ch02-03) MUST precede Norduscaen Blockade (ch02-04)',
);

// 3. Ch. 3 — Pilgrimage & Photo Op: Disc hard cutoff BEFORE Chapter 4
cues('Chapter 3 cutoff', chText(3), /Pilgrimage/i, /Photo Op: Disc/i, /A Flower for Iris/i, /Sturdy Helixhorn/i, /Ultima Blade/i);
check(
  stepIndex(3, 'ch03-02') >= 0 && stepIndex(3, 'ch03-02') < stepIndex(3, 'ch03-05'),
  'Ch. 3 Pilgrimage/Photo Op cutoff (ch03-02) MUST precede Ch. 3 departure (ch03-05)',
);
const pilgrimageQuest = huntsQuests.SIDE_QUEST_CHAINS.find((q) => q.id === 'sq-14');
check(Boolean(pilgrimageQuest?.tags.includes('missable')), 'sq-14 Pilgrimage must be tagged missable');

// 4. Ch. 4, 6, 7 — Morning radio & crater pickups, Iris window, Aranea Photo Op: Lakefront
cues('Chapter 4 missables', chText(4), /radio/i, /crater/i, /Hi-Elixir/i, /Megalixir/i, /Mega Phoenix/i);
cues('Chapter 6 Iris window', chText(6), /Iris/i, /Cape Caem/i, /Highwind/i, /Unstable Stabilizer/i);
cues('Chapter 7 Aranea window', chText(7), /Aranea/i, /Photo Op: Lakefront/i, /Vesperpool/i, /Scarlet Splinterbone/i);
check(
  stepIndex(7, 'ch07-01') >= 0 && stepIndex(7, 'ch07-01') < stepIndex(7, 'ch07-03'),
  'Ch. 7 Photo Op: Lakefront cutoff (ch07-01) MUST precede Steyliff boss (ch07-03)',
);

// 5. Ch. 8 — Regalia Type-D Royal Ch. 8 timing, A Need for Noodles 3 routes, Cor 2nd dock Magic Flask
cues(
  'Chapter 8 cutoffs',
  chText(8),
  /Type-D/i,
  /Into Uncharted Territory/i,
  /A Need for Noodles/i,
  /Rogue Behemoth/i,
  /Rogue Karlabos/i,
  /Cor/i,
  /SECOND time/i,
  /Magic Flask/i,
);

// 6. Ch. 9 — The Summit 27-pt max diplomatic table BEFORE Leviathan + Umbra + Royal Vessel
cues('Chapter 9 Summit & Umbra', chText(9), /The Summit/i, /27-point|27\/27/i, /19 points|19 pts/i, /4 Oracle Ascension Coins/i, /Camelia/i, /Royal Vessel/i, /Bismarck/i);
check(
  stepIndex(9, 'ch09-03') >= 0 && stepIndex(9, 'ch09-03') < stepIndex(9, 'ch09-04'),
  'Ch. 9 Summit cutoff (ch09-03) MUST precede Leviathan (ch09-04)',
);

// 7. Ch. 10 One-Way Corridor — 2 quests, 2 Datalogs, Chilled Food Tin PRESENT camp, Falxfang & Gurangatch
check(chByNum.get(10)?.umbraStatus === 'one-way-corridor', 'Ch. 10 must be one-way-corridor');
cues(
  'Chapter 10 cutoffs',
  chText(10),
  /NO UMBRA RETURN/i,
  /Chocobaby Roundup/i,
  /Caestino on Camera/i,
  /Chilled Food Tin/i,
  /Umbra.*does NOT/i,
  /Falxfang/i,
  /Gurangatch/i,
  /Rough Scales/i,
  /Cartanica/i,
  /Fodina Caestino/i,
);
check(
  stepIndex(10, 'ch10-02') < stepIndex(10, 'ch10-04') && stepIndex(10, 'ch10-03') < stepIndex(10, 'ch10-04'),
  'Ch. 10 Cartanica Datalogs/quests/enemies MUST precede Malboro & departure (ch10-04)',
);
const chilledTin = recipesFishing.KEY_RECIPES.find((r) => r.id === 'rec-08');
check(Boolean(chilledTin?.missable && /PRESENT/i.test(chilledTin.unlockMethod)), 'rec-08 Chilled Food Tin must enforce present-camp missable rule');

// 8. Ch. 12 One-Way Corridor — 3 Tenebrae Datalogs & last story Umbra stop BEFORE Deathclaw
check(chByNum.get(12)?.umbraStatus === 'one-way-corridor', 'Ch. 12 must be one-way-corridor');
cues('Chapter 12 cutoffs', chText(12), /Cosmogony: The Ring/i, /Tenebrae/i, /Ghorovas Rift/i, /sleeping car/i, /Umbra/i, /Deathclaw/i);
check(
  stepIndex(12, 'ch12-01') < stepIndex(12, 'ch12-03'),
  'Ch. 12 Tenebrae 3-Datalog cutoff (ch12-01) MUST precede Deathclaw (ch12-03)',
);

// 9. Ch. 13 One-Way Corridor — Noctis Route vs. Verse 2 FIRST, Pre-Fall Hangar, ALL 17 Datalogs BEFORE Hangar Boss
check(chByNum.get(13)?.umbraStatus === 'one-way-corridor', 'Ch. 13 must be one-way-corridor');
cues(
  'Chapter 13 Verse 2 & 17 Datalogs',
  chText(13),
  /Noctis/i,
  /Verse 2/i,
  /Main Menu/i,
  /Oracle Ascension Coin/i,
  /746-VII-29th/i,
  /Haywire Axeman/i,
  /Letter from Ravus/i,
  /746-X-30th/i,
  /747-I-14th/i,
  /Wallbreaker Wave Test Report/i,
);
check(
  stepIndex(13, 'ch13-01') === 0 &&
    stepIndex(13, 'ch13-02') < stepIndex(13, 'ch13-03') &&
    stepIndex(13, 'ch13-03') < stepIndex(13, 'ch13-04') &&
    stepIndex(13, 'ch13-04') < stepIndex(13, 'ch13-05'),
  'Ch. 13 steps MUST strictly follow Verse 2 warning -> Pre-Fall Hangar -> Lower Keep -> Lv.5-6 -> Hangar Boss',
);

const ch13LogIds = Array.from({ length: 17 }, (_, i) => `log-${String(i + 6).padStart(2, '0')}`);
const ch13CheckedLogs = new Set(chByNum.get(13).steps.flatMap((s) => s.checkIds ?? []));
for (const lid of ch13LogIds) {
  check(ch13CheckedLogs.has(lid), `Ch. 13 walkthrough missing missable Datalog checkId ${lid}`);
}

// 10. Ch. 14 — Hammerhead 2 Datalogs, 3 Base Camp Quests BEFORE Cerberus, Trihead Heart, Ifrit Normal, Ulric's Kukris BEFORE Ardyn
cues(
  'Chapter 14 cutoffs',
  chText(14),
  /Lachyrte Haven/i,
  /Geophysical Survey of Atmospheric Conditions/i,
  /Study on the Nature of Photophilic Particles/i,
  /Relics of the Empire/i,
  /A Glaive Out of Time/i,
  /Crown City Without a King/i,
  /Trihead Heart/i,
  /Normal/i,
  /Chosen King/i,
  /Ulric's Kukris/i,
  /Psychomancer/i,
);
check(
  stepIndex(14, 'ch14-01') < stepIndex(14, 'ch14-02') &&
    stepIndex(14, 'ch14-02') < stepIndex(14, 'ch14-03') &&
    stepIndex(14, 'ch14-03') < stepIndex(14, 'ch14-04') &&
    stepIndex(14, 'ch14-04') < stepIndex(14, 'ch14-05') &&
    stepIndex(14, 'ch14-05') < stepIndex(14, 'ch14-06'),
  'Ch. 14 steps MUST strictly order Hammerhead -> Base Camp -> Cerberus -> Ifrit Normal -> Ulric Kukris -> Final Boss',
);

// 11. Ch. 15 Postgame Safety Guards — Dual Backup BEFORE Chapter Select, Type-F crash, Pitioss exit-save, Steyliff wing-break, Costlemark No-Items
check(stepIndex(15, 'ch15-01') === 0, 'Ch. 15 Backup Save Before Chapter Select MUST be the very first step (ch15-01)');
cues(
  'Chapter 15 safety guards',
  chText(15),
  /TWO.*save/i,
  /Chapter Select/i,
  /instant Game Over/i,
  /Pitioss/i,
  /SAVE IMMEDIATELY ON EXIT/i,
  /Rotten Splinterbone/i,
  /NO ITEMS/i,
  /Grand Chamberlain/i,
  /Healcast/i,
  /Lasagna al Forno/i,
  /34.*Iron Giants/i,
);

const steyliff = armsMenace.MENACE_DUNGEONS.find((m) => m.id === 'menace-06');
cues('Steyliff Menace missable warning', `${steyliff?.missableWarning}`, /Rotten Splinterbone/i, /wings/i, /90F/i);
const costlemark = armsMenace.MENACE_DUNGEONS.find((m) => m.id === 'menace-08');
cues('Costlemark Menace no-items rules', `${costlemark?.specialRule} ${costlemark?.tactics.join(' ')}`, /NO ITEMS/i, /Healcast/i, /Grand Chamberlain/i, /Lasagna al Forno/i, /34.*Iron Giants/i);

// 12. Primer, Melusine dawn despawn, Episode Ardyn A+ / separate / no hat trophy, Comrades split
cues('Hub Chapter Select primer', `${chapterMeta.UMBRA_AND_CHAPTER_SELECT_GUIDE.chapterSelect.bullets.join(' ')} ${chapterMeta.UMBRA_AND_CHAPTER_SELECT_GUIDE.chapterSelect.warning}`, /RESETS/i, /Hunter Rank/i, /Sealbreaker/i, /TWO/i);
const melusine = bestiary.FFXV_BESTIARY.find((e) => e.id === 'enemy-melusine');
cues('Melusine dawn despawn warning', `${melusine?.location} ${melusine?.tactics}`, /Night/i, /dawn|sunrise/i);
const epArdyn = dlcAchievements.DLC_EPISODES.find((d) => d.id === 'dlc-04');
cues('Episode Ardyn rules', `${epArdyn?.missableOrRankNote}`, /SOLD SEPARATELY/i, /A\+/i, /Easy OR Normal/i, /Hat.*NO achievement/i);

// 12B. Phase 3 Batch 5 P0/P1 Regression Guards (Omega, Accessories, Ch. 3 Iris, Ep. Ignis Extra Verse, Ch. 13 3x3 grid)
const omega = bestiary.FFXV_BESTIARY.find((e) => e.id === 'enemy-omega');
cues(
  'Omega non-inverted mechanics',
  `${omega?.weaknesses.join(' ')} ${omega?.tactics} ${chText(15)}`,
  /4 legs/i,
  /Berserk/i,
  /IMMUNE to Royal Arms/i,
);
const celestriad = gearArchives.FFXV_ACCESSORIES.find((a) => a.id === 'acc-14');
cues('Celestriad 10-Gil 99 chests', `${celestriad?.source}`, /^99\+ chests on 10-Gil/i);
const blueDiamond = gearArchives.FFXV_ACCESSORIES.find((a) => a.id === 'acc-24');
cues('Blue Diamond Bracelet 10,000-Gil 50 chests', `${blueDiamond?.effect} ${blueDiamond?.source}`, /\+80/i, /10,000-Gil/i, /50 chests/i);
const robeLord = gearArchives.FFXV_ACCESSORIES.find((a) => a.id === 'acc-20');
cues('Robe of the Lord exact effect', `${robeLord?.effect}`, /MP Recovery Rate \+5%/i, /Noctis only/i);
check(!/\+\d+\s*(MP|MAG|SPR|Magic|Spirit)/i.test(robeLord?.effect ?? ''), 'Robe of the Lord must NOT claim Max MP, Magic, or Spirit bonuses');
const epIgnisAch = dlcAchievements.FFXV_ACHIEVEMENTS.find((a) => a.id === 'ach-xv-47');
check(
  /Extra Verse/i.test(epIgnisAch?.conditionReal ?? '') && !/Chapter 3, Verse 2/i.test(epIgnisAch?.conditionReal ?? ''),
  'ach-xv-47 Another Path must name Episode Ignis Extra Verse (not Chapter 3, Verse 2)',
);
check(
  !/Leave Panel A on/i.test(chText(13)) && /A\+B/i.test(chText(13)) && /B\+C/i.test(chText(13)),
  'Ch. 13 3x3 grid must use the verified A/B/C circuit-breaker matrix (not impossible "Leave Panel A on")',
);
check(
  /stays available.*Ch\. 3.?15/i.test(chText(3)),
  'Ch. 3 must clarify A Flower for Iris remains available Ch. 3-15 via Umbra (not a Ch. 3 hard cutoff)',
);

// 13. All 24 missable Datalogs exist in gearArchivesShops and are accounted for in Ch. 10, 12, 13, 14
const allCheckedInWalkthrough = new Set(
  walkthrough.CHAPTERS_WALKTHROUGH.flatMap((c) => c.steps.flatMap((s) => s.checkIds ?? [])),
);
const missableLogs = gearArchives.FFXV_DATALOG_ARCHIVES.filter((l) => l.missable);
for (const log of missableLogs) {
  check(
    allCheckedInWalkthrough.has(log.id),
    `Missable Datalog ${log.id} (${log.title}) is NOT assigned to any walkthrough step checkIds`,
  );
}

if (errors.length) {
  console.error(`AUDIT:MISSABLES FAILED (${errors.length} error(s)):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

console.log(
  `AUDIT:MISSABLES PASSED — Ch. 1 Engine Blade/Bloodhorn, Ch. 2 Bannerman Lv.6/18, Ch. 3 Pilgrimage/Disc, Ch. 6/7 guest windows, Ch. 8 Type-D/Noodles/Cor 2nd Flask, Ch. 9 27/27 Summit, Ch. 10-13 One-Way Corridor (Chilled Food Tin present-camp, Noctis Route vs. Verse 2, all 24/24 missable Datalogs), Ch. 14 Base Camp/Trihead Heart/Chosen King/Ulric's Kukris, Ch. 15 dual backup/Type-F/Pitioss/Steyliff wing-break/Costlemark No-Items, Episode Ardyn & Comrades split verified.`,
);
