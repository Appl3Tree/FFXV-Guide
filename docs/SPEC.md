# Final Fantasy XV Royal / Windows Edition — Production Specification

**Repository:** `FFXV-Guide` (`VITE_GUIDE_SLUG=ff15`, base `/FFXV-Guide/`)  
**Target Scope:** Base Game + Royal Pack / Windows Edition + Episodes Gladiolus, Prompto, Ignis (+ Verse 2), and Ardyn (sold separately) + Platform/Comrades Achievement Split (Steam, Windows Store, PS4/PS5, Xbox One/Series).

---

## 1. Bespoke Visual Identity — Dark Regal Lucian Road-Trip Journal / Astral Nocturnal

Structurally and visually distinct from `FFXIII-Guide` (frosted crystalline top bar), `FFXIII-2-Guide` (left-docked Historia Crux spine), and `FFXIII-LR-Guide` (right-docked Celestial Index spine + 13-day clock ribbon):

- **Shell Architecture — "Lucian Touring Atlas & Regalia Dashboard":**
  - **Sticky Top Regalia Header (`58px`):** Custom `LucianCrownCrest` SVG + single visible semantic `<h1>` (`FINAL FANTASY XV · Royal Road-Trip Journal`), `xl+` **Chapter Milepost Strip (`C1`–`C15`)** with crimson Point-of-No-Return pips on `Ch 2`, `Ch 3`, `Ch 8`, `Ch 9`, `Ch 10`, `Ch 12`, `Ch 13`, `Ch 14`, plus `Search (Ctrl+K)`, `Save & Sync`, and `<lg` `Journal` slide-over drawer trigger.
  - **Desktop Horizontal Stamped Journal Section Rail (`lg+`):** Directly beneath the header, rendering the 8 field-journal section tabs alongside a **compact Lucian Progress Telemetry Strip** (Overall %, Royal Arms `X/13`, Menace `X/8`, Hunts, Recipes/Fish, and inline Spoiler-Safe / Theme / Backup pills). No left or right sidebar rail — wide editorial touring-journal spread with sharp `3px` brushed-chrome & royal-indigo framed plates (`.xv-folio`).
- **Dual Theme Palettes (WCAG AA ≥4.5:1 text, ≥3:1 interactive control boundaries):**
  - **Lucian Night Drive (Dark — Default):** Midnight obsidian-indigo ground (`#090d16`), deep touring-leather surface (`#101726`), elevated dashboard (`#172136`), spectral sapphire Royal Arm accent (`#60a5fa` text / `#1d4ed8` fill), Astral gold (`#e0b25a`), hazard crimson (`#be123c` CTA / `#fb7185` text), brushed silver ink (`#f1f5fb`).
  - **Highway Touring Vellum (Light):** Sunlit parchment road-map ground (`#f5f1e6`), crisp white folio surface (`#ffffff`), warm limestone elevated (`#ebe4d5`), deep royal Lucian sapphire (`#1e40af`), burnished brass (`#85580f`), crimson (`#be123c`), ink (`#111827`).
- **Typography:** `Cinzel` (Lucian royal crests & headings) + `Barlow Condensed` (`tabular-nums` chapter mileposts, Regalia odometer metrics, hunt stars) + `Inter` (clean player prose).
- **Zero `backdrop-filter`:** Ensures zero stacking-context occlusion on native `<select>` dropdowns and crisp performance.

---

## 2. Custom Hand-Crafted Inline SVGs (Verified, Theme-Adaptive Dark & Light)

1. **`LucianCrownCrest.tsx`** — Decorative regal Lucian winged crown & starlight compass emblem (`aria-hidden="true"`).
2. **`EosHighwayBanner.tsx`** — Decorative Eos region horizon silhouettes adapting per active chapter (Leide mesas & Hammerhead, Duscae Disc crater, Cleigne Lestallum spire, Altissia canals, Niflheim nocturnal railway, Insomnia Citadel skyline).
3. **`ChapterPonrFlowSvg.tsx`** — Verified **Umbra vs. Chapter Select Flow Schematic** showing Ch 1–8 Open Lucis -> Ch 9 Altissia (Umbra unlocks Past Lucis) -> **Ch 10–13 One-Way Corridor (NO Umbra Return!)** -> Ch 14 Insomnia -> Ch 15 Postgame (Umbra revisits Lucis/Altissia/Insomnia; Chapter Select resets quests/hunts/map while preserving Archives/Royal Arms/inventory).
4. **`RoyalArmsMenaceMapSvg.tsx`** — Verified node-connection schematic mapping all **13 Royal Arms** (7 story-mandatory vs. 6 optional dungeons -> Founder King's Sigil / Armiger Unleashed) and all **8 Menace Beneath Lucis** sealed dungeons (highlighting Steyliff 100F Rotten Splinterbone wing-break & Costlemark 60F No-Items).

---

## 3. Navigation & 8 Completionist Views

1. **`RoadbookHubView` (`hub`)** — Active Chapter hero with `EosHighwayBanner` + Bookmark resume, Edition/Platform selector (`Steam`, `Windows Store`, `PS4 / PS5`, `Xbox`), 6-cell completion bar, Chapter 1–15 Milepost Matrix, Critical Missables & Chapter Select Guard watch list (`reviewedCutoffs`), and tabbed Umbra / Chapter Select / Regalia / Pitioss primer.
2. **`ChaptersWalkthroughView` (`chapters`)** — Chronological Chapters 1–15 play-along route with collapsible `ChapterPonrFlowSvg`, inline checkboxes, boss weakness/tactic callouts, missable cutoff gates BEFORE every point of no return, linked Bestiary/Royal Arm/Quest jumps + sticky `"← Return to Chapter X"` bar, and per-chapter `ScratchpadBox`.
3. **`RoyalArmsMenaceView` (`arms-menace`)** — All 13 Royal Arms (ATK, stat modifiers, HP-drain traits, Founder King's Sigil / Armiger Unleashed), collapsible `RoyalArmsMenaceMapSvg`, all 8 Menace Beneath Lucis dungeons (floor counts, recommended levels, final bosses, fixed loot, Steyliff wing-break & Costlemark No-Items heal strategy), Regalia Type-D/F unlocks, Pitioss Ruins exit-save warning, and Adamantoise strategy.
4. **`HuntsQuestsView` (`hunts-quests`)** — Hunter Rank 1–10 tracker (`102` hunts / `293` verified stars), curated & complete Hunt milestones/notable marks, all major Side Quest chains (Cid's 12 base / 15 upgrades, Randolph's 5 Legendary Weapons, Sania's Frogs -> Ribbon, Dave's 9 Dog Tags, Vyv's 8 Photos, Takka's 6 Ingredients, Dino's 5 Gems, Cindy's Regalia, Wiz's 6 Chocobo quests, 14 Scraps of Mystery, Royal Pack quests, FFXIV Garuda & Terra Wars crossovers).
5. **`RecipesFishingView` (`recipes-fishing`)** — Ignis's **115 numbered Recipes (+ Crispy Cheese Pizza DLC)** highlight & complete searchable reference (best endgame buffs: Golden Tail Soup, Lasagna al Forno, Scientia-Style Sushi, Kenny's Secret Recipe, Longwythe's Peak, missable Chilled Food Tin), Noctis's **104 Fish (`100` base + `4` Royal Vessel)** with top rods/reels/lures (`Tranquility`, `Llymlaen`, `Big Master Typhon`, `Dragon's Beard`, `Death Spin`) & hard-catch tactics, plus fastest Level 10 paths for Cooking, Fishing, Photography, and Survival.
6. **`BestiaryView` (`bestiary`)** — Open-by-default Bestiary Encyclopedia covering Story Bosses, Superbosses (`Adamantoise`, `Melusine`, `MA-X Angelus-0`, `Omega`, `Garuda`, `Dread Behemoth`, `Tyraneant`), Menace Bosses (`8`), Randolph Bosses (`5`), Missable Encounters (`Magitek Bannerman Lv. 6/18`, `Falxfang`, `Gurangatch`, `Haywire Axeman`, `Cerberus`, `Ifrit`, Rulers of Yore), Non-Fought Astral entries (`Ramuh`, `Shiva`, `Bahamut`), and Regional/Daemon/Imperial enemy families (`219`-slot Royal/Windows Enemy Almanac reference: `209` Base + `10` Royal Pack) with full weapon/element affinities, break drops, and tactics.
7. **`GearArchivesShopsView` (`gear-archives`)** — 6-tab Encyclopedia: `Weapons & Cid Upgrades`, `Royal Arms & Vortex`, `Accessories & Ring`, `Datalog & Archives (94)`, `Shops & Outposts`, `Totomostro Arena` — with clickable `Dropped By` Bestiary links, `Ctrl+K` lookup, and `gear-notes` scratchpad.
8. **`DlcTrophiesView` (`dlc-trophies`)** — All 4 Story DLC Episodes (`Gladiolus`, `Prompto`, `Ignis + Verse 2`, `Ardyn` with spoiler-safe play-order badges & collectible/rank checklists), explicit **Comrades Platform Achievement Split** (`Steam/Windows 97/97` obtainable via offline AI vs. `Xbox 97` / `PS4 98` with 10 discontinued base Comrades entries & PS4 v1.26 caveat), and complete Base + Royal Pack + DLC Achievement/Trophy tracker.

---

## 4. Security, Sync, Performance & A11y Baseline
- **Firebase Sync:** `/users/{userId}/guides/ff15`, lazy-loaded Firebase SDK, race-safe `GuideSyncEngine`, hardened `firestore.rules`, zero developer jargon in client UI, plain-English `Backup & Restore` error mapper.
- **Spoiler-Safe Default (`spoilerSafe: true`):** Redacts `Ardyn` final-boss/ancestry twists, `Ravus` Ch. 13 boss, `Ifrit`, `Cerberus`, `The Fierce`/`The Rogue`/`The Mystic` (`Somnus`), `Lunafreya` Ch. 9 fate, `Ignis` blindness, `Prompto` MT origin, `Shiva`/`Gentiana`, `Foras`/`Iedolas`, `Bahamut`, `10-year time skip` / `World of Ruin` by default while never hiding missable cutoffs or pickup steps.
- **Performance:** `progressIds.ts` has zero dataset imports; lightweight `chapterMeta.ts` drives Header + Hub; all 7 secondary views + all 4 modals are `React.lazy`.
- **Accessibility:** Exactly 1 visible `<h1>` at 390px/768px/1440px (verified in `ariaSnapshot`), WAI-ARIA roving-tabindex tablists, focus-trapped modals/drawer with body scroll lock, 44px mobile touch targets, zero horizontal overflow.
