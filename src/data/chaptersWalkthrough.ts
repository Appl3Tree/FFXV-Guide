import type { ChapterWalkthroughEntry, CutoffCheck, RecoveryStatus, StepPickupCheck } from '../types/guide';
export { UMBRA_AND_CHAPTER_SELECT_GUIDE } from './chapterMeta';

function pickup(id: string, label: string, recoveryStatus: RecoveryStatus = 'chapter-select'): StepPickupCheck {
  return {
    id: `pickup-${id}`,
    label,
    recoveryStatus,
    minPlaystyle: recoveryStatus === 'umbra' ? '100%' : undefined,
  };
}

function logs(...ids: string[]): CutoffCheck[] {
  return ids.map((id) => ({ id, recoveryStatus: 'chapter-select' }));
}

const leideArchives = [
  pickup('ch01-leide-almanacs', 'Read the Hammerhead and Longwythe Peak Almanacs', 'umbra'),
];
const galdinArchives = [
  pickup('ch01-galdin-archives', 'Read The Hexatheon, Galdin Quay and Angelgard Almanacs, and Chronicles #4', 'umbra'),
];
const prairieArchives = [
  pickup('ch02-prairie-archives', 'Read the Prairie Outpost Almanac and Chronicles #3 by the vendors', 'umbra'),
];
const keycatrichLoot = [
  pickup('ch02-keycatrich-machinery', 'Pick up Bioblaster outside Keycatrich and Auto Crossbow inside', 'umbra'),
  pickup('ch02-keycatrich-coins', 'Pick up both Keycatrich Oracle Ascension Coins', 'umbra'),
  pickup('ch02-keycatrich-chokers', 'Sweep Keycatrich’s forks for Green Choker, Carbon Bangle, materials and consumables', 'umbra'),
];
const duscaeBuys = [
  pickup('ch03-wiz-cookbook', 'Buy Iron Shelf Recipes, Vol. 2 at the Wiz Post kiosk', 'umbra'),
  pickup('ch03-wiz-cactuar', 'Buy Talcott’s Cactuar Statuette at Wiz Post (500 Gil)', 'umbra'),
  pickup('ch03-duscae-archives', 'Read the Wiz Post, Nebulawood, Alstor, Taelpar and Saxham roadside Datalogs', 'umbra'),
];
const cleigneBuys = [
  pickup('ch03-cookbook-old-lestallum', 'Buy Iron Shelf Recipes, Vol. 1 at Old Lestallum JM Market', 'umbra'),
  pickup('ch03-cookbook-burbost', 'Buy Iron Shelf Recipes, Vol. 3 at Burbost Souvenir Emporium', 'umbra'),
  pickup('ch03-cookbook-ravatogh', 'Buy Iron Shelf Recipes, Vol. 6 at Verinas Mart - Ravatogh', 'umbra'),
  pickup('ch03-lestallum-cactuar', 'Buy Talcott’s Cactuar Model at Veenon’s Trading (1,000 Gil)', 'umbra'),
  pickup('ch03-ravatogh-sweep', 'Read the Cleigne outpost Datalogs and pick up the Ravatogh Magic Flask, Oracle Coin and Glass Gemstone', 'umbra'),
];
const grottoLoot = [
  pickup('ch03-grotto-entrance', 'Collect the Dynamo and read the Greyshire Glacial Grotto Almanac behind the waterfall', 'umbra'),
  pickup('ch03-grotto-loot', 'Sweep the grotto branches for Chokers, Star Pendant, Carbon Bangle, Friendship Band and Oracle Ascension Coin', 'umbra'),
];
const craterLoot = [
  pickup('ch04-dynoaevis', 'Defeat a Dynoaevis in the Disc of Cauthess crater'),
  pickup('ch04-crater-pickups', 'Collect the crater ledge Hi-Elixir, Megalixir and Mega Phoenix'),
];
const fociaughLoot = [
  pickup('ch05-fociaugh-archives', 'Read the Fociaugh Hollow Almanac on the slanted block', 'umbra'),
  pickup('ch05-fociaugh-loot', 'Collect the Magic Flask (west fork), Oracle Ascension Coin and side-path accessories', 'umbra'),
];
const aracheoleLoot = [
  pickup('ch05-gravity-well', 'Pick up the Cid-upgradable Gravity Well in the southwest hangar shack', 'umbra'),
  pickup('ch05-aracheole-file', 'Read Ω-File M.E. 745-X-24th in the northwest hangar shack', 'umbra'),
];
const vaullereyLoot = [
  pickup('ch06-noiseblaster', 'Pick up the Cid-upgradable Noiseblaster and the Hydraulic Cylinder north of the fort', 'umbra'),
  pickup('ch06-vaullerey-file', 'Read Ω-File M.E. 745-XI-25th in the west shack', 'umbra'),
];
const malmalamLoot = [
  pickup('ch06-malmalam-archives', 'Read the Malmalam Almanac at the witch’s shop and Chronicles #7 at Telghey Haven', 'umbra'),
  pickup('ch06-malmalam-loot', 'Sweep Malmalam for the Oracle Ascension Coin, Delta Daggers and Moon Pendant', 'umbra'),
];
const caemLoot = [
  pickup('ch06-caem-cookbook', 'Buy Iron Shelf Recipes, Vol. 4 at Cape Caem JM Market', 'umbra'),
  pickup('ch06-caem-archives', 'Read the Cape Caem Almanac behind the lighthouse house', 'umbra'),
];
const meldacioLoot = [
  pickup('ch07-meldacio-cookbook', 'Buy Iron Shelf Recipes, Vol. 7 at Parvinath General Store', 'umbra'),
];
const myrlwoodLoot = [
  pickup('ch07-myrlwood-sweep', 'Pick up the Megaphone, Ruby Stone, Oracle Ascension Coin and Burrower lure in the Myrlwood', 'umbra'),
];
const steyliffLoot = [
  pickup('ch07-steyliff-archives', 'Read Chronicles #6 outside Steyliff and the Almanac in the entrance hall', 'umbra'),
  pickup('ch07-steyliff-loot', 'Sweep Steyliff for the Magic Flask, Oracle Ascension Coin, Sapphire Bracelet and Knight’s Anklet', 'umbra'),
  pickup('ch07-splinterbone', 'Break Quetzalcoatl’s wings for Scarlet Splinterbone (also drops from the postgame hunt target)', 'umbra'),
];
const formouthLoot = [
  pickup('ch08-stronghold-sweep', 'Collect Drillbreaker, Strange Engine and both Formouth and Perpetouss Ω-Files', 'umbra'),
];
const noodleCheck = pickup('ch08-noodle-boss', 'Choose Meat or Shrimp in A Need for Noodles and log its unique enemy');
const altissiaDeparture = [
  pickup('ch08-cor-flask', 'Speak to Cor a second time after the dock farewell for his Magic Flask'),
  pickup('ch08-nadir', 'Read Cosmogony: Nadir at the foot of Cape Caem’s dock stairs', 'umbra'),
];
const altissiaMarket = [
  pickup('ch09-cookbook-gobunant', 'Buy Iron Shelf Recipes, Vol. 5 from Old Gobunant’s Boat', 'umbra'),
  pickup('ch09-cookbook-tart', 'Buy Iron Shelf Recipes, Vol. 9 at Altissia JM Market', 'umbra'),
  pickup('ch09-altissia-cactuar', 'Buy Talcott’s Cactuar Sculpture at Altissia JM Market (3,000 Gil)', 'umbra'),
];
const altissiaArchives = [
  pickup('ch09-accordo-archives', 'Read The Crystal at Maagho, Altissia at Touellia, and Altar of the Tidemother behind The Leville', 'umbra'),
];
const cartanicaTrain = [
  pickup('ch10-train-hi-elixir', 'Collect the Hi-Elixir between the private-cabin cars'),
  pickup('ch10-train-remedy', 'Collect the Remedy beside the dining-car radio'),
  pickup('ch10-train-medal', 'Collect the Gralean Medal of Distinction'),
];
const cartanicaStation = [
  pickup('ch10-platform-loot', 'Sweep the Cartanica platform for Mega Phoenix, Ether and Beautiful Bottle'),
  pickup('ch10-stair-loot', 'Sweep stairs and lift for Rare Coin, Broken Harmonica, Mythril Shaft and Chrome Bit'),
];
const fodinaLoot = [
  pickup('ch10-falxfang', 'Defeat Falxfang in daylight'),
  pickup('ch10-gurangatch', 'Defeat Gurangatch in the flooded basin at night'),
  pickup('ch10-rough-scales', 'Collect Rough Scales by the northwest bulldozer or from Gurangatch'),
  pickup('ch10-earth-gemstone', 'Pick up Earth Gemstone behind the oil derrick for Valiant II'),
  pickup('ch10-fodina-accessories', 'Pick up Titanium Bangle uphill, Star Pendant in the basin, and Ruby Bracelet at the northeast fork'),
  pickup('ch10-fodina-loot', 'Sweep Fodina’s basin and generator paths for Megalixir, Mega Phoenix, Splendid Building Stone, Strong Bone and healing items'),
];
const tenebraeLogs = logs('log-03', 'log-04', 'log-05');
const tenebraeLoot = [
  pickup('ch12-sky-gemstone', 'Pick up Sky Gemstone north of Maria for Circular Saw Plus'),
  pickup('ch12-earth-gemstone', 'Pick up Earth Gemstone northwest of the dropship ramp'),
  pickup('ch12-platform-loot', 'Sweep the Tenebrae platform for Magitek Booster, Flesh Fortifier, Muscle Stimulant, Reflex Enhancer and Mega Phoenix'),
];
const riftLoot = [
  pickup('ch12-rift-vestibules', 'Pick up Mega-Potion at the southwest entrance and Elixir in the second northeast vestibule'),
  pickup('ch12-rift-cargo', 'Collect Chrome Bit past the sleeper plus Mega Phoenix, Debased Banknote, Hi-Elixir and Rusted Bit in the cargo car'),
  pickup('ch12-rift-regalia-car', 'Collect Electrolytic Condenser and Gralean Medal in the final Regalia car'),
];
const hangarLog = logs('log-06');
const hangarLoot = [
  pickup('ch13-gralea-coin', 'Collect the Oracle Ascension Coin east behind the Regalia on the entry tracks'),
  pickup('ch13-gralea-streets', 'Sweep the boxcar and streets for Mythril Shaft, Rare Coin, Laser Sensor, Debased Coins and restoratives'),
  pickup('ch13-old-book-1', 'Pick up Old Book #1 — unique Chapter 13 junk pickup in the northeast Warehouse Part 1 storeroom'),
  pickup('ch13-early-cid-parts', 'Collect Magitek Core (east warehouse room), Magnetron (northwest cell) and Dynamo (upper Hangar ramp)'),
  pickup('ch13-early-warehouse-loot', 'Collect the early Warehouse Mythril Shafts, Megalixir, Shattered Timepiece and Debased Banknote'),
  pickup('ch13-tempered-shield', 'Pick up Tempered Shield in the upper Hangar before dropping down'),
  pickup('ch13-haywire-axeman', 'Defeat a Haywire Axeman in the upper Hangar'),
];
const lowerKeepLogs = logs('log-07', 'log-08', 'log-09', 'log-10', 'log-11', 'log-12', 'log-13', 'log-14', 'log-15', 'log-16', 'log-17');
const lowerKeepLoot = [
  pickup('ch13-warehouse-accessories', 'Collect Chobham Armor in the Lv. 4 rest-room side room and Safety Bit in the dark warehouse'),
  pickup('ch13-warehouse-consumables', 'Collect Megalixir and Magitek Booster at the Warehouse Part 2 poison gas panels, plus Megalixir and Rare Coin in dark Warehouse Part 3'),
  pickup('ch13-grid-cylinder', 'Pick up the Hydraulic Cylinder from room 7 of the nine-room grid'),
  pickup('ch13-grid-loot', 'Sweep the grid for Broken Harmonica, Hi-Elixir, Muscle Stimulant, Mega-Potion and Gralean Medal before opening room 9'),
];
const commandCenterLogs = logs('log-18', 'log-19', 'log-20', 'log-21', 'log-22');
const commandCenterLoot = [
  pickup('ch13-old-book-2', 'Pick up Old Book #2 from the east jail cell north of the blue hologram'),
  pickup('ch13-command-center-loot', 'Collect Mega Phoenix in the Level 5 side chamber and Bulletproof Suit in the war room'),
];
const hammerheadLogs = logs('log-23', 'log-24');
const hammerheadLoot = [
  pickup('ch14-old-book-3', 'Pick up Old Book #3 — unique Chapter 14 junk pickup on the Hammerhead garage patio table'),
  pickup('ch14-hammerhead-coin', 'Pick up the Oracle Ascension Coin on the Hammerhead shed roof'),
  pickup('ch14-hammerhead-loot', 'Pick up Red Choker on the diner stool and Shattered Timepiece in the east debris'),
];
const insomniaLoot = [
  pickup('ch14-base-camp-loot', 'Collect Flamebreath Cannon and the Old Book upstairs at Kingsglaive Base Camp', 'umbra'),
  pickup('ch14-insomnia-loot', 'Sweep Insomnia’s bases and avenues for Magnetron, Magitek Suit and the other listed gear and Cid parts', 'umbra'),
];
const cartanicaQuestStart = pickup('ch10-accept-quests', 'Accept Chocobaby Roundup and Caestino on Camera on the Cartanica platform');
const summitCoins = pickup('ch09-summit-coins', 'Receive all four Oracle Ascension Coins from The Summit');
const baseCampQuests = [
  pickup('ch14-glaive-out-of-time', 'Turn in A Glaive Out of Time before the Citadel Gate fight'),
  pickup('ch14-crown-city-photos', 'Turn in Crown City Without a King before the Citadel Gate fight'),
  pickup('ch14-relics-empire', 'Turn in Relics of the Empire before the Citadel Gate fight'),
];
const triheadHeart = pickup('ch14-trihead-heart', 'Pick up Trihead Heart from the Citadel Gate courtyard after victory');
const blackFlans = pickup('ch14-black-flans', 'Defeat the three Black Flans before starting the Citadel Courtyard fight (Ulric’s Kukris route)');
const courtyardDifficulty = pickup('ch14-normal-difficulty', 'Set difficulty to Normal before entering the Citadel Courtyard (Chosen King)');
const ulricsKukris = pickup('ch14-ulrics-kukris', 'Spawn the Lv. 85 Psychomancer and claim Ulric’s Kukris before entering the throne room');
const cactuarEffigy = pickup('ch15-formouth-effigy', 'Take Talcott’s Cactuar Effigy behind the white northwest building at Formouth Garrison', 'umbra');
const pitiossAlmanac = pickup('ch15-pitioss-almanac', 'Read the Pitioss Ruins Almanac outside the entrance', 'umbra');
const rottenSplinterbone = pickup('ch15-rotten-splinterbone', 'Break Mictlantecihuatl’s wings and confirm Rotten Splinterbone before leaving Steyliff 100F');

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
            heading: 'Chapter 1 Leide Datalog, Starter Weapons, Expericast & Early Coins',
            steps: [
              'Three Valleys early weapons: Blade of Brennaere (western valley by the ribcage — Fire Greatsword for Bloodhorn!) and Avengers (far NW of northern valley past Bloodhorn’s clearing).',
              'Early AP & Expericast setup: Buy Memories of FFIV / FFVIII at Hammerhead if desired (skip expensive gear), stock Potions, and save early Debased Coins / Banknotes + Rare Coins for Expericast flasks — cash in huge stockpiled EXP later at Altissia’s 3.0× Royal Suite (or Galdin Quay’s 2.0× suite early!).',
              'Early Oracle Ascension Coins: Hammerhead (AC unit SW of Mini-Mart + shed roof behind Mini-Mart via propane tank), Longwythe (behind barbed-wire fence tanks by Crow’s Nest), Galdin Quay (back-left deck table inside Mother of Pearl).',
              'Almanac — Hammerhead (barrels beside weapon vendor), Longwythe Peak (abandoned building NE of rest area), Prairie Outpost & Chronicles #3 (cart S of item vendor / boxes by weapon vendor).',
            ],
          },
        ],
        recoveryStatus: 'permanent',
        pickupChecks: leideArchives,
        checkIds: ['hunt-01', 'ach-xv-16'],
        linkedShopIds: ['shop-01'],
        linkedQuestId: 'sq-01',
      },
      {
        id: 'ch01-02',
        title: 'Hunter Becomes the Hunted — Magic Flask #2 & Sabertusk Pack (Alphatusk Note)',
        region: 'Leide',
        kind: 'story',
        details:
          'Inspect the shack north of Hammerhead, read the note inside, and defeat both Sabertusk waves to collect your 2nd Magic Flask. Note: the larger pack leader “Alphatusk” shares standard Sabertusk stats and is NOT the unique Chapter 1 missable Bestiary boss—Bloodhorn (The Mutant Marauder, next step) is!',
        tactics: [
          'Watch for Parry prompts (a missed Parry lets a Sabertusk pounce onto Noctis). Standard Sabertusks are weak to Daggers, Firearms, and Ice.',
        ],
        linkedBestiaryId: 'enemy-alphatusk',
      },
      {
        id: 'ch01-03',
        title: 'The Mutant Marauder — Unique Ch. 1 Boss: Bloodhorn (Missable Bestiary Entry!)',
        region: 'Leide',
        kind: 'boss',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Grab Blade of Brennaere (west valley ribcage) first if desired, then confront Bloodhorn (Lv. 2, 9,100 HP) in the northern Three Valleys clearing—this is Chapter 1’s UNIQUE missable Bestiary boss! Unlike normal wildlife, Bloodhorn reduces Max HP like a Daemon and takes +150% (2.5x) Fire damage.',
        tactics: [
          'Weaknesses: Fire (+150% / 2.5x!), Polearms, Shields. Resists: Ice (Halved).',
          'Open with Fire Elemancy or Blade of Brennaere, warp-strike its horn to weaken its Strength, and parry headbutt charges for Link-Strikes. Grab Avengers in the far NW corner past the clearing afterward!',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-bloodhorn',
            weakness: 'Fire (+150% / 2.5x!), Polearms, Shields',
            resist: 'Ice (Halved)',
            keyDrop: 'Red Tusk (100% key item) · Hardened Hoof',
            breakTrigger: 'Break horn to slash Bloodhorn’s Strength',
            danger: 'Charge & head sweep — reduces Max HP!',
          },
        ],
        linkedBestiaryId: 'enemy-bloodhorn',
      },
      {
        id: 'ch01-04',
        title: 'Longwythe Motel Filter (Playful Pop) & Galdin Quay',
        region: 'Leide',
        kind: 'missable',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'At Longwythe Rest Area, play one round of Justice Monsters Five (10 Gil) for High Five for Justice!, and during Prompto’s motel rooftop conversation choose: "Make Small Talk" → "Urge Him" → "Act Unsurprised" to unlock his Playful Pop camera filter. Continue to Galdin Quay, meet Dino, and rest to trigger the Chapter 1 finale.',
        tactics: [
          'Catch a Cygillan Grouper on the pier for Kitty Catering (the Galdin cat quest — prerequisite for Cape Caem’s A Feline Feast → Sky Gemstone for Circular Saw Plus!).',
          'Remember: Playful Pop is a motel rooftop scene (also triggerable at Taelpar or Old Lestallum on non-rainy nights), NOT a Photography-level filter (Lv. 2 Roadtrip, Lv. 3 Memory, Lv. 4 Selfies, Lv. 5 Dawn, Lv. 6 Danger photos, Lv. 7 Bloom, Lv. 8 Busy, Lv. 9 Journey, Lv. 10 Self-portraits).',
        ],
        routeNotes: [
          {
            heading: 'Galdin Quay & Vannath Coast — Pickups, Datalogs & Shop Sweep',
            steps: [
              'Datalogs (4 Non-Missable): Cosmogony (The Hexatheon — dock stairs table), Almanac Galdin Quay (by Aldare’s), Almanac Angelgard (end of ferry dock), Chronicles #4 (parking-lot bench).',
              'Galdin Pickups & Vendors: Oracle Ascension Coin (back-left table inside Mother of Pearl), Amulet (resort pickup), Javelin from Culless Munitions (secondary Polearm for Ignis!), and Dino’s Garnet Bracelet (+ OAC conversion of Ardyn’s Intricate Coin).',
              'Before Resting: Answer Dino "yes" twice to advance — note Ill Tidings yields a Hi-Elixir (first right branch) & Drain Lance (mandatory end fight).',
            ],
          },
        ],
        pickupChecks: galdinArchives,
        afterGate: {
          title: 'Before Resting at Galdin Quay (End of Chapter 1)',
          recoveryStatus: 'chapter-select',
          note: 'Engine Blade & yellow-"+" weapons are permanent if sold; Bloodhorn (unique Ch. 1 boss) and Playful Pop require Chapter Select (which resets Hunts/Quests).',
          checks: [
            {
              id: 'ch01-01',
              label: 'Kept Engine Blade & all yellow-"+" Cid weapons',
              recoveryStatus: 'permanent',
            },
            {
              id: 'ch01-03',
              label: 'Defeated Bloodhorn (unique Ch. 1 Bestiary boss)',
              recoveryStatus: 'chapter-select',
            },
            {
              id: 'ch01-04',
              label: 'Unlocked Playful Pop camera filter at Longwythe',
              recoveryStatus: 'chapter-select',
            },
            ...leideArchives,
            ...galdinArchives,
          ],
        },
        checkIds: ['ach-xv-13', 'fish-19'],
        linkedShopIds: ['shop-09'],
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
        pickupChecks: prairieArchives,
        checkIds: ['arm-01'],
        linkedShopIds: ['shop-09'],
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
          'Arachne Weaknesses: Greatswords, Machinery, Fire, Holy/Light. Resists: Lightning (Halved). Primary drop: Elixir (8%).',
          'Parry its leaping lightning attack (Stop + Shocked) and ignore the Tarantulas—killing Arachne despawns them all. High chance of nightfall outside (Iron Giant Lv. 30 & Death-countering Coeurl): use Return to rest point if underleveled!',
        ],
        routeNotes: [
          {
            heading: 'Keycatrich Trench — Full Step-by-Step Dungeon Route',
            steps: [
              'Outside Door: Loot Bioblaster (LEFT of entrance near 2× MA Veles; equip on Prompto) and Hi-Elixir (RIGHT).',
              'Generator #1: Metal Scrap before door → follow cable right to Generator #1 → Electrolytic Condenser → right→left fork for Carbon Bangle → dead-end right Rusted Bit → Ice deposit hallway for Oracle Ascension Coin #1.',
              'Rockfall & Crawlspaces: Green Choker (Goblin ambush) → tunnel Ether (triggers ~360-dmg scripted rockfall!) → Lightning deposit + Electrolytic Condenser → left dead-end Rusted Bit → closed door Goblins (Debased Coin) → opposite grate crawl right (lights out → Goblins → Oracle Ascension Coin #2).',
              'Generator #2 & Auto Crossbow: Shimmy past gap (Elixir) → green doors to start Generator #2 → Laser Sensor → Elixir → shower dead-end (returning spawns Tarantulas!) → side room for Auto Crossbow → left fork Hi-Elixir.',
              'Boss & Tomb: Defeat Arachne (Lv. 12, 18,500 HP) → loot Debased Coin left of entrance → hole left of entry → left at 4-way for Tomb of the Conqueror (Axe of the Conqueror). Watch out for Iron Giant / Coeurl if exiting at night!',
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
        bossQuickCards: [
          {
            enemyId: 'enemy-arachne',
            weakness: 'Greatswords, Machinery, Fire, Holy',
            resist: 'Lightning (Halved)',
            keyDrop: 'Elixir (8%) · Bioblaster (left outside) & Auto Crossbow inside',
            breakTrigger: 'Ignore Tarantulas (despawn on kill); Parry leap!',
            danger: 'Lightning leap (Stop + Shocked) · Night Iron Giant/Coeurl outside!',
          },
        ],
        pickupChecks: keycatrichLoot,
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
        recoveryStatus: 'chapter-select',
        details:
          'HARD BESTIARY CUTOFF BEFORE NORDUSCAEN BLOCKADE: Roam Leide dropship points until BOTH Lv. 6 and Lv. 18 Magitek Bannerman variants are logged in your Bestiary. Starting in Chapter 3, dropships almost exclusively spawn Lv. 44 Bannermen (one unconfirmed Ch. 8 report exists, so treat Ch. 2 as the only guaranteed window).',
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
          'Weaknesses: Shields, Machinery. Nullifies: Holy. (Ignore slow Magitek Axemen; clear Imperial Snipers on the elevated platforms first!)',
          'Break the missile launchers to permanently disable rocket salvos; strike the glowing core while it charges (Lightning + Shocked beam) to interrupt and knock it Vulnerable.',
        ],
        beforeGate: {
          title: 'Before Assaulting Norduscaen Blockade (End of Chapter 2)',
          recoveryStatus: 'chapter-select',
          note: 'Dropships stop reliably spawning Lv. 6 and Lv. 18 Magitek Bannermen the moment Chapter 3 begins.',
          checks: [
            {
              id: 'ch02-03',
              label: 'Logged BOTH Magitek Bannerman Lv. 6 & Lv. 18 in Leide',
              recoveryStatus: 'chapter-select',
            },
            ...prairieArchives,
            ...keycatrichLoot,
          ],
        },
        bossQuickCards: [
          {
            enemyId: 'enemy-max-cuirass',
            weakness: 'Shields, Machinery',
            resist: 'Holy (Null)',
            keyDrop: '100% Circular Saw (KEEP for Cid — upgrade w/ Sky Gemstone!)',
            breakTrigger: 'Interrupt core charge for Vulnerable; break launchers to stop rockets',
            danger: 'Charging Lightning laser (Shocked) + sniper platforms',
          },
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
    cutoffWarning: 'HARD CUTOFF BEFORE FOLLOWING THE CHANCELLOR: Complete Pilgrimage & Photo Op: Disc before ending Chapter 3! (A Flower for Iris stays available through Ch. 15 via Umbra.)',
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
          'At Wiz Chocobo Post Kiosk grab Iron Shelf Recipes, Vol. 2 (800 Gil) and the Cactuar Statuette (500 Gil — Talcott’s quest!), and check Daurell Spring’s Dory of the Deep for Hell Blaster (3,000) & Acubens (4,500).',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-deadeye',
            weakness: 'Greatswords, Shields, Fire',
            resist: 'Ice (Halved)',
            keyDrop: 'Break head → Behemoth Horn',
            breakTrigger: 'Ignite red oil drums with Fire for instant Vulnerable!',
            danger: 'Blindside leap & roar',
          },
        ],
        routeNotes: [
          {
            heading: 'Duscae & Cleigne Open-World Datalog Sweep (Cosmogony, Almanac & Chronicles)',
            steps: [
              'Wiz Chocobo Post: Cosmogony (The Oracle) on bench + Almanac on NW corner barrels + Nebulawood Almanac on early side path.',
              'Duscae Roadstops: Disc at Cauthess Almanac (pipes SE of Rydielle Ley parking) · Taelpar Cosmogony (The Divine Host of Messengers) on table & Taelpar Crag Almanac (green crates by parking) · Saxham Almanac (barrel N farm entrance) & Chronicles #1 (S grain silo table).',
              'Lestallum & Old Lestallum: Cosmogony (The Covenant — Leville entrance table), Lestallum Almanac (S edge table), Chronicles #2 (red-cloth table across from noodle wagon), Oracle Ascension Coin (main-town alley boxes heading toward the power plant); Old Lestallum Almanac (barrel outside motel), Chronicles #5 (bench W of Crow’s Nest), and 2 OACs (bridge shore / behind Culless van + SE gas pumps).',
              'Northern Cleigne: Meldacio HQ Cosmogony (The Revelation — west table east of green "hanna" sign) & Almanac (metal walkway E entrance) · Rock of Ravatogh Almanac (porch behind Verinas Mart trailer) · Malmalam Almanac (witch’s shop S of entrance) & Chronicles #7 (Telghey Haven).',
            ],
          },
        ],
        pickupChecks: duscaeBuys,
        checkIds: ['hunt-04', 'ach-xv-17'],
        linkedShopIds: ['shop-01', 'shop-10'],
        linkedBestiaryId: 'enemy-deadeye',
        linkedQuestId: 'sq-09',
      },
      {
        id: 'ch03-02',
        title: 'HARD CUTOFF: Pilgrimage & Photo Op: Disc (Optional: A Flower for Iris)',
        region: 'Duscae',
        kind: 'cutoff',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'COMPLETE BEFORE ENDING CHAPTER 3 (before agreeing to follow the Chancellor in The Way of Gods and Kings): (1) Talk to the man west/northwest of Wiz Chocobo Post to accept and finish Pilgrimage at the Disc overlook. (2) Drive past Rydielle Ley / Alstor Slough in DAYTIME to trigger and complete Photo Op: Disc. Note: Gladio’s Lambath Haven Tour A Flower for Iris is NOT a Chapter 3 cutoff—it stays available Ch. 3–15 via Umbra (only paused during Ch. 6–7 when Iris/Gladio are absent; hand the flower to Iris at Cape Caem for a Moogle Charm!).',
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
        recoveryStatus: 'umbra',
        details:
          'Arrive in Lestallum with Iris, unlock Mother & Child Rice Bowl (+50% Drop Rate) by watching the diner outside the market plaza, climb Rock of Ravatogh for Glass Gemstone (Engine Blade III) + Mace of the Fierce, and take Old Lestallum’s The Last Spiracorns hunt to break a Duplicorn’s horn for Sturdy Helixhorn → Ultima Blade (364 ATK)!',
        tactics: [
          'Save directly in front of the Spiracorn/Duplicorn pack after eating Mother & Child Rice Bowl.',
          'Warp-strike the Duplicorns’ horns with Hardedge or Mace of the Fierce and reload if Sturdy Helixhorn does not drop.',
          'Shop sweep: grab Iron Shelf Recipes Vol. 1 (Old Lestallum, 600), Vol. 3 (Burbost, 1,000 + earliest Dragon’s Beard!), Vol. 6 (Verinas Mart - Ravatogh, 1,000), Cactuar Model (Veenon’s in Lestallum, 1,000), Moon Pendant (Sypert Sundries, 3,000), and Butterfly Edge / Galatea at Rachsia Bridge.',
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
        pickupChecks: cleigneBuys,
        checkIds: ['rec-10', 'hunt-06', 'arm-07'],
        linkedShopIds: ['shop-02', 'shop-03', 'shop-11'],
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
        bossQuickCards: [
          {
            enemyId: 'enemy-mindflayer',
            name: 'Mindflayer ×3',
            weakness: 'Polearms, Daggers, Lightning, Light',
            resist: 'Ice (Halved)',
            keyDrop: 'Curved Fang / Starlight Shard + Swords of the Wanderer (Armiger!)',
            breakTrigger: 'Focus 1 Mindflayer down at a time with Lightning / Polearms',
            danger: 'Tentacle Brain Drain (Confusion + heavy HP drain)',
          },
        ],
        pickupChecks: grottoLoot,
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
          'Confirm Pilgrimage and Photo Op: Disc are marked complete, then meet the Chancellor outside Lestallum’s hotel to begin the expedition toward the Disc of Cauthess.',
        tactics: [
          'Stock up on Hi-Potions and Elixirs at Lestallum Market before driving into Chapter 4.',
        ],
        beforeGate: {
          title: 'Before Following the Chancellor (End of Chapter 3)',
          recoveryStatus: 'chapter-select',
          note: 'Both Pilgrimage and Photo Op: Disc permanently vanish once Chapter 4 starts (recovery requires Chapter Select).',
          checks: [
            {
              id: 'sq-14',
              label: 'Completed Pilgrimage side quest (NW of Wiz Post)',
              recoveryStatus: 'chapter-select',
            },
            {
              id: 'ch03-02',
              label: 'Cleared Photo Op: Disc (daytime Alstor drive)',
              recoveryStatus: 'chapter-select',
            },
            ...duscaeBuys,
            ...cleigneBuys,
            ...grottoLoot,
          ],
        },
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
        recoveryStatus: 'chapter-select',
        details:
          'Follow the Chancellor’s sedan to Coernix Station - Cauthess and stay overnight. The next morning, listen to the missable radio broadcast on the station desk before leaving the outpost, and inspect the recipe book for Hearty Cutlet on Rice.',
        tactics: [
          'Open the Regalia Mobile Shop to buy the newly unlocked Portable MP3 Player (100 Gil) so you can play classic FF soundtracks on foot!',
          'Read the Cosmogony / Almanac plaques around Cauthess Rest Area while parked here.',
        ],
        afterGate: {
          title: 'Before Leaving Coernix Station - Cauthess',
          checks: [
            { id: 'ch04-01', label: 'Listen to the morning radio at Cauthess', recoveryStatus: 'chapter-select' },
            { id: 'rec-22', recoveryStatus: 'umbra', minPlaystyle: '100%' },
          ],
        },
        checkIds: ['rec-22'],
        linkedShopIds: ['shop-01', 'shop-10'],
      },
      {
        id: 'ch04-02',
        title: 'Disc of Cauthess — Dynoaevis, Crater Pickups & Blade of the Mystic (Royal Arm #5)',
        region: 'Duscae',
        kind: 'missable',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Descend into the fiery Disc of Cauthess crater. Defeat at least one missable Dynoaevis (Lv. 18 bird, weak to Daggers/Firearms/Fire) on the descent ledges, and sweep the side outcrops for one-time crater pickups (Hi-Elixir, Megalixir, Mega Phoenix) before entering the Tomb of the Mystic to claim Blade of the Mystic (396 ATK, +150 HP, +30 VIT, +20% Dark Resist).',
        tactics: [
          'You also receive the Beast Whistle in Chapter 4—pair it with Shield of the Just warp-strikes in Leide later for rapid AP farming.',
        ],
        pickupChecks: craterLoot,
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
        beforeGate: {
          title: 'Before Completing the Disc of Cauthess (End of Chapter 4)',
          recoveryStatus: 'chapter-select',
          note: 'The crater closes after Chapter 4 — confirm Dynoaevis and the one-time crater pickups before finishing Titan.',
          checks: [
            { id: 'ch04-01', label: 'Listen to the morning radio at Cauthess', recoveryStatus: 'chapter-select' },
            ...craterLoot,
          ],
        },
        bossQuickCards: [
          {
            enemyId: 'enemy-titan',
            weakness: 'Scripted Parry & Counter',
            resist: 'High standard weapon resistance',
            keyDrop: 'Mark of the Archaean',
            breakTrigger: 'Hold Guard on colossal fist slams → mash Attack to shatter arm',
            danger: 'Sweeping arm slam on missed parry',
          },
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
        recoveryStatus: 'umbra',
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
          'Use Moon Pendant for Toad, Earth Pendant for Petrify, or Ribbon for both. Keep Maiden’s Kiss and Gold Needle handy if you lack the accessories.',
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
        bossQuickCards: [
          {
            enemyId: 'enemy-naga',
            weakness: 'Greatswords, Daggers, Ice, Light',
            resist: 'Fire (Halved)',
            keyDrop: 'Venom Fang / Remedy + Mark of the Fulgarian',
            breakTrigger: 'Flank Blindside Link-Strikes + Ice Enhancement',
            danger: 'Toad and Petrify breath — Moon Pendant blocks Toad, Earth Pendant blocks Petrify, and Ribbon blocks both.',
          },
        ],
        pickupChecks: fociaughLoot,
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
        bossQuickCards: [
          {
            enemyId: 'enemy-max-maniple',
            weakness: 'Greatswords, Machinery, Lightning',
            resist: 'Light (Null)',
            keyDrop: 'Warped Wings (Regalia Type-F #1) + Gravity Well in SW shack',
            breakTrigger: 'Break legs → triggers scripted Ramuh Astral Summon',
            danger: 'Courtyard missile & trooper swarm',
          },
        ],
        pickupChecks: aracheoleLoot,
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
        beforeGate: {
          title: 'Before Returning to Lestallum (Chapter 5 → 6)',
          checks: [...fociaughLoot, ...aracheoleLoot],
        },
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
        recoveryStatus: 'chapter-select',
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
        bossQuickCards: [
          {
            enemyId: 'enemy-aranea',
            weakness: 'Neutral (Aerial Parry counter)',
            resist: 'Light (Null)',
            keyDrop: 'Unstable Stabilizer (Regalia Type-F #2) + Noiseblaster on base',
            breakTrigger: 'Warp-Strike her midair Highwind for an Aerial Parry clash!',
            danger: 'Highwind plunging dive',
          },
        ],
        pickupChecks: vaullereyLoot,
        linkedBestiaryId: 'enemy-aranea',
      },
      {
        id: 'ch06-03',
        title: 'Optional Detour: Malmalam Thicket (Scepter of the Pious — Royal Arm #8)',
        region: 'Cleigne',
        kind: 'side',
        recoveryStatus: 'umbra',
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
        pickupChecks: malmalamLoot,
        checkIds: ['arm-08'],
        linkedShopIds: ['shop-11', 'shop-01'],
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
          'Buy Iron Shelf Recipes, Vol. 4 (1,000 Gil) at Cape Caem JM Market right away (and Fine Cleigne Wheat / Cleigne Darkshell for future Lasagna al Forno).',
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
        pickupChecks: caemLoot,
        afterGate: {
          title: 'Before Completing the Cape Caem Lighthouse Scenes (End of Ch. 6)',
          recoveryStatus: 'chapter-select',
          note: 'Iris departs as a playable guest once you finish Cape Caem; Cape Caem’s carrot farm and shops stay accessible via Umbra.',
          checks: [
            {
              id: 'ch06-01',
              label: 'Finished any desired Iris camp scenes & Photo Ops',
              recoveryStatus: 'chapter-select',
            },
            ...vaullereyLoot,
            ...malmalamLoot,
            ...caemLoot,
          ],
        },
        linkedShopIds: ['shop-12'],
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
        recoveryStatus: 'chapter-select',
        details:
          'With Gladiolus temporarily gone, Aranea joins at Vesperpool. IMMEDIATELY trigger and shoot Photo Op: Lakefront at the Vesperpool parking area (and camp once with Aranea if desired) BEFORE completing Steyliff Grove—Photo Op: Lakefront vanishes the moment Aranea departs!',
        tactics: [
          'Stock up on Death Spin (12,000), Nereid (9,600), and Dragon’s Beard line (500) at Bert’s Bobbers ’n’ Stuff on the Vesperpool shore, and buy Durandal (10,000), Orichalcum (8,000), and Iron Shelf Recipes, Vol. 7 (2,000) at Meldacio Hunter HQ!',
          'Liege of the Lake (Capitis Haven Tour, Ch. 8+ with all 4 bros): East Bank morning (big double-blue circle NE at Fishing Lv. 10) using Tranquility + Llymlaen (or Dragon Drain) + Dragon’s Beard + Stinker: Great Malboro / Gold Gigantuar + Kupoberry Cheesecake — NEVER reel during the Tension icon or direction turns!',
        ],
        pickupChecks: meldacioLoot,
        linkedShopIds: ['shop-04', 'shop-08'],
      },
      {
        id: 'ch07-02',
        title: 'Optional Detour: The Myrlwood (Star of the Rogue — Royal Arm #9)',
        region: 'Cleigne',
        kind: 'side',
        recoveryStatus: 'umbra',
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
        pickupChecks: myrlwoodLoot,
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
        beforeGate: {
          title: 'Before Completing Steyliff Grove (End of Aranea Guest Window)',
          recoveryStatus: 'chapter-select',
          note: 'Photo Op: Lakefront disappears as soon as Aranea leaves after Steyliff Grove.',
          checks: [
            {
              id: 'ch07-01',
              label: 'Completed Photo Op: Lakefront at Vesperpool with Aranea',
              recoveryStatus: 'chapter-select',
            },
          ],
        },
        bossQuickCards: [
          {
            enemyId: 'enemy-quetzalcoatl',
            weakness: 'Daggers, Polearms, Ice',
            resist: 'Lightning (Null), Light (Halved)',
            keyDrop: 'Break wings → Scarlet Splinterbone + Mythril Ore',
            breakTrigger: 'Ice Enhancement + Polearm airsteps targeting wings',
            danger: 'Diving thunder shockwave',
          },
        ],
        pickupChecks: steyliffLoot,
        afterGate: {
          title: 'Before Leaving Steyliff Grove (Chapter 7 → 8)',
          checks: [
            { id: 'ch07-01', label: 'Complete Photo Op: Lakefront with Aranea', recoveryStatus: 'chapter-select' },
            ...meldacioLoot,
            ...myrlwoodLoot,
            ...steyliffLoot,
          ],
        },
        linkedShopIds: ['shop-08'],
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
          'Cross the bridge, grab the Silver Bangle behind the fuse box right inside the entrance (plus the Mythril Component key item reward!), suit up in the Thermal Suit (keep it—grants Fire immunity!), reunite with Gladiolus, and clear both waves (Goblins + Garchimaceras) within the 5-minute timer. (Leave and return afterward for Holly’s 8-valve Steam Valve Inspection → Power to the Pylons → Holding Back the Dark! Safe point for Episode Gladiolus!)',
        tactics: [
          'Use Light weapons (Durandal/Orichalcum from Meldacio HQ) or Warp-Strike chains to clear both waves comfortably under 5 minutes.',
        ],
      },
      {
        id: 'ch08-02',
        title: 'Unlock Regalia Type-D & Optional Stronghold Sweep (Formouth / Perpetouss)',
        region: 'Leide',
        kind: 'side',
        recoveryStatus: 'umbra',
        details:
          'Visit Cindy at Hammerhead to accept Into Uncharted Territory and collect 4 off-road tires across Lucis to unlock the monster-truck Regalia Type-D (Chapter 8 unlock in Royal / Windows Edition; pre-Royal Patch 1.12 unlocked it in Ch. 3). Formouth Garrison (NE Leide) also opens from Chapter 8 if you want Drillbreaker, Ω-File M.E. 746-II-3rd and Strange Engine early. Return in Chapter 15 for Talcott’s Cactuar Effigy behind the white building in the northwest corner.',
        tactics: [
          'Clear the 3 cross-country Type-D time trials in Leide, Duscae, and Cleigne anytime from now onward for Speed Daemon!',
          'Also note Ω-File M.E. 755-VI-23rd sits in the NE watchtower outside Perpetouss Keep.',
        ],
        pickupChecks: formouthLoot,
        checkIds: ['ach-xv-24'],
        linkedQuestId: 'sq-08',
      },
      {
        id: 'ch08-03',
        title: 'Lestallum — A Need for Noodles (3 Mutually Exclusive Routes!)',
        region: 'Cleigne',
        kind: 'missable',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Talk to Gladiolus beside the Cup Noodles truck in Lestallum to start A Need for Noodles. Three mutually exclusive routes exist: Meat (Lv. 35 Rogue Behemoth), Shrimp (Lv. 40 Rogue Karlabos), or Egg (Glimmering Zu Egg). Pick Meat OR Shrimp to lock a unique Bestiary record (both require Chapter Select for 209/209 Bestiary), then camp once to cook the quest dish — this permanently upgrades base Cup Noodles (+30 STR/+300 HP) into Cup Noodles (real taste) (+80 STR, +500 HP, +20% EXP)!',
        tactics: [
          'Meat → Rogue Behemoth (Weak: Fire, Greatswords, Shields). Shrimp → Rogue Karlabos (Weak: Ice, Polearms, Daggers).',
        ],
        pickupChecks: [noodleCheck],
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
        recoveryStatus: 'chapter-select',
        details:
          'Descend the Cape Caem Lighthouse elevator to the secret harbor and grab Cosmogony 15:2 "Nadir" at the bottom of the dock stairs. After the farewell cutscene, speak to Cor a SECOND time to collect his Magic Flask before boarding. Umbra cannot replay the farewell; a missed flask requires Chapter Select.',
        tactics: [
          'Before departing Cape Caem, trade a Caem Carrot to Tony for Ulwaat Berries to complete Coctura’s Berried Memories at Galdin Quay’s Mother of Pearl and order Tenebraen Berry Opera (12,000 Gil) for Memory Lane Pastry (+500 Magic)!',
          'Check that the Magic Flask popup appears in your inventory, then speak with Cid to sail to Altissia.',
        ],
        pickupChecks: altissiaDeparture,
        afterGate: {
          title: 'Before Sailing to Altissia (Chapter 8 → 9)',
          recoveryStatus: 'chapter-select',
          note: 'Do the Noodles branch and collect Cor’s flask now. The other listed items can still be collected in past Lucis via Umbra after reaching The Leville.',
          checks: [
            { id: 'sq-15', recoveryStatus: 'chapter-select' },
            { id: 'rec-09', recoveryStatus: 'chapter-select' },
            noodleCheck,
            ...altissiaDeparture,
            ...formouthLoot,
            { id: 'rec-15', recoveryStatus: 'umbra', minPlaystyle: '100%' },
            { id: 'ach-xv-24', recoveryStatus: 'umbra', minPlaystyle: 'platinum' },
          ],
        },
        checkIds: ['rec-15'],
        linkedShopIds: ['shop-09'],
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
    summary: 'Unlock Umbra and the Royal Vessel (Bismarck!), ace The Summit (27/27 max = 4 Oracle Coins), and battle Leviathan.',
    cutoffWarning: 'DIPLOMATIC CUTOFF: Score 20+ points (optimal 27/27 via Remain silent ×2) during The Summit with Camelia to win all 4 Oracle Ascension Coins!',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch09-01',
        title: 'Altissia Arrival, The Leville (Umbra Unlock) & Royal Vessel Captaincy',
        region: 'Accordo',
        kind: 'story',
        recoveryStatus: 'umbra',
        details:
          'Explore Altissia by gondola, eat at Maagho (Fine Caviar Canapé for Royal Banquet Canapé + A Lost Painting / Chadarnook hunt!), meet Gentiana at The Leville to permanently unlock Umbra time travel back to Past Lucis, and collect the Royal Vessel keys from Cid to captain the yacht (Maiden Voyage)!',
        tactics: [
          'Shop sweep: grab Iron Shelf Recipes Vol. 8 (3,000 → Kupoberry Cheesecake) & Vol. 9 (3,000 → Golden Chocobo Tart) + Cactuar Sculpture (3,000 — Talcott!) at Altissia JM Market, and Vol. 5 (1,200) at Old Gobunant’s Boat!',
          'Sail out from Altissia docks right away for A Second Sea God (swirling seabirds → Bismarck → Narwhal Watching achievement!) and catch the 4 Royal Vessel ocean fish (Styrial Bluefin Tuna → Scientia-Style Sushi!).',
          'Cash in huge banked EXP at The Leville’s Royal Suite (30,000 Gil = 3.0x EXP multiplier!).',
        ],
        pickupChecks: altissiaMarket,
        checkIds: ['sq-12', 'ach-xv-21', 'ach-xv-22', 'rec-12'],
        linkedShopIds: ['shop-05', 'shop-06', 'shop-07'],
        linkedQuestId: 'sq-12',
      },
      {
        id: 'ch09-02',
        title: 'Totomostro Arena, Alessio Coin Exchange & Accordo Datalogs',
        region: 'Accordo',
        kind: 'side',
        recoveryStatus: 'umbra',
        details:
          'Visit Totomostro Arena (save before betting!) to win 85,000 medals for Llymlaen (best fishing reel) and 45,000 medals for Big Master Typhon (Pink Jade Gar lure). Trade 40 Oracle Ascension Coins at Alessio for an early Ribbon, buy the Cactuar Sculpture (3,000 Gil at Altissia JM Market for Talcott), and sweep all 3 Accordo Datalogs!',
        tactics: [
          'Accordo Datalogs: Cosmogony (The Crystal) on Maagho’s bar counter · Almanac (Altissia) on a table at Touellia · Almanac (Altar of the Tidemother) on the bench behind The Leville’s west edge.',
          'Talcott’s four figures: Wiz Post Statuette (500 Gil), Veenon’s Trading Model (1,000), Altissia JM Market Sculpture (3,000), and the free Effigy behind the northwest building in Formouth Garrison in Chapter 15.',
        ],
        pickupChecks: altissiaArchives,
        linkedShopIds: ['shop-05', 'shop-06'],
      },
      {
        id: 'ch09-03',
        title: 'CUTOFF: The Summit — 27-Point Max Diplomatic Path with Camelia',
        region: 'Accordo',
        kind: 'cutoff',
        missable: true,
        recoveryStatus: 'chapter-select',
        pickupChecks: [summitCoins],
        details:
          'Negotiate with First Secretary Camelia Claustra. Scoring >19 points (aim for 20+ since 19 straddles the 3- vs. 4-coin threshold!) awards the maximum 4 Oracle Ascension Coins! Exact 27/27 max route: (1) Express gratitude (+3) → (2) Show concern for Accordo (+2) → (3) Tell the truth (+2) → (4) Be truthful (+1) → (5) Show concern for the city → Cut to the chase (+5 combined) → (6) Agree to help evacuate (+4) → (7) Act confident (+3) → (8) Agree amicably (+3) → (9) Remain silent → Remain silent (+4 combined = 27/27; Return the threat → Put up a strong front / Show understanding = +3 combined for 26/27).',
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
        beforeGate: {
          title: 'Before Launching the Leviathan Boss Battle',
          recoveryStatus: 'chapter-select',
          note: 'Confirm you earned all 4 Oracle Ascension Coins during The Summit before starting the fight.',
          checks: [summitCoins],
        },
        bossQuickCards: [
          {
            enemyId: 'enemy-leviathan',
            weakness: 'Awakened Aerial Armiger (Phase 2)',
            resist: '90% Resistance (Phase 1)',
            keyDrop: 'Mark of the Hydraean + Ring of the Lucii',
            breakTrigger: 'P1: Point-warp spires & Parry · P2: Hold Attack for infinite aerial Armiger',
            danger: 'Tidal Wave (Phase 1 — warp high onto stone pillars!)',
          },
        ],
        linkedBestiaryId: 'enemy-leviathan',
      },
      {
        id: 'ch09-05',
        title: 'PRE-CORRIDOR CHECK: Entering the Ch. 10–13 One-Way Corridor',
        region: 'Accordo',
        kind: 'cutoff',
        recoveryStatus: 'chapter-select',
        details:
          'Finishing Chapter 9 launches you onto the Niflheim rail line across Chapters 10, 11, 12, and 13—Umbra CANNOT return to any of these four chapters once you leave them! Keep a manual save before ending Chapter 9 and follow every Ch. 10–13 cutoff checklist closely.',
        tactics: [
          'Make sure you hold plenty of Elixirs, Phoenix Downs, Remedies, and at least one Ribbon or status-proof gear for Chapter 10’s Malboro.',
        ],
        afterGate: {
          title: 'Before Boarding the Niflheim Rail Line (Ch. 9 → Ch. 10–13 One-Way Corridor)',
          recoveryStatus: 'chapter-select',
          note: 'Umbra CANNOT return to Chapters 10, 11, 12, or 13 once cleared. Keep a clean manual save before departing Altissia.',
          checks: [
            summitCoins,
            ...altissiaMarket,
            ...altissiaArchives,
            { id: 'rec-12', recoveryStatus: 'umbra', minPlaystyle: '100%' },
            { id: 'sq-12', recoveryStatus: 'umbra', minPlaystyle: '100%' },
          ],
        },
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
        recoveryStatus: 'chapter-select',
        details:
          'Walk north through every passenger car reading the newspapers (DO NOT rest in the seat next to Prompto before looting!) and grab all 3 missable train pickups: Hi-Elixir (floor by west exit past private cabins), Remedy (west counter north of dining-car radio), and Gralean Medal of Distinction (hatch in SE corner of car north of dining car) — BEFORE resting on Noctis’s seat to arrive at Cartanica.',
        tactics: [
          'Check every cabin and side car slowly before resting. Cartanica platform also hosts Chocobaby Roundup (4 chicks: beside western train, inside sleeper corridor, between southern buildings, and down stairs toward Fodina Caestino — 2,500 EXP + Curiel Greens)!',
        ],
        pickupChecks: cartanicaTrain,
        afterGate: {
          title: 'Before Taking Noctis’s Seat on the Train',
          checks: cartanicaTrain,
        },
      },
      {
        id: 'ch10-02',
        title: 'CUTOFF: Cartanica Platform — 2 Missable Datalogs & 2 Side Quests',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        recoveryStatus: 'chapter-select',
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
        pickupChecks: [...cartanicaStation, cartanicaQuestStart],
        afterGate: {
          title: 'Before Taking Cartanica’s Elevator to Fodina Caestino',
          checks: [...logs('log-01', 'log-02'), ...cartanicaStation, cartanicaQuestStart],
        },
        checkIds: ['log-01', 'log-02'],
        linkedShopIds: ['shop-13'],
        linkedArchiveId: 'log-01',
        linkedQuestId: 'sq-16',
      },
      {
        id: 'ch10-03',
        title: 'CUTOFF: Plantagh Haven (Chilled Food Tin!), Falxfang (Day) & Gurangatch (Night)',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        recoveryStatus: 'chapter-select',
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
        pickupChecks: fodinaLoot,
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
        bossQuickCards: [
          {
            enemyId: 'enemy-malboro',
            weakness: 'Greatswords, Machinery, Fire',
            resist: 'Ice (Halved)',
            keyDrop: 'Malboro Tentacle / Eye + Katana of the Warrior',
            breakTrigger: 'Clear Malborooms → follow Ignis’s Fire prompt on 25% HP revive',
            danger: 'Bad Breath multi-status fog — sprint clear or wear Ribbon!',
          },
        ],
        afterGate: {
          title: 'Before Boarding the Train Out of Cartanica (Chapter 10 → 11)',
          recoveryStatus: 'chapter-select',
          note: 'Umbra cannot return to Cartanica or Fodina Caestino. If you skip the present camp, Lachyrte Haven in Chapter 14 is your last chance at Chilled Food Tin.',
          checks: [
            ...cartanicaTrain,
            ...logs('log-01', 'log-02'),
            ...cartanicaStation,
            cartanicaQuestStart,
            { id: 'rec-08', recoveryStatus: 'chapter-select' },
            ...fodinaLoot,
            { id: 'sq-16', label: 'Turn in both Cartanica quests: Chocobaby Roundup and Caestino on Camera', recoveryStatus: 'chapter-select' },
          ],
        },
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
        beforeGate: {
          title: 'Before Pursuing the Intruder (Chapter 11 → 12)',
          note: 'There are no chapter-exclusive pickups in this train defense. The Tenebrae station sweep starts in Chapter 12.',
          checks: [],
        },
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
        recoveryStatus: 'chapter-select',
        details:
          'Before talking to Biggs/Wedge to depart Tenebrae: (1) Grab Cosmogony: The Ring on the bench SE up the stairs (beside Aranea). (2) Grab Tenebrae on a wooden crate SE along the platform near the end of the parked train. (3) Walk ALL the way through the parked train past the dining car and sleeping car to the rear end for Ghorovas Rift! Note: That sleeping car is your LAST easy story Umbra stop before Chapter 13.',
        tactics: [
          'Use Umbra in the sleeping car if you need to restock 99 Elixirs/Phoenix Downs or buy Durandal/Orichalcum from Meldacio HQ before Chapter 13.',
        ],
        routeNotes: [
          {
            heading: 'Tenebrae Station — Full Platform Pickup Sweep & Dining-Car Radios',
            steps: [
              'Cid Materials: Sky Gemstone (N of Maria — Circular Saw Plus!) & Earth Gemstone (NW of dropship ramp — Valiant II!).',
              'Datalogs (3 Missables): Cosmogony: The Ring (SE up stairs), Tenebrae (SE platform crate near end of parked train), and Ghorovas Rift (rear of parked train behind sleeping car).',
              'Missable Radios: Listen to BOTH broadcasts on the dining-car radio inside the parked train (world-state reports; unreachable once you depart Tenebrae!).',
              'Consumables: Magitek Booster (behind MA), Flesh Fortifier (NE of little girl), Muscle Stimulant (NW corner), Reflex Enhancer (far SE), Mega Phoenix (between trains).',
            ],
          },
        ],
        pickupChecks: tenebraeLoot,
        afterGate: {
          title: 'Before Talking to Biggs and Wedge to Leave Tenebrae',
          checks: [...tenebraeLogs, ...tenebraeLoot],
        },
        checkIds: ['log-03', 'log-04', 'log-05'],
        linkedShopIds: ['shop-13'],
        linkedArchiveId: 'log-03',
      },
      {
        id: 'ch12-02',
        title: 'Ghorovas Rift — Stalled Train Pickups (Before Sitting on the Stool)',
        region: 'Niflheim',
        kind: 'missable',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Once the train stalls in the freezing canyon, sweep both ends of the train BEFORE resting/sitting on the stool: SW front vestibule holds Mega-Potion; NE past dining car holds Elixir (2nd vestibule), Chrome Bit (hatch past sleeper), cargo car (Mega Phoenix, Debased Banknote, Hi-Elixir, Rusted Bit), and final Regalia car (Electrolytic Condenser, Gralean Medal of Distinction).',
        tactics: [
          'Sweep every aisle up to the Regalia car before returning to the story marker.',
        ],
        pickupChecks: riftLoot,
      },
      {
        id: 'ch12-03',
        title: 'Breath of the Glacian — Boss: Deathclaw & Trident of the Oracle (Royal Arm #12)',
        region: 'Niflheim',
        kind: 'boss',
        details:
          'Defeat the daemon wave on the frozen platform and topple Deathclaw (Lv. 34, 72,300 HP) to claim Trident of the Oracle (388 ATK, +60 MP) and the Mark of the Glacian.',
        tactics: [
          'Weaknesses: Shields, Machinery, Fire, Holy. Resists: Ice (Halved — NOT Null!). Primary drop: Elixir (8%).',
          'Defense table: frontal melee = Phase; flying claw launch = Parry; tailspin = distance/Roll; 2-pass laser grid = 1st pass parallel beams are Phaseable (emitters still hurt), 2nd pass perpendicular return is ROLL-ONLY; sweeping beam = Roll opposite travel or run behind it.',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-deathclaw',
            weakness: 'Shields, Machinery, Fire, Holy',
            resist: 'Ice (Halved)',
            keyDrop: 'Elixir (8%) + Trident of the Oracle',
            breakTrigger: 'Parry claw launch · Behind rear for Blindside Links',
            danger: '2nd-pass laser grid = ROLL-ONLY · Beam = roll opposite or flank rear!',
          },
        ],
        beforeGate: {
          title: 'Before Sitting on the Stool in Ghorovas Rift (Chapter 12 → 13)',
          recoveryStatus: 'chapter-select',
          note: 'Finish the stalled-train sweep before sitting down. If you already left Tenebrae without its pickups, only Chapter Select can recover them.',
          checks: [...tenebraeLogs, ...tenebraeLoot, ...riftLoot],
        },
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
        recoveryStatus: 'chapter-select',
        details:
          'When Zegnautus Keep offers the choice to switch to Gladiolus & Ignis (Chapter 13, Verse 2), ALWAYS STAY ON NOCTIS’S ROUTE! Verse 2 adds zero exclusive items and permanently skips Noctis’s 17 missable Datalogs, Haywire Axeman, and rare Cid materials. Play Verse 2 cleanly anytime later from Main Menu → Special!',
        tactics: [
          'Ring of the Lucii mechanics: Death drains ~5% max MP/s & restores 50% max HP on kill; Holy dodge counter restores 15% max MP (or 40% MP + 15× dmg & knockdown on a perfect dodge!); Alterna consumes your full MP meter.',
          'Listen to all 3 missable broadcasts on the Dormitorium radio (south door rest room past the 3-panel power puzzle before the first Warehouse elevator)!',
        ],
      },
      {
        id: 'ch13-02',
        title: 'CUTOFF (Pre-Fall Warehouse & Hangar): Coin, Ω-File #1, Haywire Axeman & Cid Parts',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'On the Gralea entry tracks, IMMEDIATELY turn around EAST behind the Regalia for a missable Oracle Ascension Coin (west boxcar holds Mythril Shaft)! Through Warehouse Part 1 (Keycards Lv. 1→3) and upper Hangar Part 1 BEFORE falling below: grab Old Book #1 (missable unique junk item in NE storeroom!), Magitek Core, Magnetron, Dynamo, Tempered Shield, read Ω-File M.E. 746-VII-29th (NE upper Hangar crates), and kill the missable Haywire Axeman (Lv. 30)!',
        tactics: [
          'Do not skip Old Book #1 in the northeast storeroom. That copy is gone for the rest of this run after the upper Hangar drop; Umbra cannot recover it. Replay Chapter 13 if you miss it.',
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
        pickupChecks: hangarLoot,
        afterGate: {
          title: 'Before Dropping from the Upper Hangar',
          checks: [...hangarLog, ...hangarLoot],
        },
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
        recoveryStatus: 'chapter-select',
        details:
          'After claiming Sword of the Father (+100 STR / +100 MAG!), immediately pick up ALL 3 Letters beside it (Letter from Ravus 1, 2, 3), plus Ω-File M.E. 746-X-30th in the room west of the rest room after Lv. 4 clearance, and Safety Bit in the dark warehouse. Then solve the 3×3 nine-room puzzle to sweep ALL 5 Grid Reports + Hydraulic Cylinder + 2 Vending Room Reports!',
        tactics: [
          'NEVER activate A+B+C together (seals every circuit door)! Exact A/B/C circuit-breaker sequence from R5 (R6 Entrance starts open to R5; A alone CANNOT open R3!): (1) A on → R2→R1 for Panel B Keycard. (2) Turn on B (with A) → R6→R3 for Panel C Keycard, National Defense Policy & Hi-Elixir; then R5→R8→R7 for Reports + Hydraulic Cylinder! (3) Switch to A+C (turn B off!) → loop R5→R2→R1→R4 for Military Applications & Muscle Stimulant. (4) Switch to B+C → R5→R8→R9 Exit!',
        ],
        routeNotes: [
          {
            heading: 'Warehouse Part 2–3 (Lv. 4) & Exact 3×3 Circuit-Breaker Matrix',
            steps: [
              'Warehouse Part 2 (Lv. 4): Sword of the Father + Letters from Ravus 1, 2, 3 → poison gas panels (Megalixir, Magitek Booster) → vending machine + Lv. 4 Keycard → room W of rest room for Ω-File M.E. 746-X-30th + Chobham Armor → elevator escape from Foras.',
              'Warehouse Part 3 (Darkness): Grab Safety Bit quickly (before Foras spawns, or banish with Alterna) + Megalixir + Rare Coin.',
              'Circuit-Breaker Doors: A opens R5↔R2, R2↔R1, R5↔R6, R7↔R8 · B opens R6↔R3, R5↔R8 · C opens R1↔R4, R2↔R3, R8↔R9. (A+B+C together = LOCKDOWN!)',
              'Exact Pass Order: [A only] R5→R2 (Photosensitivity + Broken Harmonica) → R1 (Panel B Keycard) · [A+B] R5→R6→R3 (National Defense Policy + Panel C Keycard + Hi-Elixir) & R5→R8 (Mass Disappearance + West Gralea Quarantine + Gralean Medal) → R7 (Hydraulic Cylinder + Mega-Potion) · [A+C] R5→R2→R1→R4 (Military Applications + Muscle Stimulant) · [B+C] R5→R8→R9 Exit!',
              'Vending Room Past R9: Read BOTH North Gralea Quarantine Report & Magitek Research Facility Damage Report before advancing to Lv. 5!',
            ],
          },
        ],
        pickupChecks: lowerKeepLoot,
        afterGate: {
          title: 'Before Advancing from the Grid to the Level 5 Command Center',
          checks: [...lowerKeepLogs, ...lowerKeepLoot],
        },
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
        linkedShopIds: ['shop-13'],
        linkedArmId: 'arm-13',
        linkedArchiveId: 'log-11',
      },
      {
        id: 'ch13-04',
        title: 'CUTOFF (Lv. 5–6 Command Center & Hologram Room): Final 5 Chapter 13 Datalogs',
        region: 'Niflheim',
        kind: 'cutoff',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Before touching the Crystal: (1) In the chamber connected to the Level 5 Keycard room, read Researcher’s Writing: 16th-V & 28th-VI (+ Mega Phoenix). (2) Defeat Foras (Lv. 35, 45,000 HP — Weak: Shields, Polearms, Lightning, Light). (3) Past the Level 6 Command Center elevator, read BOTH Wallbreaker Wave Test Report 1 & 2 in the console room (read BOTH documents despite identical titles!). (4) After reuniting with Gladiolus & Ignis, enter the war room north of the blue hologram for Ω-File M.E. 747-I-14th + Bulletproof Suit, and grab Old Book #2 in the east jail cell!',
        tactics: [
          'Confirm you now hold all 17 Chapter 13 missable Datalogs (3 Ω-Files, 3 Letters, 11 Reports) before riding up to the Hangar Boss!',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-foras',
            weakness: 'Shields, Polearms, Lightning, Holy',
            resist: 'Fire (Halved)',
            keyDrop: 'Crusader’s Anklet (3%)',
            breakTrigger: 'Back horns (+40% dmg) · Parry long-range charge · Kill Alberich first',
            danger: 'Fast wing swipes (Phase) & miasma surprise attack (Stop gear!)',
          },
        ],
        pickupChecks: commandCenterLoot,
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
        beforeGate: {
          title: 'Before Touching the Crystal (Ch. 13 One-Way Exit — 17 Missable Datalogs!)',
          recoveryStatus: 'chapter-select',
          note: 'Umbra CANNOT return to Zegnautus Keep. Confirm all 17 Datalogs, Haywire Axeman, and Old Book #1 before finishing Chapter 13.',
          checks: [
            {
              id: 'ch13-01',
              label: 'Stayed on Noctis’s Route (skipped mid-story Verse 2 switch)',
              recoveryStatus: 'chapter-select',
            },
            ...hangarLog,
            ...hangarLoot,
            ...lowerKeepLogs,
            ...lowerKeepLoot,
            ...commandCenterLogs,
            ...commandCenterLoot,
          ],
        },
        bossQuickCards: [
          {
            enemyId: 'enemy-ravus',
            weakness: 'Holy / Light (Radiant Lance, Durandal, Dominator)',
            resist: 'Fire/Ice/Lightning (Halved) · Alterna (Resist) · Death/Stop/Poison Immune',
            keyDrop: 'Mark of the Draconian (post-battle escape elevator)',
            breakTrigger: 'Parry dash, sword beam & 3-hit combo end · Blindside rear!',
            danger: '~20% lost: Dark AoE (Roll) · ~70% lost: Shockwave (Point-Warp out!) · Tentacles (Roll)',
          },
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
        recoveryStatus: 'chapter-select',
        details:
          'If you skipped camping in Chapter 10, camp IN THE PRESENT at Lachyrte Haven along Vannath Coast for your LAST chance at Chilled Food Tin! At Hammerhead, BEFORE leaving for Insomnia, enter Takka’s Pit Stop diner and collect BOTH missable Datalogs: Geophysical Survey of Atmospheric Conditions (diner counter) and Study on the Nature of Photophilic Particles (SE back den)!',
        tactics: [
          'Also grab Red Choker (stool behind diner counter), Old Book #3 (missable unique junk item on the garage patio table!), Shattered Timepiece (E debris), and Oracle Ascension Coin (jump west tanks to shed roof).',
          'You now hold all 24/24 missable Datalogs! Double-check Archives → Reports (13/13!) before riding out.',
        ],
        pickupChecks: hammerheadLoot,
        checkIds: ['log-23', 'log-24'],
        linkedShopIds: ['shop-14'],
        linkedArchiveId: 'log-23',
      },
      {
        id: 'ch14-02',
        title: 'Expanded Insomnia — Kingsglaive Base Camp (3 Side Quests + Cor Ally!)',
        region: 'Insomnia',
        kind: 'missable',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'In Royal/Windows Edition’s expanded Insomnia subway and ruins, reach the Kingsglaive Base Camp (West Underpass Key, Flamebreath Cannon SE crates, Old Book upstairs table) and complete ALL 3 Chapter 14 quests — Relics of the Empire, A Glaive Out of Time, and Crown City Without a King — BEFORE challenging the Citadel Gate Boss so Cor joins Phase 2! (A Gift from Cid unlocks later in Chapter 15 Postgame for the infinite-fuel replica Regalia Type-D inside Insomnia.)',
        tactics: [
          'Omega (Lv. 119, 555,300 HP) patrols the plaza east of LR Station and is NEUTRAL until attacked—walk past it for now and return in Chapter 15 with Armiger Unleashed!',
        ],
        routeNotes: [
          {
            heading: 'Expanded Insomnia — All 3 Base Camp Quests, Stealth Route & Treasure Sweep',
            steps: [
              '1. A Glaive Out of Time (woman by barracks): Collect 10 Crown City Batteries around Vesperway (3 W + 3 SW + 3 NW + 1 N = 10 total) → West (2 Ariadnes): planter W side, alley WNW, rubble N edge · SW: median at marker, N near parked car, S intersection · NW: planter W of marker, flooded street between bus & van, rubble E edge · N (Behemoth King): median at marker → The Wanderer’s Talisman.',
              '2. Crown City Without a King (woman by escalators): 5 zoomed-out photos — (1) NW subway plaza memorial golden bottom motif, (2) LR Citadel Station Exit 5D alcove ruined building + rubble, (3) Esterway Park statue, (4) S of Imperial Base #3 gold monument (finicky aim!), (5) SW of Vesperway royal monument center → The Clever’s Talisman.',
              '3. Relics of the Empire (Cor → Josef UPSTAIRS; misleading map marker!): Base #1 stealth (tower front → tower N → warp upper W tower → stairs down → wait for patrol behind stationary → Magnetron at back fence!), Base #2 assault (Wizard Shield, Magitek Shield, Chobham Armor, Dragoon Lance over E fence), Base #3 timed stealth (Magitek Suit, Mythril Shaft, Megalixir on tower) → The Tall’s Talisman.',
              'Open Insomnia Treasures: Underpass Master Key (LR Station corridor), Platinum Ingot (planter S of SE Citadel), Circlet (Exit 5D crack), Champion’s Anklet (SSW of Vesperway, +100 VIT!), Fire Crest ×2, Megalixir ×4, Dynamo (dropship S of Post Office), Spiked Armor, Earth & Glass Gemstones, Imperial Medal, Beetle Shell. (Royal/Windows Edition also places a Rotten Splinterbone pickup in Insomnia — still keep Steyliff 100F wing-break as your guaranteed backup!)',
            ],
          },
        ],
        beforeGate: {
          title: 'Before Leaving Hammerhead for Insomnia',
          recoveryStatus: 'chapter-select',
          note: 'Scripted Chapter 14 Hammerhead cannot be revisited via Umbra (Umbra returns to Past Hammerhead without these 2 Datalogs or Old Book #3).',
          checks: [
            {
              id: 'rec-08',
              label: 'Unlock Chilled Food Tin (Lachyrte Haven present camp — final chance!)',
              recoveryStatus: 'chapter-select',
            },
            ...hammerheadLogs,
            ...hammerheadLoot,
          ],
        },
        pickupChecks: [...insomniaLoot, ...baseCampQuests],
        checkIds: ['sq-13'],
        linkedShopIds: ['shop-14'],
        linkedQuestId: 'sq-13',
      },
      {
        id: 'ch14-03',
        title: 'Citadel Gate Boss — Cerberus & Missable Trihead Heart Pickup!',
        safeTitle: 'Citadel Gate Boss & Missable Trihead Heart Pickup!',
        region: 'Insomnia',
        kind: 'boss',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Defeat Behemoth King (if patrolling the boulevard) and confront Cerberus (Lv. 45, 103,400 HP ×2 phases) at the Citadel gate alongside Cor (Tri-Headed Triumph!). IMMEDIATELY pick up the glowing Trihead Heart accessory on the ground after victory before advancing!',
        tactics: [
          'Weaknesses: Greatswords, Shields, Ice, Light. Nullifies: Fire.',
          'Equip Thermal Suit or Ice Enhancement, warp to streetlamps during its Fire pillar barrage, and claim Trihead Heart right off the courtyard floor.',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-cerberus',
            weakness: 'Greatswords, Shields, Ice, Light',
            resist: 'Fire (Null), Lightning (Halved)',
            keyDrop: 'MISSABLE: Trihead Heart (Max HP +1,000, Null Fire!)',
            breakTrigger: 'Warp-Strike Cerberus 3× climbing gate posts → Special Parry Vulnerable! (Cor joins P2)',
            danger: 'Phase 2 ignites (all hits Burnt) · Gate-post leap & Fire magma balls!',
          },
        ],
        beforeGate: {
          title: 'Before Starting the Citadel Gate Fight',
          note: 'Finish the three base-camp jobs if you want Cor to join phase two. Finishing them in present Insomnia later cannot change this fight.',
          checks: baseCampQuests,
        },
        pickupChecks: [triheadHeart],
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
        recoveryStatus: 'chapter-select',
        details:
          'CHECK OPTIONS → DIFFICULTY = NORMAL BEFORE ENTERING! Clear the 3 Black Flans beforehand (step 1 of Ulric’s Kukris spawn!), then defeat Ifrit (Lv. 46, 99,500 HP) on Normal difficulty to unlock the missable Chosen King achievement/trophy.',
        tactics: [
          'Weakness: Ice. Nullifies: Fire.',
          'Wear Thermal Suit or cook Lasagna al Forno to ignore Hellfire, spam Blizzaga / Ice-enhanced fast blades, and point-warp to the upper balconies whenever the courtyard ignites.',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-ifrit',
            weakness: 'Ice (Blizzaga / Ice-enhanced blades)',
            resist: 'Fire (Null)',
            keyDrop: 'Normal Difficulty required → Chosen King trophy',
            breakTrigger: 'Parry lunging sword swings + punish with Blizzaga',
            danger: 'Hellfire — equip Thermal Suit or cook Lasagna al Forno!',
          },
        ],
        beforeGate: {
          title: 'Before Entering the Citadel Courtyard',
          note: 'Set the game difficulty to Normal before this fight for Chosen King. Defeat the three Black Flans before the fight if you want Ulric’s Kukris.',
          checks: [triheadHeart, blackFlans, courtyardDifficulty],
        },
        pickupChecks: [blackFlans, courtyardDifficulty],
        checkIds: ['ach-xv-03'],
        linkedBestiaryId: 'enemy-ifrit',
      },
      {
        id: 'ch14-05',
        title: '3 Rulers of Yore & Chapter 14 Exclusive: Ulric’s Kukris (Lv. 85 Psychomancer)',
        region: 'Insomnia',
        kind: 'missable',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Inside the Citadel, defeat the 3 Rulers of Yore — The Fierce (Lv. 48, 154,350 HP — forced Gladio Parry), The Rogue (Lv. 50, 126,700 HP — forced Prompto), and The Mystic (Lv. 53, 147,500 HP — forced Ignis + Noctis phase 2). Grab Tempered Shield (N counter) + Rune Earring (SW sofa) in the lobby after The Fierce, then trigger the Psychomancer spawn sequence (save BEFORE boarding the elevator! If it refuses to spawn on your first run, a spare Chapter 14 Select branch triggers it reliably) for Ulric’s Kukris (234 ATK, 13 Crit, +282 HP, +24 MP, +48 MAG)!',
        tactics: [
          'The Fierce (Weak: Lightning, Holy): mace = Phase, Warp-Strike = Parry, gravity sphere = Free-Warp; forced Gladio Shield Parry breaks barrier (do NOT mash!).',
          'The Rogue (Weak: Firearms, Machinery, Holy; Halves F/I/L): ambush = Parry → QTE, purple afterimages = Poison explosion; finish with Prompto Crackshot.',
          'The Mystic (Weak: Fire, Holy; Halves I/L): Confusion gear! Tornado = Free-Warp, Warp-Strike = Parry; Ignis ends P1, Noctis aerial duel ends P2.',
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
        pickupChecks: [ulricsKukris],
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
        beforeGate: {
          title: 'Before Entering the Throne Room Finale (Chapter 14 Final Gate)',
          recoveryStatus: 'chapter-select',
          note: 'Confirm all Insomnia Base Camp quests, Trihead Heart, Normal-difficulty Chosen King, and Ulric’s Kukris before finishing Chapter 14.',
          checks: [
            ...baseCampQuests,
            triheadHeart,
            { id: 'ach-xv-03', recoveryStatus: 'chapter-select' },
            ulricsKukris,
            { id: 'rec-08', recoveryStatus: 'chapter-select' },
            ...hammerheadLogs,
            ...hammerheadLoot,
            ...insomniaLoot,
          ],
        },
        bossQuickCards: [
          {
            enemyId: 'enemy-ardyn',
            weakness: 'Parry Counters & Aerial Armiger',
            resist: 'Immune: Death, Alterna, Stop',
            keyDrop: 'Clear Save Data → unlocks Chapter 15 Postgame',
            breakTrigger: 'P1: Hold Guard on Phantom Sword warps · P2: Dodge red flashes',
            danger: 'Phantom Sword multi-warp burst',
          },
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
        recoveryStatus: 'permanent',
        details:
          'Load your Clear Save into Chapter 15 and immediately copy it to TWO separate manual save slots! Chapter Select resets ALL side quests, ALL 102 hunts, Hunter Rank, dungeon clears, map fog/parking, Regalia Type-D/F, and Ezma’s Sealbreaker’s Key (while keeping Levels, Gear, Royal Arms, Ascension, Recipes, Fish, Datalogs, and Bestiary). Use Umbra—NOT Chapter Select—for all postgame travel!',
        tactics: [
          'UNTALLIED CH. 14 EXP WARNING: Upon loading Chapter 15, your huge end-of-Chapter-14 EXP is NOT tallied yet — call Umbra to Altissia’s 3.0× Leville Royal Suite BEFORE resting anywhere!',
          'Past Lucis wake-up shifts from 07:00 → 06:00 (+1 hr daylight)! Hold off on Longwythe’s Crow’s Nest Diner (Let Sleeping Mountains Lie) until completing sidequest chains and accepting Menace Beneath Lucis so every quest-giver joins the bonus cutscene.',
          'Chapter Select caveat: Engine Blade & Drain Lance auto-re-add; non-transformative Regalia mods carry over; Type-D/F, Sealbreaker’s Key & chapter-gated pickups reset; Umbra/Royal Vessel stay unavailable unless selecting Ch. 9+ (and locked in Ch. 11, late Ch. 12, most of Ch. 13, early Ch. 14).',
          'Grab Chronicles #8 (The Hero of Saxham → Longwythe’s Peak) west of Three Valleys parking, and visit Talcott in Present Insomnia for A Gift from Cid (replica Regalia Type-D).',
        ],
        afterGate: {
          title: 'Before Launching Chapter Select',
          recoveryStatus: 'permanent',
          note: 'Branch into a spare manual slot. Overwriting the only clear save permanently loses its world progress.',
          checks: [{ id: 'ch15-01', label: 'Copy the clear save to two separate manual slots', recoveryStatus: 'permanent' }],
        },
        linkedShopIds: ['shop-01'],
      },
      {
        id: 'ch15-02',
        title: 'All 4 Ezma Prerequisite Dungeons, All 13 Royal Arms & Armiger Unleashed!',
        region: 'Global',
        kind: 'postgame',
        recoveryStatus: 'umbra',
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
              'CRITICAL MENACE TRICK: In the Iron Giant + Necromancer room, kill all but one enemy, weaken the last to low HP, Point-Warp onto the high south-wall scaffold, and STAY UP on the ledge while your allies finish it off — the ladder prompt triggers cleanly to unlock the Menace crawlspace! Climb back up for Sapphire Bracelet & Hardedge.',
            ],
          },
          {
            heading: 'Crestholm Channels — Switches, Enhanced Headlights & Fast Menace Shortcut',
            steps: [
              'Switch #1 (Upper Tunnels): Down entrance ladder → SE → climb left stairs → Control Panel #1 on elevated walkway. (Nearby: Red Choker crawlspace, Scraps of Mystery IV in 4-way SE corner, Hero’s Shield, Wyvern Lance, Oracle Coin down daemon grate, and Cindy’s Enhanced Headlights down stairs in the 3rd sewer from left!)',
              'Switch #2 (Past Enhanced Headlights): Continue past the Headlights grate floor → Control Panel #2 in next small room → kick ladder → drop to water: NE fork Moogle Charm, SW fork Target Scope (Lv. 35+).',
              'Switch #3 (Lower Cisterns): Slide past ladder (Gelatins + Yojimbo) → NE slide down to Nagarini → S→up stairs → SW square room (climb E wall ladder → shimmy → pipe → Ereshkigals + Blood Sword) → NE ladder (Black Flan + Auto-Changer) → SW ladder → top ladder → Control Panel #3 on left.',
              'Switch #4 & Jormungand: Return to 4-way fenced hub → 3rd passage from left → drop → NW fork → left (SW) up short stairs → winding hall → room NE (left) for Elixir + Control Panel #4. Drop through floor hole → pipe route → green NE door → Jormungand (Lv. 50, 184.2k HP). Fast Menace return: entrance ladder → N → kill Bussemands → S ladder up → 4-way → SE ladder/drop → TUBE (skip ladder!) → stairs → green door → bottom level.',
            ],
          },
          {
            heading: 'Costlemark Tower (Night Only) — Cube Maze Rules, Jabberwock & The Good Chamberlain',
            steps: [
              'ACTIVE QUEST ALERT: Keep Dino’s A Treasure Beyond Measure actively tracked or the Emerald Stone will NOT spawn inside Costlemark! Upper halls loot: Radiant Lance, Thieves’ Way II, Orichalcum, Durandal, Oracle Ascension Coin, Platinum Bangle, Moogle Charm, Costlemark Almanac.',
              'Cube Maze Rules: AVOID the red warp tile (returns you to entrance; killed foes stay dead unless you rest). Start by pushing the ONLY active corner (SE) → linear path down → Red Giant + Flans room → portal back. Each wrong path escalates another Red Giant (3rd wrong path adds Nagarini).',
              'Exact Final Puzzle Sequence: E block (avoid south!) → Bussemands → NE → E (×2) → Yojimbo + Galvanades → SE (×2) → Gelatin → N → W → drop (Bussemands) → N (×2) → Bussemands → floor → N → Ereshkigals → floor → Jabberwock (Lv. 58, 201,200 HP dungeon boss [Hunt is Lv. 66, 238,200 HP]; Stone protection!) → Sword of the Tall!',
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
        recoveryStatus: 'umbra',
        details:
          'Clear Formouth Garrison (Drillbreaker, Ω-File M.E. 746-II-3rd, MA-X Dux → Strange Engine + Magitek Core) and grab Talcott’s Cactuar Effigy behind the NW white building. Finish Cindy’s 5 quests → Into Unknown Frontiers for Regalia Type-F (Regalia Pilot). SAVE BEFORE FLYING (crashing = instant Game Over!). Eavesdrop at Lestallum’s east night window (21:00–05:00) for Stealing the Past (ask Verinas Mart tipster), approach Hulldagh Pike from the SOUTH holding Land + decelerate, grab Magitek Core + 50,000 EXP outside + Pitioss Almanac, enter at night (20:00–05:00), clear all 9 chambers for Genji Gloves + Black Hood + 68 OACs, and SAVE IMMEDIATELY ON EXIT!',
        tactics: [
          'Expand the inline Pitioss Ruins 9-Chamber Walkthrough below so you never leave this page during your run!',
          'Leaving Hulldagh Pike: Take off heading NORTH only (southward ALWAYS crashes!), or save on foot and use "Return to Rest Point" / tow to Hammerhead.',
        ],
        pickupChecks: [cactuarEffigy, pitiossAlmanac],
        afterGate: {
          title: 'Before Leaving the Pitioss Ruins Landing Strip',
          note: 'Save on foot immediately when you come out. A failed Type-F takeoff can wipe your unsaved clear.',
          checks: [cactuarEffigy, pitiossAlmanac, { id: 'sq-20', recoveryStatus: 'umbra', minPlaystyle: '100%' }],
        },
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
        recoveryStatus: 'umbra',
        details:
          'Talk to Randolph in Lestallum’s NE alley and clear his 5 escalating hunts (plus farm Lv. 45 Garuda at Perpetouss Keep for all 4 auto-crit Vortex weapons!): (1) Bennu (Lv. 55, 198,300 HP → Iron Duke), (2) Malbodoom (Lv. 65, 244,300 HP → Dragoon Lance), (3) Sir Tonberry ×2 (Lv. 75, 372,700 HP ea. → Ziedrich), (4) Phalaris (Lv. 85, 435,900 HP → Soul Saber), (5) Naglfar (Lv. 120, 875,700 HP → Zwill Crossblades!).',
        tactics: [
          'Bennu (Weak: Polearms, Machinery, Lightning; Null Holy; Halves Ice; Jet-Black Beak; drains Max HP) · Malbodoom (Weak: Daggers, Ice; HALVES Greatswords, Fire & Holy — don’t bring Fire Greatswords!).',
          'Sir Tonberry ×2 (Weak: Daggers, Holy; Halves F/I/L; NO Instant Death — lamp is pure Fire dmg!) · Phalaris (Weak: Greatswords; Halves Shields/Polearms/F/I/H; horn break = Large Hollowhorn) · Naglfar (50% resist ALL weapons except Royal Arms; +50% weak ALL elements — camp Owlyss Haven for Zu Beak Limit-Break Elemancy!).',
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
        recoveryStatus: 'chapter-select',
        details:
          'Speak to Ezma at Meldacio Hunter HQ for Sealbreaker’s Key and conquer all 8 sealed dungeons in order: Keycatrich (20F) → Greyshire (30F) → Fociaugh (20F — GRAB THE GRAND CHAMBERLAIN on 6F NE-2!) → Daurell (30F) → Balouve (20F — Apocalypse + Death Penalty) → Steyliff (100F — SAVE AT 90F HEPPLECAMP HAVEN & BREAK MICTLANTECIHUATL’S WINGS FOR MISSABLE ROTTEN SPLINTERBONE!) → Crestholm (30F) → Costlemark (60F NO ITEMS — pack Healcast, Grand Chamberlain, Ribbons, & Lasagna al Forno / Scientia-Style Sushi!). Return to Ezma for Hunter’s Medal.',
        tactics: [
          '4 Core Menace Rules: (1) Mini-map disabled (compass only). (2) No fleeing & no Astral Summons. (3) Entering EVERY odd floor (1, 3, 5, …, 29) seals the gate behind you — all branch-offs & Havens sit on even floors. (4) Return to rest point is disabled at Menace Havens (use Return to entrance only, even after killing the boss!).',
          'Pre-Room-1 Costlemark Tip: Before stepping into the 1st battle room of Costlemark Menace, you can still step back into regular Costlemark Tower to use Items! Read all 23 Haven Monoliths toward 76+/94 Datalogs.',
          'Costlemark 34F (4x Iron Giants): Magitek Exosuit (30 min invuln), Quintcast/Limit-Break Blizzaga (26F Hypno Crown), Star of the Rogue kiting, Gladio Impulse (i-frames + Limit Break), or Armiger Unleashed! On 36F (4x Braindrainer) parry defensively; on 48F (2x Elder Coeurl) never melee while crouching; cook Fire immunity at 50F before 60F Bilröst!',
        ],
        pickupChecks: [rottenSplinterbone],
        afterGate: {
          title: 'Before Leaving Steyliff 100F',
          note: 'Save at Hepplecamp Haven (90F) before the fight. Reload that save if you defeat the boss without breaking its wings; otherwise Chapter Select resets the dungeon.',
          checks: [rottenSplinterbone],
        },
        bossQuickCards: [
          {
            enemyId: 'enemy-mictlantecihuatl',
            weakness: 'Polearms, Daggers, Ice',
            resist: 'Lightning (Null), Light (Halved)',
            keyDrop: 'Break BOTH wings → up to 2 Rotten Splinterbones (100%)!',
            breakTrigger: 'Save at 90F & break BOTH wings BEFORE killing blow',
            danger: 'Diving thunder slam · Reduces Max HP like a Daemon!',
          },
          {
            enemyId: 'enemy-bilrost',
            weakness: 'Swords, Daggers, Ice',
            resist: 'Fire (Null) · Stop (Resist) · Light is neutral',
            keyDrop: 'Divine Whiskers (100%) + Dark Matter Bracelet (60F floor)',
            breakTrigger: 'Armiger Unleashed + Ice Swords/Daggers (Grand Chamberlain + Healcast)',
            danger: 'NO ITEMS ALLOWED — cook Lasagna al Forno at 50F Haven!',
          },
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
        recoveryStatus: 'umbra',
        details:
          'Topple the four defining endgame titans: (1) Adamantoise (5,624,400 HP → Adamantite Bangle + Longwythe’s Peak + Tortoise Toppler) via Armiger Unleashed or Ring Death. (2) Omega (Expanded Insomnia Lv. 119, 555,300 HP → Rare Metal + Through the Dimensional Rift): AVOID the antenna! It takes 2× dmg BUT provokes Berserk (Stop forcefield + IMMUNE to Royal Arms/Armiger while losing 99% normal-weapon resist!). Break ALL 4 LEGS with Royal Arms to trigger Vulnerable + Head Cross-Chain! (3) Melusine (night-only O Partner, My Partner → Magitek Suit + Death Penalty + Faded Letter + Love Turned Tragic). (4) MA-X Angelus-0 dropships north of Hammerhead (5% Magitek Suit V2).',
        tactics: [
          'Omega rule: Attack legs/head/back with Royal Arms (Trident / Armiger Unleashed) — if allies provoke Berserk, switch to Prompto’s firearms or kite for ~20–30s until Berserk expires! Never cross the plaza boundary.',
          'Finish Sania’s 7th Frog quest and Ch. 15 Ayakashi hunt for easy Ribbons before farming Angelus-0.',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-omega',
            weakness: 'Break ALL 4 legs → Vulnerable + Head Cross-Chain · Royal Arms (normal)',
            resist: '99% normal weapons/Fire/Ice · Light Absorb · Berserk = IMMUNE to Royal Arms!',
            keyDrop: '100% Rare Metal (STR +500, VIT -500, Max HP -90%, BDL)',
            breakTrigger: 'Avoid antenna (2× dmg provokes Berserk!) — break 4 legs w/ Royal Arms!',
            danger: 'Berserk Stop forcefield · ~70% missile Down mark · Arena reset!',
          },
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
        recoveryStatus: 'umbra',
        details:
          'Finish all 102 Hunts / 293 Stars (Rank 10 Alleyway Jack → Dark Matter Bracelet), 80 side quests (Weaving a Tapestry), 76+/94 Datalogs (Pursuit of Knowledge), all 4 Lv. 10 Skills + 50 Ascension nodes, and play all 4 Story DLC Episodes (Gladiolus, Prompto, Ignis + Extra Verse, and standalone Episode Ardyn for A+ rank!) plus platform-specific Comrades goals.',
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
