import type { AchievementEntry, DlcEpisodeEntry, GuidePlatform } from '../types/guide';

export interface PlatformComradesRow {
  platform: GuidePlatform;
  label: string;
  totalDisplayed: number;
  baseCount: number;
  dlcCount: number;
  obtainableNow: number;
  discontinuedCount: number;
  comradesNote: string;
}

export const PLATFORM_COMRADES_MATRIX: PlatformComradesRow[] = [
  {
    platform: 'steam',
    label: 'Steam (Windows Edition)',
    totalDisplayed: 97,
    baseCount: 50,
    dlcCount: 47,
    obtainableNow: 97,
    discontinuedCount: 0,
    comradesNote:
      'ALL 97 achievements remain 100% obtainable! Built-in Comrades stays inside the main client and all 10 Comrades achievements can be cleared offline with AI bots.',
  },
  {
    platform: 'win-store',
    label: 'Windows Store (PC)',
    totalDisplayed: 97,
    baseCount: 50,
    dlcCount: 47,
    obtainableNow: 97,
    discontinuedCount: 0,
    comradesNote:
      'ALL 97 achievements remain 100% obtainable! Built-in Comrades works fully offline with AI companions on Windows Store.',
  },
  {
    platform: 'xbox',
    label: 'Xbox One / Xbox Series X|S',
    totalDisplayed: 97,
    baseCount: 50,
    dlcCount: 47,
    obtainableNow: 87,
    discontinuedCount: 10,
    comradesNote:
      '10 integrated Comrades achievements were permanently discontinued when Comrades split into a standalone app (Dec 2018). No downgrade workaround exists on Xbox—87/97 is the modern 100% cap.',
  },
  {
    platform: 'ps4',
    label: 'PS4 / PS5 (Royal Edition)',
    totalDisplayed: 98,
    baseCount: 51,
    dlcCount: 47,
    obtainableNow: 88,
    discontinuedCount: 10,
    comradesNote:
      '98 total trophies (51 Base including Platinum plus 47 DLC). Base Platinum is 100% obtainable! On current updates, the 10 main-list Comrades trophies are discontinued without rolling back to game update 1.26; Standalone Comrades has its own separate 16-trophy list.',
  },
];

export const DLC_EPISODES: DlcEpisodeEntry[] = [
  {
    id: 'dlc-01',
    title: 'Episode Gladiolus',
    safePlayPoint: 'After Chapter 7 (when Gladiolus rejoins in Chapter 8)',
    spoilerRisk: 'Low (Ch. 8+)',
    bundledInRoyal: true,
    trophyCount: 7,
    mainRewards: 'Genji Blade (426 ATK Greatsword) & Rugged Attire (500,000+ Score Attack) carried into the main game',
    missableOrRankNote:
      'All 48 items (Picker-Upper) and all 19 columns (Column Colossus) must be collected/uprooted in a single playthrough! Score Attack requires 1,000,000 points for A New Blademaster.',
    checklistSummary: [
      'Complete trials on Normal (Shield of the Chosen King) & perform 5 Link-Strikes with Cor (Master and Pupil).',
      'Collect all 48 items (check checkpoints: 19 → 26 → 43 → 48) and uproot all 19 stone columns in one run.',
      'Clear Cor’s Final Trial (Transcendence) — stay close, parry normal swings, and use Glaive Arts for brief invincibility during his red shield-break mode.',
      'Score 500,000 (Rugged Attire / No Pain, No Gain) and 1,000,000+ in Score Attack (A New Blademaster).',
    ],
    walkthroughSections: [
      {
        title: 'All 19 Stone Columns (Column Colossus — Single Run, Uproot Even If Unused)',
        items: [
          'Columns 1–5 (Path to Perdition, post-Camp #2 Bulette + Wyvern clearing): 4 along the outer cliffs, 1 shaded inside the cave before crawling through.',
          'Columns 6–7 (On Wings of Fire — Enkidu arena): 2 inside the arena — uproot BOTH before climbing out.',
          'Columns 8–10 (Know Thine Enemy — soldier room past pedestal): 3 inside the room.',
          'Columns 11–12 (Know Thine Enemy — Bandersnatch bridge arena): 2 inside the bridge arena.',
          'Columns 13–15 (Know Thine Enemy — double-Bulette ledge arena): 2 on the entry side, 1 on the far side by torches/crates.',
          'Columns 16–18 (Know Thine Enemy): #16 in the post-Camp #3 semicircle hall before the crawlspace; #17 inside the Inannaduru wall-daemon room; #18 on the cliffside beside Item #39 Hi-Potion before the Trial 3 sword.',
          'Column 19 (Flames of the Smelter — Humbaba arena): 1 inside the arena — uproot BEFORE exiting!',
        ],
      },
      {
        title: '48 Items Checkpoint Counts (Picker-Upper — Single Run)',
        items: [
          '19/48 — End of The Well-Tempered Gladio (before touching Trial 1 sword).',
          '26/48 — End of Path to Perdition (Item #24 sits on the south ledge above crates; #25 inside the cave with Column 5; #26 by the fallen soldier).',
          '43/48 — End of Know Thine Enemy before Humbaba (Item #35 at Column 15; #36 hidden UNDERNEATH the wooden bridge; #41 Phoenix Down west up stairs; #42 rock alcove; #43 SW corner).',
          '48/48 — To Serve as Shield final cave before Gilgamesh (#44–45 on trail/torch; #46–48 inside final cave north/SE/north walls).',
        ],
      },
      {
        title: 'Score Attack (1,000,000 pts) & Cor’s Final Trial (Transcendence)',
        items: [
          'Timers: 10 min per segment (15 min for Trial 3). No saves, no Cor, no pickups; unused items grant end-of-run bonus. Hold Guard ~1s then release to reliably Parry non-red swings toward a 4.0x multiplier, then open boss phases with 4.0x Rage Dual Master (press Attack on timing prompt after Maelstrom — avoid letting it land the killing blow for max bonus).',
          'Score Attack pacing benchmarks: aim for about 50,000 after Hallway 1, 180,000 after the Skeleton room, 300,000 after Nergal, 450,000 after Enkidu, 600,000+ after the Bandersnatch bridge, 800,000 entering Humbaba, and 850,000+ before Gilgamesh.',
          'Cor’s Final Trial (fixed 3 Potions and 1 Phoenix Down): stay close so he stops throwing projectiles, parry normal swings for a 3-hit counter, and trigger Glaive Arts for brief invincibility during his red shield-break mode. In Phase 2, parrying his red-prompt move and holding Attack can lock Cor into a repeating spin cycle.',
        ],
      },
    ],
    tags: ['dlc'],
  },
  {
    id: 'dlc-02',
    title: 'Episode Prompto',
    safePlayPoint: 'After Chapter 13 (when Prompto rejoins the party)',
    spoilerRisk: 'High (Post-Ch. 13)',
    bundledInRoyal: true,
    trophyCount: 7,
    mainRewards: 'Lionheart (Firearm) & Tundra Attire carried into the main game',
    missableOrRankNote:
      'Dogged Rider (3-star gold on all 3 Snowmobile Time Trials) is the toughest DLC trial—story snowmobile upgrades do NOT carry over! Kaiser Behemoth (Emperor of the Angoris) spawns ONLY at 15:00.',
    checklistSummary: [
      'Complete Episode Prompto on Normal (Unbreakable Bonds): grab Lumen Flares in the north side of the defense-node room for Barbarus (Ice → Fire at 50% HP), and hold turret fire on Immortalis’s core then circular drills (no overheat!).',
      'Earn 3 stealth kills in the opening facility (Unseen Assassin: hall guard, catwalk sniper, nearby patrol), 30 Crackshot kills (Sharp Shooting), and 10 Selfie Shot photos (Field Photographer).',
      'Rest at Decratom Haven until 15:00 to spawn and fell Kaiser Behemoth (An Emperor Deposed).',
      'Defeat Aranea in Intensive Training (The Dragoonslayer) and earn 3 stars on all 3 Snowmobile Time Trials (Dogged Rider).',
    ],
    walkthroughSections: [
      {
        title: 'Snowmobile Time Trials — 3-Star Cutoff Times (Dogged Rider)',
        items: [
          'Slippery Slalom: 1:12.00 – 1:13.00.',
          'Avalanche Ambush: 1:25.00 – 1:30.00.',
          'Snowglide Run: 1:16.00 – 1:17.00.',
          'Pro Mechanics: Story upgrades do NOT carry over. Mash boost right as the countdown hits "1" for a launch boost, hug yellow speedshards tightly, AVOID ALL RAMPS (airtime slows you down and ruins landings), and try first-person camera for tighter steering.',
        ],
      },
      {
        title: 'Kaiser Behemoth (15:00 Spawn) & Aranea Intensive Training',
        items: [
          'Kaiser Behemoth (Emperor of the Angoris): Rest at Decratom Haven until the top-right clock reads 15:00. Aranea cannot die—combo Starshell + Aranea’s Highwind for 3–4 Crackshots, and grab infinitely respawning Alea Bazookas from the wooden shed aiming straight at its face (green reticle).',
          'Aranea (Intensive Training — The Dragoonslayer): Shoot her midair with the SMG during Highwind to stun her, rush in with Prompto’s melee blade / Crackshot, and unload Trigger-Happy at point-blank range.',
        ],
      },
    ],
    tags: ['dlc'],
  },
  {
    id: 'dlc-03',
    title: 'Episode Ignis (+ Extra Verse)',
    safePlayPoint: 'POSTGAME ONLY (contains major endgame spoilers!)',
    spoilerRisk: 'Full Endgame (Postgame Only)',
    bundledInRoyal: true,
    trophyCount: 7,
    mainRewards: 'Spelldaggers (main game weapon) & Unkempt Hair / Attire',
    missableOrRankNote:
      'Altissian Ambassador (all 15 documents) is missable within a run—the true point of no return is boarding the boat after the Tigiano defense ("Hop in the boat", when Document #13 spawns)! Clear the main scenario first to unlock Extra Verse ("Play Along" from the pre-final-battle autosave preserves your items).',
    checklistSummary: [
      'Complete Episode Ignis on Normal (A Noble Sacrifice) and collect all 15 Altissian documents BEFORE boarding the boat (Altissian Ambassador).',
      'Clear 10 Spelldagger kills (Hidden Power), 10 Counterstrike kills (Swift Retaliation), and 100 Total Clarity kills (Master of the Elements).',
      'Unlock Extra Verse from the Episode Ignis menu (or reload the decision autosave and choose "Play Along" to keep your items) and finish the alternate ending (Another Path).',
      'Achieve A+ Rank against Noctis in the Friendly Match at Hammerhead (A New Protagonist — 30+ max combo, finish before 15:00).',
    ],
    walkthroughSections: [
      {
        title: 'All 15 Altissian Documents (Archive Order — Grab Before "Hop in the Boat"!)',
        items: [
          '#1 Proposal for Operation: Tidequeller — Pacente Park (NW), east plaza under black tarp overlooking water. · #2 Petition for MA-X Aureus Changes — Gattodana District (SW), under green tarp in main plaza. · #3 Broken Magitek Core — Madrana Street (central), by crashed dropship.',
          '#4 Magitek Rifle — East of Pacente Park across canal, north of ruined gondola station by fallen Imperials. · #5 Magitek Appendage — South-central round cathedral, NW balcony (hookshot up). · #6 Magitek Axe — Deutatuo Residential District (NE), near Axeman fight. · #7 Imperial Banner — Deutatuo (NE), near Bannerman.',
          '#8 Tattered Plushie — East of Erteno Residential border, climb rubble on north side of crashed dropship. · #9 Family Portrait — Tigiano District (SE), table near southern ruined gondola station. · #10 Civilian Evacuation Orders — South-central round cathedral, east balcony (drop from main roof).',
          '#11 Soldier’s Letter — West of Aracleo border near canal, red bench on south wall of yellow building. · #12 Note from Prompto — Aracleo District, green crate beside resting spot. · #13 Note from Gladiolus — Finangia District, green crate across from resting spot (ONLY spawns once objective says "Hop in the boat"!).',
          '#14 Letter to Camelia — Strip between Deutatuo & Tigiano near curved overpass; east through arch from gondola station, on north crates. · #15 Bottled Message — NE Tigiano, west of undamaged gondola station in rubble by red-and-white water pole.',
        ],
      },
      {
        title: 'Extra Verse Dialogue Choices (Another Path) & Noctis Friendly Match (A+)',
        items: [
          'Extra Verse (unlocks after clearing the main scenario; also reachable from the pre-final-battle autosave by choosing "Play Along"): Fight the Chancellor for 4 minutes, then pick "Risk Your Life" (up to 2x to chip extra HP at the cost of healing items) or "Sacrifice Your Life" (forced on 3rd prompt, or pick immediately — empowers Ignis for 4 min to unlock Another Path). ("Give Up" triggers the 3rd/Game Over ending.)',
          'Friendly Match vs. Noctis (A+ Rank — A New Protagonist): reach a 30+ max combo and finish before Ravus intervenes at 15:00 real-time (unless Noctis is below 20% HP). Watch for phase shifts at 80% (Elemancy and Parry), 50% (Armiger — use a technique for brief invincibility), and 25% (Ring of the Lucii — rush in close to interrupt).',
          'Billboard & Corner Loop: when Noctis warps onto the east billboard, hookshot up and clear the button prompt for 3,000 damage (once). Run to the southwest corner fence by the trailer and land a 30+ Flamebound combo when he hits Stasis; when he leaps onto roofs, hug the south wall plants and fire Stormbound Total Clarity near the third-to-last parking spot, then reset west to recharge.',
        ],
      },
    ],
    tags: ['dlc', 'missable'],
  },
  {
    id: 'dlc-04',
    title: 'Episode Ardyn (Sold Separately!)',
    safePlayPoint: 'POSTGAME ONLY (major backstory & final-chapter spoilers)',
    spoilerRisk: 'Full Endgame (Postgame Only)',
    bundledInRoyal: false,
    trophyCount: 7,
    mainRewards: 'Rakshasa Blade (Sword) & Ardyn’s Ensemble carried into the main game',
    missableOrRankNote:
      'SOLD SEPARATELY from Royal & Windows Editions! Top rank for Return of the Founder King is A+ ("Absolutely Astounding")—achievable on Easy OR Normal (The Nightmare Ends strictly requires Normal, so a single Normal run or Normal + Easy cleanup is safest). Hat shop cosmetics have NO achievement/trophy! Note: Bahamut appears only in a cutscene here (playable boss is in Comrades).',
    checklistSummary: [
      'Complete Episode Ardyn on Normal (The Nightmare Ends), deliberately clearing ALL 7 Insomnia sector amplifiers (only 3 are mandatory!) for Insomnia Insurgence.',
      'Daemonify 100 enemies (King of the Daemons), land Royal Retribution 10x (Fallen Savior), use Flame Astral skills 10x (The Pyreburner’s Keeper), and unlock every Descension node (Mastering the Darkness).',
      'Optional lore: read all 10 dated Chief Besithia’s Journal entries during Awakening (bedroom, lounge, hallway, Verstael’s library/catwalk).',
      'Hit A+ in all 9 ranking categories (allowing at most two A’s OR one B; any C drops you to A) for Return of the Founder King.',
    ],
    walkthroughSections: [
      {
        title: '7 Amplifiers, Safety Helmet & West-Road Daemonification Farm',
        items: [
          '7 Sectors (Insomnia Insurgence): Destroy each amplifier’s 4 manafonts to awaken its Royal Guardian (use your Flame Astral summon to melt Guardians fast). Clearing a sector reveals local map treasures. Buy the Safety Helmet hat (7,500 yen, SW / lower-right rooftop hat shop west of SE amplifier) for durability.',
          'Daemonification & AP Loop: strike enemies 5 times to trigger the Daemonify prompt (or trigger it from a knockdown, Big Phantom, or Rising Phantom). After clearing all 7 amplifiers, run north and south along the far-west road to spawn endless squads of 2–3 Lucian soldiers until you reach 100+ Daemonifications and unlock every Descension ability (buy Spectral Charge and Meteor Strike early, then Rising Phantom and row 3).',
        ],
      },
      {
        title: 'Exact 9-Category A+ ("Absolutely Astounding") Thresholds',
        items: [
          'Rule: A+ overall requires A+ in all 9 categories with at most TWO A’s OR ONE B (any C immediately caps you at A). Make backup saves before Awakening’s Flame Astral fight and before entering the Citadel gate!',
          'Target numbers: Total Score 1,500,000+ (enter the Citadel gates with 1,375,000+ by smashing festival props and Daemonifying), Max Combo 350+ (at a Fierce Guardian, build a 12× multiplier, use Meteor Strike, then circle-strafe with sawblade combos), Enemies Defeated ~134+, and Daemonifications 100+ (count manually).',
          'Sectors Controlled: 7/7 · Undying States (Overkill): 1 ONLY (the mandatory Angelgard tutorial; never trigger again) · Damage Incurred: ≤ 15,000 for A+ (≤ 20,000 = A) · Successful Strategies: 4/4 tutorial prompts · Battle Time: ≤ 50 minutes cumulative combat.',
        ],
      },
      {
        title: 'Citadel Bosses & Post-Clear Kingly Clash',
        items: [
          'Regis: parry the Royal Arms barrage prompt for a long Vulnerable window, then summon your Flame Astral to shatter his barrier. Somnus: warp onto the side-street rooftops to dodge his one-hit-KO beam and AoE Blizzard, then counter with Royal Retribution, Rising Phantom, and your Flame Astral.',
          'Bahamut Clarification: Bahamut appears ONLY in a post-fight cutscene in Episode Ardyn (his playable fights are in Multiplayer Expansion: Comrades — The Bladekeeper’s Trial — reported as Lv. 50 story, Lv. 70 · 336,700 HP Rematch, and Lv. 99 · 999,999 HP Final Round).',
          'Kingly Clash (post-clear bonus, no trophy): defeat Noctis, then Prompto, then Ignis, then Gladiolus in order while using AoE Tornado.',
        ],
      },
    ],
    tags: ['dlc'],
  },
];

export const FFXV_ACHIEVEMENTS: AchievementEntry[] = [
  // =========================================================================
  // PS4 PLATINUM (1 — excluded from core 100% denominator)
  // =========================================================================
  {
    id: 'ach-xv-01',
    name: 'The World Wanderer',
    pack: 'Base Game',
    conditionSafe: 'Collect all 50 Base Game trophies (PS4 / PS5 Platinum only).',
    guideTip: 'Requires Base Game trophies only—DLC packs and discontinued Comrades trophies are NOT required for the PS4 Platinum!',
    ps4Only: true,
    tags: ['base', 'platform-specific'],
  },

  // =========================================================================
  // CORE BASE GAME MILESTONES (17 — representing the 50 Base Achievements)
  // =========================================================================
  {
    id: 'ach-xv-02',
    name: 'Homecoming (Chapters 1–14 Story Complete)',
    pack: 'Base Game',
    conditionSafe: 'Complete the Prologue and Chapters 1 through 14 of the main story.',
    guideTip: 'Unlocks all 15 sequential chapter achievements along the main walkthrough and opens Chapter 15 Postgame.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-03',
    name: 'Chosen King',
    pack: 'Base Game',
    conditionSafe: 'Defeat the Citadel Courtyard Boss in Chapter 14 on Normal difficulty.',
    conditionReal: 'Defeat Ifrit in Chapter 14 on Normal difficulty.',
    guideTip: 'MISSABLE ON EASY! Verify Options → Difficulty is set to Normal BEFORE stepping into the Insomnia Citadel courtyard.',
    missable: true,
    recoveryStatus: 'chapter-select',
    tags: ['base', 'missable'],
  },
  {
    id: 'ach-xv-04',
    name: 'Regalia Pilot',
    pack: 'Base Game',
    conditionSafe: 'Unlock and fly the Regalia Type-F in Chapter 15.',
    guideTip: 'Bring Warped Wings, Unstable Stabilizer, and Strange Engine to Cindy after her 5 quests. Save BEFORE taking off—crashing is instant Game Over!',
    tags: ['postgame'],
  },
  {
    id: 'ach-xv-05',
    name: 'Faithful Heir',
    pack: 'Base Game',
    conditionSafe: 'Collect all 13 Royal Arms (7 mandatory + 6 optional tombs).',
    guideTip: 'After claiming the 13th Royal Arm, immediately visit the Keycatrich Trench statue for Founder King’s Sigil (Armiger Unleashed)!',
    tags: ['base', 'postgame'],
  },
  {
    id: 'ach-xv-06',
    name: 'Self-Mastered',
    pack: 'Base Game',
    conditionSafe: 'Activate 50 ability nodes on the Ascension Grid (plus New Power & Self-Improved).',
    guideTip: 'Buy the cheapest 6–24 AP nodes across Exploration, Teamwork, and Stats first; Shield of the Just warp-strike farming in Leide prints AP rapidly.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-07',
    name: 'Angling Expert',
    pack: 'Base Game',
    conditionSafe: 'Reach Fishing Level 10 with Noctis.',
    guideTip: 'Get Tranquility (Navyth) + Llymlaen (Totomostro 85k) and fish Vesperpool or Myrlwood Falls for huge EXP per catch.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-08',
    name: 'Survival Expert',
    pack: 'Base Game',
    conditionSafe: 'Reach Survival Level 10 with Gladiolus.',
    guideTip: 'Counts ONLY steps walked/sprinted on foot (Regalia and Chocobos do not count). Clears naturally across dungeons, Menace floors, and Pitioss.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-09',
    name: 'Photo Expert',
    pack: 'Base Game',
    conditionSafe: 'Reach Photography Level 10 with Prompto.',
    guideTip: 'Unlock Prompto’s Snapshot technique early and fire it during hunts—effortless Lv. 10 before the finale.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-10',
    name: 'Cooking Expert',
    pack: 'Base Game',
    conditionSafe: 'Reach Cooking Level 10 with Ignis (unlocks Golden Tail Soup!).',
    guideTip: 'Fastest grind: stock 99 Luncheon Meat (100 Gil each at Regalia shop) and spam Flame-Roasted Toast at any haven.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-11',
    name: 'The Power of Kings',
    pack: 'Base Game',
    conditionSafe: 'Call forth the Armiger for the first time (plus combat & Elemancy basics).',
    guideTip: 'Unlocks automatically after obtaining Swords of the Wanderer in Chapter 3. Also covers Point-Warp, Blindside Link, Parry Link, and Elemancy milestones.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-12',
    name: 'Divine Intervention',
    pack: 'Base Game',
    conditionSafe: 'Summon one of the Astrals in battle for the first time.',
    guideTip: 'Triggers reliably in Chapter 5 at Aracheole Stronghold or during long open-world battles once you hold the Mark of the Fulgarian.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-13',
    name: 'High Five for Justice!',
    pack: 'Base Game',
    conditionSafe: 'Play Justice Monsters Five at any Crow’s Nest Diner or Altissia arcade.',
    guideTip: 'Playing a single 10-Gil game at Longwythe or Old Lestallum unlocks this immediately.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-14',
    name: 'Immortal Photobomb',
    pack: 'Base Game',
    conditionSafe: 'Catch an image of Gentiana appearing in one of Prompto’s photos.',
    guideTip: 'Happens randomly at camp from Chapter 5 onward—always review Prompto’s photos when resting so the trigger registers.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-15',
    name: 'Weaving a Tapestry',
    pack: 'Base Game',
    conditionSafe: 'Complete 80 side quests (plus Spinning a Yarn I–V).',
    guideTip: 'Rescues, breakdowns, Photo Ops, Tours, and all 14 Scraps of Mystery count! Hunts do NOT count toward the 80.',
    tags: ['base', 'postgame'],
  },
  {
    id: 'ach-xv-16',
    name: 'My First Hunt',
    pack: 'Base Game',
    conditionSafe: 'Complete your first bounty hunt from any tipster.',
    guideTip: 'Take Howling Wind of Hunger from Takka in Hammerhead right at the start of Chapter 1.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-17',
    name: 'Chocobo Jockey',
    pack: 'Base Game',
    conditionSafe: 'Ride a Chocobo (plus Learner’s Permit & Quadruple Threat).',
    guideTip: 'Complete Friends of a Feather (Deadeye) at Wiz Chocobo Post in Chapter 3 to rent Chocobos across Lucis.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-18',
    name: 'Tortoise Toppler',
    pack: 'Base Game',
    conditionSafe: 'Defeat the Adamantoise (5,624,400 HP) in Chapter 15.',
    guideTip: 'Start Let Sleeping Mountains Lie in Hammerhead, accept Takka’s hunt, and melt it fast with Armiger Unleashed or Ring Death.',
    tags: ['postgame'],
  },

  // =========================================================================
  // JULY 2017 UPDATE 1.13 (ALL 2)
  // =========================================================================
  {
    id: 'ach-xv-19',
    name: 'Seize the Moment',
    pack: 'July 2017 Update',
    conditionSafe: 'Perform 10 full-hit Cross Chains.',
    guideTip: 'Wait for a large enemy (like Dualhorn, Midgardsormr, or Iron Giant) to enter Vulnerable state, press the Cross Chain prompt, and time every button press cleanly 10 times.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-20',
    name: 'Love Turned Tragic',
    pack: 'July 2017 Update',
    conditionSafe: 'Defeat Melusine during the nighttime side quest O Partner, My Partner.',
    guideTip: 'Accept outside Meldacio Hunter HQ, arrive at Vesperpool right at 20:00 (she vanishes at dawn!), and match her rotating weakness via Ignis’s Enhancement.',
    tags: ['postgame'],
  },

  // =========================================================================
  // ROYAL PACK (ALL 7)
  // =========================================================================
  {
    id: 'ach-xv-21',
    name: 'Maiden Voyage',
    pack: 'Royal Pack',
    conditionSafe: 'Captain the Royal Vessel on the open sea.',
    guideTip: 'Unlocks in Chapter 9 after obtaining the keys from Cid and speaking with Gentiana at The Leville.',
    tags: ['base'],
  },
  {
    id: 'ach-xv-22',
    name: 'Narwhal Watching',
    pack: 'Royal Pack',
    conditionSafe: 'Encounter Bismarck while sailing the Royal Vessel.',
    guideTip: 'Accept A Second Sea God at Altissia docks and sail toward the swirling seabird flock in open water.',
    tags: ['base', 'postgame'],
  },
  {
    id: 'ach-xv-23',
    name: 'Pursuit of Knowledge',
    pack: 'Royal Pack',
    conditionSafe: 'Fill 80% of the Datalog (76 of 94 total entries).',
    guideTip: 'MISSABLE RISK: 70 entries are non-missable, so you MUST grab at least 6 of the 24 missables across Chapters 10, 12, 13 (Noctis route!), and 14!',
    missable: true,
    recoveryStatus: 'chapter-select',
    tags: ['base', 'missable', 'postgame'],
  },
  {
    id: 'ach-xv-24',
    name: 'Speed Daemon',
    pack: 'Royal Pack',
    conditionSafe: 'Post excellent times in all three Regalia Type-D cross-country test drives.',
    guideTip: 'Unlock Regalia Type-D in Chapter 8 (Into Uncharted Territory), then beat the target times at all 3 off-road race markers in Leide, Duscae, and Cleigne.',
    tags: ['base', 'postgame'],
  },
  {
    id: 'ach-xv-25',
    name: 'The Power Within',
    pack: 'Royal Pack',
    conditionSafe: 'Awaken to the True Power of Kings (activate Armiger Unleashed).',
    guideTip: 'Collect all 13 Royal Arms, inspect the Founder King statue outside Keycatrich Trench for Founder King’s Sigil, equip it, and trigger Armiger Unleashed once.',
    tags: ['postgame'],
  },
  {
    id: 'ach-xv-26',
    name: 'Tri-Headed Triumph',
    pack: 'Royal Pack',
    conditionSafe: 'Defeat the Citadel Gate Boss in Chapter 14 Expanded Insomnia.',
    conditionReal: 'Defeat Cerberus in Chapter 14 Expanded Insomnia.',
    guideTip: 'Story-mandatory in Royal/Windows Edition. Complete the 3 Base Camp quests first so Cor joins Phase 2, and grab Trihead Heart immediately afterward!',
    tags: ['base'],
  },
  {
    id: 'ach-xv-27',
    name: 'Through the Dimensional Rift',
    pack: 'Royal Pack',
    conditionSafe: 'Defeat the Lv. 119 Omega superboss in Expanded Insomnia Ruins.',
    guideTip: 'Only Royal Arms & Lightning damage Omega! Equip Founder King’s Sigil + Armiger Accelerator, stay inside the arena boundary, and unleash Armiger Unleashed.',
    tags: ['postgame'],
  },

  // =========================================================================
  // EPISODE GLADIOLUS (ALL 7)
  // =========================================================================
  {
    id: 'ach-xv-28',
    name: 'Picker-Upper',
    pack: 'Episode Gladiolus',
    conditionSafe: 'Collect all 48 items in a single playthrough of Episode Gladiolus.',
    guideTip: 'Missable within a run—sweep every side path and alcoves around each haven before crossing boss thresholds.',
    missable: true,
    recoveryStatus: 'episode-replay',
    tags: ['dlc', 'missable'],
  },
  {
    id: 'ach-xv-29',
    name: 'Column Colossus',
    pack: 'Episode Gladiolus',
    conditionSafe: 'Uproot all 19 stone columns in a single playthrough of Episode Gladiolus.',
    guideTip: 'Track all 19 pillars room-by-room before finishing each encounter; uprooting a column even without throwing it counts.',
    missable: true,
    recoveryStatus: 'episode-replay',
    tags: ['dlc', 'missable'],
  },
  {
    id: 'ach-xv-30',
    name: 'Master and Pupil',
    pack: 'Episode Gladiolus',
    conditionSafe: 'Perform 5 Link-Strikes with Cor in Episode Gladiolus.',
    guideTip: 'Position behind foes near Cor and land Blindside hits or Parry counters during the opening corridors.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-31',
    name: 'Shield of the Chosen King',
    pack: 'Episode Gladiolus',
    conditionSafe: 'Complete Episode Gladiolus on Normal difficulty.',
    guideTip: 'Unlocks Genji Blade in the main game and opens Score Attack + Cor’s Final Trial.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-32',
    name: 'Transcendence',
    pack: 'Episode Gladiolus',
    conditionSafe: 'Defeat Cor in the Final Trial of Episode Gladiolus.',
    guideTip: 'Wait out his red aura (unblockable!), Perfect-Guard his normal katana strings to build Rage, and counter with Maelstrom / Dual Master.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-33',
    name: 'No Pain, No Gain',
    pack: 'Episode Gladiolus',
    conditionSafe: 'Score 500,000+ points in Episode Gladiolus Score Attack.',
    guideTip: 'Earned automatically on the way to A New Blademaster (1,000,000 points).',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-34',
    name: 'A New Blademaster',
    pack: 'Episode Gladiolus',
    conditionSafe: 'Score 1,000,000+ points in Episode Gladiolus Score Attack.',
    guideTip: 'Hold Guard right before hits to maintain a 4.0x multiplier, unleash Glaive Arts on multi-enemy packs, and stay aggressive on Gilgamesh.',
    tags: ['dlc'],
  },

  // =========================================================================
  // EPISODE PROMPTO (ALL 7)
  // =========================================================================
  {
    id: 'ach-xv-35',
    name: 'Unseen Assassin',
    pack: 'Episode Prompto',
    conditionSafe: 'Perform 3 stealth kills in Episode Prompto.',
    guideTip: 'Crouch behind patrolling Troopers during the opening facility escape and press the stealth-takedown prompt.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-36',
    name: 'Sharp Shooting',
    pack: 'Episode Prompto',
    conditionSafe: 'Defeat 30 enemies with Crackshot in Episode Prompto.',
    guideTip: 'Stagger soldiers with SMG bursts or Lumen Flare, then press the Crackshot prompt for rapid one-tap finishers.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-37',
    name: 'Field Photographer',
    pack: 'Episode Prompto',
    conditionSafe: 'Take 10 mid-battle photos using Selfie Shot in Episode Prompto.',
    guideTip: 'Trigger Selfie Shot whenever your Tech Bar reaches 1 bar across normal snowfield skirmishes.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-38',
    name: 'Unbreakable Bonds',
    pack: 'Episode Prompto',
    conditionSafe: 'Complete Episode Prompto on Normal difficulty.',
    guideTip: 'Unlocks Lionheart in the main game and opens Intensive Training + Snowmobile Time Trials.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-39',
    name: 'An Emperor Deposed',
    pack: 'Episode Prompto',
    conditionSafe: 'Defeat the Kaiser Behemoth in Episode Prompto.',
    guideTip: 'Complete snowfield side missions to upgrade your gear, then unload Bazooka/SMG weakpoint bursts alongside Aranea.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-40',
    name: 'The Dragoonslayer',
    pack: 'Episode Prompto',
    conditionSafe: 'Defeat Aranea in Intensive Training (Episode Prompto).',
    guideTip: 'Dodge-roll her dive thrusts, unload SMG rounds to stagger her into Crackshots, and drop Trigger Happy during her recovery.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-41',
    name: 'Dogged Rider',
    pack: 'Episode Prompto',
    conditionSafe: 'Earn the 3-star top ranking on all three Snowmobile Time Trial courses.',
    guideTip: 'Hardest Episode Prompto trial—tap boost cleanly on straightaways, hit every blue crystal, and ease off throttle before sharp rocky turns.',
    tags: ['dlc'],
  },

  // =========================================================================
  // EPISODE IGNIS (ALL 7)
  // =========================================================================
  {
    id: 'ach-xv-42',
    name: 'Hidden Power',
    pack: 'Episode Ignis',
    conditionSafe: 'Defeat 10 enemies using the Spelldaggers in Episode Ignis.',
    guideTip: 'Earned naturally in the first 10 minutes of Altissia rooftop battles.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-43',
    name: 'Swift Retaliation',
    pack: 'Episode Ignis',
    conditionSafe: 'Defeat 10 enemies with Counterstrikes in Episode Ignis.',
    guideTip: 'Tap Guard right after taking a hit to snap-recover and unleash a lethal elemental counter.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-44',
    name: 'Master of the Elements',
    pack: 'Episode Ignis',
    conditionSafe: 'Defeat 100 enemies using Total Clarity in Episode Ignis.',
    guideTip: 'Swap to Fire or Ice Spelldaggers in crowded canal plazas and wipe Imperial squads with Total Clarity.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-45',
    name: 'A Noble Sacrifice',
    pack: 'Episode Ignis',
    conditionSafe: 'Complete Episode Ignis on Normal difficulty.',
    guideTip: 'Play ONLY after finishing Chapter 14 to avoid major endgame spoilers!',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-46',
    name: 'Altissian Ambassador',
    pack: 'Episode Ignis',
    conditionSafe: 'Collect all 15 Altissian documents in Episode Ignis.',
    guideTip: 'MISSABLE WITHIN A RUN: Sweep all docks, rooftops, and resistance camps before crossing the final Altar point of no return.',
    missable: true,
    recoveryStatus: 'episode-replay',
    tags: ['dlc', 'missable'],
  },
  {
    id: 'ach-xv-47',
    name: 'Another Path',
    pack: 'Episode Ignis',
    conditionSafe: 'Complete the alternate timeline finale in Episode Ignis Extra Verse.',
    conditionReal: 'Defeat Ardyn in Episode Ignis Extra Verse.',
    guideTip: 'Unlocks after clearing the main scenario—launch Extra Verse from the menu (or reload the autosave and pick "Play Along" to keep items).',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-48',
    name: 'A New Protagonist',
    pack: 'Episode Ignis',
    conditionSafe: 'Earn the A+ top ranking in the Extra Verse Friendly Match.',
    guideTip: 'Score 500,000+ points against Noctis by chaining Counterstrikes, keeping High Clarity active, and minimizing potion usage.',
    tags: ['dlc'],
  },

  // =========================================================================
  // EPISODE ARDYN (ALL 7 — SOLD SEPARATELY!)
  // =========================================================================
  {
    id: 'ach-xv-49',
    name: 'Fallen Savior',
    pack: 'Episode Ardyn',
    conditionSafe: 'Inflict Royal Retribution 10 times in Episode Ardyn.',
    guideTip: 'Build the purple spectral gauge with Phantom Sword combos and unleash Royal Retribution on clusters of Crownsguard.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-50',
    name: 'The Pyreburner’s Keeper',
    pack: 'Episode Ardyn',
    conditionSafe: 'Use the Flame Astral’s techniques 10 times in Episode Ardyn.',
    conditionReal: 'Use Ifrit’s techniques 10 times in Episode Ardyn.',
    guideTip: 'Call in your ally’s fire techniques repeatedly while sweeping Insomnia sectors.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-51',
    name: 'King of the Daemons',
    pack: 'Episode Ardyn',
    conditionSafe: 'Daemonify 100 enemies in Episode Ardyn.',
    guideTip: 'Finish downed/staggered guards with Daemonify (5-hit combo finisher or back-attack)—also boosts your A+ score!',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-52',
    name: 'The Nightmare Ends',
    pack: 'Episode Ardyn',
    conditionSafe: 'Complete Episode Ardyn on Normal difficulty.',
    guideTip: 'Episode Ardyn is sold separately from Royal/Windows Edition; clear Normal first, then replay on Easy if needed for A+.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-53',
    name: 'Mastering the Darkness',
    pack: 'Episode Ardyn',
    conditionSafe: 'Unlock all Descension abilities in Episode Ardyn.',
    guideTip: 'Farm AP quickly by Daemonifying soldiers across all 7 Insomnia sectors before entering the Citadel.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-54',
    name: 'Insomnia Insurgence',
    pack: 'Episode Ardyn',
    conditionSafe: 'Take over all 7 sectors of Insomnia in Episode Ardyn.',
    guideTip: 'Clear every amplifier tower across all 7 district sectors before marching on the Citadel steps.',
    tags: ['dlc'],
  },
  {
    id: 'ach-xv-55',
    name: 'Return of the Founder King',
    pack: 'Episode Ardyn',
    conditionSafe: 'Earn the A+ ("Absolutely Astounding") top ranking in Episode Ardyn.',
    guideTip: 'Top rank is A+ (achievable on Easy OR Normal!). Hit 100+ Daemonifications, high max combo, all 7 sectors, minimal damage taken, and note that Hat shop items have NO trophy.',
    tags: ['dlc'],
  },

  // =========================================================================
  // COMRADES MAIN LIST (ALL 10 — STEAM/WIN-STORE OBTAINABLE; CONSOLE DISCONTINUED)
  // =========================================================================
  {
    id: 'ach-xv-56',
    name: 'Beacon of Hope',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Power up all facilities in Lestallum (Comrades).',
    guideTip: 'Steam/Win-Store: obtainable offline with AI bots. Xbox/PS4 current patch: discontinued in main list.',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'ach-xv-57',
    name: 'Kingly Blessing',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Receive your first Royal Sigil (Comrades).',
    guideTip: 'Steam/Win-Store: obtainable offline with AI bots. Xbox/PS4 current patch: discontinued in main list.',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'ach-xv-58',
    name: 'One with Your Blade',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Craft a weapon of Level 30 or higher (Comrades).',
    guideTip: 'Remodel a base weapon using high-EXP monster parts; Steam/Win-Store offline-obtainable.',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'ach-xv-59',
    name: 'Come Back, Kenny!',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Meet Kenny Crow at camp after a mission (Comrades).',
    guideTip: 'Do NOT pick up any food ingredients during a mission so all 4 camp cooks leave empty slots, forcing Kenny to cook!',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'ach-xv-60',
    name: 'Royal Retinue Rumble',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Best the Chosen King’s companions in the Galdin spar (Comrades).',
    guideTip: 'Steam/Win-Store: clearable solo with a high-STR/VIT weapon build; discontinued on current console patch.',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'ach-xv-61',
    name: 'Cleaving a Path',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Complete the main Comrades story finale at Angelgard.',
    guideTip: 'Steam/Win-Store: completable offline with AI companions; discontinued on Xbox and current PS4 patch.',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'ach-xv-62',
    name: 'Let There Be Light',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Amass a cumulative output of 999,999 kW (Comrades).',
    guideTip: 'Farm high-kW Urgent / Departure quests offline on Steam/Win-Store; discontinued on current console patch.',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'ach-xv-63',
    name: 'Blessed by All',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Collect all Royal Sigils across the power grid (Comrades Update).',
    guideTip: 'Unlock every Royal Tomb node on the Eos power map (Steam/Win-Store offline-obtainable).',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'ach-xv-64',
    name: 'Chocobreeder',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Raise a Chocobo to Level 99 (Comrades Update).',
    guideTip: 'Capture a Lv. 50+ wild Chocobo and train carefully without hitting Injury; save-scum if needed on PC.',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'ach-xv-65',
    name: 'Beacons of Hope',
    pack: 'Comrades (Platform Split)',
    conditionSafe: 'Complete the Departure quest with all four main companions (Comrades Update).',
    guideTip: 'Finish the Departure mission once each as Noctis, Gladiolus, Ignis, and Prompto (Steam/Win-Store offline-obtainable).',
    consoleDiscontinued: true,
    tags: ['dlc', 'platform-specific'],
  },
];
