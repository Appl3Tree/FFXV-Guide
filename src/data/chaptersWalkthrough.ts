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
          'Stock Potions and Antidotes from Hammerhead Mini-Mart and grab the Rusted Bit nearby for Engine Blade II (plus Metal Scrap for Drain Lance II once you pick up Drain Lance).',
        ],
        routeNotes: [
          {
            heading: 'Chapter 1 Leide Datalog & Starter Upgrade Pickups',
            steps: [
              'Almanac — Hammerhead: barrels beside the Hammerhead weapon vendor.',
              'Almanac — Longwythe Peak: abandoned building NE of Longwythe Rest Area.',
              'Almanac — Prairie Outpost & Chronicles #3 (New Friends): cart S of item vendor & boxes by the weapon vendor (grab on the way north or in Ch. 2).',
              'Almanac — Balouve Mines / Crestholm Channels / Keycatrich Trench: yellow pipes at Balouve parking, table by Crestholm Imperial blockade, and ruin S of the "e" in Keycatrich on the map.',
            ],
          },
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
          'Catch a Cygillan Grouper on the pier for Kitty Catering (the Galdin cat quest — prerequisite for Cape Caem’s A Feline Feast → Sky Gemstone for Circular Saw Plus!).',
        ],
        routeNotes: [
          {
            heading: 'Galdin Quay Datalog Sweep (4 Non-Missable Entries)',
            steps: [
              'Cosmogony — The Hexatheon: table right beside the dock stairs.',
              'Almanac — Galdin Quay: near Aldare’s resort shop.',
              'Almanac — Angelgard: end of the ferry dock looking out toward the island.',
              'Chronicles #4 (Partners): bench by the Galdin Quay parking lot.',
            ],
          },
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
          'Meet Marshal Cor at Prairie Outpost (grab the Prairie Outpost Almanac + Chronicles #3 by the vendors) and follow him to the Tomb of the Wise to claim your first Royal Arm: Sword of the Wise (194 ATK, +100 HP, +30 VIT/MAG/SPR).',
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
          'Grab Bioblaster outside Keycatrich’s entrance (left of door near 2x MA Veles) and Auto Crossbow inside the ruins (both Cid-upgradable!). Defeat Arachne (Lv. 12, 18,500 HP) inside the main hall and enter the Tomb of the Conqueror for Axe of the Conqueror (483 ATK, +60 STR, -80 VIT).',
        tactics: [
          'Arachne Weaknesses: Greatswords, Machinery, Fire, Light. Resists: Lightning (Halved).',
          'Point-warp to the high stone columns when Arachne discharges its web pulse, then drop back down with Fire spells and Greatsword combos.',
        ],
        routeNotes: [
          {
            heading: 'Keycatrich Trench — Full Step-by-Step Dungeon Route',
            steps: [
              'Outside Door: Loot Bioblaster (left of door near 2x MA Veles) and Hi-Elixir (right).',
              'Generator #1: Follow the floor cable right to start Generator #1 → Electrolytic Condenser → left fork for Carbon Bangle → Rusted Bit → Ice deposit dead-end for Oracle Ascension Coin #1.',
              'Rockfall & Crawlspaces: Grab Green Choker (Goblin ambush) → Ether (scripted rockfall) → Lightning deposit → Rusted Bit → crawlspace → Debased Coin → crawlspace right (lights out, Goblins, Oracle Ascension Coin #2).',
              'Generator #2 & Auto Crossbow: Shimmy past gap (Elixir) → green doors to start Generator #2 → Laser Sensor → Elixir → shower room (Tarantulas) → side room right after shower area for Auto Crossbow → left fork Hi-Elixir.',
              'Boss & Tomb: Defeat Arachne (Lv. 12, 18,500 HP) → take the hole left of the entry → turn left at the 4-way for Tomb of the Conqueror (Axe of the Conqueror).',
            ],
          },
          {
            heading: 'Cid Machinery Upgrade Materials (Bioblaster & Auto Crossbow)',
            steps: [
              'Bioblaster → Bioblaster Plus needs Dynamo: guaranteed pickup at Callatein’s Plunge (outside Greyshire Glacial Grotto, Ch. 3), Ch. 13 Hangar upper ramp, Insomnia dropship S of Citadel Post Office, or Formouth Garrison mechs.',
              'Auto Crossbow → Auto Crossbow Plus needs Cactuar Needle: morning Cactuar / Slactuar spawns NW of Hammerhead, E of Steyliff Grove, or S of Perpetouss Keep.',
            ],
          },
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
          'Open Archives → Bestiary → Imperials to check that both Lv. 6 and Lv. 18 Bannerman entries appear before assaulting the blockade.',
        ],
        linkedBestiaryId: 'enemy-bannerman-missable',
      },
      {
        id: 'ch02-04',
        title: 'Norduscaen Blockade — Boss: MA-X Cuirass (Circular Saw Drop)',
        region: 'Leide',
        kind: 'boss',
        details:
          'Infiltrate Norduscaen Blockade with Cor and destroy MA-X Cuirass (Lv. 22, 46,200 HP) to open the gates to Duscae. It drops Circular Saw (100%)—do NOT sell it; upgrade it via Cid with a Sky Gemstone (reward from Cape Caem’s A Feline Feast cat quest, or missable pickup north of Maria in Ch. 12 Tenebrae)!',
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
          'Drive into Duscae and visit Wiz Chocobo Post to unlock Chocobo rentals by tracking and defeating Deadeye (Lv. 15, 29,000 HP) in the foggy Nebulawood (accept A Behemoth Undertaking from Café Claire).',
        tactics: [
          'Weaknesses: Greatswords, Shields, Fire. Resists: Ice (Halved).',
          'Bait Deadeye beside the red fuel drums and ignite them with Fire to knock it Vulnerable, then finish with Greatsword combos.',
        ],
        routeNotes: [
          {
            heading: 'Duscae & Cleigne Open-World Datalog Sweep (Cosmogony, Almanac & Chronicles)',
            steps: [
              'Wiz Chocobo Post: Cosmogony (The Oracle) on bench + Almanac on NW corner barrels + Nebulawood Almanac on early side path.',
              'Duscae Roadstops: Disc at Cauthess Almanac (pipes SE of Rydielle Ley parking) · Taelpar Cosmogony (The Divine Host of Messengers) on table & Taelpar Crag Almanac (green crates by parking) · Saxham Almanac (barrel N farm entrance) & Chronicles #1 (S grain silo table).',
              'Lestallum & Old Lestallum: Cosmogony (The Covenant — Leville entrance table), Lestallum Almanac (S edge table), Chronicles #2 (red-cloth table across from noodle wagon); Old Lestallum Almanac (barrel outside motel) & Chronicles #5 (bench W of Crow’s Nest).',
              'Northern Cleigne: Meldacio HQ Cosmogony (The Revelation — west table east of green "hanna" sign) & Almanac (metal walkway E entrance) · Rock of Ravatogh Almanac (porch behind Verinas Mart trailer) · Malmalam Almanac (witch’s shop S of entrance) & Chronicles #7 (Telghey Haven).',
            ],
          },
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
        title: 'Lestallum Arrival, Rock of Ravatogh & Early Ultima Blade!',
        region: 'Cleigne',
        kind: 'side',
        details:
          'Arrive in Lestallum with Iris, unlock Mother & Child Rice Bowl (+50% Drop Rate) by watching the diner outside the market plaza, climb Rock of Ravatogh for Glass Gemstone (Engine Blade III) + Mace of the Fierce, and take Old Lestallum’s The Last Spiracorns hunt to break a Duplicorn’s horn for Sturdy Helixhorn → Ultima Blade (364 ATK)!',
        tactics: [
          'Save directly in front of the Spiracorn/Duplicorn pack after eating Mother & Child Rice Bowl.',
          'Warp-strike the Duplicorns’ horns with Hardedge or Mace of the Fierce and reload if Sturdy Helixhorn does not drop.',
        ],
        routeNotes: [
          {
            heading: 'Rock of Ravatogh — Step-by-Step Summit & Tomb Route (Royal Arm #7)',
            steps: [
              'Take the right fork (Building Stone, Kettier Ginger) → stamina wall climb (Strong Bone on 2nd left ledge) → rock bridge (Tiny Feather) → clearing with Oracle Ascension Coin → rock face (Magic Flask by wall/stairs).',
              'Take the left fork (Quality Building Stone) → zig-zag up past the lava zone (Burnt hazard! Climb lava flow for Ruby Bracelet & Vyv’s photo point).',
              'Descend to the clearing and scale the wall to Owlyss Haven (keep this camp in mind for Chapter 15 Zu Beak farming!). Grab the guaranteed Glass Gemstone behind the Fire deposit for Engine Blade III.',
              'Descend into the volcano crater and watch your minimap closely for a hard-to-see side path along the RIGHT WALL leading straight into the Tomb of the Fierce (Mace of the Fierce — zero mandatory boss!). Exit via the giant wall hole (Ammonite Fossil after 2nd slide).',
            ],
          },
        ],
        checkIds: ['rec-10', 'hunt-06', 'arm-07'],
        linkedBestiaryId: 'enemy-spiracorn',
        linkedArmId: 'arm-07',
      },
      {
        id: 'ch03-04',
        title: 'Greyshire Glacial Grotto (Cleigne) — Boss: Mindflayer ×3 & Armiger Unlock',
        region: 'Cleigne',
        kind: 'boss',
        details:
          'Head to Callatein’s Plunge behind the waterfall near Burbost Souvenir Emporium in Cleigne (loot the Dynamo treasure spot outside for Bioblaster Plus and the Greyshire Glacial Grotto Almanac on the ledge behind the waterfall!). Defeat the 3-stage Mindflayer fight inside and enter the Tomb of the Wanderer for Swords of the Wanderer (Royal Arm #4) — permanently unlocking Armiger!',
        tactics: [
          'Weaknesses: Polearms, Daggers, Lightning, Light. Resists: Ice (Halved).',
          'Focus one Mindflayer down at a time across the 3 stages (+3 Imps, +2 Imps, +2 Flans) and dodge their tentacle drain grab (causes Confusion).',
        ],
        routeNotes: [
          {
            heading: 'Greyshire Glacial Grotto — Full Step-by-Step Ice Cave Route',
            steps: [
              'Outside Waterfall: Loot Dynamo treasure spot at Callatein’s Plunge (for Bioblaster Plus!) and read the Greyshire Glacial Grotto Almanac on the ledge behind the waterfall.',
              'Slides #1 & #2: Slide #1 (Imps, Potion) → climb (Rusted Bit) → Slide #2 (Arachne, Ice deposit, White Choker) → right (Star Pendant, Fossil Shell) → Carbon Bangle → bridge (Ether) → crawlspace (Fossil Wood) → Ronin + Imps (left: Ammonite Fossil).',
              'Fire Deposit Split: Return to the Arachne room and take the right path to the Fire deposit. Check the upper ledge (Arachne, Hi-Elixir, Phoenix Down, Elixir) and lower western ice slide (Arachne, Rusted Bit, brightly lit Oracle Ascension Coin).',
              'Boss Approach: From the Fire deposit go north (Flans; north offshoot holds Friendship Band) → left bridge (Lightning deposit, Ronin) → HUG THE RIGHT WALL to skip the accidental ice slide → shimmy through to Mindflayer ×3 → Tomb of the Wanderer (Swords of the Wanderer)!',
            ],
          },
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
        title: 'Disc of Cauthess — Dynoaevis, Crater Pickups & Blade of the Mystic (Royal Arm #5)',
        region: 'Duscae',
        kind: 'missable',
        missable: true,
        details:
          'Descend into the fiery Disc of Cauthess crater. Defeat at least one missable Dynoaevis (Lv. 18 bird, weak to Daggers/Firearms/Fire) on the descent ledges, and sweep the side outcrops for one-time crater pickups (Hi-Elixir, Megalixir, Mega Phoenix) before entering the Tomb of the Mystic to claim Blade of the Mystic (396 ATK, +150 HP, +30 VIT, +20% Dark Resist).',
        tactics: [
          'You also receive the Beast Whistle in Chapter 4—pair it with Shield of the Just warp-strikes in Leide later for rapid AP farming.',
        ],
        checkIds: ['arm-05'],
        linkedArmId: 'arm-05',
        linkedBestiaryId: 'enemy-dynoaevis',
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
          'Grab the Fociaugh Hollow Almanac on the slanted block along the northern outer forest edge, enter Fociaugh Hollow for the final Runestone, and defeat Naga (Lv. 30, 30,700 HP) to claim the Mark of the Fulgarian (Ramuh summon).',
        tactics: [
          'Weaknesses: Greatswords, Daggers, Ice, Light. Resists: Fire (Halved).',
          'MANDATORY PREP: Equip Moon Pendant / Toadproof accessories (or Ribbon) before Naga so her Toad & Petrify breath cannot wipe the squad.',
        ],
        routeNotes: [
          {
            heading: 'Fociaugh Hollow — Full Step-by-Step Cavern Route',
            steps: [
              'Entry & Crawlspace: Grab Rusted Bit, Ancient Dragon Tooth, and Fossil Shell → shimmy → crawlspace (Allural Shallot & sunlit Oracle Ascension Coin — easy to miss in the bright beam!) → ledge drop for Thieves’ Way.',
              'Forks & Magic Flask: Right fork (Fire deposit, Rusted Bit); WEST fork dead-end holds a Magic Flask! Continue north past Ice deposit → shimmy (Ammonite Fossil) → take the LEFT (west) cavern fork (Potion).',
              'Spiral & Sunlit Split: Spiral down through Hobgoblins, Imps, Mindflayers & Thunder Bombs (Titanium Bangle). At the sunlit split: SE holds Blue Choker, NE holds Debased Banknote, and NW advances (Ancient Dragon Tooth).',
              'Boss Chamber: Crawlspace → Lightning deposit (EQUIP TOAD PROTECTION NOW!) → defeat Naga (Lv. 30, 30,700 HP) → head ENE to claim Mark of the Fulgarian.',
            ],
          },
        ],
        linkedBestiaryId: 'enemy-naga',
      },
      {
        id: 'ch05-03',
        title: 'Aracheole Stronghold — Gravity Well, Ω-File, Warped Wings & MA-X Maniple',
        region: 'Duscae',
        kind: 'boss',
        details:
          'Infiltrate Aracheole Stronghold at night to steal back the Regalia. Loot Gravity Well (Cid-upgradable Machinery — SW shack inside the large roofed hangar!) and Ω-File M.E. 745-X-24th (NW hangar shack), destroy MA-X Maniple (Lv. 23, 35,200 HP) for Warped Wings (Regalia Type-F part #1), and unleash your first Astral Summon!',
        tactics: [
          'MA-X Maniple Weaknesses: Greatswords, Machinery, Lightning. Nullifies: Light.',
          'Trigger Ramuh when the Summon prompt appears to wipe the courtyard and earn Divine Intervention!',
          'Gravity Well → Gravity Well Plus needs a Hydraulic Cylinder (ground pickup north of Fort Vaullerey in Ch. 6, Ch. 13 3x3 grid Room 7, or MA-X Patria drop).',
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
          'Drive the recovered Regalia back to Lestallum (double-check you grabbed Ω-File M.E. 745-X-24th from Aracheole’s NW hangar shack) to begin Chapter 6.',
        tactics: [
          'Drop off Gravity Well at Hammerhead once you pick up the Hydraulic Cylinder north of Fort Vaullerey.',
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
        title: 'Fort Vaullerey — Noiseblaster, Ω-File, Unstable Stabilizer & Boss: Aranea',
        region: 'Cleigne',
        kind: 'boss',
        details:
          'Take the story detour into Fort Vaullerey (Imperial Infiltration). Loot Noiseblaster (Cid-upgradable Machinery), Ω-File M.E. 745-XI-25th (west shack), and the Hydraulic Cylinder ground pickup just north of the base, then defeat Aranea (Lv. 26, 46,500 HP) to claim Unstable Stabilizer (Regalia Type-F part #2).',
        tactics: [
          'Aranea is Neutral to all weapons and Nullifies Light. Wait for her skyward Highwind leap, then Warp-Strike her midair for an Aerial Parry clash that slams her down Vulnerable!',
          'Noiseblaster → Noiseblaster Plus needs a Magnetron (guaranteed pickup in Ch. 13 Zegnautus Keep NW cell after Lv. 3 keycard, Ch. 14 Insomnia Imperial Base #1, or 5% MA Hoplomachus drop).',
        ],
        linkedBestiaryId: 'enemy-aranea',
      },
      {
        id: 'ch06-03',
        title: 'Optional Detour: Malmalam Thicket (Scepter of the Pious — Royal Arm #8)',
        region: 'Cleigne',
        kind: 'side',
        details:
          'Since you are right beside Old Lestallum and Cape Caem, clear Malmalam Thicket (grab the Almanac at the witch’s shop S of entrance & Chronicles #7 at Telghey Haven!), defeat Bandersnatch (Lv. 38, 75,800 HP — 100% Monster Claw drop for Force Stealer II!), and open the Tomb of the Pious for Scepter of the Pious (+150 Magic!).',
        tactics: [
          'Bandersnatch Weaknesses: Polearms, Machinery, Lightning. Hold Guard on its lunge for easy Parry Link-Strikes.',
        ],
        routeNotes: [
          {
            heading: 'Malmalam Thicket — Step-by-Step Forest Route',
            steps: [
              'Entry & Left Dead End: Loot Giant Crab Pincer, then detour left into the dead-end clearing for Malmashroom ×3 and Prismatic Dust.',
              'Brook & Haven: Turn right at the brook past the Fire deposit for an Oracle Ascension Coin, then rest at Kellebram Haven.',
              'River & Boss: Swim upriver against the current → check the south ledge for Delta Daggers → climb the waterfall slope (Moon Pendant across) → defeat Bandersnatch (100% Monster Claw!) → claim Scepter of the Pious.',
            ],
          },
        ],
        checkIds: ['arm-08'],
        linkedBestiaryId: 'enemy-bandersnatch',
        linkedArmId: 'arm-08',
      },
      {
        id: 'ch06-04',
        title: 'Arrive at Cape Caem — Carrot Farm (4 Cid Weapons!) & Datalogs',
        region: 'Cleigne',
        kind: 'story',
        details:
          'Meet Talcott, Iris, and Cid at the Cape Caem Lighthouse. Grab the Cape Caem Almanac (barrel behind lighthouse house) and Cosmogony 15:2 "Nadir" (bottom of dock stairs, Ch. 8), complete A Feline Feast for Sky Gemstone (Circular Saw Plus!), and plant Caem Carrots in the garden plot to trade with Tony!',
        tactics: [
          'Every time you complete a couple of quests and rest, harvest Caem Carrots and trade 4 Carrots to Tony for his 4 Cid-upgradable base weapons.',
        ],
        routeNotes: [
          {
            heading: 'All 4 Tony Carrot Weapons & Their Cid Upgrade Materials',
            steps: [
              'Force Stealer (4 Carrots) → Monster Claw: 100% drop from Bandersnatch in Malmalam Thicket.',
              'Plunderers (4 Carrots) → Barbed Scythe: Killer Wasp drop (Malmalam / Ravatogh; Meldacio HQ Threat from the Thicket or Ravatogh Deadly Extermination hunt).',
              'Valiant (4 Carrots) → Earth Gemstone: common Cleigne pickup; guaranteed picks in Ch. 10 Fodina Caestino (behind oil derrick), Ch. 12 Tenebrae (NW of dropship ramp), or Ch. 14 Insomnia north arcade.',
              'Absorb Shield (4 Carrots) → Spiked Armor: Skarnbulette dorsal break (Cauthess Rest Area hunt Hammer the Cannibals) or Ch. 14 Insomnia sidewalk north of closed LR station.',
            ],
          },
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
          'Take advantage of Aranea’s massive Highwind damage to sweep The Myrlwood southwest of Vesperpool, fish Platinum Myrltrout (Golden Tail Soup!) at Pectriche Haven, defeat Treant (Lv. 38, 71,000 HP), and claim Star of the Rogue (177 ATK, +20% Fire/Ice/Lightning Resist).',
        tactics: [
          'Treant Weaknesses: Greatswords, Machinery, Fire. Equip Rainbow Pendant/Ribbon against Confusion mist and keep Aranea’s Highwind cycling.',
        ],
        routeNotes: [
          {
            heading: 'The Myrlwood — Step-by-Step Forest & Fishing Route',
            steps: [
              'Entry Clearing: Loot Strong Bone, Megaphone (Gladio accessory along mid-N wall!), Oracle Ascension Coin (W wall), Silver Ore (S), and Dino’s Ruby Stone (E wall).',
              'Camp & Fishing: Exit SW → take the left fork past Pectriche Haven (Super Baleen, Talisman, Burrower: Abyss Worm lure, and Myrlwood Falls fishing for Platinum Myrltrout!).',
              'Boss & Tomb: Follow the west path (Gold Bangle) → defeat Treant (Lv. 38, 71,000 HP) → grab Mega Phoenix and enter Tomb of the Rogue for Star of the Rogue (Myrlwood Firefly spawns here at night!).',
            ],
          },
        ],
        checkIds: ['arm-09', 'fish-13'],
        linkedArmId: 'arm-09',
        linkedBestiaryId: 'enemy-treant',
      },
      {
        id: 'ch07-03',
        title: 'Steyliff Grove (Night 18:30+) — Boss: Quetzalcoatl',
        region: 'Cleigne',
        kind: 'boss',
        details:
          'Grab Chronicles #6 (Moving Out) in the ruins west of the rock formation outside Steyliff, enter Steyliff Grove after 18:30 (Almanac on rubble inside the entrance hall!), navigate the collapsing bridges to retrieve Mythril Ore, and defeat Quetzalcoatl (Lv. 32, 64,600 HP) while breaking its wings for Scarlet Splinterbone!',
        tactics: [
          'Weaknesses: Daggers, Polearms, Ice. Nullifies: Lightning. Halves: Light.',
          'Use Ignis’s Ice Enhancement + Polearm airsteps and Aranea’s Highwind to shred the wings before landing the killing blow.',
        ],
        routeNotes: [
          {
            heading: 'Steyliff Grove — Full Step-by-Step Ruin & Collapsing Bridge Route',
            steps: [
              'Entry Hall: Read Steyliff Grove Almanac on rubble → go left (Skeletons, Chrome Bit) → W then S (Reaper, open door) → balcony S (Rusted Bit) & N (Magic Flask!) → stairs down (Rusted Bit).',
              'Collapsing Bridge Room: Drop intentionally through the left bridge (Mega Phoenix S), loop back upstairs, then step onto the center platform to drop the bridges → defeat Iron Giant + Crème Brûlée → N door (Mythril Shaft), E→S (Ether).',
              'Moving Cave-In Detours: Backtrack past the shifted rubble (now open): West holds Phoenix Down & a floor-tile drop into Iron Giant + 2 Liches guarding Sapphire Bracelet; East holds Megalixir.',
              'Deep Sanctum: From center platform go N→E (Hi-Elixir) / S (Rare Coin), then WEST past the bridge (Ether) → circular room (inactive portal for Rank 9 Daemonwall hunt) → N room (Knight’s Anklet/Elixir) → W room (Talisman) → S/W/S past 2 Liches → E dead-end Oracle Ascension Coin → Quetzalcoatl → Mythril Ore + Allural Shallot!',
            ],
          },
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
        title: 'Unlock Regalia Type-D & Optional Stronghold Sweep (Formouth / Perpetouss)',
        region: 'Leide',
        kind: 'side',
        details:
          'Visit Cindy at Hammerhead to accept Into Uncharted Territory and collect 4 off-road tires across Lucis to unlock the monster-truck Regalia Type-D (Chapter 8 unlock in Royal / Windows Edition; pre-Royal Patch 1.12 unlocked it in Ch. 3). Formouth Garrison (NE Leide) also opens from Ch. 8 onward if you want Drillbreaker, Ω-File M.E. 746-II-3rd, and Strange Engine early!',
        tactics: [
          'Clear the 3 cross-country Type-D time trials in Leide, Duscae, and Cleigne anytime from now onward for Speed Daemon!',
          'Also note Ω-File M.E. 755-VI-23rd sits in the NE watchtower outside Perpetouss Keep.',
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
          'Descend the Cape Caem Lighthouse elevator to the secret harbor (grab Cosmogony 15:2 "Nadir" at the bottom of the dock stairs!). After the emotional farewell cutscene with Cor, DO NOT board the boat yet—walk back over and speak to Cor a SECOND time on the dock to receive his permanently missable Magic Flask!',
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
        title: 'Totomostro Arena, Alessio Coin Exchange & Accordo Datalogs',
        region: 'Accordo',
        kind: 'side',
        details:
          'Visit Totomostro Arena (save before betting!) to win 85,000 medals for Llymlaen (best fishing reel) and 45,000 medals for Big Master Typhon (Pink Jade Gar lure). Trade 40 Oracle Ascension Coins at Alessio for an early Ribbon, and sweep all 3 Accordo Datalogs!',
        tactics: [
          'Accordo Datalogs: Cosmogony (The Crystal) on Maagho’s bar counter · Almanac (Altissia) on a table at Touellia · Almanac (Altar of the Tidemother) on the bench behind The Leville’s west edge.',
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
          'Walk north through every passenger car reading the newspapers and looting the missable train pickups—Hi-Elixir (between cars past private cabins), Remedy (dining car by radio), and Gralean Medal of Distinction—BEFORE sitting down in Noctis’s seat to arrive at Cartanica.',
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
          'BEFORE riding the elevator down into Fodina Caestino: (1) Pick up the Cartanica Datalog on the green bench between the two trains. (2) Walk to the southernmost car of the parked western train for the Fodina Caestino Datalog. (3) Accept BOTH missable station quests: Chocobaby Roundup and Caestino on Camera!',
        tactics: [
          'Check the Cartanica arms vendor if you want Blood Sword or Thunderbolt before descending.',
        ],
        routeNotes: [
          {
            heading: 'Cartanica Station Platform — Full One-Time Sweep',
            steps: [
              'Datalogs: Cartanica (green bench between trains) & Fodina Caestino (southernmost car of parked western train).',
              'Platform Loot: Mega Phoenix (bins E of N train door), Ether (between containers & Magna Fortia), Beautiful Bottle (far NW).',
              'Stairs & Lift: Rare Coin & Broken Harmonica (mid landing), Mythril Shaft (bottom), Chrome Bit + 4th Chocochick right by the lift doors!',
            ],
          },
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
          'Inside Fodina Caestino: (1) Camp IN THE PRESENT at Plantagh Haven to unlock the missable Chilled Food Tin recipe (Umbra camping in Past Lucis does NOT teach it!). (2) Hunt Falxfang (Lv. 28) in DAYTIME + snap all 4 Caestino on Camera daytime photos + loot Rough Scales. (3) Wait/camp for NIGHTTIME to slay Gurangatch (Lv. 29) in the flooded basin!',
        tactics: [
          'Both Falxfang and Gurangatch are Weak to Fire and Greatswords/Swords; check Archives → Bestiary to confirm both are logged before leaving.',
        ],
        routeNotes: [
          {
            heading: 'Fodina Caestino — Exact Pickups & All 4 Caestino on Camera Spots',
            steps: [
              'Entry & Basin: Grab Titanium Bangle uphill behind start. Descending: Hi-Potion, Rough Scales (missable material in NW bulldozer puddle; Gurangatch also drops), Mega-Potion, Earth Gemstone (behind oil derrick — for Valiant II!), Strong Bone, Mega Phoenix, Star Pendant, and Megalixir upstairs by Photo Spot #1.',
              'Plantagh Haven & NE Fork: Camp IN THE PRESENT at Plantagh Haven (Chilled Food Tin!), then snap Photo Spot #2 off the rock below camp. Take the NE fork for Photo Spot #3, Generator Key, and Ruby Bracelet.',
              'Backup Generator Area: Loot Splendid Building Stone, Remedy (chasm railing), snap Photo Spot #4 at the SW Ice pool, and grab Remedy by the W guardrail before fighting Malboro.',
            ],
          },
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
          'Defend the moving Magna Fortia express train through 2 Imperial boarding waves and warp-strike the armored tank turret. Sweep the roof quickly using fast Swords or Lightning Elemancy.',
        tactics: [
          'Warp-strike directly onto hovering Imperial dropships to blow out their engines before reinforcements land.',
        ],
      },
      {
        id: 'ch11-02',
        title: 'Timed Engine Car Defense & Aerial Assault Craft',
        region: 'Niflheim',
        kind: 'story',
        details:
          'Warp rapidly between airborne assault craft to eliminate Shock Troopers (watch their self-destruct on death!) and destroy the Magitek artillery assaulting the front locomotive before the timer expires.',
        tactics: [
          'Use Sarah’s Shortsword, Ultima Blade, or Firearms on the turret mounts and keep Ignis’s Regroup ready.',
        ],
      },
      {
        id: 'ch11-03',
        title: 'Pursue the Intruder to the Train Front',
        region: 'Niflheim',
        kind: 'story',
        details:
          'Chase the target forward through the passenger cars to trigger the Chapter 11 climax and roll directly into Tenebrae Station.',
        tactics: [
          'Zero missable pickups or Datalogs inside Chapter 11—get ready for 3 missable Datalogs + Sky Gemstone right at the start of Chapter 12!',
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
        title: 'CUTOFF: Tenebrae Station — 3 Missable Datalogs, Sky Gemstone & Last Umbra Stop',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'Before talking to Biggs/Wedge to depart Tenebrae: (1) Grab Cosmogony: The Ring on the bench SE up the stairs (beside Aranea). (2) Grab Tenebrae on a wooden crate SE along the platform near the end of the parked train. (3) Walk ALL the way through the parked train past the dining car and sleeping car to the rear end for Ghorovas Rift! Note: That sleeping car is your LAST easy story Umbra stop before Chapter 13.',
        tactics: [
          'Use Umbra in the sleeping car if you need to restock 99 Elixirs/Phoenix Downs or buy Durandal/Orichalcum from Meldacio HQ before Chapter 13.',
        ],
        routeNotes: [
          {
            heading: 'Tenebrae Station — Full Platform Pickup Sweep',
            steps: [
              'Cid Materials: Sky Gemstone (N of Maria — Circular Saw Plus!) & Earth Gemstone (NW of dropship ramp — Valiant II!).',
              'Datalogs (3 Missables): Cosmogony: The Ring (SE up stairs), Tenebrae (SE platform crate near end of parked train), and Ghorovas Rift (rear of parked train behind sleeping car).',
              'Consumables: Magitek Booster (behind MA), Flesh Fortifier (NE of little girl), Muscle Stimulant (NW corner), Reflex Enhancer (far SE), Mega Phoenix (between trains).',
            ],
          },
        ],
        checkIds: ['log-03', 'log-04', 'log-05'],
        linkedArchiveId: 'log-03',
      },
      {
        id: 'ch12-02',
        title: 'Ghorovas Rift — Stalled Train Pickups (Before Sitting on the Stool)',
        region: 'Niflheim',
        kind: 'missable',
        missable: true,
        details:
          'Once the train stalls in the freezing canyon, sweep both ends of the train BEFORE resting/sitting on the stool: SW front vestibule holds Mega-Potion; NE past dining car holds Elixir (2nd vestibule), Chrome Bit (hatch past sleeper), cargo car (Mega Phoenix, Debased Banknote, Hi-Elixir, Rusted Bit), and final Regalia car (Electrolytic Condenser, Gralean Medal of Distinction).',
        tactics: [
          'Sweep every aisle up to the Regalia car before returning to the story marker.',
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
          'When Zegnautus Keep offers the choice to switch to Gladiolus & Ignis (Chapter 13, Verse 2), ALWAYS STAY ON NOCTIS’S ROUTE! Verse 2 adds zero exclusive items and permanently skips Noctis’s 17 missable Datalogs, Haywire Axeman, and rare Cid materials. Play Verse 2 cleanly anytime later from Main Menu → Special!',
        tactics: [
          'Equip the Ring of the Lucii immediately: holding Guard triggers zero-cost Holy Light bursts that melt troopers and restore MP; Death drains single targets safely.',
        ],
      },
      {
        id: 'ch13-02',
        title: 'CUTOFF (Pre-Fall Warehouse & Hangar): Coin, Ω-File #1, Haywire Axeman & Cid Parts',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'On the Gralea entry tracks, IMMEDIATELY turn around EAST behind the Regalia for a missable Oracle Ascension Coin (west boxcar holds Mythril Shaft)! Through Warehouse Part 1 (Keycards Lv. 1→3) and upper Hangar Part 1 BEFORE falling below: grab Old Book #1, Magitek Core, Magnetron, Dynamo, Tempered Shield, read Ω-File M.E. 746-VII-29th (NE upper Hangar crates), and kill the missable Haywire Axeman (Lv. 30)!',
        tactics: [
          'Check Bestiary → Imperials for Haywire Axeman and Archives → Ω-Files for M.E. 746-VII-29th BEFORE advancing past the upper Hangar drop.',
        ],
        routeNotes: [
          {
            heading: 'Zegnautus Keep — Warehouse Part 1 (Lv. 1→3) & Pre-Fall Hangar Route',
            steps: [
              'Gralea Entry & Streets: Turn EAST past Regalia for Oracle Ascension Coin; W boxcar Mythril Shaft. Streets yield Rare Coin, Hi-Elixir, Elixir, Mega Phoenix, Laser Sensor, and Debased coins.',
              'Warehouse Part 1 (Lv. 1 → Lv. 3 Keycards): NE storeroom Old Book #1 + Mythril Shaft → Security Card (Lv. 1) → Megalixir, Shattered Timepiece → West room Lv. 2 Keycard → east room past cell hallway for Magitek Core (Drillbreaker Plus!) → Uttu fight → Lv. 3 Keycard → cell rooms: SE Mythril Shaft, NE Debased Banknote, and NW cell (guarded by Snaga) for Magnetron (Noiseblaster Plus!).',
              'Hangar Part 1 (Pre-Fall): Sweep upper ramp for Dynamo (Bioblaster Plus!), kill missable Haywire Axeman, grab Tempered Shield, read Ω-File M.E. 746-VII-29th on the NE upper crates, and take the Generator Keycard.',
            ],
          },
        ],
        checkIds: ['log-06'],
        linkedBestiaryId: 'enemy-haywire-axeman',
        linkedArchiveId: 'log-06',
      },
      {
        id: 'ch13-03',
        title: 'CUTOFF (Lower Keep & 3×3 Grid): Sword of the Father (Royal Arm #13) & 11 Logs',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        details:
          'After claiming Sword of the Father (+100 STR / +100 MAG!), immediately pick up ALL 3 Letters beside it (Letter from Ravus 1, 2, 3), plus Ω-File M.E. 746-X-30th in the room west of the rest room after Lv. 4 clearance, and Safety Bit in the dark warehouse. Then solve the 3×3 nine-room puzzle to sweep ALL 5 Grid Reports + Hydraulic Cylinder + 2 Vending Room Reports!',
        tactics: [
          'In the 3×3 Control Panel room (R5), NEVER turn on Circuits A+B+C together! Leave Panel A on to grab Panel B (R1) & Panel C (R3), sweep Rooms 2, 3, 4, 7, and 8, then activate B+C to open Room 9 Exit.',
        ],
        routeNotes: [
          {
            heading: 'Warehouse Part 2–3 (Lv. 4) & Exact 3×3 Nine-Room Puzzle Map',
            steps: [
              'Warehouse Part 2 (Lv. 4): Sword of the Father + Letters from Ravus 1, 2, 3 → poison gas panels (Megalixir, Magitek Booster) → vending machine + Lv. 4 Keycard → room W of rest room for Ω-File M.E. 746-X-30th + Chobham Armor → elevator escape from Foras.',
              'Warehouse Part 3 (Darkness): Grab Safety Bit quickly (before Foras spawns, or banish with Alterna) + Megalixir + Rare Coin.',
              '3×3 Grid — Top Row (N): R1 = Panel B Keycard · R2 = Photosensitivity in Magitek Troopers + Broken Harmonica · R3 = National Defense Policy + Panel C Keycard + Hi-Elixir.',
              '3×3 Grid — Mid Row: R4 = Military Applications of Mutative Plasmodia + Muscle Stimulant · R5 = Control Panels (NEVER A+B+C together!) · R6 = Entrance.',
              '3×3 Grid — Bot Row (S): R7 = Hydraulic Cylinder (Gravity Well Plus!) + Mega-Potion · R8 = Mass Disappearance Report + West Gralea Quarantine Report + Gralean Medal · R9 = Exit (turn on B+C).',
              'Vending Room Past R9: Read BOTH North Gralea Quarantine Report & Magitek Research Facility Damage Report before advancing to Lv. 5!',
            ],
          },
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
          'Before touching the Crystal: (1) In the chamber connected to the Level 5 Keycard room, read Researcher’s Writing: 16th-V & 28th-VI (+ Mega Phoenix). (2) Defeat Foras (Lv. 35, 45,000 HP — Weak: Shields, Polearms, Lightning, Light). (3) Past the Level 6 Command Center elevator, read BOTH Wallbreaker Wave Test Report 1 & 2 in the console room (read BOTH documents despite identical titles!). (4) After reuniting with Gladiolus & Ignis, enter the war room north of the blue hologram for Ω-File M.E. 747-I-14th + Bulletproof Suit, and grab Old Book #2 in the east jail cell!',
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
          'If you skipped camping in Chapter 10, camp IN THE PRESENT at Lachyrte Haven along Vannath Coast for your LAST chance at Chilled Food Tin! At Hammerhead, BEFORE leaving for Insomnia, enter Takka’s Pit Stop diner and collect BOTH permanently missable Datalogs: Geophysical Survey of Atmospheric Conditions (diner counter) and Study on the Nature of Photophilic Particles (SE back den)!',
        tactics: [
          'Also grab Red Choker (stool behind diner counter), Old Book #3 (garage patio table), Shattered Timepiece (E debris), and Oracle Ascension Coin (jump west tanks to shed roof).',
          'You now hold all 24/24 permanently missable Datalogs! Double-check Archives → Reports (13/13!) before riding out.',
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
          'In Royal/Windows Edition’s expanded Insomnia subway and ruins, reach the Kingsglaive Base Camp (West Underpass Key, Flamebreath Cannon SE crates, Old Book upstairs table) and complete ALL 3 Chapter 14 quests — Relics of the Empire, A Glaive Out of Time, and Crown City Without a King — BEFORE challenging the Citadel Gate Boss so Cor joins Phase 2! (A Gift from Cid unlocks later in Chapter 15 Postgame for the infinite-fuel replica Regalia Type-D inside Insomnia.)',
        tactics: [
          'Omega (Lv. 119, 555,300 HP) patrols the plaza east of LR Station and is NEUTRAL until attacked—walk past it for now and return in Chapter 15 with Armiger Unleashed!',
        ],
        routeNotes: [
          {
            heading: 'Expanded Insomnia — All 3 Kingsglaive Base Camp Quests & Key Loot',
            steps: [
              '1. A Glaive Out of Time (woman by barracks): Collect 9 Crown City Batteries around Vesperway (3 W [2 Ariadnes], 3 SW, 3 NW, 1 N [Behemoth King]) → The Wanderer’s Talisman.',
              '2. Crown City Without a King (woman by escalators): Snap 5 zoomed-out photos (NW memorial, Exit 5D rubble, Esterway statue, S of Base #3 monument, SW of Vesperway monument) → The Clever’s Talisman.',
              '3. Relics of the Empire (Cor → Josef upstairs): Clear 3 Imperial Bases — Base #1 (stealth, Magnetron!), Base #2 (assault, Wizard Shield / Magitek Shield / Chobham Armor / Dragoon Lance), Base #3 (timed stealth, Magitek Suit! / Megalixir) → The Tall’s Talisman.',
              'Open Insomnia Treasures: Underpass Master Key (LR Station corridor), Circlet, Champion’s Anklet, Platinum Ingot, Dynamo (dropship S of Post Office), Spiked Armor (sidewalk N of closed LR station), Earth Gemstone (north arcade), Glass Gemstone.',
            ],
          },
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
          'Defeat Behemoth King (if patrolling the boulevard) and confront Cerberus (Lv. 45, 103,400 HP ×2 phases) at the Citadel gate alongside Cor (Tri-Headed Triumph!). IMMEDIATELY pick up the glowing Trihead Heart accessory on the ground after victory before advancing!',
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
          'CHECK OPTIONS → DIFFICULTY = NORMAL BEFORE ENTERING! Clear the 3 Black Flans beforehand (step 1 of Ulric’s Kukris spawn!), then defeat Ifrit (Lv. 46, 99,500 HP) on Normal difficulty to unlock the missable Chosen King achievement/trophy.',
        tactics: [
          'Weakness: Ice. Nullifies: Fire.',
          'Wear Thermal Suit or cook Lasagna al Forno to ignore Hellfire, spam Blizzaga / Ice-enhanced fast blades, and point-warp to the upper balconies whenever the courtyard ignites.',
        ],
        checkIds: ['ach-xv-03'],
        linkedBestiaryId: 'enemy-ifrit',
      },
      {
        id: 'ch14-05',
        title: '3 Rulers of Yore & Chapter 14 Exclusive: Ulric’s Kukris (Lv. 85 Psychomancer)',
        region: 'Insomnia',
        kind: 'missable',
        missable: true,
        details:
          'Inside the Citadel, defeat the 3 Rulers of Yore — The Fierce (Lv. 48, 154,350 HP — forced Gladio Parry), The Rogue (Lv. 50, 126,700 HP — forced Prompto), and The Mystic (Lv. 53, 147,500 HP — forced Ignis + Noctis phase 2). EXCLUSIVE GEAR WINDOW: Right after defeating The Fierce, trigger the exact Royal/Windows spawn sequence below for the Lv. 85 Psychomancer to claim Ulric’s Kukris (234 ATK, 13 Crit, +282 HP, +24 MP, +48 MAG)!',
        tactics: [
          'Wear Ribbons against Psychomancer’s Petrify beam and cleave with Light Greatswords (Dominator/Durandal).',
          'Note: On Royal/Windows Edition v1.24+, some players also find Ulric’s Kukris directly on the ground or cleanly on a spare Chapter 14 Select branch.',
        ],
        routeNotes: [
          {
            heading: 'Ulric’s Kukris — Exact Royal / Windows Edition Lv. 85 Psychomancer Spawn Sequence',
            steps: [
              '1. Defeat the 3 Black Flans before Ifrit, defeat Ifrit, enter the Citadel, and defeat The Fierce.',
              '2. Walk to the Citadel elevator until the objective updates to "board the elevator" — DO NOT BOARD! Turn around and exit back outside.',
              '3. Defeat the 2 Red Giants outside the Citadel → go NE past the yellow car, turn south, and defeat Arachne.',
              '4. Enter the nearby subway (open panel gate), take the west turn, defeat Eternal Troopers + Salpinx, then return to street level.',
              '5. Go east (defeat Yojimbo), continue north (defeat 2× Nagarini), then return to the main thoroughfare in front of the eastern station where Lv. 85 Psychomancer spawns! (If absent, interact with the red vending machine in the F-shaped alcove south of the spawn road to trigger it.)',
            ],
          },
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
          'Grab Chronicles #8 (The Hero of Saxham — also unlocks Longwythe’s Peak recipe!) inside the wooden shack west of Three Valleys parking, and visit Talcott in Present Insomnia for A Gift from Cid (replica Regalia Type-D)!',
          'Only branch into Chapter Select on a spare slot AFTER clearing Hunts and Menace, if you need the alternate Chapter 8 Noodles boss or a missed Ch. 2/10–14 entry.',
        ],
      },
      {
        id: 'ch15-02',
        title: 'All 4 Ezma Prerequisite Dungeons, All 13 Royal Arms & Armiger Unleashed!',
        region: 'Global',
        kind: 'postgame',
        details:
          'Clear all 4 optional dungeons required for Ezma’s Sealbreaker’s Key — Balouve Mines (Bow of the Clever), Daurell Caverns, Crestholm Channels (4 switches!), and night-only Costlemark Tower (Cube Maze + Sword of the Tall + The Good Chamberlain!) — to earn Faithful Heir. Then inspect the Founder King statue outside Keycatrich Trench for Founder King’s Sigil and activate Armiger Unleashed (The Power Within)!',
        tactics: [
          'Equip Founder King’s Sigil + Armiger Accelerator + Sword of the Father for the strongest combat stance in FFXV.',
          'Keep The Good Chamberlain (regular Costlemark Tower hidden Potion auto-heal) distinct from The Grand Chamberlain (Fociaugh Menace 6F Elixir auto-heal!).',
        ],
        routeNotes: [
          {
            heading: 'Balouve Mines (B1F–B4F) — Bow of the Clever (Royal Arm #3)',
            steps: [
              'B1F (Rainbow Pendant, Silver Ore) → stairs → B3F (Chrome Bit ×2, Megalixir, west catwalk Circlet, fan ladder down) → Friendship Band behind elevator → ride up B2F (scripted knock-off back to B3F).',
              'Follow N tracks (Gold Ore ×2) → W catwalk ladder down → NW to Aramusha (Lv. 52, 175.6k HP — wear Death protection!) → NW fence Oracle Ascension Coin → excavator (25% Champion’s Anklet).',
              'Stairs up both ladders & SW for Emerald Bracelet; then return to the bottom of the lower ladder, SHIMMY THE NE WALL CRACK behind blocks → east for Tomb of the Clever (Bow of the Clever) & Menace door!',
            ],
          },
          {
            heading: 'Daurell Caverns — Menace Scaffold Shortcut Trick',
            steps: [
              'SE tunnel → 2 climbable drops → Moogle Charm on toxic-water island → SW branch (Heliodor Bracelet & Daurell Stills fishing) → SE (Necromancer, Ronin, Assassin’s Daggers N ledge, Oracle Ascension Coin E fork).',
              'Cross unavoidable toxic pool → W scaffold (kick shortcut ladder) → Iron Giant (Lv. 30) + Necromancer (Lv. 41) brawl. CRITICAL MENACE TRICK: Point-warp onto the high SOUTH-WALL SCAFFOLD *during* combat and kick down the shortcut ladder to reach the Menace door! Climb back up for Sapphire Bracelet & Hardedge.',
            ],
          },
          {
            heading: 'Crestholm Channels — All 4 Control Switches & Enhanced Headlights',
            steps: [
              'Switch #1 (Upper Tunnels): Down entrance ladder → SE → climb left stairs → Control Panel #1 on elevated walkway. (Nearby: Red Choker crawlspace, Scraps of Mystery IV in 4-way SE corner, Hero’s Shield, Wyvern Lance, Oracle Coin down daemon grate, and Cindy’s Enhanced Headlights down stairs in the 3rd sewer from left!)',
              'Switch #2 (Past Enhanced Headlights): Continue past the Headlights grate floor → Control Panel #2 in next small room → kick ladder → drop to water: NE fork Moogle Charm, SW fork Target Scope (Lv. 35+).',
              'Switch #3 (Lower Cisterns): Slide past ladder (Gelatins + Yojimbo) → NE slide down to Nagarini → S→up stairs → SW square room (climb E wall ladder → shimmy → pipe → Ereshkigals + Blood Sword) → NE ladder (Black Flan + Auto-Changer) → SW ladder → top ladder → Control Panel #3 on left.',
              'Switch #4 & Jormungand: Return to 4-way fenced hub → 3rd passage from left → drop → NW fork → left (SW) up short stairs → winding hall → room NE (left) for Elixir + Control Panel #4 (rusty door audio cue!). Drop through floor hole → pipe route → OPEN GREEN NE DOOR → slide to Jormungand (Lv. 50, 184.2k HP; Menace door behind arena!).',
            ],
          },
          {
            heading: 'Costlemark Tower (Night Only) — Cube Maze Rules, Sword of the Tall & The Good Chamberlain',
            steps: [
              'Upper Halls Loot: Radiant Lance, Thieves’ Way II, Orichalcum, Dino’s Emerald Stone, Durandal, Oracle Ascension Coin, Platinum Bangle, Moogle Charm, Costlemark Almanac (ground floor back-right room).',
              'Cube Maze Rules: AVOID the red warp tile (returns you to entrance; killed foes stay dead unless you rest). Start by pushing the ONLY active corner (SE) → linear path down → Red Giant + Flans room → portal back. Each wrong path escalates another Red Giant (3rd wrong path adds Nagarini).',
              'Correct Final Path: Inspect every block before pushing; WHEN TWO BLOCKS CAN BE MANIPULATED AT THE JUNCTION, PUSH THE EAST BLOCK (south resets you!). Continue NE → E (×2) → Yojimbo + Galvanades → SE (×2) → N → W → N (×2) → down → N → down → Mega Phoenix → floor device → Jabberwock (Lv. 58, 238.2k HP; equip Stone protection!) → Sword of the Tall!',
              'The Good Chamberlain Bonus: Use the red warp tile back up, then drop off the west wall ledge near the 3rd room (past Thieves’ Way II) → defeat Yojimbo + 2× Galvanades → loot The Good Chamberlain!',
            ],
          },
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
          'Clear Formouth Garrison (loot Drillbreaker, Ω-File M.E. 746-II-3rd in the shack N of entrance/SE wall, & defeat MA-X Dux for Strange Engine + Magitek Core) and finish Cindy’s 5 quests → Into Unknown Frontiers for Regalia Type-F (Regalia Pilot). SAVE BEFORE FLYING (crashing = instant Game Over!). Listen to the Lestallum night window (21:00–05:00) for Stealing the Past, land at Hulldagh Pike north of Ravatogh (grab the Pitioss Ruins Almanac right outside the door!), clear all 9 chambers of night-only Pitioss Ruins for Genji Gloves + Black Hood, and SAVE IMMEDIATELY ON EXIT BEFORE TOUCHING THE CAR!',
        tactics: [
          'Expand the inline Pitioss Ruins 9-Chamber Walkthrough right below so you never leave this page during your platforming run!',
          'After saving outside Pitioss Ruins, use "Return to Rest Point" or tow the Regalia via Hammerhead instead of risking a narrow runway takeoff!',
        ],
        checkIds: ['sq-08', 'sq-20', 'ach-xv-04'],
        linkedBestiaryId: 'enemy-ma-x-dux',
        linkedQuestId: 'sq-20',
        linkedPitioss: true,
      },
      {
        id: 'ch15-04',
        title: 'Randolph’s 5 Legendary Weapons (Zwill Crossblades!) & FFXIV Vortex Farm',
        region: 'Cleigne',
        kind: 'postgame',
        details:
          'Talk to Randolph in Lestallum’s side alley and clear his 5 escalating hunts—Bennu (Iron Duke) → Malbodoom (Dragoon Lance) → Sir Tonberry ×2 (Ziedrich) → Phalaris (Soul Saber) → Lv. 120 Naglfar (Zwill Crossblades!)—and farm Lv. 45 Garuda at Perpetouss Keep for all 4 auto-crit Vortex weapons (Gaze, Pain, Plumes, Abandon of the Vortex).',
        tactics: [
          'Camp at Owlyss Haven on Rock of Ravatogh and farm 20+ Zu Beaks from Feathered Giant of the Firesmoke first to craft Limit-Break Elemancy for Naglfar and Costlemark 34F!',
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
          'Speak to Ezma at Meldacio Hunter HQ for Sealbreaker’s Key and conquer all 8 sealed dungeons in order: Keycatrich (20F) → Greyshire (30F) → Fociaugh (20F — GRAB THE GRAND CHAMBERLAIN on 6F NE-2!) → Daurell (30F) → Balouve (20F — Apocalypse + Death Penalty) → Steyliff (100F — SAVE AT 90F HEPPLECAMP HAVEN & BREAK MICTLANTECIHUATL’S WINGS FOR MISSABLE ROTTEN SPLINTERBONE!) → Crestholm (30F) → Costlemark (60F NO ITEMS — pack Healcast, Grand Chamberlain, Ribbons, & Lasagna al Forno / Scientia-Style Sushi!). Return to Ezma for Hunter’s Medal.',
        tactics: [
          'Expand any Menace pill below to view its exact Haven camp floors, branch turns, and floor-by-floor loot (including Hypno Crown on Costlemark 26F North, Soul of Thamasa on 28F, Aegis Shield on Steyliff 59F, and Diamond Bracelet on Keycatrich 16F West)!',
          'Read all 23 glowing Monoliths across the 8 Menace havens to breeze past 76/94 Datalogs (Pursuit of Knowledge)!',
          'Costlemark Floor 34 (4x Iron Giants): open immediately with Quintcast/Limit-Break Blizzaga (Hypno Crown!) + Armiger Unleashed; on 36F (4x Braindrainer) play defensively with Parries; on 48F (2x Elder Coeurl) never melee while crouching; at 50F Encefain Haven cook Fire immunity (Lasagna al Forno) before 60F Bilröst!',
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
          'Topple the four defining endgame titans: (1) Adamantoise (5,624,400 HP → Adamantite Bangle + Longwythe’s Peak + Tortoise Toppler) via Armiger Unleashed or Ring Death. (2) Omega (Expanded Insomnia Lv. 119, 555,300 HP → Rare Metal + Through the Dimensional Rift) via Armiger Unleashed + Lightning on its antenna (2x damage!). (3) Melusine (night-only O Partner, My Partner → Magitek Suit + Death Penalty + Faded Letter + Love Turned Tragic). (4) MA-X Angelus-0 dropships north of Hammerhead (5% Magitek Suit V2).',
        tactics: [
          'Never cross Omega’s plaza boundary or its HP fully resets! Stay inside and build Armiger with Sword of the Father + Electron.',
          'Finish Sania’s 7th Frog quest and Ch. 15 Ayakashi hunt for easy Ribbons before farming Angelus-0.',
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
