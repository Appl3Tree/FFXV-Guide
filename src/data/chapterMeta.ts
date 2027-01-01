import type { ChapterMetaEntry, RecoveryStatus } from '../types/guide';

// 210 detailed guide profiles cover all 219 Royal/Windows Enemy Almanac slots (209 Base + 10 Royal Pack)
// plus 15 DLC, crossover, Timed Quest, and variant profiles.
export const BESTIARY_PROFILE_COUNT = 210;
export const ENEMY_ALMANAC_TOTAL = 219;
export const RECIPE_TOTAL_SUMMARY = '115 Numbered + 1 DLC (Crispy Cheese Pizza)';
export const FISH_TOTAL_SUMMARY = '104 Fish (100 Base + 4 Royal Vessel)';
export const DATALOG_TOTAL_COUNT = 94;
export const HUNT_TOTAL_COUNT = 102;
export const HUNT_TOTAL_STARS = 293;

export interface PrimerSection {
  id: 'umbra' | 'chapterSelect' | 'regalia' | 'pitioss';
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
  warning?: string;
}

export const UMBRA_AND_CHAPTER_SELECT_GUIDE: Record<
  'umbra' | 'chapterSelect' | 'regalia' | 'pitioss',
  PrimerSection
> = {
  umbra: {
    id: 'umbra',
    label: 'Umbra Time Travel',
    headline: 'Revisiting Past Lucis & Altissia Without Losing Progress',
    summary:
      'From Chapter 9 (The Leville hotel) onward, calling Umbra at any lodging or rest spot returns you safely to Past Lucis and Past Altissia while preserving ALL side quests, hunts, map markers, and Hunter Rank.',
    bullets: [
      'Unlocks in Chapter 9 after meeting Gentiana at The Leville hotel in Altissia.',
      'Last story Umbra stop before the finale is inside the parked train sleeping car at Tenebrae Station (Chapter 12) and the dormitories in Chapter 13/14.',
      'ONE-WAY CORRIDOR: Umbra CANNOT return to Chapters 10, 11, 12, or 13 (Cartanica, Express Train, Tenebrae, or Zegnautus Keep)! Grab every missable Datalog, quest, and enemy in one sweep.',
    ],
    warning:
      'Camping in Past Lucis via Umbra does NOT teach the missable Chilled Food Tin recipe—you must camp in the PRESENT during Chapter 10 (Plantagh Haven) or Chapter 14 (Lachyrte Haven).',
  },
  chapterSelect: {
    id: 'chapterSelect',
    label: 'Chapter Select Guard',
    headline: 'What Chapter Select Resets vs. Keeps (Always Back Up First!)',
    summary:
      'Chapter Select unlocks on a completed Chapter 15 clear save, letting you replay earlier chapters for missed Datalogs or mutually exclusive Bestiary foes—at a steep world-state reset cost.',
    bullets: [
      'KEEPS: Character Levels, EXP, Gil, Inventory, Weapons, Accessories, Royal Arms, Ascension Grid, Skills (Lv. 10), Recipes, Fish Log, Datalog Archives, and Bestiary records.',
      'RESETS COMPLETELY: ALL Side Quests, ALL 102 Hunts & Hunter Rank (back to Rank 1!), dungeon completion flags, map fog & parking spots, Regalia Type-D/Type-F unlocks, chapter-gated item pickups, and Ezma’s Sealbreaker’s Key! (Note: non-transformative Regalia mods, Engine Blade, and Drain Lance auto-carry/re-add; Umbra & Royal Vessel are unavailable unless selecting Ch. 9+, and Umbra stays locked during story lockouts in Ch. 11, late Ch. 12, most of Ch. 13, and early Ch. 14.)',
      'For ordinary postgame travel, call Umbra instead. You can revisit Past Lucis, Past Altissia, or Present Insomnia (including Omega) without losing progress.',
      'Safe workflow: Save your finished Chapter 15 run into TWO separate manual save slots BEFORE ever launching Chapter Select, or wait until you finish Hunts/Menace first.',
    ],
    warning:
      'NEVER overwrite your primary Chapter 15 save after using Chapter Select! Treat Chapter Select strictly as a temporary branch for missed Ch. 2/8/10–14 collectibles or a clean replay.',
  },
  regalia: {
    id: 'regalia',
    label: 'Regalia Type-D & Type-F',
    headline: 'Off-Road Monster Truck (Ch. 8) & Flying Airship (Ch. 15)',
    summary:
      'Cindy upgrades the Regalia twice into full transformation forms in Royal / Windows Edition, culminating in airship flight required to reach Pitioss Ruins.',
    bullets: [
      'For the off-road Regalia Type-D in Royal or Windows Edition, check the garage plans at Hammerhead in Chapter 8 and bring four tires back to Cindy. In the older base game with patch 1.12, ask Cindy to fit it from Chapter 3 instead. You need the Type-D for the three Speed Daemon races.',
      'Regalia Type-F (Airship): Unlocks in Chapter 15 after Cindy’s 5 quests + 3 Imperial stronghold parts: Warped Wings (Ch. 5 Aracheole), Unstable Stabilizer (Ch. 6 Fort Vaullerey), and Strange Engine (Formouth Garrison).',
      'Type-F carries infinite fuel automatically (making Totomostro’s 3.6M-medal Magitek Generator optional).',
    ],
    warning:
      'FLIGHT CRASH WARNING: Crashing the Regalia Type-F on takeoff or landing is an INSTANT GAME OVER that wipes all unsaved progress! Always save manually before taking off, align straight over a flat highway, and hold brake well ahead of touchdown.',
  },
  pitioss: {
    id: 'pitioss',
    label: 'Pitioss Ruins Protocol',
    headline: 'Solo Nighttime Platforming Dungeon for Black Hood',
    summary:
      'Hidden behind the Rock of Ravatogh lies Eos’s only combat-free 3D platforming labyrinth, accessible exclusively by landing the Regalia Type-F on the tiny Hulldagh Pike dirt runway.',
    bullets: [
      'Trigger Stealing the Past by eavesdropping on a glowing night window in Lestallum between 21:00 and 05:00 (or fly directly to Hulldagh Pike in Chapter 15). Approach from the SOUTH holding Land + decelerate; take off heading NORTH only (southward always crashes).',
      'Wait until nighttime (official in-game night cycle: 20:00–05:00; Pitioss glyph lights up once night begins) to enter alone with zero manual saves inside (room checkpoints only).',
      'Final reward: Magitek Core + 50,000 EXP (quest pickup outside entrance), Black Hood, Genji Gloves, and 68 Oracle Ascension Coins.',
    ],
    warning:
      'MANDATORY EXIT RULE: The second you step outside Pitioss Ruins with the Black Hood, STOP AND SAVE MANUALLY BEFORE TOUCHING THE REGALIA! Take off heading NORTH only, or use "Return to Rest Point" / tow to Hammerhead.',
  },
};

export interface CutoffWatchItem {
  id:
    | 'cutoff-ch2-bannerman'
    | 'cutoff-ch3-pilgrimage'
    | 'cutoff-ch8-cor-noodles'
    | 'cutoff-ch9-summit'
    | 'cutoff-ch10-13-corridor'
    | 'cutoff-ch13-verse2-logs'
    | 'cutoff-ch14-insomnia'
    | 'cutoff-ch15-chapter-select';
  chapter: number;
  title: string;
  cutoffPoint: string;
  summary: string;
  recoveryStatus: RecoveryStatus;
}

export const CRITICAL_CUTOFF_WATCHLIST: CutoffWatchItem[] = [
  {
    id: 'cutoff-ch2-bannerman',
    chapter: 2,
    title: 'Magitek Bannerman Lv. 6 & Lv. 18',
    cutoffPoint: 'Before Norduscaen Blockade (End of Ch. 2)',
    summary: 'Leide dropships stop spawning Lv. 6 & Lv. 18 Bannermen in Ch. 3+ (only Lv. 44 spawns afterward).',
    recoveryStatus: 'chapter-select',
  },
  {
    id: 'cutoff-ch3-pilgrimage',
    chapter: 3,
    title: 'Pilgrimage & Photo Op: Disc',
    cutoffPoint: 'Before agreeing to follow the Chancellor (End of Ch. 3)',
    summary: 'Both Pilgrimage (NW of Wiz Post) and Photo Op: Disc (Alstor Slough daytime drive) vanish once Chapter 4 starts.',
    recoveryStatus: 'chapter-select',
  },
  {
    id: 'cutoff-ch8-cor-noodles',
    chapter: 8,
    title: 'Cor’s Dock Magic Flask & A Need for Noodles',
    cutoffPoint: 'Before boarding the boat at Cape Caem',
    summary: 'Speak to Cor a SECOND time on the dock for his Magic Flask, and pick Meat or Shrimp in A Need for Noodles.',
    recoveryStatus: 'chapter-select',
  },
  {
    id: 'cutoff-ch9-summit',
    chapter: 9,
    title: 'The Summit (27-Pt Max Diplomatic Table)',
    cutoffPoint: 'Negotiation with Camelia in Altissia',
    summary: 'Score 20+ points (19 overlaps between 3 & 4 coins in tables; optimal path hits 27/27) to claim all 4 Oracle Ascension Coins during The Summit.',
    recoveryStatus: 'chapter-select',
  },
  {
    id: 'cutoff-ch10-13-corridor',
    chapter: 10,
    title: 'Ch. 10–12 One-Way Corridor (No Umbra Return)',
    cutoffPoint: 'Boarding trains out of Cartanica & Tenebrae',
    summary: 'Grab 2 Cartanica quests, Falxfang/Gurangatch, Chilled Food Tin (present camp!), and all 5 Ch. 10 & Ch. 12 Datalogs.',
    recoveryStatus: 'chapter-select',
  },
  {
    id: 'cutoff-ch13-verse2-logs',
    chapter: 13,
    title: 'Ch. 13 Noctis Route vs. Verse 2 + 17 Datalogs',
    cutoffPoint: 'Hangar Fall & Touching the Crystal',
    summary: 'Stay on Noctis’s route (play Verse 2 later from Main Menu, Special) to collect Haywire Axeman, the Hangar Coin, and all 17 Datalogs.',
    recoveryStatus: 'chapter-select',
  },
  {
    id: 'cutoff-ch14-insomnia',
    chapter: 14,
    title: 'Hammerhead 2 Logs, Base Camp Quests, Normal Difficulty & Ulric’s Kukris',
    cutoffPoint: 'Leaving Hammerhead & Entering the Citadel',
    summary: 'Grab 2 diner Datalogs, clear 3 Base Camp quests, loot Trihead Heart, fight Courtyard Boss on Normal (Chosen King), and spawn Psychomancer.',
    recoveryStatus: 'chapter-select',
  },
  {
    id: 'cutoff-ch15-chapter-select',
    chapter: 15,
    title: 'Dual Save Backup, Type-F Flight & Steyliff Wing-Break',
    cutoffPoint: 'Before Chapter Select, Type-F Takeoff, or Steyliff 100F Kill',
    summary: 'Keep 2 save slots before Chapter Select, save immediately after Pitioss before flying, and break Mictlantecihuatl’s wings for Rotten Splinterbone.',
    recoveryStatus: 'permanent',
  },
];

export const CHAPTER_META: ChapterMetaEntry[] = [
  {
    chapter: 1,
    chapterCode: 'Ch. 01',
    safeTitle: 'Departure — The Road to Galdin',
    realTitle: 'Departure — The Road to Galdin',
    regions: 'Leide (Hammerhead, Longwythe, Galdin Quay)',
    summary: 'Repair the Regalia, keep every yellow-icon upgradable weapon, unlock Prompto’s Playful Pop filter, and defeat Bloodhorn.',
    umbraStatus: 'locked',
    stepCount: 4,
    stepIds: ['ch01-01', 'ch01-02', 'ch01-03', 'ch01-04'],
    hasCutoff: true,
  },
  {
    chapter: 2,
    chapterCode: 'Ch. 02',
    safeTitle: 'No Turning Back — Northern Leide & First Tombs',
    realTitle: 'No Turning Back — Northern Leide & First Tombs',
    regions: 'Leide (Prairie Outpost, Keycatrich Trench, Norduscaen)',
    summary: 'Claim your first two Royal Arms, farm missable Lv. 6 & Lv. 18 Magitek Bannermen before the blockade, and defeat MA-X Cuirass.',
    cutoffWarning: 'CUTOFF BEFORE NORDUSCAEN BLOCKADE: Farm Magitek Bannerman Lv. 6 & Lv. 18 from Leide dropships before finishing Chapter 2!',
    umbraStatus: 'locked',
    stepCount: 4,
    stepIds: ['ch02-01', 'ch02-02', 'ch02-03', 'ch02-04'],
    hasCutoff: true,
  },
  {
    chapter: 3,
    chapterCode: 'Ch. 03',
    safeTitle: 'The Open World — Duscae & Cleigne',
    realTitle: 'The Open World — Duscae & Cleigne',
    regions: 'Duscae & Cleigne (Wiz Post, Lestallum, Glacial Grotto)',
    summary: 'Unlock Chocobos, finish Pilgrimage & Photo Op: Disc before the cutoff, forge Ultima Blade early, and unlock Armiger.',
    cutoffWarning: 'CUTOFF BEFORE FOLLOWING THE CHANCELLOR: Complete Pilgrimage and Photo Op: Disc before ending Chapter 3. (A Flower for Iris stays available from Ch. 3–15.)',
    umbraStatus: 'open-lucis',
    stepCount: 5,
    stepIds: ['ch03-01', 'ch03-02', 'ch03-03', 'ch03-04', 'ch03-05'],
    hasCutoff: true,
  },
  {
    chapter: 4,
    chapterCode: 'Ch. 04',
    safeTitle: 'Living Legend — The Crater Expedition',
    realTitle: 'Living Legend — The Crater Expedition',
    regions: 'Duscae (Coernix Cauthess & Disc of Cauthess)',
    summary: 'Catch the missable morning radio scene and crater pickups, claim Blade of the Mystic, and survive the Trial of Titan.',
    umbraStatus: 'open-lucis',
    stepCount: 3,
    stepIds: ['ch04-01', 'ch04-02', 'ch04-03'],
    hasCutoff: true,
  },
  {
    chapter: 5,
    chapterCode: 'Ch. 05',
    safeTitle: 'Dark Clouds — Storms Over Duscae',
    realTitle: 'Dark Clouds — Storms Over Duscae',
    regions: 'Duscae (Fociaugh Hollow & Aracheole Stronghold)',
    summary: 'Visit Ramuh’s Runestones (unlocking two crossover quests), clear Fociaugh Hollow, and reclaim the Regalia and Warped Wings.',
    umbraStatus: 'open-lucis',
    stepCount: 4,
    stepIds: ['ch05-01', 'ch05-02', 'ch05-03', 'ch05-04'],
    hasCutoff: false,
  },
  {
    chapter: 6,
    chapterCode: 'Ch. 06',
    safeTitle: 'A Way Forward — The Road to Cape Caem',
    realTitle: 'A Way Forward — The Road to Cape Caem',
    regions: 'Cleigne (Lestallum, Fort Vaullerey, Malmalam, Cape Caem)',
    summary: 'Enjoy Iris’s temporary guest party window, clash with Aranea at Fort Vaullerey for Unstable Stabilizer, and reach Cape Caem.',
    cutoffWarning: 'GUEST WINDOW: Iris’s unique camp scenes and photos end once you depart Cape Caem.',
    umbraStatus: 'open-lucis',
    stepCount: 4,
    stepIds: ['ch06-01', 'ch06-02', 'ch06-03', 'ch06-04'],
    hasCutoff: true,
  },
  {
    chapter: 7,
    chapterCode: 'Ch. 07',
    safeTitle: 'Party of Three — The Northern Basin',
    realTitle: 'Party of Three — The Northern Basin',
    regions: 'Cleigne (Vesperpool, Myrlwood, Steyliff Grove)',
    summary: 'Shoot Photo Op: Lakefront while Aranea is in your party, grab Star of the Rogue, and break Quetzalcoatl’s wings in Steyliff Grove.',
    cutoffWarning: 'GUEST WINDOW: Complete Photo Op: Lakefront at Vesperpool parking before leaving Steyliff Grove with Aranea!',
    umbraStatus: 'open-lucis',
    stepCount: 3,
    stepIds: ['ch07-01', 'ch07-02', 'ch07-03'],
    hasCutoff: true,
  },
  {
    chapter: 8,
    chapterCode: 'Ch. 08',
    safeTitle: 'Seaworthy — Departing Lucis',
    realTitle: 'Seaworthy — Departing Lucis',
    regions: 'Cleigne & Leide (EXINERIS Plant, Hammerhead, Cape Caem)',
    summary: 'Defend the Power Plant, unlock Regalia Type-D, finish A Need for Noodles, and speak to Cor a SECOND time on the dock for his Magic Flask!',
    cutoffWarning: 'HARD CUTOFF AT CAPE CAEM DOCK: Talk to Cor a SECOND time after the farewell cutscene for his Magic Flask before boarding the boat!',
    umbraStatus: 'open-lucis',
    stepCount: 4,
    stepIds: ['ch08-01', 'ch08-02', 'ch08-03', 'ch08-04'],
    hasCutoff: true,
  },
  {
    chapter: 9,
    chapterCode: 'Ch. 09',
    safeTitle: 'Callings — City on the Sea',
    realTitle: 'Callings — City on the Sea',
    regions: 'Accordo (Altissia & Open Ocean)',
    summary: 'Unlock Umbra and the Royal Vessel (Bismarck!), ace The Summit (27/27 max = 4 Oracle Coins), and battle Leviathan.',
    cutoffWarning: 'DIPLOMATIC CUTOFF: Score 20+ points (optimal 27/27 via Remain silent ×2) during The Summit with Camelia to win all 4 Oracle Ascension Coins!',
    umbraStatus: 'open-lucis',
    stepCount: 5,
    stepIds: ['ch09-01', 'ch09-02', 'ch09-03', 'ch09-04', 'ch09-05'],
    hasCutoff: true,
  },
  {
    chapter: 10,
    chapterCode: 'Ch. 10',
    safeTitle: 'The Heart of a King — The Southern Line',
    realTitle: 'The Heart of a King — The Southern Line',
    regions: 'Niflheim (Cartanica & Fodina Caestino)',
    summary: 'ONE-WAY CORRIDOR: Sweep train pickups, 2 Datalogs, 2 Cartanica quests, Chilled Food Tin (present camp!), Falxfang & Gurangatch, and Malboro.',
    cutoffWarning: 'ONE-WAY POINT OF NO RETURN (NO UMBRA RETURN): Complete both Cartanica quests, 2 Datalogs, Chilled Food Tin, Falxfang, and Gurangatch BEFORE boarding the train!',
    umbraStatus: 'one-way-corridor',
    stepCount: 4,
    stepIds: ['ch10-01', 'ch10-02', 'ch10-03', 'ch10-04'],
    hasCutoff: true,
  },
  {
    chapter: 11,
    chapterCode: 'Ch. 11',
    safeTitle: 'In the Dark — Express Train',
    realTitle: 'In the Dark — Express Train',
    regions: 'Niflheim (Magna Fortia Express Train)',
    summary: 'ONE-WAY CORRIDOR: Survive the timed train defense against Imperial boarding squads, dropships, and aerial assaults.',
    umbraStatus: 'one-way-corridor',
    stepCount: 3,
    stepIds: ['ch11-01', 'ch11-02', 'ch11-03'],
    hasCutoff: false,
  },
  {
    chapter: 12,
    chapterCode: 'Ch. 12',
    safeTitle: 'End of Days — Northern Line & Glacial Rift',
    realTitle: 'End of Days — Northern Line & Glacial Rift',
    regions: 'Niflheim (Tenebrae Station & Ghorovas Rift)',
    summary: 'ONE-WAY CORRIDOR: Collect 3 missable Datalogs at Tenebrae, use the last story Umbra stop, loot the north train cars, and defeat Deathclaw.',
    cutoffWarning: 'ONE-WAY CUTOFF: Collect Cosmogony: The Ring, Tenebrae, and Ghorovas Rift Datalogs + north-car items before leaving Tenebrae & sitting on the stool!',
    umbraStatus: 'one-way-corridor',
    stepCount: 3,
    stepIds: ['ch12-01', 'ch12-02', 'ch12-03'],
    hasCutoff: true,
  },
  {
    chapter: 13,
    chapterCode: 'Ch. 13',
    safeTitle: 'Redemption — The Imperial Fortress',
    realTitle: 'Redemption — The Imperial Fortress',
    regions: 'Niflheim (Gralea & Zegnautus Keep)',
    summary: 'ONE-WAY CORRIDOR: Play Noctis’s route (NOT Verse 2 mid-story!), clear the Pre-Fall Hangar & all 17 missable Datalogs, and defeat the Hangar Boss.',
    cutoffWarning: 'CRITICAL VERSE 2 & 17-DATALOG CUTOFF: Stay on Noctis’s route! Collect the Hangar Coin, Ω-File, Haywire Axeman, and all 16 Lower Keep Datalogs before touching the Crystal!',
    umbraStatus: 'one-way-corridor',
    stepCount: 5,
    stepIds: ['ch13-01', 'ch13-02', 'ch13-03', 'ch13-04', 'ch13-05'],
    hasCutoff: true,
  },
  {
    chapter: 14,
    chapterCode: 'Ch. 14',
    safeTitle: 'Homecoming — The Final Return',
    realTitle: 'Homecoming — World of Ruin & Expanded Insomnia',
    regions: 'Leide & Insomnia (Vannath, Hammerhead, Expanded Insomnia)',
    summary: 'Final Chilled Food Tin chance, 2 Hammerhead Datalogs, 3 Insomnia Base Camp quests, Citadel bosses on Normal, Ulric’s Kukris, and the Final Boss.',
    cutoffWarning: 'FINAL CUTOFFS: Grab 2 Hammerhead diner Datalogs, clear 3 Base Camp quests, loot Trihead Heart, keep Normal for Chosen King, and spawn Psychomancer for Ulric’s Kukris!',
    umbraStatus: 'open-lucis',
    stepCount: 6,
    stepIds: ['ch14-01', 'ch14-02', 'ch14-03', 'ch14-04', 'ch14-05', 'ch14-06'],
    hasCutoff: true,
  },
  {
    chapter: 15,
    chapterCode: 'Ch. 15',
    safeTitle: 'End of the Road — Post-Game Open World',
    realTitle: 'End of the Road — Post-Game Open World',
    regions: 'Global (Lucis, Altissia, Expanded Insomnia, DLCs)',
    summary: 'Make dual backup saves before Chapter Select, unlock Armiger Unleashed, Regalia Type-F & Pitioss, conquer 8 Menace depths, Randolph, Hunts, and Superbosses.',
    cutoffWarning: 'POSTGAME SAFETY RULES: Back up to TWO slots before Chapter Select, save immediately upon exiting Pitioss before flying, and break Mictlantecihuatl’s wings on Steyliff 100F!',
    umbraStatus: 'full-postgame',
    stepCount: 7,
    stepIds: ['ch15-01', 'ch15-02', 'ch15-03', 'ch15-04', 'ch15-05', 'ch15-06', 'ch15-07'],
    hasCutoff: true,
  },
];
