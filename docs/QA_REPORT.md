# Final Fantasy XV Royal / Windows Edition — Automated Audit & Browser QA Report

**Repository:** `FFXV-Guide` (`VITE_GUIDE_SLUG=ff15`)  
**Verification Date:** 2026-12-27  
**Final Automated Gate Status:** ALL GREEN (executed after final source edit)

---

## 1. Automated Repository Checks

| Check | Command | Result | Key Metrics |
|---|---|---|---|
| TypeScript Strict Check | `npm run typecheck` | **PASSED** | `0` errors (`tsc -b`) |
| ESLint | `npm run lint` | **PASSED** | `0` errors, `0` warnings |
| Unit Tests (Vitest) | `npm test` | **PASSED** | `2` files, `22/22` tests passed (`storage.test.ts`, `syncEngine.test.ts`) |
| Data Integrity Audit | `npm run audit:data` | **PASSED** | 15 chapters (64 steps, `CHAPTER_META` synced), 13 Royal Arms (7/6), 8 Menace dungeons, 102 Hunts / 293 stars (24 milestones), 22 Side Quest chains, 28 Recipes + 28 Fish (4 boat), 69 Bestiary entries, 41 Weapons, 22 Accessories, 94 Datalogs (24 missable), 8 Shops, 13 Totomostro prizes, 4 DLCs, 65 Achievements, 53 drop links, 0 imports in `progressIds.ts`, 0 forbidden jargon |
| Missable Cutoff Audit | `npm run audit:missables` | **PASSED** | Ch. 1–15 cutoffs, all 24/24 missable Datalogs, Noctis Route vs. Verse 2, Steyliff wing-break, Costlemark No-Items, Pitioss/Type-F/Chapter Select guards, Comrades platform split |
| Search & Spoiler Audit | `npm run audit:search` | **PASSED** | `455` indexed entries, `27` top-5 relevance & `targetAnchorId` queries verified, guarded phrases preserved (`Mace of the Fierce`, `Star of the Rogue`, `Big Blaze Bahamut`, `Episode Ardyn`), `0` spoiler leaks (`Foras`, `Ardyn Lucis Caelum`, `Somnus`, `Ifrit`, `Cerberus`, `defeat Imperial Chancellor`) |
| Production Security Audit | `npm audit --omit=dev` | **PASSED** | `0` critical, `0` high, `0` moderate, `0` low (`136` prod deps) |
| Production Build + SPA Fallback | `npm run build` | **PASSED** | Built in `2.48s`; zero chunk warnings; `dist/404.html` generated |

### Production Bundle & Code-Splitting Metrics
- `dist/assets/index-*.js`: **`128.64 kB` (`34.32 kB` gzip)** — slashed **65%** from initial `335.33 kB` (`99.07 kB` gzip) after Pass 5 `manualChunks` function grouping React 19 `react-dom/client` + `scheduler` cleanly into `vendor-*.js`.
- `dist/assets/firebase-*.js`: **`328.49 kB` (`72.61 kB` gzip)** — slashed **69%** from `969 kB` (`235.7 kB` gzip) by switching to `firebase/firestore/lite` static named imports behind `useGuideProgress.tsx`'s single lazy `import('../lib/firebase')` boundary (0 bytes loaded for offline guests).
- `dist/assets/index-*.css`: **`27.98 kB` (`6.35 kB` gzip)** with `14` Latin-only `@fontsource` files (removed `58` unused non-Latin font files / `752 KiB`).

---

## 2. Real Headless Chromium QA (3 Viewports × Dark & Light Themes)

Tested against production `vite preview` (`http://127.0.0.1:4179/FFXV-Guide/`) in managed headless Chromium:

| Viewport & Theme | Screen / State | Horizontal Overflow | Visible `<h1>` | A11y Tree `<h1>` (`ariaSnapshot`) | Console / Page / Network Errors |
|---|---|---:|---:|---:|---:|
| Desktop `1440×900` · Lucian Night Drive Dark | Roadbook Hub, Chapters 1–15 + Inline Enemy Dossiers + `ChapterPonrFlowSvg`, Royal Arms & Menace + `RoyalArmsMenaceMapSvg` | `0 px` | `1` | `1` | `0 / 0 / 0` |
| Desktop `1440×900` · Highway Touring Vellum Light | Roadbook Hub, Bestiary (`.xv-control::placeholder` AA verified) | `0 px` | `1` | `1` | `0 / 0 / 0` |
| Tablet `768×1024` · Dark | Roadbook Hub | `0 px` | `1` | `1` | `0 / 0 / 0` |
| Mobile `390×844` · Dark | Roadbook Hub, Mobile Slide-Over Journal Drawer, Chapters 1–15 | `0 px` | `1` | `1` | `0 / 0 / 0` |

### Verified Interactive Flows & Custom Inline SVGs
- **Zero-Redirect Inline Collapsible Walkthrough Dossiers:** Expanded `"Enemy Intel: Spiracorn / Duplicorn (Lv. 29 · 19,400–24,500 HP)"` directly inside Chapter 1 (`Hammerhead Opening & Golden Rule on Upgradable Weapons`), confirmed full Weaknesses (`Swords`, `Polearms`, `Ice`), Resistances (`Lightning (Halved)`), Location, Drops, Break Drop (`Sturdy Helixhorn — ULTIMA BLADE!`), and Combat Tactics rendered in-place with zero page redirect and zero redirect buttons across the walkthrough.
- **Checkbox Reload Persistence:** Checked a walkthrough step, reloaded the page, verified persistence across reload, and restored clean state.
- **WAI-ARIA Combobox (`Ctrl+K`):** Confirmed `input[role="combobox"]`, searched `"Vortex Feather"` → matched `Gaze of the Vortex`, cleared/closed via `Escape`.
- **Backup & Restore Error Hygiene:** Submitted invalid backup text (`{"guideSlug":"wrong","checked":"bad"}`) → plain-English alert (`"This backup file is not recognized or uses an unsupported format."`) with zero technical jargon or untrusted key echo.
- **Auth & Sync Offline Fallback:** Confirmed zero developer/backend jargon.
- **Custom Inline SVGs Visually Verified:**
  - `LucianCrownCrest`: Clean contrast in Dark & Light (including crimson jewel stroke in Light mode).
  - `EosHighwayBanner`: Clean Hammerhead desert highway horizon across Desktop, Tablet, and Mobile.
  - `ChapterPonrFlowSvg`: Zero overlapping text, generous clearance on `(Play Verse 2 from Menu Later)`, crisp Umbra vs. Chapter Select warning boxes.
  - `RoyalArmsMenaceMapSvg`: Exact synced numbering (`#1`–`#13` Royal Arms, all 8 Menace boxes with `Chandravarma`, `Psychomancer`, `Steyliff 100F Wing-Break Drop!`, `Costlemark 60F NO ITEMS ALLOWED`), zero overlap.
