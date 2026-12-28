import type { ChapterWalkthroughEntry } from '../types/guide';
export { UMBRA_AND_CHAPTER_SELECT_GUIDE } from './chapterMeta';

export const CHAPTERS_WALKTHROUGH: ChapterWalkthroughEntry[] = [
  // =========================================================================
  // CHAPTER 1 — DEPARTURE
  // =========================================================================
  {
    chapter: 1,
    chapterCode: 'Ch. 01',
    safeTitle: 'Departure — The Road to Galdin',
    realTitle: 'Departure — The Road to Galdin',
    regions: 'Leide (Hammerhead, Longwythe, Galdin Quay)',
    summary: 'Repair the Regalia, keep every yellow-icon upgradable weapon, unlock Prompto’s Playful Pop filter, and defeat Bloodhorn.',
    umbraStatus: 'locked',
    steps: [
      {
        id: 'ch01-01',
        title: 'Hammerhead Opening & Golden Rule on Upgradable Weapons',
        region: 'Leide',
        kind: 'story',
        details:
          'Push the Regalia into Hammerhead, meet Cid and Cindy, and take Takka’s opening hunt (Howling Wind of Hunger) for My First Hunt. GLOBAL RULE: NEVER sell any weapon marked with a yellow "+" icon—Engine Blade is strictly 1 per playthrough and upgrades all the way to Ultima Blade!',
        tactics: [
          'Buy early cheap AP nodes (Snapshot for Prompto, Regroup for Ignis, Happier Camping / Roadrunning for passive AP).',
          'Stock a few Potions and Antidotes from Hammerhead Mini-Mart and grab the Rusted Bit nearby for Engine Blade II.',
        ],
        checkIds: ['hunt-01', 'ach-xv-16'],
        linkedQuestId: 'sq-01',
      },
      {
        id: 'ch01-02',
        title: 'Hunter Becomes the Hunted — Alphatusk Bestiary Check',
        region: 'Leide',
        kind: 'missable',
        missable: true,
        details:
          'During Cindy’s quest to inspect the abandoned shack north of Hammerhead, defeat the pack leader Alphatusk (Lv. 5, 2,800 HP) directly rather than fleeing so its unique Chapter 1 Enemy Almanac entry is permanently locked in.',
        tactics: [
          'Weak to Greatswords, Daggers, and Fire—flank behind Alphatusk for quick Blindside Link-Strikes.',
        ],
        linkedBestiaryId: 'enemy-alphatusk',
      },
      {
        id: 'ch01-03',
        title: 'The Mutant Marauder — Boss: Bloodhorn',
        region: 'Leide',
        kind: 'boss',
        details:
          'Hunt down Bloodhorn (Lv. 2, 9,100 HP) in the canyon east of Hammerhead. Bloodhorn takes a massive 5x multiplier from Fire Elemancy! Craft a basic Fire flask at the Hammerhead draw points before walking in.',
        tactics: [
          'Weaknesses: Fire (5x!), Polearms (Drain Lance), Shields. Resists: Ice (Halved).',
          'Lead with Fire to shave off half its HP instantly, then hold Guard to parry its headbutt charges for Link-Strikes.',
        ],
        linkedBestiaryId: 'enemy-bloodhorn',
      },
      {
        id: 'ch01-04',
        title: 'Longwythe Motel Filter (Playful Pop) & Galdin Quay',
        region: 'Leide',
        kind: 'missable',
        missable: true,
        details:
          'At Longwythe Rest Area, play one round of Justice Monsters Five (10 Gil) for High Five for Justice!, and during Prompto’s motel rooftop conversation choose: "Make Small Talk" → "Urge Him" → "Act Unsurprised" to unlock his Playful Pop camera filter. Continue to Galdin Quay, meet Dino, and rest to trigger the Chapter 1 finale.',
        tactics: [
          'Grab the early Leide Almanac plaques at Hammerhead, Longwythe, and Galdin Quay (yellow book icons) to start building toward 76/94 Datalogs.',
          'Catch a Cygillan Grouper on the pier for the Galdin cat side quest while here.',
        ],
        checkIds: ['ach-xv-13', 'fish-19'],
        linkedQuestId: 'sq-07',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2 — NO TURNING BACK
  // =========================================================================
  {
    chapter: 2,
    chapterCode: 'Ch. 02',
    safeTitle: 'No Turning Back — Northern Leide & First Tombs',
    realTitle: 'No Turning Back — Northern Leide & First Tombs',
    regions: 'Leide (Prairie Outpost, Keycatrich Trench, Norduscaen)',
    summary: 'Claim your first two Royal Arms, farm missable Lv. 6 & Lv. 18 Magitek Bannermen before the blockade, and defeat MA-X Cuirass.',
    cutoffWarning: 'CUTOFF BEFORE NORDUSCAEN BLOCKADE: Farm Magitek Bannerman Lv. 6 & Lv. 18 from Leide dropships before finishing Chapter 2!',
    umbraStatus: 'locked',
    steps: [
      {
        id: 'ch02-01',
        title: 'Prairie Outpost & Tomb of the Wise (Royal Arm #1)',
        region: 'Leide',
        kind: 'story',
        details:
          'Meet Marshal Cor at Prairie Outpost and follow him to the Tomb of the Wise to claim your first Royal Arm: Sword of the Wise (194 ATK, +100 HP, +30 VIT/MAG/SPR).',
        tactics: [
          'Keep Sword of the Wise in one of your four weapon slots as a free passive stat boost even when attacking with Engine Blade II.',
          'Hand Engine Blade + Rusted Bit and Drain Lance + Metal Scrap to Cid at Hammerhead.',
        ],
        checkIds: ['arm-01'],
        linkedArmId: 'arm-01',
      },
      {
        id: 'ch02-02',
        title: 'Keycatrich Trench — Boss: Arachne & Axe of the Conqueror (Royal Arm #2)',
        region: 'Leide',
        kind: 'boss',
        details:
          'Grab Bioblaster outside the boulder near Keycatrich’s entrance and Auto Crossbow inside the ruins (both Cid-upgradable!). Defeat Arachne (Lv. 12, 18,500 HP) inside the main hall and enter the Tomb of the Conqueror for Axe of the Conqueror (483 ATK, +60 STR, -80 VIT).',
        tactics: [
          'Arachne Weaknesses: Greatswords, Machinery, Fire, Light. Resists: Lightning (Halved).',
          'Point-warp to the high stone columns when Arachne discharges its web pulse, then drop back down with Fire spells and Greatsword combos.',
        ],
        checkIds: ['arm-02'],
        linkedBestiaryId: 'enemy-arachne',
        linkedArmId: 'arm-02',
      },
      {
        id: 'ch02-03',
        title: 'CUTOFF: Farm Magitek Bannerman (Lv. 6 & Lv. 18) in Leide',
        region: 'Leide',
        kind: 'cutoff',
        missable: true,
        details:
          'HARD BESTIARY CUTOFF BEFORE NORDUSCAEN BLOCKADE: Roam the open plains between Hammerhead and Prairie Outpost and intercept Imperial dropships until BOTH the Lv. 6 and Lv. 18 Magitek Bannerman variants are logged in your Bestiary. Starting in Chapter 3, dropships only spawn Lv. 44 Bannermen!',
        tactics: [
          'Drop a Thundara spell right beneath the dropship hatch as troops land to clear squads in seconds.',
          'Open Archives → Bestiary → Imperials to verify both Lv. 6 and Lv. 18 Bannerman entries appear before assaulting the blockade.',
        ],
        linkedBestiaryId: 'enemy-bannerman-missable',
      },
      {
        id: 'ch02-04',
        title: 'Norduscaen Blockade — Boss: MA-X Cuirass (Circular Saw Drop)',
        region: 'Leide',
        kind: 'boss',
        details:
          'Infiltrate Norduscaen Blockade with Cor and destroy MA-X Cuirass (Lv. 22, 46,200 HP) to open the gates to Duscae. It drops Circular Saw (100%)—do NOT sell it; bring it to Cid with a Sky Gemstone!',
        tactics: [
          'Weaknesses: Shields, Machinery, Lightning. Nullifies: Light.',
          'Eliminate sniper platforms first, then warp-strike the missile pods with Lightning flasks or Auto Crossbow.',
        ],
        linkedBestiaryId: 'enemy-max-cuirass',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3 — THE OPEN WORLD
  // =========================================================================
  {
    chapter: 3,
    chapterCode: 'Ch. 03',
    safeTitle: 'The Open World — Duscae & Cleigne',
    realTitle: 'The Open World — Duscae & Cleigne',
    regions: 'Duscae & Cleigne (Wiz Post, Lestallum, Glacial Grotto)',
    summary: 'Unlock Chocobos, finish Pilgrimage & Photo Op: Disc before the hard cutoff, forge Ultima Blade early, and unlock Armiger.',
    cutoffWarning: 'HARD CUTOFF BEFORE FOLLOWING THE CHANCELLOR: Complete Pilgrimage & Photo Op: Disc (plus A Flower for Iris) before ending Chapter 3!',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch03-01',
        title: 'Wiz Chocobo Post — Friends of a Feather (Boss: Deadeye)',
        region: 'Duscae',
        kind: 'boss',
        details:
          'Drive into Duscae and visit Wiz Chocobo Post to unlock Chocobo rentals by tracking and defeating Deadeye (Lv. 15, 29,000 HP) in the foggy Nebulawood.',
        tactics: [
          'Weaknesses: Greatswords, Shields, Fire. Resists: Ice (Halved).',
          'Bait Deadeye beside the red fuel drums and ignite them with Fire to knock it Vulnerable, then finish with Greatsword combos.',
        ],
        checkIds: ['hunt-04', 'ach-xv-17'],
        linkedBestiaryId: 'enemy-deadeye',
        linkedQuestId: 'sq-09',
      },
      {
        id: 'ch03-02',
        title: 'HARD CUTOFF: Pilgrimage, Photo Op: Disc & A Flower for Iris',
        region: 'Duscae',
        kind: 'cutoff',
        missable: true,
        details:
          'COMPLETE BEFORE ENDING CHAPTER 3 (before agreeing to follow the Chancellor in The Way of Gods and Kings): (1) Talk to the man west/northwest of Wiz Chocobo Post to accept and finish Pilgrimage at the Disc overlook. (2) Drive past Rydielle Ley / Alstor Slough in DAYTIME to trigger and complete Photo Op: Disc. (3) Camp at Lambath Haven to clear Gladio’s Tour A Flower for Iris cleanly before Chapter 6.',
        tactics: [
          'Make sure the time of day is bright daylight when driving the highway east of Alstor Slough so Prompto spots the Disc.',
          'Grab Shield of the Just (Tomb of the Just, west of Thommels Glade—ZERO enemies!) right away for fast AP farming.',
        ],
        checkIds: ['sq-14', 'arm-06'],
        linkedQuestId: 'sq-14',
        linkedArmId: 'arm-06',
      },
      {
        id: 'ch03-03',
        title: 'Lestallum Arrival, Mother & Child Rice Bowl & Early Ultima Blade!',
        region: 'Cleigne',
        kind: 'side',
        details:
          'Arrive in Lestallum with Iris, unlock Mother & Child Rice Bowl (+50% Drop Rate) by watching the diner outside the market plaza, grab a Glass Gemstone for Engine Blade III, and head to Old Lestallum for The Last Spiracorns hunt to break a Duplicorn’s horn for Sturdy Helixhorn → Ultima Blade (364 ATK)!',
        tactics: [
          'Save directly in front of the Spiracorn/Duplicorn pack after eating Mother & Child Rice Bowl.',
          'Warp-strike the Duplicorns’ horns with Hardedge or Mace of the Fierce (from Rock of Ravatogh!) and reload if Sturdy Helixhorn does not drop.',
        ],
        checkIds: ['rec-10', 'hunt-06', 'arm-07'],
        linkedBestiaryId: 'enemy-spiracorn',
        linkedArmId: 'arm-07',
      },
      {
        id: 'ch03-04',
        title: 'Greyshire Glacial Grotto — Boss: Mindflayer x3 & Armiger Unlock',
        region: 'Duscae',
        kind: 'boss',
        details:
          'Explore behind the waterfall in Greyshire Glacial Grotto, defeat the trio of Mindflayers (Lv. 19, 20,000 HP each), and enter the Tomb of the Wanderer for Swords of the Wanderer (Royal Arm #4) — permanently unlocking the Armiger gauge!',
        tactics: [
          'Weaknesses: Polearms, Daggers, Lightning, Light. Resists: Ice (Halved).',
          'Focus one Mindflayer down at a time and dodge their tentacle drain grab (causes Confusion).',
        ],
        checkIds: ['arm-04', 'ach-xv-11'],
        linkedBestiaryId: 'enemy-mindflayer',
        linkedArmId: 'arm-04',
      },
      {
        id: 'ch03-05',
        title: 'Final Chapter 3 Cutoff Check Before Meeting the Chancellor',
        region: 'Cleigne',
        kind: 'story',
        details:
          'Verify Pilgrimage and Photo Op: Disc are marked complete, then meet the Chancellor outside Lestallum’s hotel to begin the expedition toward the Disc of Cauthess.',
        tactics: [
          'Stock up on Hi-Potions and Elixirs at Lestallum Market before driving into Chapter 4.',
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4 — LIVING LEGEND
  // =========================================================================
  {
    chapter: 4,
    chapterCode: 'Ch. 04',
    safeTitle: 'Living Legend — The Crater Expedition',
    realTitle: 'Living Legend — The Crater Expedition',
    regions: 'Duscae (Coernix Cauthess & Disc of Cauthess)',
    summary: 'Catch the missable morning radio scene and crater pickups, claim Blade of the Mystic, and survive the Trial of Titan.',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch04-01',
        title: 'Coernix Station - Cauthess — Missable Morning Radio Scene',
        region: 'Duscae',
        kind: 'missable',
        missable: true,
        details:
          'Follow the Chancellor’s sedan to Coernix Station - Cauthess and stay overnight. The next morning, listen to the missable radio broadcast on the station desk before leaving the outpost, and inspect the recipe book for Hearty Cutlet on Rice.',
        tactics: [
          'Read the Cosmogony / Almanac plaques around Cauthess Rest Area while parked here.',
        ],
        checkIds: ['rec-22'],
      },
      {
        id: 'ch04-02',
        title: 'Disc of Cauthess Crater Pickups & Blade of the Mystic (Royal Arm #5)',
        region: 'Duscae',
        kind: 'missable',
        missable: true,
        details:
          'Descend into the fiery Disc of Cauthess crater. Sweep the side ledges on the descent for the one-time crater pickups (Hi-Elixir, Megalixir, Mega Phoenix) before entering the Tomb of the Mystic to claim Blade of the Mystic (396 ATK, +150 HP, +30 VIT, +20% Dark Resist).',
        tactics: [
          'You also receive the Beast Whistle in Chapter 4—pair it with Shield of the Just warp-strikes in Leide later for rapid AP farming.',
        ],
        checkIds: ['arm-05'],
        linkedArmId: 'arm-05',
      },
      {
        id: 'ch04-03',
        title: 'The Trial of Titan — Boss: Titan',
        region: 'Duscae',
        kind: 'boss',
        details:
          'Confront the Archaean (Titan, Lv. 25, 213,000 HP) in a scripted parry/counter trial while Imperial dropships swarm the rim. Earn the Mark of the Archaean to conclude Chapter 4.',
        tactics: [
          'Hold Guard cleanly when Titan winds up his massive fist slams to trigger the Parry prompt, then mash Attack to freeze and shatter his arm.',
          'Use Quick Warp-Strikes to peel Imperial troopers off Gladiolus between Titan’s slams.',
        ],
        linkedBestiaryId: 'enemy-titan',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5 — DARK CLOUDS
  // =========================================================================
  {
    chapter: 5,
    chapterCode: 'Ch. 05',
    safeTitle: 'Dark Clouds — Storms Over Duscae',
    realTitle: 'Dark Clouds — Storms Over Duscae',
    regions: 'Duscae (Fociaugh Hollow & Aracheole Stronghold)',
    summary: 'Meet Umbra (unlocking FFXIV Garuda & Terra Wars crossovers), clear Fociaugh Hollow, and reclaim the Regalia + Warped Wings.',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch05-01',
        title: 'Meet Umbra & Unlock Crossover Quests (FFXIV Garuda & Terra Wars)',
        region: 'Duscae',
        kind: 'side',
        details:
          'With the Regalia confiscated, rent Chocobos at Wiz Post and visit the first two Ramuh Runestones. Meeting Umbra unlocks BOTH permanent crossover quests: Adventurer from Another World (Cauthess Rest Area → Garuda + 4 auto-crit Vortex weapons!) and Close Encounter of the Terra Kind (near Coernix Alstor → Sarah’s Shortsword, 326 ATK!).',
        tactics: [
          'Clearing Close Encounter of the Terra Kind right away hands Noctis a zero-drain 326 ATK sword for the midgame.',
          'Watch Prompto’s camp photos from Chapter 5 onward—Gentiana can now photobomb for Immortal Photobomb!',
        ],
        checkIds: ['sq-18', 'ach-xv-14'],
        linkedQuestId: 'sq-18',
      },
      {
        id: 'ch05-02',
        title: 'Fociaugh Hollow — Boss: Naga & Mark of the Fulgarian',
        region: 'Duscae',
        kind: 'boss',
        details:
          'Enter Fociaugh Hollow for the final Runestone and defeat Naga (Lv. 30, 30,700 HP) to claim the Mark of the Fulgarian (Ramuh summon).',
        tactics: [
          'Weaknesses: Greatswords, Daggers, Ice, Light. Resists: Fire (Halved).',
          'MANDATORY PREP: Equip Moon Pendant / Toadproof accessories (or Ribbon) before Naga so her Toad & Petrify breath cannot wipe the squad.',
        ],
        linkedBestiaryId: 'enemy-naga',
      },
      {
        id: 'ch05-03',
        title: 'Aracheole Stronghold — Gravity Well, Warped Wings & MA-X Maniple',
        region: 'Duscae',
        kind: 'boss',
        details:
          'Infiltrate Aracheole Stronghold at night to steal back the Regalia. Grab the Cid-upgradable Gravity Well machinery from the base courtyard, destroy MA-X Maniple (Lv. 23, 35,200 HP) for Warped Wings (Regalia Type-F part #1), and unleash your first Astral Summon!',
        tactics: [
          'MA-X Maniple Weaknesses: Greatswords, Machinery, Lightning. Nullifies: Light.',
          'Trigger Ramuh when the Summon prompt appears to wipe the courtyard and earn Divine Intervention!',
        ],
        checkIds: ['ach-xv-12'],
        linkedBestiaryId: 'enemy-max-maniple',
      },
      {
        id: 'ch05-04',
        title: 'Reclaim the Regalia & Return to Lestallum',
        region: 'Duscae',
        kind: 'story',
        details:
          'Drive the recovered Regalia back to Lestallum (pick up the Aracheole Ω-File Datalog inside the base if sweeping early) to begin Chapter 6.',
        tactics: [
          'Drop off Gravity Well at Hammerhead when convenient for Cid’s Gravity Well Plus upgrade.',
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6 — A WAY FORWARD
  // =========================================================================
  {
    chapter: 6,
    chapterCode: 'Ch. 06',
    safeTitle: 'A Way Forward — The Road to Cape Caem',
    realTitle: 'A Way Forward — The Road to Cape Caem',
    regions: 'Cleigne (Lestallum, Fort Vaullerey, Malmalam, Cape Caem)',
    summary: 'Enjoy Iris’s temporary guest party window, clash with Aranea at Fort Vaullerey for Unstable Stabilizer, and reach Cape Caem.',
    cutoffWarning: 'GUEST WINDOW: Iris’s unique camp scenes and photos end once you depart Cape Caem.',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch06-01',
        title: 'Iris Guest Party Window (Camp Scenes & Photo Ops)',
        region: 'Cleigne',
        kind: 'missable',
        missable: true,
        details:
          'Iris joins as a 5th party member (with healing Moogle throws and unique Link-Strikes!) on the road to Cape Caem. Rest at a camp and visit any local Photo Ops you want with Iris before completing the lighthouse scenes—she leaves permanently as a guest once you depart Cape Caem.',
        tactics: [
          'Iris can even link-strike alongside Royal Arms—great time to clear nearby Cleigne hunts and side quests.',
        ],
      },
      {
        id: 'ch06-02',
        title: 'Fort Vaullerey — Noiseblaster, Unstable Stabilizer & Boss: Aranea',
        region: 'Cleigne',
        kind: 'boss',
        details:
          'Take the story detour into Fort Vaullerey (Imperial Infiltration). Loot Noiseblaster (Cid-upgradable Machinery) from the base, then defeat Aranea (Lv. 26, 46,500 HP) to claim Unstable Stabilizer (Regalia Type-F part #2).',
        tactics: [
          'Aranea is Neutral to all weapons and Nullifies Light.',
          'Do NOT chase her on foot—wait for her skyward Highwind leap, then Warp-Strike her midair to trigger an Aerial Parry clash that slams her down Vulnerable!',
        ],
        linkedBestiaryId: 'enemy-aranea',
      },
      {
        id: 'ch06-03',
        title: 'Optional Detour: Malmalam Thicket (Scepter of the Pious — Royal Arm #8)',
        region: 'Cleigne',
        kind: 'side',
        details:
          'Since you are right beside Old Lestallum and Cape Caem, clear Malmalam Thicket, defeat the resident Bandersnatch (Lv. 38, 65,000 HP), and open the Tomb of the Pious for Scepter of the Pious (+150 Magic!).',
        tactics: [
          'Bandersnatch Weaknesses: Polearms, Machinery, Lightning. Hold Guard on its lunge for easy Parry Link-Strikes.',
        ],
        checkIds: ['arm-08'],
        linkedBestiaryId: 'enemy-bandersnatch',
        linkedArmId: 'arm-08',
      },
      {
        id: 'ch06-04',
        title: 'Arrive at Cape Caem & Carrot Farm Setup',
        region: 'Cleigne',
        kind: 'story',
        details:
          'Meet Talcott, Iris, and Cid at the Cape Caem Lighthouse. Plant Caem Carrots in the garden plot right away—trading 4 Carrots to Tony unlocks 4 Cid-upgradable base weapons (Force Stealer, Plunderers, Valiant, Absorb Shield)!',
        tactics: [
          'Grab the Cape Caem Cosmogony & Almanac plaques near the lighthouse before advancing to Chapter 7.',
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 7 — PARTY OF THREE
  // =========================================================================
  {
    chapter: 7,
    chapterCode: 'Ch. 07',
    safeTitle: 'Party of Three — The Northern Basin',
    realTitle: 'Party of Three — The Northern Basin',
    regions: 'Cleigne (Vesperpool, Myrlwood, Steyliff Grove)',
    summary: 'Shoot Photo Op: Lakefront while Aranea is in your party, grab Star of the Rogue, and break Quetzalcoatl’s wings in Steyliff Grove.',
    cutoffWarning: 'GUEST WINDOW: Complete Photo Op: Lakefront at Vesperpool parking before leaving Steyliff Grove with Aranea!',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch07-01',
        title: 'Aranea Guest Party Window & Photo Op: Lakefront Cutoff',
        region: 'Cleigne',
        kind: 'cutoff',
        missable: true,
        details:
          'With Gladiolus temporarily gone, Aranea joins at Vesperpool. IMMEDIATELY trigger and shoot Photo Op: Lakefront at the Vesperpool parking area (and camp once with Aranea if desired) BEFORE completing Steyliff Grove—Photo Op: Lakefront vanishes the moment Aranea departs!',
        tactics: [
          'Stock up on Dragon’s Beard line and lures at Bob’s Fly Fishing tackle shop right on the Vesperpool shore, and buy Durandal & Orichalcum at nearby Meldacio Hunter HQ!',
        ],
      },
      {
        id: 'ch07-02',
        title: 'Optional Detour: The Myrlwood (Star of the Rogue — Royal Arm #9)',
        region: 'Cleigne',
        kind: 'side',
        details:
          'Take advantage of Aranea’s massive Highwind damage to sweep The Myrlwood southwest of Vesperpool, fish Platinum Myrltrout (Golden Tail Soup!) at the internal camp pool, and claim Star of the Rogue (177 ATK, +20% Fire/Ice/Lightning Resist).',
        tactics: [
          'Use Fire spells on the dungeon Treant boss and keep Aranea’s Highwind cycling.',
        ],
        checkIds: ['arm-09', 'fish-13'],
        linkedArmId: 'arm-09',
      },
      {
        id: 'ch07-03',
        title: 'Steyliff Grove (Night Only) — Boss: Quetzalcoatl',
        region: 'Cleigne',
        kind: 'boss',
        details:
          'Enter Steyliff Grove after nightfall (20:00), retrieve the Mythril Ore, and defeat Quetzalcoatl (Lv. 32, 64,600 HP). Target its wings to break them for Scarlet Splinterbone before delivering the final blow.',
        tactics: [
          'Weaknesses: Daggers, Polearms, Ice. Nullifies: Lightning. Halves: Light.',
          'Use Ignis’s Ice Enhancement + Polearm airsteps and Aranea’s Highwind to shred the wings quickly.',
        ],
        linkedBestiaryId: 'enemy-quetzalcoatl',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 8 — SEAWORTHY
  // =========================================================================
  {
    chapter: 8,
    chapterCode: 'Ch. 08',
    safeTitle: 'Seaworthy — Departing Lucis',
    realTitle: 'Seaworthy — Departing Lucis',
    regions: 'Cleigne & Leide (EXINERIS Plant, Hammerhead, Cape Caem)',
    summary: 'Defend the Power Plant, unlock Regalia Type-D, finish A Need for Noodles, and speak to Cor a SECOND time on the dock for his Magic Flask!',
    cutoffWarning: 'HARD CUTOFF AT CAPE CAEM DOCK: Talk to Cor a SECOND time after the farewell cutscene for his Magic Flask before boarding the boat!',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch08-01',
        title: 'EXINERIS Power Plant Defense (Gladiolus Returns)',
        region: 'Cleigne',
        kind: 'story',
        details:
          'Deliver the Mythril to Holly in Lestallum, suit up in the Thermal Suit (keep it—grants Fire immunity!), reunite with Gladiolus, and survive the 5-minute daemon defense inside the reactor core. (Safe point to play Episode Gladiolus anytime after he rejoins!)',
        tactics: [
          'Use Light weapons (Durandal/Orichalcum from Meldacio HQ) to slice through the daemon waves effortlessly.',
        ],
      },
      {
        id: 'ch08-02',
        title: 'Unlock Regalia Type-D (Into Uncharted Territory — Royal / Windows Edition)',
        region: 'Leide',
        kind: 'side',
        details:
          'Visit Cindy at Hammerhead to accept Into Uncharted Territory and collect 4 off-road tires across Lucis to unlock the monster-truck Regalia Type-D (Chapter 8 unlock in Royal / Windows Edition; pre-Royal Patch 1.12 unlocked it in Ch. 3).',
        tactics: [
          'Clear the 3 cross-country Type-D time trials in Leide, Duscae, and Cleigne anytime from now onward for Speed Daemon!',
        ],
        checkIds: ['ach-xv-24'],
        linkedQuestId: 'sq-08',
      },
      {
        id: 'ch08-03',
        title: 'Lestallum — A Need for Noodles (3 Mutually Exclusive Routes!)',
        region: 'Cleigne',
        kind: 'missable',
        missable: true,
        details:
          'Talk to Gladiolus beside the Cup Noodles truck in Lestallum to start A Need for Noodles. Three mutually exclusive routes exist: Meat (Lv. 35 Rogue Behemoth), Shrimp (Lv. 40 Rogue Karlabos), or Egg (Glimmering Zu Egg). Pick Meat OR Shrimp to lock a unique Bestiary record (both require Chapter Select for 209/209 Bestiary), then camp once to cook the special quest feast (the permanent recipe slot remains Cup Noodles)!',
        tactics: [
          'Meat → Rogue Behemoth (Weak: Fire, Greatswords, Shields). Shrimp → Rogue Karlabos (Weak: Ice, Polearms, Daggers).',
        ],
        checkIds: ['sq-15', 'rec-09'],
        linkedBestiaryId: 'enemy-rogue-behemoth',
        linkedQuestId: 'sq-15',
      },
      {
        id: 'ch08-04',
        title: 'HARD CUTOFF (Cape Caem Dock): Speak to Cor a SECOND Time for Magic Flask!',
        region: 'Cleigne',
        kind: 'cutoff',
        missable: true,
        details:
          'Descend the Cape Caem Lighthouse elevator to the secret harbor. After the emotional farewell cutscene with Cor, DO NOT board the boat yet—walk back over and speak to Cor a SECOND time on the dock to receive his permanently missable Magic Flask!',
        tactics: [
          'Before departing Cape Caem, trade a Caem Carrot to Tony for Ulwaat Berries to complete Coctura’s Berried Memories at Galdin Quay’s Mother of Pearl and order Tenebraen Berry Opera (12,000 Gil) for Memory Lane Pastry (+500 Magic)!',
          'Check that the Magic Flask popup appears in your inventory, then speak with Cid to sail to Altissia.',
        ],
        checkIds: ['rec-15'],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 9 — CALLINGS
  // =========================================================================
  {
    chapter: 9,
    chapterCode: 'Ch. 09',
    safeTitle: 'Callings — City on the Sea',
    realTitle: 'Callings — City on the Sea',
    regions: 'Accordo (Altissia & Open Ocean)',
    summary: 'Unlock Umbra and the Royal Vessel (Bismarck!), ace The Summit (26 pts = 4 Oracle Coins), and battle Leviathan.',
    cutoffWarning: 'DIPLOMATIC CUTOFF: Score >19 points (optimal 26 pts) during The Summit with Camelia to win all 4 Oracle Ascension Coins!',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch09-01',
        title: 'Altissia Arrival, The Leville (Umbra Unlock) & Royal Vessel Captaincy',
        region: 'Accordo',
        kind: 'story',
        details:
          'Explore Altissia by gondola, eat at Maagho (Fine Caviar Canapé for Royal Banquet Canapé + A Lost Painting / Chadarnook hunt!), meet Gentiana at The Leville to permanently unlock Umbra time travel back to Past Lucis, and collect the Royal Vessel keys from Cid to captain the yacht (Maiden Voyage)!',
        tactics: [
          'Sail out from Altissia docks right away for A Second Sea God (swirling seabirds → Bismarck → Narwhal Watching achievement!) and catch the 4 Royal Vessel ocean fish (Styrial Bluefin Tuna → Scientia-Style Sushi!).',
          'Cash in huge banked EXP at The Leville’s Royal Suite (30,000 Gil = 3.0x EXP multiplier!).',
        ],
        checkIds: ['sq-12', 'ach-xv-21', 'ach-xv-22'],
        linkedQuestId: 'sq-12',
      },
      {
        id: 'ch09-02',
        title: 'Totomostro Arena & Alessio’s Oracle Ascension Coin Exchange',
        region: 'Accordo',
        kind: 'side',
        details:
          'Visit Totomostro Arena (save before betting!) to win 85,000 medals for Llymlaen (best fishing reel) and 45,000 medals for Big Master Typhon (Pink Jade Gar lure). Trade 40 Oracle Ascension Coins at Alessio for an early Ribbon!',
        tactics: [
          'Also check the Altissia Almanac plaques (Altar of the Tidemother bench behind The Leville, Maagho, and piers) before starting The Summit.',
        ],
      },
      {
        id: 'ch09-03',
        title: 'CUTOFF: The Summit — 26-Point Optimal Diplomatic Path with Camelia',
        region: 'Accordo',
        kind: 'cutoff',
        missable: true,
        details:
          'Negotiate with First Secretary Camelia Claustra. Scoring >19 points awards the maximum 4 Oracle Ascension Coins! Exact 26-point optimal route (or 27-point max via Remain silent ×2): (1) Express gratitude (+3) → (2) Show concern for Accordo (+2) → (3) Be truthful (+2) → (4) Be truthful (+1) → (5) Express concern for the city (+0) → (6) Cut to the chase (+5) → (7) Help evacuate (+4) → (8) Act confident (+3) → (9) Agree amicably (+3) → (10) Return the threat (+0) → (11) Put up a strong front (+3).',
        tactics: [
          'Save right before entering the Minister’s estate so you can reload if you misclick a line.',
          'During Into the Fray afterward, pick the commanding, assertive tone for a bonus +10 AP!',
        ],
      },
      {
        id: 'ch09-04',
        title: 'The Hydraean’s Wrath — Boss: Leviathan',
        region: 'Accordo',
        kind: 'boss',
        details:
          'Battle Leviathan (Lv. 42, 290,000 HP) across the flooded Altissia skyline to earn the Mark of the Hydraean and obtain the Ring of the Lucii (becomes equippable in Chapter 13).',
        tactics: [
          'Phase 1 (90% resistance): Warp rapidly between floating stone pillars to dodge Tidal Wave and hold Guard for parry prompts.',
          'Phase 2 (Awakened Armiger): Hold Attack and spam aerial Warp-Strikes nonstop—Noctis cannot die during the aerial assault!',
        ],
        linkedBestiaryId: 'enemy-leviathan',
      },
      {
        id: 'ch09-05',
        title: 'PRE-CORRIDOR CHECK: Entering the Ch. 10–13 One-Way Corridor',
        region: 'Accordo',
        kind: 'cutoff',
        details:
          'Finishing Chapter 9 launches you onto the Niflheim rail line across Chapters 10, 11, 12, and 13—Umbra CANNOT return to any of these four chapters once you leave them! Keep a manual save before ending Chapter 9 and follow every Ch. 10–13 cutoff checklist closely.',
        tactics: [
          'Make sure you hold plenty of Elixirs, Phoenix Downs, Remedies, and at least one Ribbon or status-proof gear for Chapter 10’s Malboro.',
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 10 — THE HEART OF A KING [ONE-WAY — NO UMBRA RETURN!]
  // =========================================================================
  {
    chapter: 10,
    chapterCode: 'Ch. 10',
    safeTitle: 'The Heart of a King — The Southern Line',
    realTitle: 'The Heart of a King — The Southern Line',
    regions: 'Niflheim (Cartanica & Fodina Caestino)',
    summary: 'ONE-WAY CORRIDOR: Sweep train pickups, 2 Datalogs, 2 Cartanica quests, Chilled Food Tin (present camp!), Falxfang & Gurangatch, and Malboro.',
    cutoffWarning: 'ONE-WAY POINT OF NO RETURN (NO UMBRA RETURN): Complete both Cartanica quests, 2 Datalogs, Chilled Food Tin, Falxfang, and Gurangatch BEFORE boarding the train!',
    umbraStatus: 'one-way-corridor',
    steps: [
      {
        id: 'ch10-01',
        title: 'Off the Rails — Train Car Pickups (Before Resting on Noctis’s Seat)',
        region: 'Niflheim',
        kind: 'missable',
        missable: true,
        details:
          'Walk north through every passenger car reading the newspapers and looting the missable train pickups—Hi-Elixir (between cars past private cabins), Remedy, and Gralean Medal of Distinction—BEFORE sitting down in Noctis’s seat to arrive at Cartanica.',
        tactics: [
          'Check every side compartment slowly; once you sit down, the train pulls straight into Cartanica Station.',
        ],
      },
      {
        id: 'ch10-02',
        title: 'CUTOFF: Cartanica Platform — 2 Missable Datalogs & 2 Side Quests',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'BEFORE riding the elevator down into Fodina Caestino: (1) Pick up the Cartanica Datalog on the green bench immediately on the main platform. (2) Walk to the south end of the western parked train for the Fodina Caestino Datalog. (3) Accept BOTH missable station quests: Chocobaby Roundup and Caestino on Camera!',
        tactics: [
          'Round up all Chocobabies on the station deck now and check the Cartanica arms vendor if you want Blood Sword or Thunderbolt.',
        ],
        checkIds: ['log-01', 'log-02'],
        linkedArchiveId: 'log-01',
        linkedQuestId: 'sq-16',
      },
      {
        id: 'ch10-03',
        title: 'CUTOFF: Plantagh Haven (Chilled Food Tin!), Falxfang (Day) & Gurangatch (Night)',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'Inside Fodina Caestino: (1) Camp IN THE PRESENT at Plantagh Haven to unlock the missable Chilled Food Tin recipe (Umbra camping in Past Lucis does NOT teach it!). (2) Hunt Falxfang (Lv. 28) in DAYTIME + snap all Caestino on Camera daytime photos + loot Rough Scales. (3) Wait/camp for NIGHTTIME to slay Gurangatch (Lv. 29) in the flooded basin!',
        tactics: [
          'Both Falxfang and Gurangatch are Weak to Fire and Greatswords/Swords; check Archives → Bestiary to confirm both are logged before leaving.',
        ],
        checkIds: ['rec-08'],
        linkedBestiaryId: 'enemy-falxfang',
      },
      {
        id: 'ch10-04',
        title: 'Boss: Malboro, Katana of the Warrior (Royal Arm #11) & Quest Turn-In Cutoff',
        region: 'Niflheim',
        kind: 'boss',
        details:
          'Restore the generator, defeat Malboro (Lv. 38, 35,000 HP + revives once at 8,750 HP), and claim Katana of the Warrior from the Tomb of the Warrior. Ride back up and TURN IN BOTH Cartanica quests BEFORE speaking to the conductor to board the train!',
        tactics: [
          'Weaknesses: Greatswords, Machinery, Fire. Resists: Ice (Halved).',
          'Sprint clear of Bad Breath’s green fog; when Malboro revives at 25% HP, follow Ignis’s Fire prompt to finish it.',
        ],
        checkIds: ['arm-11', 'sq-16'],
        linkedBestiaryId: 'enemy-malboro',
        linkedArmId: 'arm-11',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 11 — IN THE DARK [ONE-WAY — NO UMBRA RETURN!]
  // =========================================================================
  {
    chapter: 11,
    chapterCode: 'Ch. 11',
    safeTitle: 'In the Dark — Express Train',
    realTitle: 'In the Dark — Express Train',
    regions: 'Niflheim (Magna Fortia Express Train)',
    summary: 'ONE-WAY CORRIDOR: Survive the timed train defense against Imperial boarding squads, dropships, and aerial assaults.',
    umbraStatus: 'one-way-corridor',
    steps: [
      {
        id: 'ch11-01',
        title: 'Express Train Ambush — Rooftop Imperial Waves',
        region: 'Niflheim',
        kind: 'story',
        details:
          'Defend the moving Magna Fortia express train against Imperial dropship boarding waves and sniper platforms. Sweep the roof quickly using fast Swords or Lightning Elemancy.',
        tactics: [
          'Warp-strike directly onto hovering Imperial dropships to blow out their engines before reinforcements land.',
        ],
      },
      {
        id: 'ch11-02',
        title: 'Timed Engine Car Defense & Mech Interception',
        region: 'Niflheim',
        kind: 'story',
        details:
          'Destroy the Magitek artillery and infantry assaulting the front locomotive before the defense timer expires. Keep Ignis’s Regroup ready if Prompto or Gladiolus take heavy cannon splash.',
        tactics: [
          'Use Sarah’s Shortsword, Ultima Blade, or Machinery on the turret mounts and stay mobile along the roof cars.',
        ],
      },
      {
        id: 'ch11-03',
        title: 'Pursue the Intruder to the Train Front',
        region: 'Niflheim',
        kind: 'story',
        details:
          'Chase the mysterious target forward through the passenger cars to trigger the Chapter 11 climax and roll directly into Tenebrae Station.',
        tactics: [
          'Zero missable Datalogs inside Chapter 11 itself—get ready for 3 missable Datalogs right at the start of Chapter 12!',
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 12 — END OF DAYS [ONE-WAY — NO UMBRA RETURN!]
  // =========================================================================
  {
    chapter: 12,
    chapterCode: 'Ch. 12',
    safeTitle: 'End of Days — Northern Line & Glacial Rift',
    realTitle: 'End of Days — Northern Line & Glacial Rift',
    regions: 'Niflheim (Tenebrae Station & Ghorovas Rift)',
    summary: 'ONE-WAY CORRIDOR: Collect 3 missable Datalogs at Tenebrae, use the last story Umbra stop, loot the north train cars, and defeat Deathclaw.',
    cutoffWarning: 'ONE-WAY CUTOFF: Collect Cosmogony: The Ring, Tenebrae, and Ghorovas Rift Datalogs + north-car items before leaving Tenebrae & sitting on the stool!',
    umbraStatus: 'one-way-corridor',
    steps: [
      {
        id: 'ch12-01',
        title: 'CUTOFF: Tenebrae Station — 3 Missable Datalogs & Last Story Umbra Stop',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'Before talking to Biggs/Wedge to depart Tenebrae: (1) Grab Cosmogony: The Ring on the bench directly to the left of where Aranea stops. (2) Grab Tenebrae on a crate near the end of the platform beside the parked train. (3) Walk ALL the way through the parked train past the dining car and sleeping car to the rear end for Ghorovas Rift! Note: That sleeping car is your LAST easy story Umbra stop before Chapter 13.',
        tactics: [
          'Use Umbra in the sleeping car if you need to restock 99 Elixirs/Phoenix Downs or buy Durandal/Orichalcum from Meldacio HQ before Chapter 13.',
        ],
        checkIds: ['log-03', 'log-04', 'log-05'],
        linkedArchiveId: 'log-03',
      },
      {
        id: 'ch12-02',
        title: 'Ghorovas Rift — Train-North Pickups (Before Sitting on the Stool)',
        region: 'Niflheim',
        kind: 'missable',
        missable: true,
        details:
          'Once the train stalls in the freezing canyon, walk north through the empty cars to loot Elixir, Chrome Bit, Mega Phoenix, Electrolytic Condenser, and Gralean Medal of Distinction BEFORE sitting on the stool to advance the cutscene.',
        tactics: [
          'Sweep every aisle up to the closed front bulkhead before returning to the story marker.',
        ],
      },
      {
        id: 'ch12-03',
        title: 'Breath of the Glacian — Boss: Deathclaw & Trident of the Oracle (Royal Arm #12)',
        region: 'Niflheim',
        kind: 'boss',
        details:
          'Defeat the daemon wave on the frozen platform and topple Deathclaw (Lv. 34, 72,300 HP) to claim Trident of the Oracle (388 ATK, +60 MP) and the Mark of the Glacian.',
        tactics: [
          'Weaknesses: Shields, Machinery, Fire, Light. Nullifies: Ice.',
          'Roll perpendicular to its sweeping red laser pass, guard its double claw slash for Parry Link-Strikes, and punish with Fire/Light weapons.',
        ],
        checkIds: ['arm-12'],
        linkedBestiaryId: 'enemy-deathclaw',
        linkedArmId: 'arm-12',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 13 — REDEMPTION [ONE-WAY — NO UMBRA RETURN!]
  // =========================================================================
  {
    chapter: 13,
    chapterCode: 'Ch. 13',
    safeTitle: 'Redemption — The Imperial Fortress',
    realTitle: 'Redemption — The Imperial Fortress',
    regions: 'Niflheim (Gralea & Zegnautus Keep)',
    summary: 'ONE-WAY CORRIDOR: Play Noctis’s route (NOT Verse 2 mid-story!), clear the Pre-Fall Hangar & all 17 missable Datalogs, and defeat the Hangar Boss.',
    cutoffWarning: 'CRITICAL VERSE 2 & 17-DATALOG CUTOFF: Stay on Noctis’s route! Collect the Hangar Coin, Ω-File, Haywire Axeman, and all 16 Lower Keep Datalogs before touching the Crystal!',
    umbraStatus: 'one-way-corridor',
    steps: [
      {
        id: 'ch13-01',
        title: 'CRITICAL WARNING: Stay on Noctis’s Route (Play Verse 2 From Main Menu Later!)',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'When Zegnautus Keep offers the choice to switch to Gladiolus & Ignis (Chapter 13, Verse 2), ALWAYS STAY ON NOCTIS’S ROUTE! Switching mid-story permanently skips Noctis’s 17 missable Datalogs, Haywire Axeman, and rare Cid materials. You can play Verse 2 cleanly anytime from Main Menu → Special!',
        tactics: [
          'Equip the Ring of the Lucii immediately: holding Guard triggers zero-cost Holy Light bursts that melt troopers and restore MP; Death drains single targets safely.',
        ],
      },
      {
        id: 'ch13-02',
        title: 'CUTOFF (Pre-Fall Hangar): Coin, Ω-File #1, Haywire Axeman & Cid Parts',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'On the Gralea entry tracks, IMMEDIATELY turn around EAST behind your starting position for a missable Oracle Ascension Coin! Inside the first Warehouse and upper Hangar BEFORE falling below: grab Old Book, Magitek Core, Magnetron, Dynamo, Tempered Shield, read Research Log: M.E. 746-VII-29th (NE upper Hangar crate), and kill the missable Haywire Axeman (Lv. 30)!',
        tactics: [
          'Check Bestiary → Imperials for Haywire Axeman and Archives → Ω-Files for M.E. 746-VII-29th BEFORE advancing past the upper Hangar drop.',
        ],
        checkIds: ['log-06'],
        linkedBestiaryId: 'enemy-haywire-axeman',
        linkedArchiveId: 'log-06',
      },
      {
        id: 'ch13-03',
        title: 'CUTOFF (Lower Keep): Sword of the Father (Royal Arm #13) & 11 Research Logs',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'After claiming Sword of the Father (+100 STR / +100 MAG!), immediately pick up ALL 3 Letters beside it (Letter from Ravus 1, 2, 3), plus Research Log: M.E. 746-X-30th behind the rest room after Lv. 4 clearance. In the 3x3 nine-room switch puzzle, sweep ALL 5 Reports (Room 2: Photosensitivity in Magitek Troopers; Room 3: National Defense Policy; Room 4: Military Applications of Mutative Plasmodia; Room 8: Mass Disappearance Report & West Gralea Quarantine Report), then grab 2 more in the vending-machine room (North Gralea Quarantine Report & MRF Damage Report) plus Hydraulic Cylinder!',
        tactics: [
          'Do not leave the 3x3 grid until you have flipped Circuits A/B/C to loot Rooms 2, 3, 4, and 8.',
        ],
        checkIds: [
          'arm-13',
          'log-07',
          'log-08',
          'log-09',
          'log-10',
          'log-11',
          'log-12',
          'log-13',
          'log-14',
          'log-15',
          'log-16',
          'log-17',
        ],
        linkedArmId: 'arm-13',
        linkedArchiveId: 'log-11',
      },
      {
        id: 'ch13-04',
        title: 'CUTOFF (Lv. 5–6 Command Center & Hologram Room): Final 5 Chapter 13 Datalogs',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'Before touching the Crystal: (1) In the chamber beside the Level 5 Security terminal, read Researcher’s Writing: 16th-V & 28th-VI. (2) Defeat Foras (Lv. 35, 45,000 HP — Weak: Shields, Polearms, Lightning, Light). (3) After the rising elevator fight (Level 6 Command Center), read Wallbreaker Wave Test Report 1 & 2 in the console room. (4) After reuniting with Gladiolus & Ignis, enter the room north of the blue building hologram for Research Log: M.E. 747-I-14th!',
        tactics: [
          'Confirm you now hold all 17 Chapter 13 missable Datalogs (3 Ω-Files, 3 Letters, 11 Reports) before riding up to the Hangar Boss!',
        ],
        checkIds: ['log-18', 'log-19', 'log-20', 'log-21', 'log-22'],
        linkedBestiaryId: 'enemy-foras',
        linkedArchiveId: 'log-22',
      },
      {
        id: 'ch13-05',
        title: 'Central Hangar Boss & Mark of the Draconian',
        safeTitle: 'Zegnautus Central Hangar Boss & Crystal Chamber',
        region: 'Niflheim',
        kind: 'boss',
        details:
          'Defeat Ravus (Lv. 44, 275,000 HP) in the Central Hangar, then proceed to the Crystal chamber to receive the Mark of the Draconian. (Safe point to play Episode Prompto after Chapter 13!)',
        tactics: [
          'Weakness: Light (Durandal, Orichalcum, Ring Holy counters). Immune to Death, Alterna, Stop, and Poison.',
          'Hold Guard during his dark-energy overhead strikes for safe Parry Link-Strikes, and disengage whenever his arm charges purple AoE.',
        ],
        linkedBestiaryId: 'enemy-ravus',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 14 — HOMECOMING
  // =========================================================================
  {
    chapter: 14,
    chapterCode: 'Ch. 14',
    safeTitle: 'Homecoming — The Final Return',
    realTitle: 'Homecoming — World of Ruin & Expanded Insomnia',
    regions: 'Leide & Insomnia (Vannath, Hammerhead, Expanded Insomnia)',
    summary: 'Final Chilled Food Tin chance, 2 Hammerhead Datalogs, 3 Insomnia Base Camp quests, Citadel bosses on Normal, Ulric’s Kukris, and the Final Boss.',
    cutoffWarning: 'FINAL CUTOFFS: Grab 2 Hammerhead diner Datalogs, clear 3 Base Camp quests, loot Trihead Heart, keep Normal for Chosen King, and spawn Psychomancer for Ulric’s Kukris!',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch14-01',
        title: 'Vannath Coast (Last Chilled Food Tin!) & CUTOFF: 2 Hammerhead Diner Datalogs',
        region: 'Leide',
        kind: 'cutoff',
        missable: true,
        details:
          'If you skipped camping in Chapter 10, camp at Lachyrte Haven along Vannath Coast for your LAST chance at Chilled Food Tin! At Hammerhead, BEFORE leaving for Insomnia, enter Takka’s Pit Stop diner and collect BOTH permanently missable Datalogs: Geophysical Survey of Atmospheric Conditions (crate by counter) and Study on the Nature of Photophilic Particles (back shelf), plus the Old Book on the patio table!',
        tactics: [
          'You now have all 24/24 permanently missable Datalogs in the game! Double-check Archives → Reports (13/13!) before riding out.',
        ],
        checkIds: ['log-23', 'log-24'],
        linkedArchiveId: 'log-23',
      },
      {
        id: 'ch14-02',
        title: 'Expanded Insomnia — Kingsglaive Base Camp (3 Side Quests + Cor Ally!)',
        region: 'Insomnia',
        kind: 'missable',
        missable: true,
        details:
          'In Royal/Windows Edition’s expanded Insomnia subway and ruins, reach the Kingsglaive Base Camp and complete ALL 3 Chapter 14 quests BEFORE challenging the Citadel Gate Boss: Relics of the Empire, A Glaive Out of Time, and Crown City Without a King. Finishing ONLY these 3 in Chapter 14 awards Talismans and brings Cor into Phase 2 of the gate boss fight! (A Gift from Cid unlocks later in Chapter 15 Postgame to deploy the replica Regalia Type-D inside Insomnia.)',
        tactics: [
          'Note: The Lv. 119 Omega superboss patrols the northeastern ruins plaza—walk past it for now and return in Chapter 15 with Armiger Unleashed!',
        ],
        checkIds: ['sq-13'],
        linkedQuestId: 'sq-13',
      },
      {
        id: 'ch14-03',
        title: 'Citadel Gate Boss — Cerberus & Missable Trihead Heart Pickup!',
        safeTitle: 'Citadel Gate Boss & Missable Trihead Heart Pickup!',
        region: 'Insomnia',
        kind: 'boss',
        missable: true,
        details:
          'Defeat Behemoth King (if patrolling the boulevard) and confront Cerberus (Lv. 45, 103,400 HP x2 phases) at the Citadel gate alongside Cor (Tri-Headed Triumph!). IMMEDIATELY pick up the glowing Trihead Heart accessory on the ground after victory before advancing!',
        tactics: [
          'Weaknesses: Greatswords, Shields, Ice, Light. Nullifies: Fire.',
          'Equip Thermal Suit or Ice Enhancement, warp to streetlamps during its Fire pillar barrage, and claim Trihead Heart right off the courtyard floor.',
        ],
        checkIds: ['ach-xv-26'],
        linkedBestiaryId: 'enemy-cerberus',
      },
      {
        id: 'ch14-04',
        title: 'NORMAL DIFFICULTY CUTOFF — Citadel Courtyard Boss: Ifrit (Chosen King)',
        safeTitle: 'NORMAL DIFFICULTY CUTOFF — Citadel Courtyard Boss (Chosen King)',
        region: 'Insomnia',
        kind: 'boss',
        missable: true,
        details:
          'CHECK OPTIONS → DIFFICULTY = NORMAL BEFORE ENTERING! Defeat Ifrit (Lv. 46, 99,500 HP) on Normal difficulty to unlock the missable Chosen King achievement/trophy.',
        tactics: [
          'Weakness: Ice. Nullifies: Fire.',
          'Wear Thermal Suit or cook Lasagna al Forno to ignore Hellfire, spam Blizzaga / Ice-enhanced fast blades, and point-warp to the upper balconies whenever the courtyard ignites.',
        ],
        checkIds: ['ach-xv-03'],
        linkedBestiaryId: 'enemy-ifrit',
      },
      {
        id: 'ch14-05',
        title: '3 Rulers of Yore & Chapter 14 Exclusive: Ulric’s Kukris (Psychomancer)',
        region: 'Insomnia',
        kind: 'missable',
        missable: true,
        details:
          'Inside the Citadel, defeat the 3 Rulers of Yore (The Fierce Lv. 48, The Rogue Lv. 50, The Mystic Lv. 53) using each companion’s cinematic swap-finisher. EXCLUSIVE GEAR WINDOW: After defeating Ifrit and The Fierce, ride the Citadel elevator BACK DOWN to the southern LR Station plaza, clear the Red Giants/Yojimbo, and defeat the Lv. 82 Psychomancer to loot Ulric’s Kukris (234 ATK, +13 Crit, massive stats)!',
        tactics: [
          'Parry The Fierce’s mace leaps (Gladio finisher), pin The Rogue with Prompto’s SMG, and Blink-dodge The Mystic’s wide cleaves (Ignis finisher).',
          'For Psychomancer: wear Ribbons against Petrify and cleave with Light Greatswords (Dominator/Durandal).',
        ],
        linkedBestiaryId: 'enemy-psychomancer',
      },
      {
        id: 'ch14-06',
        title: 'Throne Room Finale — True Final Boss (Ardyn) & Save Clear File!',
        safeTitle: 'Throne Room Finale — True Final Boss & Save Clear File!',
        region: 'Insomnia',
        kind: 'boss',
        details:
          'Ascend to the throne room and defeat Ardyn Lucis Caelum (Lv. 58, 200k / 190k / 10k HP) across the sword duel and aerial Armiger climax to earn Homecoming and unlock Chapter 15 Postgame!',
        tactics: [
          'Phase 1: Hold Guard to parry his Phantom Sword warps and counter with fast Swords.',
          'Phase 2: Hold Attack and dodge red flashes during the aerial Armiger clash. Save your Clear Data when prompted!',
        ],
        checkIds: ['ach-xv-02'],
        linkedBestiaryId: 'enemy-ardyn',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 15 — END OF THE ROAD (POSTGAME OPEN WORLD)
  // =========================================================================
  {
    chapter: 15,
    chapterCode: 'Ch. 15',
    safeTitle: 'End of the Road — Post-Game Open World',
    realTitle: 'End of the Road — Post-Game Open World',
    regions: 'Global (Lucis, Altissia, Expanded Insomnia, DLCs)',
    summary: 'Make dual backup saves before Chapter Select, unlock Armiger Unleashed, Regalia Type-F & Pitioss, conquer 8 Menace depths, Randolph, Hunts, and Superbosses.',
    cutoffWarning: 'POSTGAME SAFETY RULES: Back up to TWO slots before Chapter Select, save immediately upon exiting Pitioss before flying, and break Mictlantecihuatl’s wings on Steyliff 100F!',
    umbraStatus: 'full-postgame',
    steps: [
      {
        id: 'ch15-01',
        title: 'CRITICAL: Make TWO Backup Saves BEFORE Ever Using Chapter Select!',
        region: 'Global',
        kind: 'postgame',
        details:
          'Load your Clear Save into Chapter 15 and immediately copy it to TWO separate manual save slots! Chapter Select resets ALL side quests, ALL 102 hunts, Hunter Rank, dungeon clears, map fog/parking, Regalia Type-D/F, and Ezma’s Sealbreaker’s Key (while keeping Levels, Gear, Royal Arms, Ascension, Recipes, Fish, Datalogs, and Bestiary). Use Umbra—NOT Chapter Select—for all postgame travel!',
        tactics: [
          'Only branch into Chapter Select on a spare slot AFTER clearing Hunts and Menace, if you need the alternate Chapter 8 Noodles boss or a missed Ch. 2/10–14 entry.',
        ],
      },
      {
        id: 'ch15-02',
        title: 'Complete All 13 Royal Arms & Unlock Founder King’s Sigil (Armiger Unleashed!)',
        region: 'Global',
        kind: 'postgame',
        details:
          'Clear any remaining optional tombs—especially Balouve Mines (Bow of the Clever, past Aramusha) and night-only Costlemark Tower (Sword of the Tall, past Jabberwock)—to unlock Faithful Heir. Then inspect the Founder King statue outside Keycatrich Trench to claim Founder King’s Sigil and activate Armiger Unleashed (The Power Within)!',
        tactics: [
          'Also clear Daurell Caverns and Crestholm Channels now so all 4 prerequisite dungeons are ready for Ezma’s Sealbreaker’s Key.',
          'Equip Founder King’s Sigil + Armiger Accelerator + Sword of the Father for the strongest combat stance in FFXV.',
        ],
        checkIds: ['arm-03', 'arm-10', 'ach-xv-05', 'ach-xv-25'],
        linkedArmId: 'arm-10',
        linkedBestiaryId: 'enemy-jabberwock',
      },
      {
        id: 'ch15-03',
        title: 'Formouth Garrison → Regalia Type-F → Pitioss Ruins (Black Hood + Exit Save!)',
        region: 'Cleigne',
        kind: 'postgame',
        details:
          'Clear Formouth Garrison (loot Drillbreaker + beat MA-X Dux for Strange Engine) and finish Cindy’s 5 quests → Into Unknown Frontiers for Regalia Type-F (Regalia Pilot). SAVE BEFORE FLYING (crashing = instant Game Over!). Listen to the Lestallum night window (21:00–05:00) for Stealing the Past, land at Hulldagh Pike north of Ravatogh, clear night-only Pitioss Ruins for Black Hood, and SAVE IMMEDIATELY ON EXIT BEFORE TOUCHING THE CAR!',
        tactics: [
          'After saving outside Pitioss Ruins, use "Return to Rest Point" or tow the Regalia via Hammerhead instead of risking a narrow runway takeoff!',
        ],
        checkIds: ['sq-08', 'sq-20', 'ach-xv-04'],
        linkedBestiaryId: 'enemy-ma-x-dux',
        linkedQuestId: 'sq-20',
      },
      {
        id: 'ch15-04',
        title: 'Randolph’s 5 Legendary Weapons (Zwill Crossblades!) & FFXIV Vortex Farm',
        region: 'Cleigne',
        kind: 'postgame',
        details:
          'Talk to Randolph in Lestallum’s side alley and clear his 5 escalating hunts—Bennu → Malbodoom → Sir Tonberry x2 → Phalaris → Lv. 120 Naglfar—to claim Zwill Crossblades! Pair with farming Lv. 45 Garuda at Perpetouss Keep for all 4 auto-crit Vortex weapons (Gaze, Pain, Plumes, Abandon of the Vortex).',
        tactics: [
          'Farm 20+ Zu Beaks from Rock of Ravatogh’s Zu hunt first to craft Limit-Break Elemancy for Naglfar and Costlemark F34!',
        ],
        checkIds: ['sq-02', 'sq-17', 'hunt-14'],
        linkedBestiaryId: 'enemy-naglfar',
        linkedQuestId: 'sq-02',
      },
      {
        id: 'ch15-05',
        title: 'Menace Beneath Lucis — All 8 Sealed Dungeons (Steyliff Wing-Break & Costlemark No-Items!)',
        region: 'Global',
        kind: 'postgame',
        details:
          'Speak to Ezma at Meldacio Hunter HQ for Sealbreaker’s Key and conquer all 8 sealed dungeons in order: Keycatrich (20F) → Greyshire (30F) → Fociaugh (20F — GRAB THE GRAND CHAMBERLAIN on 6F Left!) → Daurell (30F) → Balouve (20F — Apocalypse + Death Penalty) → Steyliff (100F — SAVE AT 90F & BREAK MICTLANTECIHUATL’S WINGS FOR MISSABLE ROTTEN SPLINTERBONE!) → Crestholm (30F) → Costlemark (60F NO ITEMS — pack Healcast, Grand Chamberlain, & Lasagna al Forno!). Return to Ezma for Hunter’s Medal.',
        tactics: [
          'Read all 23 glowing Monoliths across the 8 Menace depths to breeze past 76/94 Datalogs (Pursuit of Knowledge)!',
          'Costlemark Floor 34 (4x Iron Giants): open immediately with Limit-Break Blizzaga/Thundaga + Armiger Unleashed.',
        ],
        checkIds: [
          'menace-01',
          'menace-02',
          'menace-03',
          'menace-04',
          'menace-05',
          'menace-06',
          'menace-07',
          'menace-08',
          'sq-22',
        ],
        linkedBestiaryId: 'enemy-mictlantecihuatl',
        linkedQuestId: 'sq-22',
      },
      {
        id: 'ch15-06',
        title: 'Endgame Superbosses — Adamantoise, Omega, Melusine & MA-X Angelus-0',
        region: 'Global',
        kind: 'postgame',
        details:
          'Topple the four defining endgame titans: (1) Adamantoise (5,624,400 HP → Adamantite Bangle + Longwythe’s Peak + Tortoise Toppler) via Armiger Unleashed or Ring Death. (2) Omega (Expanded Insomnia Lv. 119, 555,300 HP → Rare Metal + Through the Dimensional Rift) via Armiger Unleashed + Lightning. (3) Melusine (night-only O Partner, My Partner → Magitek Suit + Death Penalty + Faded Letter + Love Turned Tragic). (4) MA-X Angelus-0 dropships north of Hammerhead (5% Magitek Suit V2).',
        tactics: [
          'Never cross Omega’s plaza boundary or its HP fully resets! Stay inside and build Armiger with Sword of the Father + Electron.',
          'Finish Sania’s 7th Frog quest and Rank 8 Ayakashi hunt for easy Ribbons before farming Angelus-0.',
        ],
        checkIds: [
          'sq-19',
          'sq-21',
          'hunt-20',
          'hunt-23',
          'rec-07',
          'ach-xv-18',
          'ach-xv-20',
          'ach-xv-27',
        ],
        linkedBestiaryId: 'enemy-omega',
        linkedQuestId: 'sq-21',
      },
      {
        id: 'ch15-07',
        title: '100% Cleanup — 102 Hunts (293★), Skills Lv. 10, 76+/94 Datalogs & All 4 DLC Episodes',
        region: 'Global',
        kind: 'postgame',
        details:
          'Finish all 102 Hunts / 293 Stars (Rank 10 Alleyway Jack → Dark Matter Bracelet), 80 side quests (Weaving a Tapestry), 76+/94 Datalogs (Pursuit of Knowledge), all 4 Lv. 10 Skills + 50 Ascension nodes, and play all 4 Story DLC Episodes (Gladiolus, Prompto, Ignis + Verse 2, and standalone Episode Ardyn for A+ rank!) plus platform-specific Comrades goals.',
        tactics: [
          'Steam / Windows Store players can clear all 10 Comrades achievements offline with AI bots (97/97); PS4/Xbox players have 10 discontinued main-list Comrades entries (base PS4 Platinum remains 100% obtainable!).',
        ],
        checkIds: [
          'hunt-24',
          'sq-01',
          'sq-03',
          'sq-04',
          'sq-05',
          'sq-06',
          'sq-07',
          'sq-09',
          'sq-10',
          'sq-11',
          'ach-xv-06',
          'ach-xv-07',
          'ach-xv-08',
          'ach-xv-09',
          'ach-xv-10',
          'ach-xv-15',
          'ach-xv-19',
          'ach-xv-23',
          'dlc-01',
          'dlc-02',
          'dlc-03',
          'dlc-04',
        ],
      },
    ],
  },
];
