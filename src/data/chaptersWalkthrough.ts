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
  pickup('ch02-keycatrich-chokers', 'Check the side paths in Keycatrich for the Green Choker, Carbon Bangle, materials and healing items', 'umbra'),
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
        title: 'Arrive at Hammerhead and Keep Your Engine Blade',
        region: 'Leide',
        kind: 'story',
        details:
          'Push the Regalia to Hammerhead and talk to Cindy and Cid. Never sell a weapon marked with a yellow “+”. You get only one Engine Blade per playthrough, and Cid can turn it into Ultima Blade.',
        tactics: [
          'Try the opening combat tutorial. To Warp-Strike, lock on to an enemy and press Warp to close the gap and attack in one move; the hit does more damage from farther away.',
          'When Cindy gives you 10 Ability Points (AP), open Ascension in the menu. Spend AP on the Ascension Grid for new moves or bonuses, like Prompto’s Snapshot, Ignis’s Regroup, or Happier Camping and Roadrunning to earn more AP as you travel.',
          'Hunts are jobs you pick up from restaurant staff: accept a job, defeat its target, then report back for Gil, items, and stars that raise your Hunter Rank. Start with Takka’s Howling Wind of Hunger at Hammerhead for My First Hunt.',
          'Stock up on Potions and Antidotes at Hammerhead Mini-Mart. Pick up a Rusted Bit for Engine Blade II and a Metal Scrap for Drain Lance II; keep them for Cid.',
        ],
        routeNotes: [
          {
            heading: 'Leide Datalogs, Starter Weapons & Coins',
            steps: [
              'In the western valley of Three Valleys, look by the ribcage for Blade of Brennaere, a Fire greatsword that helps against Bloodhorn. Pick up Avengers in the far northwest of the northern valley beyond the boss clearing.',
              'Skip expensive gear for now. If you want music for the road, buy Memories of Final Fantasy IV or VIII at Hammerhead.',
              'For Oracle Ascension Coins, check the air conditioner southwest of the Hammerhead Mini-Mart and the shed roof behind it, reached from the propane tank. At Longwythe, look behind the fenced tanks near Crow’s Nest. At Galdin Quay, check the back-left deck table inside Mother of Pearl.',
              'Read the Hammerhead Almanac on the barrels beside the weapons vendor and the Longwythe Peak Almanac in the abandoned building northeast of the rest area. At Prairie Outpost, look for its Almanac on the cart south of the item shop and Chronicles #3 on the boxes by the weapons vendor.',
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
        title: 'Hunter Becomes the Hunted — Sabertusks & a Second Magic Flask',
        region: 'Leide',
        kind: 'story',
        details:
          'Read the note in the shack north of Hammerhead. Beat the Sabertusks there, then cross the road and defeat the second pack for a Magic Flask. Alphatusk is a larger Sabertusk with the same stats; Bloodhorn in the next step is the one you can miss.',
        tactics: [
          'Elemancy is how you make spells: draw Fire, Ice, or Lightning from deposits and mix the energy in an empty Magic Flask in the Elemancy menu. Equip the finished spell in a weapon slot to cast it in battle.',
          'Save Debased Coins, Debased Banknotes, and Rare Coins to mix into spells for Expericast, which gives extra EXP. Rest at Galdin Quay’s hotel to get 2× the EXP you have saved up.',
          'Watch for Parry prompts. If you miss one, the Sabertusk can pounce on Noctis. Use daggers, firearms, or Ice against these packs.',
        ],
        linkedBestiaryId: 'enemy-alphatusk',
      },
      {
        id: 'ch01-03',
        title: 'The Mutant Marauder — Bloodhorn (Missable Bestiary Entry)',
        region: 'Leide',
        kind: 'boss',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Fight Bloodhorn (Lv. 2, 9,100 HP) in the northern clearing of Three Valleys. This is the unique boss you can miss in Chapter 1. Its hits lower your maximum HP like a daemon, but Fire deals +150% damage (2.5x).',
        tactics: [
          'Start with a Fire spell or Blade of Brennaere from the ribcage in the west valley. Polearms and shields also work well, but Ice deals half damage.',
          'Warp-Strike the horn to lower Bloodhorn’s Strength. Parry its headbutt charges for a follow-up attack with a teammate. Pick up Avengers in the far northwest corner past the clearing after the fight.',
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
          'At Longwythe Rest Area, play one 10-Gil round of Justice Monsters Five for High Five for Justice! Stay at the motel on a dry night and talk to Prompto on the roof. Choose “Urge him” when he hesitates and “Comfort him” when he opens up to get his Playful Pop filter. Head to Galdin Quay, meet Dino, and rest to finish the chapter.',
        tactics: [
          'Catch a Cygillan Grouper from the pier and feed the cat to finish Kitty Catering. This lets you help the cat again later for a weapon upgrade material.',
          'Playful Pop comes from the motel scene, not from leveling Photography. You can also see the scene on dry nights at Taelpar or Old Lestallum.',
          'Photography rewards: Lv. 2 Roadtrip, Lv. 3 Memory, Lv. 4 Selfies, Lv. 5 Dawn, Lv. 6 Danger photos, Lv. 7 Bloom, Lv. 8 Busy, Lv. 9 Journey, and Lv. 10 Self-portraits.',
        ],
        routeNotes: [
          {
            heading: 'Galdin Quay & Vannath Coast — Pickups, Datalogs & Shop Sweep',
            steps: [
              'Read The Hexatheon at the dock stairs table, the Galdin Quay Almanac by Aldare’s, the Angelgard Almanac at the end of the ferry dock, and Chronicles #4 on the parking lot bench. You can return for all four.',
              'Look for the Oracle Ascension Coin on the back-left table inside Mother of Pearl and an Amulet at the resort. Buy a Javelin from Culless Munitions if Ignis needs a second weapon. Dino gives you a Garnet Bracelet and trades the Intricate Coin for an Oracle Ascension Coin.',
              'Answer Dino “yes” twice before resting. During Ill Tidings, get the Hi-Elixir at the first right fork and the Drain Lance from the last fight.',
            ],
          },
        ],
        pickupChecks: galdinArchives,
        afterGate: {
          title: 'Before Resting at Galdin Quay (End of Chapter 1)',
          recoveryStatus: 'chapter-select',
          note: 'Keep the Engine Blade and every weapon with a yellow “+”. You cannot buy them back. If you miss Bloodhorn or Playful Pop here, replay Chapter 1 later at the cost of your hunt and quest progress.',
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
          'Meet Marshal Cor at Prairie Outpost. Read its Almanac and Chronicles #3 by the vendors, then follow Cor to the Tomb of the Wise for the Sword of the Wise (194 attack, +100 HP, +30 Vitality, Magic, and Spirit).',
        tactics: [
          'Royal Arms are weapons left by past rulers. They change your stats when equipped, even in a slot you are not using, but take some of Noctis’s HP when you hit an enemy with them.',
          'Keep the Sword of the Wise equipped for its stat bonuses, even if you prefer to fight with Engine Blade II.',
          'Bring the Engine Blade and a Rusted Bit to Cid at Hammerhead. Give him the Drain Lance and a Metal Scrap for its upgrade, too.',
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
          'Pick up Bioblaster to the left of Keycatrich’s entrance near the two MA Veles, and find Auto Crossbow inside. Keep both for Cid. Defeat Arachne (Lv. 12, 18,500 HP) in the main hall, then enter the Tomb of the Conqueror for the Axe of the Conqueror (483 attack, +60 Strength, −80 Vitality).',
        tactics: [
          'Use greatswords, machinery, Fire, or Holy (Light). Lightning deals half damage. Arachne has an 8% chance to drop an Elixir.',
          'Parry Arachne’s lightning leap to avoid Stop and Shocked. Ignore the smaller Tarantulas, which disappear when Arachne is defeated. If you come out at night and cannot handle the Lv. 30 Iron Giant or the Coeurl’s Instant Death counter, choose “Return to rest point”.',
        ],
        routeNotes: [
          {
            heading: 'Keycatrich Trench — Full Step-by-Step Dungeon Route',
            steps: [
              'Outside, pick up Bioblaster to the left near the two MA Veles and give it to Prompto. The Hi-Elixir is to the right of the door.',
              'Take the Metal Scrap before the door and follow the cable right to start the first generator. Pick up the Electrolytic Condenser, go right then left at the forks for a Carbon Bangle, and check the right dead end for a Rusted Bit. Find the first Oracle Ascension Coin in the hallway with the Ice deposit.',
              'Pick up the Green Choker and fight off the Goblins. The Ether in the tunnel triggers a rockfall that deals about 360 damage. Continue past the Lightning deposit and Electrolytic Condenser, then check the left dead end for another Rusted Bit.',
              'Fight the Goblins at the closed door and collect the Debased Coin. Crawl through the grate opposite the door and head right. The lights go out and more Goblins attack; the second Oracle Ascension Coin is there.',
              'Squeeze past the gap for an Elixir, then go through the green doors and start the second generator. Take the Laser Sensor and Elixir. Tarantulas appear when you come back from the shower dead end. Check the side room for Auto Crossbow and the left fork for Hi-Elixir.',
              'After beating Arachne, pick up the Debased Coin left of the entrance. Go through the hole left of the entryway, then turn left at the four-way junction for the Tomb of the Conqueror. Watch for the Iron Giant and Coeurl outside at night.',
            ],
          },
          {
            heading: 'Cid Machinery Upgrade Materials (Bioblaster & Auto Crossbow)',
            steps: [
              'Save a Dynamo for Cid to make Bioblaster Plus. The next chapter has a guaranteed one at Callatein’s Plunge, outside the Greyshire Glacial Grotto waterfall. See Gear & Archives for other sources.',
              'Save a Cactuar Needle for Auto Crossbow Plus. Look for Cactuars or Slactuars northwest of Hammerhead in the morning. They also appear east of Steyliff Grove or south of Perpetouss Keep.',
            ],
          },
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-arachne',
            weakness: 'Greatswords, Machinery, Fire, Holy',
            resist: 'Lightning (Halved)',
            keyDrop: 'Elixir (8%) · Bioblaster (left outside) & Auto Crossbow inside',
            breakTrigger: 'Parry the leap. The Tarantulas disappear when Arachne falls.',
            danger: 'The lightning leap inflicts Stop and Shocked. Watch for an Iron Giant or Coeurl outside at night.',
          },
        ],
        pickupChecks: keycatrichLoot,
        checkIds: ['arm-02'],
        linkedBestiaryId: 'enemy-arachne',
        linkedArmId: 'arm-02',
      },
      {
        id: 'ch02-03',
        title: 'Cutoff: Defeat Magitek Bannermen at Lv. 6 and Lv. 18',
        region: 'Leide',
        kind: 'cutoff',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Before you attack Norduscaen Blockade, look for dropships around Hammerhead and Prairie Outpost. Defeat a Lv. 6 and a Lv. 18 Magitek Bannerman. Do it now: after Chapter 2, dropships normally send Lv. 44 Bannermen instead.',
        tactics: [
          'Cast Thundara under the hatch as the troops land to hit the whole squad.',
          'In the Archives menu, open the Imperials section of the Bestiary and check for both Bannerman entries before heading to the blockade.',
        ],
        linkedBestiaryId: 'enemy-bannerman-missable',
      },
      {
        id: 'ch02-04',
        title: 'Norduscaen Blockade — Boss: MA-X Cuirass (Circular Saw Drop)',
        region: 'Leide',
        kind: 'boss',
        details:
          'Enter Norduscaen Blockade with Cor and defeat MA-X Cuirass (Lv. 22, 46,200 HP) to open the gates to Duscae. It always drops the Circular Saw (100%). Keep it and save a Sky Gemstone for Cid to upgrade it later.',
        tactics: [
          'Use shields or machinery. Holy does no damage. Take out the Imperial Snipers on the raised platforms first and leave the slow Magitek Axemen for later.',
          'Break the missile launchers to stop the rockets. When the core lights up, hit it to interrupt the Lightning beam (which inflicts Shocked) and make the boss Vulnerable.',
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
            keyDrop: 'Circular Saw (100%). Keep it for Cid and save a Sky Gemstone.',
            breakTrigger: 'Hit the glowing core as it charges. Break the launchers to stop the rockets.',
            danger: 'The Lightning laser inflicts Shocked. Watch for snipers on the platforms.',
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
    summary: 'Unlock Chocobos, finish Pilgrimage & Photo Op: Disc before the cutoff, forge Ultima Blade early, and unlock Armiger.',
    cutoffWarning: 'CUTOFF BEFORE FOLLOWING THE CHANCELLOR: Complete Pilgrimage and Photo Op: Disc before ending Chapter 3. (A Flower for Iris stays available from Ch. 3–15.)',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch03-01',
        title: 'Wiz Chocobo Post — Friends of a Feather (Boss: Deadeye)',
        region: 'Duscae',
        kind: 'boss',
        details:
          'Drive to Wiz Chocobo Post in Duscae and accept A Behemoth Undertaking at Café Claire. Follow Deadeye into the fog in Nebulawood and defeat it (Lv. 15, 29,000 HP). You can then rent Chocobos to ride off the road.',
        tactics: [
          'Weaknesses: Greatswords, Shields, Fire. Resists: Ice (Halved).',
          'Lure Deadeye next to the red fuel drums and hit the drums with Fire. Attack with a greatsword while it is Vulnerable.',
          'At the Wiz Chocobo Post kiosk, buy Iron Shelf Recipes, Vol. 2 (800 Gil) and the Cactuar Statuette for Talcott (500 Gil). For fishing gear, Dory of the Deep at Daurell Spring sells Hell Blaster (3,000 Gil) and Acubens (4,500 Gil).',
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
              'At Wiz Chocobo Post, read The Oracle on the bench and the Almanac on the northwest barrels. The Nebulawood Almanac is on a side path near the start of the woods.',
              'Read Disc at Cauthess on the pipes southeast of Rydielle Ley parking. In Taelpar, find The Divine Host of Messengers on a table and Taelpar Crag on the green crates by the parking lot. In Saxham, the Almanac is on a barrel at the north farm entrance and Chronicles #1 is on the table by the southern grain silo.',
              'In Lestallum, read The Covenant on the entrance table at The Leville, the Almanac on the south edge table, and Chronicles #2 on the red table across from the noodle wagon. Find an Oracle Ascension Coin on boxes in the alley toward the power plant.',
              'In Old Lestallum, read the Almanac on the barrel outside the motel and Chronicles #5 on the bench west of Crow’s Nest. Look for two Oracle Ascension Coins around the bridge shore behind the Culless van and the southeast gas pumps.',
              'At Meldacio Hunter HQ, read The Revelation at the west table east of the green “hanna” sign and the Almanac on the metal walkway by the east entrance. Find the Rock of Ravatogh Almanac on the porch behind the Verinas Mart trailer, the Malmalam Almanac at the witch’s shop south of the entrance, and Chronicles #7 at Telghey Haven.',
            ],
          },
          {
            heading: 'Optional Leide Return Sweep (Chocobo Treasures, Checkpoint & Balouve Mines)',
            steps: [
              'Snulhend Pass & Vannath Coast: With Chocobos unlocked, climb the stone arch near Galdin Quay for a Fencer’s Anklet and sweep Snulhend Pass near the road sign for a Megalixir.',
              'Ostium Gorge & Crown City Checkpoint: Pick up an Electrolytic Condenser in the ruined village rubble between Brackham Haven and the watchtower, grab the Crestholm Channels Almanac nearby, and check inside Crown City Checkpoint by the north shack for a Mega Phoenix and the southeast red-walled enclosure for its Almanac. Watch out for the Lv. 38 Bandersnatch in the crater east of Hammerhead.',
              'Optional Dungeon — Balouve Mines (Callnegh Steps): Regular enemies are Lv. 7 Goblins, so you can safely sweep B1F–B3F for a Circlet, Rainbow Pendant, Friendship Band, Oracle Ascension Coin, Megalixir, and Mythril Shaft (plus an Emerald Bracelet on the upper boss walkway).',
              'Balouve Boss Caution: Aramusha at the bottom is Lv. 52 (175,600 HP) with Instant Death strikes (weak to Swords, Daggers, Lightning, and Light; halves Fire). Either wait until you are stronger or wear a Safety Bit, or attack from the upper walkway before slipping through the northeast wall crack at the bottom of the ladder (using Cor’s Ch. 2 key) to claim the Bow of the Clever (Royal Arm #3).',
              'Optional Dungeon — Crestholm Channels (Defer to Ch. 8+): High-danger sewer dungeon (Lv. 45–50+ recommended; boss Jormungand is Lv. 50, 184,200 HP and immune to Fire). Wait until Cindy’s Enhanced Headlights quest in Chapter 8 so you clear it in one trip.',
            ],
          },
          {
            heading: 'Optional Duscae Regional Sweep (Alstor, Wiz Post, Taelpar, Saxham & Daurell)',
            steps: [
              'Coernix Station - Alstor & Alstor Slough: Pick up an Oracle Ascension Coin between two wrecked cars across from the station, and check the west shack door for Orienteering Checkpoint A (Fire-Sauce Fillet recipe). Around Alstor Slough, grab Hardedge beside the northwest lake shack, Amethyst Bracelet on the rocky point north of Neeglyss Pond, and Chrome Bit by the western road bend.',
              'Wiz Post, Nebulawood & Malacchi Hills: Grab Prompto’s Camera Strap on the boardwalk near Café Claire and the Oracle Ascension Coin by the northwest stone wall. In Nebulawood and Malacchi Hills, look for Calamity south of Ausace Haven, Fencer’s Anklet across from Nebulawood parking, Hi-Elixir along the east rock wall, Megalixir in the shack east of Wiz Post, Iron Bangle west of Wiz Post, and Catoblepas Fang on the square stone in Fociaugh grove.',
              'Kettier Highland, Taelpar & Saxham: Pick up Assassin’s Daggers across from the Malacchi Pond fishing spot and a Megalixir east of Forgotten Pool. At Taelpar Rest Area, grab the Oracle Ascension Coin on the container along Crow’s Nest’s south wall, Bulletproof Suit near the southeast fence, Earth Gemstone southwest of Taelpar, and Moon Pendant at the end of Scotham Clough (watch for Lv. 34 Coeurls). At Saxham, jump onto the slanted farm roof for Chobham Armor and check the southeast abandoned building northeast of Saxham for the Royal Road Paella recipe.',
              'Optional Dungeons — Daurell Caverns & Costlemark Tower: Daurell Caverns (south Duscae) hides a Moogle Charm, Heliodor Bracelet, Sapphire Bracelet, and Oracle Ascension Coin, but Necromancers inside are Lv. 41 with Instant Death and Petrify — bring status-immune food (Beanball Croquettes from Pallareth Pass Checkpoint D) or wait until Lv. 40+. Costlemark Tower in Fallgrove opens ONLY at night and is the hardest pre-Ch. 15 dungeon (Lv. 55+ recommended); grab the Talisman behind the empty Tomb of the Tall and the Costlemark Almanac outside, then return later.',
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
        title: 'Cutoff: Pilgrimage and Photo Op: Disc',
        region: 'Duscae',
        kind: 'cutoff',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Finish these two quests before agreeing to follow the Chancellor in The Way of Gods and Kings. For Pilgrimage, talk to the man west or northwest of Wiz Chocobo Post, then go to the Disc overlook. For Photo Op: Disc, drive past Rydielle Ley on the highway east of Alstor Slough in bright daylight so Prompto spots it.',
        tactics: [
          'A Flower for Iris at Lambath Haven stays available in Ch. 3–15, except during Ch. 6–7 while Iris or Gladiolus is away. Give the flower to Iris at Cape Caem for a Moogle Charm.',
          'Pick up the Shield of the Just in the Tomb of the Just, west of Thommels Glade. There are no enemies inside, and the shield’s Warp-Strike can hit groups to help you earn AP.',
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
          'When you reach Lestallum with Iris, watch the woman eating outside the market plaza to learn Mother & Child Rice Bowl (+50% item drop rate). At the Rock of Ravatogh you can find a Glass Gemstone for Engine Blade III and claim the Mace of the Fierce. For the final upgrade to Ultima Blade (364 attack), get a Sturdy Helixhorn from a Duplicorn’s horn in Old Lestallum’s The Last Spiracorns hunt.',
        tactics: [
          'Eat Mother & Child Rice Bowl, then save just before approaching the Spiracorn and Duplicorn pack. Warp-Strike the Duplicorns’ horns with Hardedge or the Mace of the Fierce. Reload your save if you do not get a Sturdy Helixhorn.',
          'Buy Iron Shelf Recipes Vol. 1 at Old Lestallum (600 Gil), Vol. 3 at Burbost (1,000 Gil), and Vol. 6 at Verinas Mart - Ravatogh (1,000 Gil). Burbost also sells Dragon’s Beard line earlier than other shops.',
          'Buy the Cactuar Model at Veenon’s in Lestallum (1,000 Gil) and a Moon Pendant at Sypert Sundries (3,000 Gil). For fishing, look for a Butterfly Edge rod and Galatea reel at Rachsia Bridge.',
        ],
        routeNotes: [
          {
            heading: 'Rock of Ravatogh — Step-by-Step Summit & Tomb Route (Royal Arm #7)',
            steps: [
              'Take the right fork for Building Stone and Kettier Ginger. Keep an eye on stamina as you climb the wall; there is a Strong Bone on the second ledge on the left. Cross the rock bridge for a Tiny Feather and look for an Oracle Ascension Coin in the clearing. A Magic Flask is by the wall and stairs at the next rock face.',
              'Take the left fork for a Quality Building Stone and follow the zigzag path up past the lava. The lava can inflict Burnt; climb the flow only if you want the Ruby Bracelet or Vyv’s photo spot.',
              'Go down to the clearing and climb the wall to Owlyss Haven. Pick up the Glass Gemstone behind the Fire deposit for Engine Blade III. Remember this camp if you come back for Zu Beaks in Chapter 15.',
              'Head into the crater and follow the right wall for a side path into the Tomb of the Fierce. You can get the Mace of the Fierce without fighting a boss. Leave through the large hole in the wall and check after the second slide for an Ammonite Fossil.',
            ],
          },
          {
            heading: 'Optional Cleigne Outposts & Field Treasures Sweep (Lestallum, Burbost, Pallareth & Ravatogh)',
            steps: [
              'Lestallum & Old Lestallum: Look behind the pipe in the narrow northeast side alley off Lestallum’s main walkway for a free Magic Flask (and pick up the Coernix Oil and Ebony Regalia stickers in the market plaza). Down the east stairs of Old Lestallum by the retaining wall, grab a Glass Gemstone for Engine Blade III.',
              'Coernix Bypass & Pallareth Pass: Climb the ladder on the second pylon north of the Duscae road for an Ice Crest, check east of the Duscae fork for a Fire Crest, and look in the watchtower east of Tollhends Stronghold for Chobham Armor. Along Pallareth Pass, grab the Red Choker in the eastern S-curve bunker, check the ruined building north of Alpine Stable for Orienteering Checkpoint D (Beanball Croquettes — full status-ailment immunity!), and inspect the dartboard near the Meldacio tunnel end for a free 5 AP.',
              'Meldacio Hunter HQ & Burbost: Pick up Meldacio’s Oracle Ascension Coin on the deck beside the wood piles north of the caravan road. At Burbost Souvenir Emporium, check between the cones and wall southeast of the gas pumps for an Oracle Ascension Coin, plus Deadly Waters: Seadevil, Hot Breather: Red Dragon, and Spider Silk by the shop enclosure and fence.',
              'Verinas Mart - Ravatogh & Ravatoghan Trail: Grab the Oracle Ascension Coin by the door behind the Culless van, then sweep the western hot springs for a Ruby Bracelet (south bank), Fire Crest (north bank), and Warm Inners. On the trails nearby, look for Delta Daggers north of Rock of Ravatogh parking, Silver Bangle southeast of the Verinas Mart fork, Mega Phoenix inside the south road loop, and Hi-Elixir northwest of Lambath Haven.',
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
          'Head to Callatein’s Plunge near Burbost Souvenir Emporium in Cleigne. Pick up the Dynamo outside for Bioblaster Plus, and read the Almanac on the ledge behind the waterfall. Defeat the three Mindflayers, then claim the Swords of the Wanderer in the tomb.',
        tactics: [
          'Use polearms, daggers, Lightning, or Light; Ice deals half damage. Focus on one Mindflayer at a time and dodge the tentacle grab, which drains HP and causes Confusion. The three waves bring 3 Imps, 2 Imps, and 2 Flans, in that order.',
          'Claiming the Swords of the Wanderer unlocks Armiger, a short burst of powerful attacks that uses your Royal Arms. Attack and dodge to fill the Armiger meter, then follow the on-screen button prompt when it is full.',
        ],
        routeNotes: [
          {
            heading: 'Greyshire Glacial Grotto — Full Step-by-Step Ice Cave Route',
            steps: [
              'Outside Waterfall: Loot Dynamo treasure spot at Callatein’s Plunge (for Bioblaster Plus!) and read the Greyshire Glacial Grotto Almanac on the ledge behind the waterfall.',
              'Take the first slide, clear the Imps and get the Potion, then climb past the Rusted Bit. The second slide leads to Arachne, an Ice deposit, and a White Choker. Turn right for a Star Pendant and Fossil Shell, then collect the Carbon Bangle, the Ether by the bridge, and Fossil Wood in the crawlspace. Fight the Ronin and Imps, and check left for an Ammonite Fossil.',
              'Fire Deposit Split: Return to the Arachne room and take the right path to the Fire deposit. Check the upper ledge (Arachne, Hi-Elixir, Phoenix Down, Elixir) and lower western ice slide (Arachne, Rusted Bit, brightly lit Oracle Ascension Coin).',
              'Go north from the Fire deposit past the Flans. Check the north branch for a Friendship Band, then take the left bridge past the Lightning deposit and Ronin. Keep to the right wall to avoid sliding back down. Squeeze through the gap, beat the three Mindflayers, and enter the Tomb of the Wanderer.',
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
          note: 'Pilgrimage and Photo Op: Disc disappear when Chapter 4 starts. You would have to replay Chapter 3 to finish them.',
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
        routeNotes: [
          {
            heading: 'Optional Cauthess & Northern Duscae Sweep (+ Fast Beast Whistle AP Loop)',
            steps: [
              'Coernix Station - Cauthess & Mencemoor: Across the road from the station, grab the Oracle Ascension Coin by the stairway and read Orienteering Checkpoint C on the shack door (Ace Hunter’s Schnitzel recipe). Ride a Chocobo up the northern stone arch for a Mythril Ingot and the southern arch for a Mega Phoenix.',
              'Cauthess Rest Area: Climb to the roof of the two-story building farthest from Crow’s Nest for an Oracle Ascension Coin, and sweep the open warehouse for a Titanium Bangle, Phoenix Down, Power EX, and Mettle VX.',
              'Causcherry Plains & Rydielle Ley (Chocobo Arches): Grab an Earth Gemstone on the southeast shore of Archaean’s Mirror (for Cid’s Valiant II later) and a Mega Phoenix on the sloped rock southwest of Perpetouss Keep. Ride a Chocobo atop the Causcherry arches for a Platinum Ingot, Styling Gel, and Colorful Griffon Claw, and atop the Rydielle Ley arches for a Silver Bangle and Golden Hourglass (Stop immunity). Check the high ledges south of Rydielle for a Megalixir and the far northeast cliff trail for a Mega Phoenix (watch for a Lv. 53 Griffon).',
              'Kelbass Grasslands & Taelpar Crag Craters: Sweep the craters around Aracheole Stronghold and Cauthess for a Power Shield (north crater), Gralean Medal of Distinction (south crater), Laser Sensor (northeast of Disc parking), Mythril Shaft ×2, and Slimy Oil west-southwest of Wainterre Haven (handy for Sania’s Gigantoad quest).',
              'Fast AP Farm (Once You Get the Beast Whistle at the End of Ch. 4 & Reclaim the Regalia in Ch. 5): Equip Shield of the Just plus Blitzer’s Fanfare and Warrior’s Fanfare (built into Royal/Windows Edition). Head to the middle of Three Valleys’ western valley in Leide, blow the Beast Whistle to summon Lv. 2 Sabertusks, wait for the battle music, and clear the pack in one Shield of the Just Warp-Strike for quick AP every few seconds.',
            ],
          },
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
          'Go down into the Disc of Cauthess crater and beat at least one Dynoaevis (Lv. 18) on the ledges. Daggers, firearms, and Fire work well on these birds. Check the side ledges for a Hi-Elixir, Megalixir, and Mega Phoenix before entering the Tomb of the Mystic. The Blade of the Mystic gives 396 attack, +150 HP, +30 Vitality, and +20% Dark resistance.',
        tactics: [
          'After you get the Beast Whistle in Chapter 4, use it in Leide to call enemies. Hit groups with the Shield of the Just’s Warp-Strike to earn AP quickly.',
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
          'Fight Titan (Lv. 25, 213,000 HP) while Imperial dropships circle the crater. Win the trial to earn the Mark of the Archaean and finish Chapter 4.',
        tactics: [
          'Hold Guard when Titan winds up a slam. Follow the Parry prompt, then press Attack repeatedly to freeze and shatter his arm.',
          'Between slams, Warp-Strike the Imperial troopers to keep them off Gladiolus.',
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
            breakTrigger: 'Guard and parry Titan’s fist slam, then press Attack repeatedly to shatter his arm.',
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
    summary: 'Visit Ramuh’s Runestones (unlocking two crossover quests), clear Fociaugh Hollow, and reclaim the Regalia and Warped Wings.',
    umbraStatus: 'open-lucis',
    steps: [
      {
        id: 'ch05-01',
        title: 'Ramuh’s Runestones & Two Crossover Quests',
        region: 'Duscae',
        kind: 'side',
        recoveryStatus: 'umbra',
        details:
          'While the Empire has the Regalia, rent Chocobos at Wiz Chocobo Post and visit Ramuh’s first two Runestones. The story scene near the first Runestone opens two quests you can do now or come back for later.',
        tactics: [
          'Start Adventurer from Another World at Cauthess Rest Area. It leads to Garuda and four Vortex weapons that always land critical hits.',
          'Find Close Encounter of the Terra Kind near Coernix Station - Alstor. Finish it for Sarah’s Shortsword (326 attack), a strong sword that does not drain HP.',
          'Check Prompto’s photos when you rest. From Chapter 5 on, Gentiana can show up in one for Immortal Photobomb.',
        ],
        routeNotes: [
          {
            heading: 'Optional Stormy Duscae Chocobo Sweep (Rain-Only Spawns & Runestone Loop)',
            steps: [
              'Use the Endless Rain to Your Advantage: While the Empire holds the Regalia, Duscae stays in constant rain until Aracheole Stronghold is cleared. Gigantoads spawn reliably around Alstor Slough and Rydielle Ley — defeat them for Gigantoad Steak (unlocks Ignis’s Toadsteak Drumsticks recipe).',
              'Rain-Only Fishing Opportunities: While riding between Runestones, cast at Malacchi Pond for Phantom Snakehead or at Archaean’s Mirror for Redeye Bass, Grim Catfish, and Striped Catfish without waiting for weather changes.',
              'Runestone #1 (Eastern Alstor Slough) to Runestone #2 (Northern Rydielle Ley): Use your rented Chocobo to grab any missed Alstor Slough, Malacchi Hills, or Rydielle Ley arch treasures along the loop, and check the new Chapter 5 Chocobo Races across from Wiz Post (vs. Ignis, Full Field, and Chocobo Hoops: Rocky Road) for extra medals and Chocobo pears.',
            ],
          },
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
              'Pick up a Rusted Bit, Ancient Dragon Tooth, and Fossil Shell near the entrance. Squeeze through the gap and crawl through for an Allural Shallot, an Oracle Ascension Coin in the bright beam of light, and an Oracle Card (+60 Magic) tucked behind a small rock in the same room. Check the intersection spot (Fossil Wood, Iron Bangle, or Amethyst Bracelet) before dropping from the ledge for Thieves’ Way.',
              'The right fork has a Fire deposit and a second Rusted Bit. Take the west fork to its dead end for a Magic Flask. Head north past the Ice deposit, squeeze through for an Ammonite Fossil, then take the left (west) cavern path and check the small eastern outcrop for a Potion (or Elixir / Phoenix Down).',
              'Follow the spiral down past the Hobgoblins, Imps, Mindflayers, and Thunder Bombs, and grab the Titanium Bangle. At the sunlit fork, check southeast for a Blue Choker and northeast for a Debased Banknote. Continue northwest past the Ancient Dragon Tooth.',
              'Go through the crawlspace to the Lightning deposit and equip Toad protection. Defeat Naga (Lv. 30, 30,700 HP), then head east-northeast to claim the Mark of the Fulgarian.',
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
          'Sneak into Aracheole Stronghold at night to get the Regalia back. Inside the large roofed hangar, collect Gravity Well in the southwest shack and read Ω-File M.E. 745-X-24th in the northwest shack. Defeat MA-X Maniple (Lv. 23, 35,200 HP) and keep its Warped Wings for Cindy.',
        tactics: [
          'Use greatswords, machinery, or Lightning against MA-X Maniple. Light does no damage.',
          'When the Summon prompt appears, hold the indicated button to call Ramuh. The Astral clears the courtyard and earns Divine Intervention.',
          'Keep Gravity Well for Cid. You can find a Hydraulic Cylinder for Gravity Well Plus north of Fort Vaullerey in Chapter 6, in Room 7 of the nine-room puzzle in Chapter 13, or from MA-X Patria.',
        ],
        routeNotes: [
          {
            heading: 'Aracheole Stronghold — Full Base Treasure Sweep (Safe After Reclaiming the Regalia)',
            steps: [
              'Inside the Roofed Hangar: Grab Gravity Well in the southwest shack, read Ω-File M.E. 745-X-24th in the northwest shack, and check the northeast catwalk for an Ether.',
              'Northwest Exit & Fuel Depot: Climb the watchtower right outside the northwest hangar door for a Bulletproof Suit, then follow the northwest base wall southwest to the fenced fuel depot for an Electrolytic Condenser.',
              'Stealth Yards & Generator Area: Check behind the tarped boxes near the east wall and atop the containers by the second warp tower for two Mythril Shafts, grab a Chrome Bit on the table in the shack northeast of the water tower, a Mega Phoenix in the shack left of the generator entrance, and a Laser Sensor northeast of the northern catwalk.',
              'Extra Shacks: Check the side shacks and southeast corner for a Magitek Booster, Muscle Stimulant ×2, Reflex Enhancer ×2, and a Superior Restorative.',
            ],
          },
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-max-maniple',
            weakness: 'Greatswords, Machinery, Lightning',
            resist: 'Light (Null)',
            keyDrop: 'Warped Wings. Pick up Gravity Well in the southwest shack, too.',
            breakTrigger: 'Break the legs, then follow the prompt to summon Ramuh.',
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
        title: 'Camp and Take Photos with Iris',
        region: 'Cleigne',
        kind: 'missable',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Iris joins as a fifth party member on the way to Cape Caem. Camp and finish any nearby Photo Ops you want her in before you finish the lighthouse scenes. Iris leaves the party when you depart Cape Caem and will not join again in this run.',
        tactics: [
          'This is a good time for Cleigne hunts and side quests. Iris heals with Moogle throws and can land Link-Strikes with Noctis even when he uses a Royal Arm.',
        ],
      },
      {
        id: 'ch06-02',
        title: 'Fort Vaullerey — Noiseblaster, Ω-File, Unstable Stabilizer & Boss: Aranea',
        region: 'Cleigne',
        kind: 'boss',
        details:
          'Go into Fort Vaullerey during Imperial Infiltration. Pick up Noiseblaster, read Ω-File M.E. 745-XI-25th in the west shack, and look just north of the base for a Hydraulic Cylinder. Defeat Aranea (Lv. 26, 46,500 HP) and keep the Unstable Stabilizer for Cindy.',
        tactics: [
          'Aranea takes normal damage from all weapon types and no damage from Light. When she leaps for Highwind, Warp-Strike her in midair to trigger an Aerial Parry. Attack while she is on the ground and Vulnerable.',
          'Cid needs a Magnetron for Noiseblaster Plus. MA Hoplomachus has a 5% chance to drop one. You can also find one in the northwest cell at Zegnautus Keep after getting the Lv. 3 keycard in Chapter 13, or at Insomnia’s first Imperial base in Chapter 14.',
        ],
        routeNotes: [
          {
            heading: 'Fort Vaullerey — Post-Battle Treasure Sweep (Sniper Rifle Cerberus & Base Loot)',
            steps: [
              'Walk back in through the north gate after defeating Aranea to loot the base freely with zero stealth pressure.',
              'Sniper Rifle Cerberus (Noctis Exclusive): Check inside the shack along the northeast wall for the sniper rifle Cerberus — its scoped shots deal massive appendage-break damage on tough hunts and Menace bosses.',
              'Outer Wall & Southeast Depot: Warp through the southeast fence to the warp point and check the shack west of it for an Electrolytic Condenser. Grab a Laser Sensor in the shack west of the north gate, plus two Mythril Shafts (eastern fence path and top of the southwest watchtower).',
              'Base Consumables & Exterior: Climb the pipes near the southwest watchtower for a Flesh Fortifier (plus Magitek Booster, Muscle Stimulant, and Reflex Enhancer in the base shacks). Outside the base, jump the northeast outer fence from the west retaining wall for a Megalixir, check the outer south wall for an Imperial Medal of Honor, and grab the Hydraulic Cylinder just north of the fort for Gravity Well Plus.',
            ],
          },
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-aranea',
            weakness: 'Neutral (Aerial Parry counter)',
            resist: 'Light (Null)',
            keyDrop: 'Unstable Stabilizer. Pick up Noiseblaster at the fort, too.',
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
          'On the way to Cape Caem, stop at Malmalam Thicket if you are ready for a detour. Read the Almanac at the witch’s shop south of the entrance and Chronicles #7 at Telghey Haven. Defeat Bandersnatch (Lv. 38, 75,800 HP) for a Monster Claw (100%) to make Force Stealer II. Open the Tomb of the Pious for the Scepter of the Pious (+150 Magic).',
        tactics: [
          'Bandersnatch Weaknesses: Polearms, Machinery, Lightning. Hold Guard on its lunge for easy Parry Link-Strikes.',
        ],
        routeNotes: [
          {
            heading: 'Malmalam Thicket — Step-by-Step Forest Route',
            steps: [
              'Exterior & Entry Path: Outside along Maidenwater’s eastern riverbank, check the southernmost point for an Oracle Ascension Coin (plus a Mega Phoenix and Mythril Shaft nearby). Inside the thicket, loot Giant Crab Pincer, then grab Thunderbolt (a strong 345-attack Lightning Greatsword!) right along the main entry path just past it.',
              'Left Dead End & Brook: Detour left into the dead-end clearing for Malmashroom ×3 and Prismatic Dust, check the rock on the path to the stream (Sapphire Bracelet, Pendulum, or Prismatic Shard), turn right past the Fire deposit for an Oracle Ascension Coin, and rest at Kellebram Haven.',
              'Upstream & Tomb: Swim upriver, check the south ledge for Delta Daggers and northeast of the Lightning deposit for a variable accessory spot (Star Pendant, Golden Hourglass, or Hi-Elixir). Climb the waterfall slope for a Moon Pendant, defeat Bandersnatch for the Monster Claw, and enter the tomb for the Scepter of the Pious.',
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
        title: 'Arrive at Cape Caem — Lighthouse Outpost, Cookbook & Datalogs',
        region: 'Cleigne',
        kind: 'story',
        details:
          'Meet Talcott, Iris, and Cid at Cape Caem Lighthouse. Read the Cape Caem Almanac on the barrel behind the house, buy Iron Shelf Recipes, Vol. 4 at Cape Caem JM Market, and sweep the lighthouse and seaside road before finishing Iris’s Chapter 6 departure scenes. (Note: Tony’s Carrot Farm in Living off the Land and the cat quest A Feline Feast unlock when you return in Chapter 8.)',
        tactics: [
          'Buy Iron Shelf Recipes, Vol. 4 (1,000 Gil) at Cape Caem JM Market right away (and Fine Cleigne Wheat / Cleigne Darkshell for future Lasagna al Forno).',
          'Before talking to Cid to finish the lighthouse scenes, double-check that you have finished any Iris camp scenes or Photo Ops you want.',
        ],
        routeNotes: [
          {
            heading: 'Optional Leirity Seaside & Cape Caem Treasure Sweep',
            steps: [
              'Leirity Seaside (Road to Cape Caem): Grab Silver Bangles at Leirity Seaside parking and at the far east rock along Spelcray Haven’s beach, check the cliff fissure right beside Spelcray Haven for an Earth Gemstone (for Valiant II), and inspect the giant tree trunk in the grove north across the road from Cape Caem for Tenebraen Oak.',
              'Hidden Getaway House & Yard: Pick up a free Magic Flask behind the kitchen counter, grab the Regalia Crest and Lucian King’s Crest decals upstairs, check the rim of the well north of the front entrance for a Glass Gemstone, and check the outpost for Orienteering Checkpoint E (Golden Egg Galette recipe).',
              'Lighthouse & Cliffs: Pick up Oracle Ascension Coins behind the south side of the lighthouse by the bench and inside the lighthouse, check the southeast cliff trail south of the house for a Shattered Timepiece, and sweep the southwest trail from the vegetable garden for a Mega-Potion and Debased Silverpiece.',
              'What Unlocks When You Return in Chapter 8: Talk to Iris on the porch in Chapter 8 to open free sleeping in the house and Living off the Land (Tony’s Carrot Farm), check behind the lighthouse for the cat quest A Feline Feast (Sky Gemstone), inspect the grave southeast of the house for the Crownsguard decal, and take the elevator to the basement for a Heliodor Bracelet.',
            ],
          },
        ],
        pickupChecks: caemLoot,
        afterGate: {
          title: 'Before Completing the Cape Caem Lighthouse Scenes (End of Ch. 6)',
          recoveryStatus: 'chapter-select',
          note: 'Iris leaves the party when you finish Cape Caem. You can come back to the shops and Chapter 8 carrot farm later, but finish Iris’s scenes and photos now.',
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
          'Aranea joins at Vesperpool while Gladiolus is away. Take the Photo Op: Lakefront picture at the Vesperpool parking area now. You can camp with Aranea here, too. The photo opportunity disappears when she leaves after Steyliff Grove.',
        tactics: [
          'Bert’s Bobbers ’n’ Stuff on the Vesperpool shore sells the Death Spin rod (12,000 Gil), Nereid reel (9,600 Gil), and Dragon’s Beard line (500 Gil). At Meldacio Hunter HQ, consider Durandal (10,000 Gil), Orichalcum (8,000 Gil), and Iron Shelf Recipes, Vol. 7 (2,000 Gil).',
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
              'In the first clearing, collect the Strong Bone and the Megaphone (a Gladiolus accessory at the middle of the north wall). Find an Oracle Ascension Coin by the west wall, Silver Ore to the south, and Dino’s Ruby Stone at the east wall.',
              'Leave the clearing to the southwest and take the left fork past Pectriche Haven. Check for Super Baleen, a Talisman, and the Burrower: Abyss Worm lure. Fish for Platinum Myrltrout at Myrlwood Falls.',
              'Take the west path past the Gold Bangle and defeat Treant (Lv. 38, 71,000 HP). Pick up the Mega Phoenix, then enter the Tomb of the Rogue for the Star of the Rogue. Myrlwood Fireflies appear here at night.',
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
              'Read the Steyliff Grove Almanac on the rubble inside. Go left past the Skeletons and Chrome Bit, then west and south to the Reaper and open door. Check the balcony to the south for a Rusted Bit and to the north for a Magic Flask. Another Rusted Bit is down the stairs.',
              'Let the left bridge drop you into the room below, take the Mega Phoenix to the south, and loop back upstairs. Step onto the center platform to bring down the bridges. Defeat the Iron Giant and Crème Brûlée, then check the north door for a Mythril Shaft and go east then south for an Ether.',
              'Backtrack now that the rubble has moved. Go west for a Phoenix Down and drop through the loose floor tile to fight an Iron Giant and two Liches guarding a Sapphire Bracelet. The east path has a Megalixir.',
              'From the center platform, go north then east for a Hi-Elixir and check south for a Rare Coin. Go west past the bridge and Ether to the round room with the inactive Daemonwall hunt portal (Rank 9).',
              'Check the north room for a Knight’s Anklet and Elixir, and the west room for a Talisman. Go south, west, then south past the two Liches. Check the east dead end for an Oracle Ascension Coin. Beat Quetzalcoatl, then pick up the Mythril Ore and Allural Shallot.',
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
          'Cross the bridge and pick up the Silver Bangle behind the fuse box just inside the entrance. Equip the Thermal Suit and keep it for its Fire immunity. Rejoin Gladiolus and defeat the two waves of Goblins and Garchimaceras within five minutes to earn the Mythril Component.',
        tactics: [
          'Use Light weapons such as Durandal or Orichalcum from Meldacio Hunter HQ, or Warp-Strike from one enemy to the next to beat the timer.',
          'Leave and return for Holly’s quests. Start with Steam Valve Inspection (8 valves), then take Power to the Pylons and Holding Back the Dark. You can play Episode Gladiolus now without spoiling later chapters.',
          'With all four party members back, camp at Capitis Haven to start Liege of the Lake. Fish on Vesperpool’s East Bank in the morning. At Fishing Lv. 10, look for the large double-blue circle in the northeast.',
          'For Liege of the Lake, use the Tranquility rod, Llymlaen or Dragon Drain reel, and Dragon’s Beard line. Try Stinker: Great Malboro or Giant Needle 10,000: Gold Gigantuar and eat Kupoberry Cheesecake when you have it. Stop reeling whenever the tension icon appears or the fish changes direction.',
        ],
      },
      {
        id: 'ch08-02',
        title: 'Unlock Regalia Type-D & Optional Stronghold Sweep (Formouth / Perpetouss)',
        region: 'Leide',
        kind: 'side',
        recoveryStatus: 'umbra',
        details:
          'In Royal or Windows Edition, examine the plans inside the Hammerhead garage to start Into Uncharted Territory. Enter the Norduscaen Blockade through the narrow gap across from the parking spot, collect all four off-road tires, and return them to Cindy so she can fit the Regalia Type-D for off-road driving (in the older base game with patch 1.12, Cindy can fit it from Chapter 3 without the tire quest). Formouth Garrison also opens now in northeast Leide: pick up Drillbreaker and Ω-File M.E. 746-II-3rd, and keep the Strange Engine for Cindy.',
        tactics: [
          'Clear the 3 cross-country Type-D time trials in Leide, Duscae, and Cleigne anytime from now onward for Speed Daemon!',
          'Keep working through Cindy’s five standard Regalia quests too (her Enhanced Headlights in Crestholm Channels keep daemons away at night), and note Ω-File M.E. 755-VI-23rd sits in the northeast watchtower outside Perpetouss Keep.',
        ],
        pickupChecks: formouthLoot,
        checkIds: ['ach-xv-24'],
      },
      {
        id: 'ch08-03',
        title: 'Lestallum — Choose an Ingredient in A Need for Noodles',
        region: 'Cleigne',
        kind: 'missable',
        missable: true,
        recoveryStatus: 'chapter-select',
        details:
          'Talk to Gladiolus by the Cup Noodles truck in Lestallum. You only get one choice: Meat sends you after a Lv. 35 Rogue Behemoth, Shrimp sends you after a Lv. 40 Rogue Karlabos, and Egg sends you after a Glimmering Zu Egg. Choose Meat or Shrimp for a unique Bestiary entry. You will need to replay the chapter later for both entries and a full 219/219 Bestiary.',
        tactics: [
          'Use non-elemental greatswords or shields against the Rogue Behemoth (it halves Fire). Use Ice, swords, or polearms against the Rogue Karlabos.',
          'Camp once to cook the quest dish. This replaces regular Cup Noodles (+30 Strength, +300 HP) with Cup Noodles (real taste), which gives +80 Strength, +500 HP, and +20% EXP.',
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
          'Take the Cape Caem Lighthouse elevator down to the harbor and read Cosmogony 15:2 “Nadir” at the bottom of the dock stairs. After the farewell scene, speak to Cor a second time for his Magic Flask before you board. If you miss it, you will have to replay the chapter to get it.',
        tactics: [
          'Living off the Land (Tony’s Carrot Farm) and A Feline Feast (the cat behind the lighthouse — rewards a Sky Gemstone for Circular Saw Plus) unlock here in Chapter 8. Plant Caem Carrots, rest one night to harvest 3–5 carrots, then run a couple of hunts or quests to refresh the soil.',
          'Trade 2 Caem Carrots to Tony for Ulwaat Berries and take them to Coctura at Mother of Pearl in Galdin Quay to finish Berried Memories. Order Tenebraen Berry Opera (12,000 Gil) to learn Memory Lane Pastry (+500 Magic).',
          'Wait for Cor’s Magic Flask pickup message before speaking to Cid to sail to Altissia.',
        ],
        routeNotes: [
          {
            heading: 'Tony’s Caem Carrot Trades & All 4 Cid-Upgradable Weapons (Unlocks in Ch. 8)',
            steps: [
              'Trade Rates: 1 Carrot = 500 Gil (skip), 2 Carrots = Ulwaat Berries (repeatable — only source in the game), 3 Carrots = 5 Regalia Stickers (random without duplicates), 4 Carrots = 4 Cid-upgradable weapons (random without duplicates — save before talking to Tony and reload if you want a specific weapon first).',
              'Force Stealer (4 Carrots) → Force Stealer II: Needs a Monster Claw from Bandersnatch in Malmalam Thicket or the Ostium Gorge crater (100% drop).',
              'Plunderers (4 Carrots) → Plunderers II: Needs a Barbed Scythe from Killer Wasps in Malmalam or Ravatogh (take Threat from the Thicket at Meldacio or Deadly Extermination at Ravatogh).',
              'Valiant (4 Carrots) → Valiant II: Needs an Earth Gemstone — pick one up on the southeast shore of Archaean’s Mirror, south of Taelpar Rest Area, beside Spelcray Haven, behind the oil derrick in Fodina Caestino (Ch. 10), northwest of Tenebrae’s dropship ramp (Ch. 12), or in Insomnia’s north arcade (Ch. 14).',
              'Absorb Shield (4 Carrots) → Absorb Shield II: Needs Spiked Armor — break a Skarnbulette’s back in Hammer the Cannibals (Cauthess Rest Area) or pick one up north of the closed train station in Chapter 14 Insomnia.',
            ],
          },
        ],
        pickupChecks: altissiaDeparture,
        afterGate: {
          title: 'Before Sailing to Altissia (Chapter 8 → 9)',
          recoveryStatus: 'chapter-select',
          note: 'Finish A Need for Noodles and collect Cor’s flask before you sail. You can come back to Lucis for the other items on the list later.',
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
        title: 'Altissia, Calling Umbra & the Royal Vessel',
        region: 'Accordo',
        kind: 'story',
        recoveryStatus: 'umbra',
        details:
          'Explore Altissia by gondola and meet Gentiana at The Leville hotel. This unlocks Call Umbra: choose it at a lodging that offers it to go back to past Lucis or Altissia without losing quest or hunt progress. Call Umbra again at a lodging to return to the present.',
        tactics: [
          'Get the Royal Vessel keys from Cid and take the boat out for Maiden Voyage. At Maagho, order Fine Caviar Canapé to learn Royal Banquet Canapé and look for A Lost Painting, the Chadarnook hunt.',
          'At Altissia JM Market, buy Iron Shelf Recipes Vol. 8 for Kupoberry Cheesecake, Vol. 9 for Golden Chocobo Tart, and Talcott’s Cactuar Sculpture (3,000 Gil each). Buy Vol. 5 at Old Gobunant’s Boat (1,200 Gil).',
          'Take A Second Sea God from the Altissia docks and sail toward the circling seabirds to see Bismarck and earn Narwhal Watching. Catch all four Royal Vessel fish; Styrial Bluefin Tuna teaches Scientia-Style Sushi.',
          'Stay in The Leville’s Royal Suite for 30,000 Gil to earn 3× the EXP you have saved up.',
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
          'Save before betting at Totomostro Arena. Trade 85,000 medals for Llymlaen, the best fishing reel, or 45,000 for Big Master Typhon, a lure for Pink Jade Gar. Give Alessio 40 Oracle Ascension Coins for a Ribbon and buy Talcott’s Cactuar Sculpture at Altissia JM Market (3,000 Gil).',
        tactics: [
          'Read The Crystal on Maagho’s counter, the Altissia Almanac on a table at Touellia, and Altar of the Tidemother on the bench behind the west edge of The Leville.',
          'For Talcott’s collection, get the Statuette at Wiz Chocobo Post (500 Gil), the Model at Veenon’s Trading (1,000 Gil), and the Sculpture here (3,000 Gil). The free Effigy is behind the northwest building at Formouth Garrison in Chapter 15.',
        ],
        pickupChecks: altissiaArchives,
        linkedShopIds: ['shop-05', 'shop-06'],
      },
      {
        id: 'ch09-03',
        title: 'Cutoff: The Summit — Get All Four Coins from Camelia',
        region: 'Accordo',
        kind: 'cutoff',
        missable: true,
        recoveryStatus: 'chapter-select',
        pickupChecks: [summitCoins],
        details:
          'Save before entering the estate to talk to First Secretary Camelia Claustra. Aim for 20 or more points to get all 4 Oracle Ascension Coins; do not count on 19 points. Follow the choices below for 27/27.',
        tactics: [
          'During Into the Fray afterward, choose the commanding tone for 10 extra AP.',
        ],
        routeNotes: [
          {
            heading: 'The Summit — Choices for 27/27 Points',
            steps: [
              'Choose “Express gratitude” (+3), then “Show concern for Accordo” (+2).',
              'Choose “Tell the truth” (+2), then “Be truthful” (+1).',
              'Choose “Show concern for the city”, then “Cut to the chase” (+5 total).',
              'Choose “Agree to help evacuate” (+4), then “Act confident” (+3), then “Agree amicably” (+3).',
              'Choose “Remain silent” twice (+4) for 27/27. If you picked “Return the threat” instead, choose “Put up a strong front” or “Show understanding” (+3 total), for 26/27.',
            ],
          },
        ],
      },
      {
        id: 'ch09-04',
        title: 'The Hydraean’s Wrath — Boss: Leviathan',
        region: 'Accordo',
        kind: 'boss',
        details:
          'Fight Leviathan (Lv. 42, 290,000 HP) over flooded Altissia. Victory earns the Mark of the Hydraean and the Ring of the Lucii. Keep the ring for later.',
        tactics: [
          'In phase one, Leviathan resists 90% of damage. Warp between the floating stone pillars to dodge Tidal Wave, and hold Guard when you see the Parry prompt.',
          'In phase two, use Awakened Armiger: hold Attack and keep using aerial Warp-Strikes. Noctis cannot die during this part of the fight.',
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
        title: 'Before Leaving Altissia for the One-Way Train Route',
        region: 'Accordo',
        kind: 'cutoff',
        recoveryStatus: 'chapter-select',
        details:
          'Make a manual save before the end of Chapter 9. Chapters 10–13 take you through Niflheim by train. Umbra cannot bring you back to those stops once you leave, so finish each stop’s checklist before you move on.',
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
          'Do not sit next to Prompto yet: that sends you straight to Cartanica. Walk north through the passenger cars, read the newspapers, and take all three items below first.',
        routeNotes: [
          {
            heading: 'Three Pickups Before Sitting Down',
            steps: [
              'Find the Hi-Elixir on the floor by the west exit just past the private cabins.',
              'Take the Remedy from the west counter north of the dining-car radio.',
              'In the car north of the dining car, check the hatch in the southeast corner for the Gralean Medal of Distinction.',
            ],
          },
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
          'Before taking the elevator down to Fodina Caestino, read the Cartanica Datalog on the green bench between the trains. Read Fodina Caestino in the southernmost car of the parked western train. Accept both station quests, Chocobaby Roundup and Caestino on Camera.',
        tactics: [
          'For Chocobaby Roundup, look beside the western train, inside the sleeper corridor, between the southern buildings, and down the stairs by the elevator doors. Find all four chicks for 2,500 EXP and Curiel Greens.',
          'Check the Cartanica weapons vendor for Blood Sword or Thunderbolt before taking the elevator.',
        ],
        routeNotes: [
          {
            heading: 'Cartanica Station Platform — Full One-Time Sweep',
            steps: [
              'Datalogs: Cartanica (green bench between trains) & Fodina Caestino (southernmost car of parked western train).',
              'On the platform, look in the bins east of the north train door for a Mega Phoenix. The Ether is between the containers and Magna Fortia, and the Beautiful Bottle is at the far northwest end.',
              'Check the stair landing for a Rare Coin and Broken Harmonica. Take the Mythril Shaft at the bottom, and find the Chrome Bit and the fourth chick by the elevator doors.',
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
          'Camp at Plantagh Haven in present-day Fodina Caestino to learn Chilled Food Tin. Camping in Past Lucis after calling Umbra does not teach it. In daylight, defeat Falxfang (Lv. 28), get all four Caestino on Camera photos, and pick up Rough Scales. After dark, find Gurangatch (Lv. 29) in the flooded basin.',
        tactics: [
          'Use Fire, greatswords, or swords against Falxfang and Gurangatch. Open the Bestiary in Archives and check for both entries before leaving.',
        ],
        routeNotes: [
          {
            heading: 'Fodina Caestino — Exact Pickups & All 4 Caestino on Camera Spots',
            steps: [
              'Pick up the Titanium Bangle uphill behind the starting point. On the way down, get the Hi-Potion and check the puddle by the northwest bulldozer for Rough Scales, which Gurangatch can also drop. Find the Mega-Potion and pick up the Earth Gemstone for Valiant II behind the oil derrick.',
              'Look for Strong Bone, Mega Phoenix, and Star Pendant in the basin. The first photo spot is upstairs by a Megalixir.',
              'Camp at Plantagh Haven for Chilled Food Tin, then take the second photo from the rock below camp. Take the northeast fork for the third photo, Generator Key, and Ruby Bracelet.',
              'At the backup generator, pick up Splendid Building Stone and the Remedy by the chasm railing. Take the fourth photo at the southwest Ice pool. Pick up the other Remedy by the west guardrail before fighting Malboro.',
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
          'Restore the generator and defeat Malboro (Lv. 38, 35,000 HP; it revives once at 8,750 HP). Take the Katana of the Warrior from the tomb, then ride back up. Turn in both Cartanica quests before speaking to the conductor.',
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
            breakTrigger: 'Clear the Malborooms. Follow Ignis’s Fire prompt when Malboro revives at 25% HP.',
            danger: 'Sprint out of the Bad Breath cloud or wear a Ribbon to block the status effects.',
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
          'Defend the moving Magna Fortia express train from two waves of Imperial troops. Clear the roof with fast swords or Lightning spells, then Warp-Strike the armored tank turret.',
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
          'Warp from one assault craft to the next and defeat the Shock Troopers. Move away when they fall: they self-destruct. Destroy the Magitek artillery attacking the front of the train before the timer runs out.',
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
          'Chase the intruder through the passenger cars toward the front of the train. There are no missable items or Datalogs on this train. At Tenebrae Station in the next chapter, look for three missable Datalogs and a Sky Gemstone.',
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
          'Do not talk to Biggs and Wedge to leave until you have all three Datalogs. Read Cosmogony: The Ring on the bench by Aranea up the southeast stairs. Find Tenebrae on the wooden crate near the southeast end of the platform. Walk past the dining car and sleeping car to the back of the parked train for Ghorovas Rift.',
        tactics: [
          'The sleeping car is your last easy chance to call Umbra before Chapter 13. Use it if you need to stock up to 99 Elixirs or Phoenix Downs or buy Durandal or Orichalcum from Meldacio Hunter HQ.',
        ],
        routeNotes: [
          {
            heading: 'Tenebrae Station — Full Platform Pickup Sweep & Dining-Car Radios',
            steps: [
              'Look north of Maria for a Sky Gemstone for Circular Saw Plus. Find the Earth Gemstone for Valiant II northwest of the dropship ramp.',
              'Datalogs (3 Missables): Cosmogony: The Ring (SE up stairs), Tenebrae (SE platform crate near end of parked train), and Ghorovas Rift (rear of parked train behind sleeping car).',
              'Listen to both broadcasts on the dining-car radio before leaving Tenebrae. You cannot hear them from the train later.',
              'Look behind the Magitek armor for a Magitek Booster, northeast of the little girl for a Flesh Fortifier, and in the northwest corner for a Muscle Stimulant. The Reflex Enhancer is at the far southeast end, and the Mega Phoenix is between the trains.',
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
          'When the train stops in the canyon, check both ends before you sit on the stool. Take the Mega-Potion from the southwest front vestibule. Then head northeast past the dining car to the other end.',
        tactics: [
          'Get the Elixir in the second vestibule and the Chrome Bit at the hatch past the sleeping car. The cargo car has a Mega Phoenix, Debased Banknote, Hi-Elixir, and Rusted Bit. In the Regalia car, pick up the Electrolytic Condenser and Gralean Medal of Distinction, then return to the story marker.',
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
          'Use Phase against attacks from the front and parry the flying claw. Back away or roll clear of the tailspin.',
          'Phase through the first pass of parallel lasers, but stay clear of the emitters. Roll through the second pass, which crosses the first; Phase will not work. For the sweeping beam, roll against its direction or run behind Deathclaw.',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-deathclaw',
            weakness: 'Shields, Machinery, Fire, Holy',
            resist: 'Ice (Halved)',
            keyDrop: 'Elixir (8%) + Trident of the Oracle',
            breakTrigger: 'Parry the flying claw and attack from behind for Blindside Links.',
            danger: 'Roll through the second pass of lasers. Roll against the sweeping beam or get behind Deathclaw.',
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
          'Stay with Noctis when the game offers to switch to Gladiolus and Ignis in Chapter 13, Verse 2. Switching gives you no exclusive items and skips Noctis’s 17 missable Datalogs, Haywire Axeman, and rare parts for Cid. You can play Verse 2 later by choosing Special on the Main Menu.',
        tactics: [
          'You can now use the Ring of the Lucii. Hold Death to drain about 5% of maximum MP each second; a kill restores 50% of maximum HP. Dodge with the ring equipped to counter with Holy and restore 15% of maximum MP. A perfect dodge restores 40%, deals 15× damage, and knocks the target down. Alterna uses the whole MP bar.',
          'Listen to all three broadcasts on the Dormitorium radio. Use the south door to the rest room past the three-panel power puzzle, before taking the first warehouse elevator.',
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
          'On the tracks entering Gralea, turn east and look behind the Regalia for an Oracle Ascension Coin. The west boxcar has a Mythril Shaft. In the warehouse and upper hangar, follow the route below for Old Book #1, the three parts for Cid, the Tempered Shield, the Ω-File, and the Lv. 30 Haywire Axeman. Do not drop to the lower level until you have them all.',
        tactics: [
          'Get Old Book #1 in the northeast storeroom. Once you drop from the upper hangar, you cannot go back for it with Umbra. You would have to replay Chapter 13.',
          'Check Imperials in the Bestiary for Haywire Axeman and Ω-Files in Archives for M.E. 746-VII-29th before you leave the upper hangar.',
        ],
        routeNotes: [
          {
            heading: 'Zegnautus Keep — Warehouse Part 1 (Lv. 1→3) & Pre-Fall Hangar Route',
            steps: [
              'After picking up the coin behind the car and Mythril Shaft in the west boxcar, check the streets for a Rare Coin, Hi-Elixir, Elixir, Mega Phoenix, Laser Sensor, and Debased Coins.',
              'In the warehouse, look in the northeast storeroom for Old Book #1 and a Mythril Shaft. Take the Lv. 1 Security Card, then collect the Megalixir and Shattered Timepiece. The Lv. 2 Keycard is in the west room.',
              'Go past the cells to the east room for a Magitek Core (Drillbreaker Plus). Fight Uttu and take the Lv. 3 Keycard. Check the southeast cell for a Mythril Shaft and the northeast cell for a Debased Banknote. Defeat the Snaga in the northwest cell for the Magnetron pickup (Noiseblaster Plus).',
              'In the upper hangar, look on the ramp for a Dynamo (Bioblaster Plus), then beat Haywire Axeman and get the Tempered Shield. Read Ω-File M.E. 746-VII-29th on the northeast crates and take the Generator Keycard.',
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
          'Take the Sword of the Father (+100 Strength and +100 Magic) and read Letter from Ravus 1, 2, and 3 beside it. After you get the Lv. 4 card, read Ω-File M.E. 746-X-30th in the room west of the rest room. Pick up the Safety Bit in the dark warehouse. Follow the nine-room puzzle route for five reports, a Hydraulic Cylinder, and two more reports near the vending machine.',
        tactics: [
          'The entrance is Room 6, which starts open to Room 5. Use the control panels in Room 5 to change which doors open: run A only, then A+B, then A+C, then B+C to reach the Room 9 exit (never turn on A+B+C together or every door locks).',
        ],
        routeNotes: [
          {
            heading: 'Lower Warehouse (Lv. 4) & the Nine-Room Puzzle',
            steps: [
              'After picking up the sword and letters, get the Megalixir and Magitek Booster at the poison gas panels. Pick up the Lv. 4 Keycard by the vending machine. Take the Ω-File and Chobham Armor in the room west of the rest room, then use the elevator to escape the stalker.',
              'In the dark warehouse, take the Safety Bit before the stalker appears, or use Alterna to drive it away. Also pick up the Megalixir and Rare Coin.',
              'Door pairs: A opens 5–2, 2–1, 5–6, and 7–8. B opens 6–3 and 5–8. C opens 1–4, 2–3, and 8–9.',
              'Turn on A only. From Room 5, go through Room 2 for Photosensitivity and Broken Harmonica, then to Room 1 for the Panel B Keycard.',
              'Turn on A+B. Go through Room 6 to Room 3 for National Defense Policy, the Panel C Keycard, and a Hi-Elixir.',
              'With A+B still on, go back to Room 5, then to Room 8 for Mass Disappearance, West Gralea Quarantine, and a Gralean Medal. Continue to Room 7 for a Hydraulic Cylinder and Mega-Potion.',
              'With A still on, turn B off and turn C on (A+C). Go from Room 5 through Rooms 2 and 1 to Room 4. Take Military Applications and a Muscle Stimulant.',
              'Switch to B+C and go from Room 5 through Room 8 to the exit in Room 9. In the vending room beyond it, read North Gralea Quarantine Report and Magitek Research Facility Damage Report before moving on to the Lv. 5 area.',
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
          'Before touching the Crystal, collect the last five Chapter 13 Datalogs: Researcher’s Writing: 16th-V and 28th-VI (Level 5 side chamber), both copies of Wallbreaker Wave Test Report (Level 6 console room), and Ω-File M.E. 747-I-14th (war room north of the blue hologram). Confirm you have all 17 missable Datalogs (3 Ω-Files, 3 Letters, 11 Reports) before riding up to the hangar boss.',
        routeNotes: [
          {
            heading: 'From the Level 5 Keycard to the War Room',
            steps: [
              'In the side chamber off the Level 5 Keycard room, read Researcher’s Writing: 16th-V and 28th-VI, and pick up the Mega Phoenix.',
              'Defeat Foras (Lv. 35, 45,000 HP) with shields, polearms, Lightning, or Light.',
              'Past the Level 6 Command Center elevator, read both copies of Wallbreaker Wave Test Report in the console room. They count separately even though they have the same title.',
              'After you rejoin Gladiolus and Ignis, check the war room north of the blue hologram for Ω-File M.E. 747-I-14th and the Bulletproof Suit. Head east to pick up Old Book #2 from the jail cell.',
            ],
          },
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-foras',
            weakness: 'Shields, Polearms, Lightning, Holy',
            resist: 'Fire (Halved)',
            keyDrop: 'Crusader’s Anklet (3%)',
            breakTrigger: 'Defeat Alberich first. Parry the long charge and aim for the back horns (+40% damage).',
            danger: 'Phase through quick wing swipes. Wear protection against Stop for the surprise attack.',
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
          'Defeat Ravus (Lv. 44, 275,000 HP) in the Central Hangar. Continue to the Crystal chamber to receive the Mark of the Draconian. Once you finish Chapter 13, you can play Episode Prompto without spoiling the story.',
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
            breakTrigger: 'Parry the dash, sword beam, and last hit of his three-hit combo. Attack from behind for Blindside Links.',
            danger: 'Roll away from tentacles and the Dark blast he adds after losing about 20% HP. After he loses about 70% HP, Point-Warp away from the shockwave.',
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
          'If you skipped camping in Chapter 10, camp in the present at Lachyrte Haven along Vannath Coast for your last chance to learn Chilled Food Tin. At Hammerhead, go inside Takka’s Pit Stop before leaving for Insomnia and read both missable Datalogs: Geophysical Survey of Atmospheric Conditions on the counter and Study on the Nature of Photophilic Particles in the southeast back room.',
        tactics: [
          'Pick up the Red Choker on the stool behind the counter, Old Book #3 on the garage patio table, the Shattered Timepiece in the east debris, and the Oracle Ascension Coin on the shed roof (reached from the west tanks).',
          'Open Reports in Archives and confirm you have all 13 of 13 reports (and all 24 missable Datalogs) before riding to Insomnia.',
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
          'Follow the Insomnia subway and ruins to the Kingsglaive Base Camp. Pick up the West Underpass Key, the Flamebreath Cannon on the southeast crates, and the Old Book on the upstairs table. Finish all three base camp quests — Relics of the Empire, A Glaive Out of Time, and Crown City Without a King — before the Citadel Gate fight so Cor joins you in Phase 2.',
        tactics: [
          'Omega (Lv. 119, 555,300 HP) patrols the plaza east of LR Station and ignores you unless you attack. Walk past it now and return in Chapter 15 once you have endgame gear.',
          'Talcott’s A Gift from Cid opens in Chapter 15 and unlocks a replica Regalia Type-D with unlimited fuel inside Insomnia.',
        ],
        routeNotes: [
          {
            heading: 'Expanded Insomnia — All 3 Base Camp Quests, Stealth Route & Treasure Sweep',
            steps: [
              'A Glaive Out of Time (woman by the barracks): collect 10 Crown City Batteries around Vesperway for The Wanderer’s Talisman. West (2 Ariadnes): west-side planter, west-northwest alley, north-edge rubble. Southwest: median at the marker, north near the parked car, south intersection. Northwest: planter west of the marker, flooded street between the bus and van, east-edge rubble. North (Behemoth King): median at the marker.',
              'Crown City Without a King (woman by the escalators): zoom out for all five photos to earn The Clever’s Talisman. Shoot (1) the golden base of the northwest subway plaza memorial, (2) the ruined building and rubble in the LR Citadel Station Exit 5D alcove, (3) the Esterway Park statue, (4) the gold monument south of Imperial Base #3 (adjust your angle if it will not register), and (5) the center of the royal monument southwest of Vesperway.',
              'Relics of the Empire (Cor, then Josef UPSTAIRS — the map marker can look like the ground floor): clear all three Imperial bases for The Tall’s Talisman. At Base #1, sneak past the front tower, go north to the tower, warp to the upper west tower, head downstairs, wait behind the stationary guard, and pick up the Magnetron at the back fence.',
              'Assault Base #2 and loot the Wizard Shield, Magitek Shield, Chobham Armor, and Dragoon Lance over the east fence. At Base #3, finish the timed stealth route and collect the Magitek Suit, Mythril Shaft, and the Megalixir on the tower.',
              'City treasures: Underpass Master Key (LR Station corridor), Platinum Ingot (planter south of the southeast Citadel), Circlet (Exit 5D crack), Champion’s Anklet (+100 Vitality, south-southwest of Vesperway), two Fire Crests, four Megalixirs, Dynamo (dropship south of the Post Office), Spiked Armor, Earth and Glass Gemstones, Imperial Medal, and Beetle Shell. Royal and Windows Edition also include a Rotten Splinterbone pickup in Insomnia.',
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
          'Clear the Behemoth King if it patrols the avenue, then fight Cerberus (Lv. 45, 103,400 HP per phase across two phases) at the Citadel gate for Tri-Headed Triumph. Pick up the glowing Trihead Heart accessory off the ground right after winning before moving forward.',
        tactics: [
          'Use greatswords, shields, Ice, or Light. Cerberus ignores Fire damage and cuts Lightning in half.',
          'Wear the Thermal Suit or use Ice Enhancement, warp to streetlamps during the Fire pillar attack, and pick up Trihead Heart right off the courtyard floor.',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-cerberus',
            weakness: 'Greatswords, Shields, Ice, Light',
            resist: 'Fire (Null), Lightning (Halved)',
            keyDrop: 'Missable: Trihead Heart (+1,000 Max HP, Null Fire). Pick it up off the floor.',
            breakTrigger: 'Warp-Strike Cerberus 3 times when it climbs the gate posts for a Special Parry. Cor joins in Phase 2.',
            danger: 'Phase 2 ignites and adds Burnt to every hit. Watch for the gate-post leap and magma balls.',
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
          'Open Options and confirm Difficulty is set to Normal before stepping into the courtyard. Defeat the three Black Flans first (step 1 for Ulric’s Kukris), then beat Ifrit (Lv. 46, 99,500 HP) on Normal to unlock Chosen King.',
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
          'Inside the Citadel, defeat the three Rulers of Yore: The Fierce (Lv. 48, 154,350 HP), The Rogue (Lv. 50, 126,700 HP), and The Mystic (Lv. 53, 147,500 HP). After defeating The Fierce, pick up the Tempered Shield on the north counter and the Rune Earring on the southwest sofa. Save before riding the elevator, then follow the route below to spawn the Lv. 85 Psychomancer for Ulric’s Kukris (234 attack, 13 crit, +282 HP, +24 MP, +48 Magic).',
        tactics: [
          'The Fierce is weak to Lightning and Holy. Phase through mace combos, parry its overhead Warp-Strike, and Free-Warp away from gravity spheres. When Gladiolus takes over at low HP, time one clean Shield Parry instead of mashing.',
          'The Rogue is weak to firearms, machinery, and Holy, and cuts Fire, Ice, and Lightning in half. Parry its vanishing ambush, avoid exploding purple afterimages (Poison), and finish with Prompto’s Crackshot.',
          'The Mystic is weak to Fire and Holy, and cuts Ice and Lightning in half. Wear Confusion protection, Free-Warp out of the tornado, and parry Warp-Strikes. Ignis finishes Phase 1; Noctis ends Phase 2 in the air.',
          'If Psychomancer does not appear on your first run, you can trigger it cleanly on a spare Chapter 14 replay later.',
        ],
        routeNotes: [
          {
            heading: 'Ulric’s Kukris — How to Spawn the Lv. 85 Psychomancer',
            steps: [
              'Defeat the three Black Flans before Ifrit, defeat Ifrit, enter the Citadel, and defeat The Fierce.',
              'Walk to the Citadel elevator until the objective changes to “board the elevator”, then stop without boarding and walk back outside.',
              'Defeat the two Red Giants outside the Citadel. Head northeast past the yellow car, turn south, and defeat Arachne.',
              'Open the gate to the nearby subway, turn west, and defeat the Eternal Troopers and Salpinx. Return to street level.',
              'Head east to defeat Yojimbo, then north to defeat two Nagarini. Walk back to the main road in front of the eastern station to fight the Lv. 85 Psychomancer. If it is not there, check the red vending machine in the F-shaped alcove just south of the road.',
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
          'Load your clear save into Chapter 15 and save it into TWO separate manual save slots right away. Chapter Select lets you replay an earlier chapter, but it resets all side quests, all 102 hunts, Hunter Rank, dungeon clears, map fog, parking spots, Regalia Type-D and Type-F, and Ezma’s Sealbreaker’s Key. Your levels, gear, Royal Arms, Ascension Grid, recipes, fish log, Datalogs, and Bestiary stay intact. Always use Umbra instead of Chapter Select for normal postgame travel.',
        tactics: [
          'Your big Chapter 14 EXP payout has not been tallied yet when Chapter 15 starts. Call Umbra to Altissia and sleep in The Leville’s 3.0× Royal Suite before resting anywhere else.',
          'In Past Lucis during Chapter 15, morning shifts from 07:00 to 06:00, giving you an extra hour of daylight. Wait to visit Longwythe’s Crow’s Nest Diner for Let Sleeping Mountains Lie until you finish side-quest chains and start Menace Beneath Lucis if you want every quest-giver in the bonus scene.',
          'If you ever use Chapter Select on a spare save slot, basic Regalia upgrades carry over and the Engine Blade and Drain Lance re-add automatically, while Type-D, Type-F, the Sealbreaker’s Key, and chapter pickups reset. Umbra and the Royal Vessel only work if you pick Chapter 9 or later, and Umbra stays locked during story lockouts in Chapter 11, late Chapter 12, most of Chapter 13, and early Chapter 14.',
          'Read Chronicles #8 (The Hero of Saxham) west of Three Valleys parking, and talk to Talcott in Present Insomnia for A Gift from Cid (the replica Regalia Type-D).',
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
          'Clear the four optional dungeons required for postgame sealed doors: Balouve Mines (Bow of the Clever), Daurell Caverns, Crestholm Channels, and night-only Costlemark Tower (Sword of the Tall). Collecting all 13 Royal Arms earns Faithful Heir. Then inspect the Founder King statue outside Keycatrich Trench to get the Founder King’s Sigil accessory.',
        tactics: [
          'Equipping Founder King’s Sigil upgrades standard Armiger into Armiger Unleashed — a high-damage stance with its own special moves that can break the 9,999 damage cap and pierce endgame armor (unlocks The Power Within). Pair it with Armiger Accelerator and Sword of the Father.',
          'Remember that The Good Chamberlain (hidden in regular Costlemark Tower, auto-Potion) is different from The Grand Chamberlain (found later in Fociaugh’s sealed dungeon, auto-Elixir).',
        ],
        routeNotes: [
          {
            heading: 'Balouve Mines (B1F–B4F) — Bow of the Clever (Royal Arm #3)',
            steps: [
              'Collect the Rainbow Pendant and Silver Ore on B1F, then take the stairs to B3F for two Chrome Bits, a Megalixir, and a Circlet on the west catwalk. Climb down the fan ladder, grab the Friendship Band behind the elevator, and ride up to B2F (you get knocked back down to B3F).',
              'Follow the north tracks for two Gold Ore, climb down the west catwalk ladder, and head northwest to fight Aramusha (Lv. 52, 175,600 HP — wear Instant Death protection). Check the northwest fence for an Oracle Ascension Coin and the excavator for a 25% chance at Champion’s Anklet.',
              'Climb both ladders and go southwest for an Emerald Bracelet. Return to the bottom of the lower ladder, squeeze through the northeast wall crack behind the blocks, and head east for the Tomb of the Clever and the sealed door.',
            ],
          },
          {
            heading: 'Daurell Caverns — How to Reach the High Scaffold',
            steps: [
              'Follow the southeast tunnel and drop down two ledges. Pick up the Moogle Charm on the island in the toxic water, check the southwest branch for a Heliodor Bracelet and fishing spot, then go southeast past the Necromancer and Ronin for Assassin’s Daggers (north ledge) and an Oracle Ascension Coin (east fork).',
              'To unlock the high ladder for the sealed door, kill every enemy except one in the Iron Giant and Necromancer room, weaken the last enemy to low HP, Point-Warp onto the high south-wall scaffold, and stay up there until your teammates finish it off. Climb back up afterward for a Sapphire Bracelet and Hardedge.',
            ],
          },
          {
            heading: 'Crestholm Channels — All 4 Switches & Enhanced Headlights',
            steps: [
              'Switch #1: Climb down the entrance ladder, head southeast, and take the left stairs to Control Panel #1 on the upper walkway. Nearby you can grab a Red Choker (crawlspace), Scraps of Mystery IV (four-way southeast corner), Hero’s Shield, Wyvern Lance, an Oracle Ascension Coin down the daemon grate, and Cindy’s Enhanced Headlights down the stairs in the third sewer from the left.',
              'Switch #2: Keep going past the Enhanced Headlights grate floor to Control Panel #2 in the next small room. Kick down the ladder and drop into the water: the northeast fork has a Moogle Charm and the southwest fork has a Target Scope (Lv. 35+).',
              'Switch #3: Slide past the ladder (Gelatins and Yojimbo), take the northeast slide down to Nagarini, then go south and up the stairs into the southwest square room. Climb the east wall ladder, squeeze along the pipe past Ereshkigals for Blood Sword, take the northeast ladder (Black Flan and Auto-Changer), then climb the southwest and top ladders to Control Panel #3 on the left.',
              'Switch #4 and Jormungand: Return to the four-way fenced hub, take the third passage from the left, drop down, take the northwest fork, and go left (southwest) up the short stairs through the winding hall to the northeast room for an Elixir and Control Panel #4. Drop through the floor hole, follow the pipe to the green northeast door, and beat Jormungand (Lv. 50, 184,200 HP).',
              'Fast return route later: go down the entrance ladder, head north, clear the Bussemands, climb the south ladder to the four-way hub, drop down the southeast path, jump into the drainage tube (skip the ladder), take the stairs, and go through the green door to the bottom floor.',
            ],
          },
          {
            heading: 'Costlemark Tower (Night Only) — Cube Maze, Jabberwock & The Good Chamberlain',
            steps: [
              'Keep Dino’s A Treasure Beyond Measure set as your active quest or the Emerald Stone will not appear. Loot the upper halls for Radiant Lance, Thieves’ Way II, Orichalcum, Durandal, an Oracle Ascension Coin, Platinum Bangle, Moogle Charm, and the Costlemark Almanac.',
              'In the cube maze, avoid the red warp tile (it sends you back to the entrance, though defeated enemies stay gone unless you rest). Start by pushing the only active corner block (southeast) to reach a Red Giant and Flans room, then take the portal back up. Each wrong turn adds another Red Giant (a third wrong turn also adds Nagarini).',
              'Exact final puzzle path: push the east block (not south), clear the Bussemands, go northeast, then east twice (Yojimbo and Galvanades), then southeast twice (Gelatin). Continue north, west, drop down (Bussemands), go north twice (Bussemands), drop to the floor, go north (Ereshkigals), and drop to Jabberwock (Lv. 58, 201,200 HP here; Lv. 66, 238,200 HP in its hunt — bring Petrify protection) to claim the Sword of the Tall.',
              'For The Good Chamberlain, take the red warp tile back up, then drop off the west wall ledge near the third room (past Thieves’ Way II), defeat Yojimbo and two Galvanades, and pick up the accessory.',
            ],
          },
        ],
        checkIds: ['arm-03', 'arm-10', 'ach-xv-05', 'ach-xv-25'],
        linkedArmId: 'arm-10',
        linkedBestiaryId: 'enemy-jabberwock',
      },
      {
        id: 'ch15-03',
        title: 'Formouth Garrison, Regalia Type-F & Pitioss Ruins',
        region: 'Cleigne',
        kind: 'postgame',
        recoveryStatus: 'umbra',
        details:
          'Clear Formouth Garrison (Drillbreaker, Ω-File M.E. 746-II-3rd, and defeat MA-X Dux for the Strange Engine and Magitek Core) and pick up Talcott’s Cactuar Effigy behind the northwest white building. Finish Cindy’s five quests and Into Unknown Frontiers to upgrade the Regalia into the flying Regalia Type-F airship (infinite fuel; unlocks Regalia Pilot). Always save before taking off because crashing causes an instant Game Over!',
        tactics: [
          'To reach Pitioss Ruins (a solo, combat-free 3D platforming dungeon), eavesdrop on Lestallum’s glowing east window between 21:00 and 05:00 for Stealing the Past and ask the Verinas Mart tipster. Fly over the mountains from the south holding Land and brake to touch down on the Hulldagh Pike dirt strip.',
          'Pick up the Magitek Core, 50,000 EXP quest reward, and Pitioss Almanac outside, then wait until nighttime (20:00–05:00) to enter. Clear all 9 chambers for Genji Gloves, Black Hood, and 68 Oracle Ascension Coins — expand the walkthrough below during your run.',
          'SAVE IMMEDIATELY ON EXIT! Before touching the car, save on foot. Only take off heading north (heading south always crashes), or simply choose “Return to rest point” or tow the car to Hammerhead.',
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
          'Talk to Randolph in Lestallum’s northeast alley to tackle five escalating weapon hunts: Bennu (Lv. 55, 198,300 HP, Iron Duke), Malbodoom (Lv. 65, 244,300 HP, Dragoon Lance), two Sir Tonberries (Lv. 75, 372,700 HP each, Ziedrich), Phalaris (Lv. 85, 435,900 HP, Soul Saber), and Naglfar (Lv. 120, 875,700 HP, Zwill Crossblades). You can also repeat the Lv. 45 Garuda fight at Perpetouss Keep to craft all four auto-crit Vortex weapons.',
        tactics: [
          'Bennu is weak to polearms, machinery, and Lightning, ignores Holy, halves Ice, drains Max HP, and drops Jet-Black Beak. Malbodoom is weak to daggers and Ice, and halves greatswords, Fire, and Holy — leave Fire greatswords behind.',
          'Sir Tonberries are weak to daggers and Holy and halve Fire, Ice, and Lightning. They do not inflict Instant Death; their lantern attacks deal pure Fire damage.',
          'Phalaris is weak to greatswords and halves shields, polearms, Fire, Ice, and Holy (break its horn for Large Hollowhorn). Naglfar resists 50% of every weapon except Royal Arms, but takes +50% damage from Fire, Ice, and Lightning — farm Zu Beaks from Owlyss Haven for Limit-Break Elemancy.',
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
          'Menace Dungeons are eight secret multi-floor combat gauntlets hidden behind locked stone doors inside Lucis’s dungeons. Once you clear Balouve, Daurell, Crestholm, and Costlemark, talk to Ezma at Meldacio Hunter HQ for the Sealbreaker’s Key to unlock all eight doors. Conquer them in order for the Hunter’s Medal: Keycatrich (20F), Greyshire (30F), Fociaugh (20F — grab The Grand Chamberlain on 6F NE-2), Daurell (30F), Balouve (20F — Apocalypse and Death Penalty), Steyliff (100F — save at 90F Hepplecamp Haven and break Mictlantecihuatl’s wings for Rotten Splinterbone), Crestholm (30F), and Costlemark (60F, NO ITEMS allowed).',
        tactics: [
          'Four rules apply in every Menace dungeon: the mini-map is turned off (compass only), you cannot flee or summon Astrals, entering any odd floor seals the door behind you (all branches and camp Havens are on even floors), and “Return to rest point” is disabled inside (use “Return to entrance” to leave).',
          'Read all 23 glowing Monoliths at the Menace camp Havens to help reach 76 of 94 Datalogs. Before entering Room 1 of Costlemark Menace, you can still step back into regular Costlemark Tower to use items.',
          'For Costlemark’s NO ITEMS run, bring Healcast spells, equip Ignis with The Grand Chamberlain, put Ribbons on the party, and cook Lasagna al Forno or Scientia-Style Sushi. On 34F (4 Iron Giants), use the Magitek Exosuit (30 minutes of invincibility), strong Blizzaga spells with the 26F Hypno Crown, Star of the Rogue from a distance, Gladiolus’s Impulse, or Armiger Unleashed. Parry defensively on 36F (4 Braindrainers), never melee crouching Elder Coeurls on 48F, and cook Fire immunity at 50F before 60F Bilröst.',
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
          'Take on the four biggest endgame bosses: (1) Adamantoise (5,624,400 HP for Adamantite Bangle, Longwythe’s Peak, and Tortoise Toppler) using Armiger Unleashed or Ring of the Lucii Death. (2) Omega in Expanded Insomnia (Lv. 119, 555,300 HP for Rare Metal and Through the Dimensional Rift): avoid hitting its antenna! It takes 2× damage, but hitting it triggers Berserk, raising a Stop barrier and making Omega IMMUNE to Royal Arms and Armiger while dropping its 99% resistance to normal weapons. Instead, break all 4 legs with Royal Arms to make Omega Vulnerable and open a Head Cross-Chain. (3) Melusine at night in O Partner, My Partner (Magitek Suit, Death Penalty, Faded Letter, and Love Turned Tragic). (4) MA-X Angelus-0 from dropships north of Hammerhead (5% Magitek Suit V2).',
        tactics: [
          'Against Omega, focus on the legs, head, and back with Royal Arms like Trident of the Oracle or Armiger Unleashed. If teammates trigger Berserk, switch to Prompto’s firearms or keep moving for 20–30 seconds until it wears off, and stay inside the plaza so Omega does not reset.',
          'Finish Sania’s seventh Frog quest and the Chapter 15 Ayakashi hunt for guaranteed Ribbons before farming MA-X Angelus-0.',
        ],
        bossQuickCards: [
          {
            enemyId: 'enemy-omega',
            weakness: 'Break all 4 legs for Vulnerable and Head Cross-Chain. Use Royal Arms or Lightning during the normal phase.',
            resist: 'On the body, Lightning deals a reported 80% damage (20% resistance); some guides list 20% damage. Normal weapons, Fire, and Ice deal 1%. It absorbs Light and is immune to Royal Arms while Berserk.',
            keyDrop: 'Rare Metal (100% — +500 Strength, −500 Vitality, −90% Max HP, Break Damage Limit)',
            breakTrigger: 'Avoid the antenna (2× damage triggers Berserk) and break all 4 legs with Royal Arms.',
            danger: 'Berserk Stop forcefield, homing missiles around 70% HP, and leaving the plaza resets the fight.',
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
          'Wrap up all 102 Hunts and 293 Stars (Rank 10 Alleyway Jack awards Dark Matter Bracelet), 80 side quests (Weaving a Tapestry), at least 76 of 94 Datalogs (Pursuit of Knowledge), all four Lv. 10 Skills, and 50 Ascension Grid nodes. Finish all four Story DLC Episodes (Gladiolus, Prompto, Ignis including Extra Verse, and standalone Episode Ardyn for an A+ rank), plus Comrades goals if available on your platform.',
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
