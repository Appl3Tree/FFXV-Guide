# Final Fantasy XV Royal / Windows Edition — 6-Persona Independent Multi-Pass Review & Remediation Log

**Repository:** `FFXV-Guide` (`VITE_GUIDE_SLUG=ff15`)  
**Review Methodology:** Three independent read-only review agents (`FFXVReviewCodePerfA11y`, `FFXVReviewDesignContent`, `FFXVReviewSecurity`) audited all 6 required personas prior to Browser QA. Every Critical, High, and Medium finding (plus key Low findings AND the owner's zero-redirect inline-collapsible walkthrough directive) was remediated across Wave 4A (`FFXVFixDataAndInfra`) and Wave 4B (`FFXVFixUIAndInlineDossiers`).

---

## Summary Scorecard

| Pass | Specialist Role | Critical | High | Medium | Low | Status After Remediation |
|---|---|---:|---:|---:|---:|---|
| 1 | Senior Full-Stack Developer | 0 | 1 | 3 | 0 | All Resolved |
| 2 | Principal UI/UX Designer | 1 | 2 | 2 | 1 | All Resolved |
| 3 | Veteran FF 100% Completionist & Fact-Checker | 2 | 4 | 2 | 0 | All Resolved |
| 4 | Application Security Engineer (`security-reviewer`) | 0 | 0 | 3 | 6 | All Medium + Key Lows Resolved |
| 5 | Performance Engineer | 0 | 2 | 1 | 0 | All Resolved |
| 6 | QA & Accessibility Engineer | 0 | 2 | 4 | 1 | All Resolved |

---

## Owner Directive Applied (Zero-Redirect Play-Along Walkthrough)
- **`src/components/views/ChaptersWalkthroughView.tsx`:** Removed every walkthrough redirect button (`Inspect Bestiary Entry`, `Inspect Royal Arm / Menace`, `Inspect Quest / Hunt`, `Inspect Datalog Archive`, `ExternalLink` on `checkIds`). Built O(1) in-place collapsible dossier cards right inside each walkthrough step rendering full Enemy Intel (Level, HP, Weaknesses, Resistances, Drops, Break Drops, Location, Missable Cutoff, Tactics), Royal Arm & Menace specs, Quest & Hunt briefings, and Datalog / Recipe / Fish pickups without ever bouncing the player out of their current chapter.

## Pass 1 — Senior Full-Stack Developer (`FFXVReviewCodePerfA11y`)
1. **[High] Unbounded lazy modal `<Suspense>` & sticky `ViewBoundary` (`src/App.tsx`):** Added `key={activeView}` to `<ViewBoundary>` and wrapped lazy modals in `ModalErrorBoundary` resetting `activeModal` cleanly on offline/chunk failure so `shellRef` never stalls `inert`.
2. **[Medium] Production Firebase CSP `style-src` (`vite.config.ts`):** Enabled `style-src 'self' 'unsafe-inline'` when `isFirebaseConfigured || mode === 'development'` (required by Google Sign-In `gapi.iframes` / reCAPTCHA) while keeping strict `style-src 'self'` offline; added build-time throw if `__CSP__` token is missing.
3. **[Medium] Sign-in errors polluting global `syncError` with dead `"Retry"` button (`useGuideProgress.tsx`, `App.tsx`):** Stopped interactive auth methods from writing `syncError`, and gated the global `"Retry"` button on `Boolean(user)`.
4. **[Medium] Royal Arms SVG numbering mismatch (`RoyalArmsMenaceMapSvg.tsx`):** Fixed Arms `#7 Fierce`, `#8 Pious`, `#9 Rogue`, `#10 Tall`, `#11 Katana`, and Menace 3 boss `Chandravarma`.

## Pass 2 — Principal UI/UX Designer (`FFXVReviewDesignContent`)
1. **[Critical] `<h1>` nested inside `<button>` (`src/App.tsx:367-382`):** Inverted to `<h1><button ...>...</button></h1>` so `ariaSnapshot` exposes exactly 1 `heading[level=1]` at `390px`, `768px`, and `1440px`.
2. **[High] `C1`–`C15` Milepost borders (`1.40:1`–`1.46:1`) & PONR pip contrast (`1.07:1` Light) (`App.tsx`, `ChaptersWalkthroughView.tsx`):** Switched inactive borders to `border-[var(--border-control)]`, upgraded PONR pips to `bg-[var(--accent-crimson-strong)] ring-1` (or `bg-[var(--accent-gold-ink)]` when active), and added `aria-label="Chapter N (Missable Cutoff)"`.
3. **[Medium] Dark-mode crimson border/dot contrast (`App.tsx`):** Switched `"Spoilers Shown"` borders and error dot to `var(--accent-crimson-strong)`.
4. **[Medium] Walkthrough return position:** Superseded & solved cleanly by removing walkthrough page redirects entirely via inline collapsible dossiers!
5. **[Low] SVG `aria-labelledby`, Node 3 clearance & Light-mode crown jewel (`ChapterPonrFlowSvg.tsx`, `RoyalArmsMenaceMapSvg.tsx`, `LucianCrownCrest.tsx`):** Wired `useId()` `aria-labelledby` to `<title>`/`<desc>`, expanded Node 3 height (`122` → `128`, `fontSize="10.5"`), and added `stroke="var(--bg-surface)"` on the crimson crown jewel.

## Pass 3 — Veteran FF 100% Completionist & Fact-Checker (`FFXVReviewDesignContent`)
1. **[Critical] Ch. 14 `"defeat Ardyn"` → `"defeat Imperial Chancellor"` spoiler leak (`chaptersWalkthrough.ts:993`):** Changed to `"defeat Ardyn Lucis Caelum"` so Spoiler-Safe mode renders `"defeat True Final Boss"`.
2. **[Critical] `HUNTER_RANKS` fabricated titles/rewards (`huntsAndQuests.ts`, `gearArchivesShops.ts`):** Replaced with exact verified titles & one-time accessory rewards (`Apprentice` → `Alleyway Jack`, zero Gil) and cleaned stale rank notes on `Emerald Bracelet` and `Diamond Bracelet`.
3. **[High] `Foras` spoiler leak, Episode Ardyn `Ifrit` leak & unwrapped Royal Arm `sublabel` (`spoiler.ts`, `dlcAndAchievements.ts`, `GearArchivesShopsView.tsx`):** Added `Foras` → `'Zegnautus Keep Stalker'` to `spoiler.ts` + `audit-search.mjs`, aligned Episode Ardyn copy to `"the Flame Astral’s techniques"`, and wrapped Royal Arm `sublabel` in `cleanSpoilerText`.
4. **[High] `A Gift from Cid` Chapter 14 vs. 15 timing (`chaptersWalkthrough.ts`, `huntsAndQuests.ts`):** Clarified only 3 Kingsglaive quests appear in Ch. 14; `A Gift from Cid` unlocks in Ch. 15 Postgame for Insomnia Regalia Type-D.
5. **[High] Cid `Monster Claw`, `Hammer the Cannibals`, `A Lost Painting`, `Rogue Behemoth`, and Randolph drops (`gearArchivesShops.ts`, `huntsAndQuests.ts`, `bestiary.ts`):** Repointed `Force Stealer II` to `Bandersnatch`, fixed `Hammer the Cannibals` (`Skarnbulette ×3`), renamed Chadarnook hunt to `A Lost Painting` (`Rank 3, Lv. 32`), moved `Rogue Behemoth` to `Leide (The Weaverwilds)`, and corrected Randolph's 3rd quest (`Legend Wrapped in an Enigma`) and drops.
6. **[High] Six Ignis Recipes corrected (`recipesAndFishing.ts`, `chaptersWalkthrough.ts`, `royalArmsAndMenace.ts`, `gearArchivesShops.ts`):** Verified & fixed `Royal Banquet Canapé`, `Longwythe’s Peak`, `Cup Noodles`, `Memory Lane Pastry` (moved to Ch. 8 `Berried Memories` / Galdin Quay), `Seasoned Midgardsormr`, and `Crispy Cheese Pizza`.
7. **[Medium] FFXIV Vortex weapons & Royal Arm stats (`gearArchivesShops.ts`, `royalArmsAndMenace.ts`, `chaptersWalkthrough.ts`):** Renamed `Vortex Feather`, added exact Y'jhimei trade formula & ATK (`430 / 572 / 320 / 399`), updated `Shield of the Just` (`+1,000 HP`, `+200 VIT`), corrected 4 Royal Arm Crit values, and added exact Ch. 9 Summit English menu prompts.

## Pass 4 — Application Security Engineer (`FFXVReviewSecurity`)
1. **[Medium] `firestore.rules:66` unvalidated `notes` map:** Added `validNotes(n)` allowlisting all 20 finite scratchpad keys with `is string && size() <= 4000`, tightened `checked.size() <= 320`, and aligned `src/lib/storage.ts`.
2. **[Medium] `SyncConflictModal.tsx` missing Sign-Out escape path:** Added `Sign Out (Keep Device & Cloud Separate)` wired to `signOut()` so shared-device wrong-account logins never force guest contamination or wipe.
3. **[Medium] `ensureServices()` rejections bypassing `formatAuthError()` (`useGuideProgress.tsx`):** Wrapped all `ensureServices()` calls in `try/catch` routed through fail-closed `formatAuthError()`.
4. **[Low] Hardening applied:** Added `isCleanlySynced()` on `GuideSyncEngine` to clean `:uid:<uid>` & `:meta:uid:<uid>` on empty/deleted cloud sign-out and moved `setAuthHint(false)` after `svc.signOut()`; subscribed `ScratchpadBox` to reactive `authGeneration` and canceled pending timers on account switch; upgraded CI audit to `npm audit --audit-level=high` with job `timeout-minutes`.

## Pass 5 — Performance Engineer (`FFXVReviewCodePerfA11y`)
1. **[High] React 19 `react-dom/client` leaked into `index-*.js` (`335 kB` / `99 kB` gzip):** Switched `vite.config.ts` `manualChunks` to a module-ID function grouping `react`, `react-dom`, and `scheduler` into `vendor`.
2. **[High] Full `firebase/firestore` (`707 kB`) + nested dynamic import waterfall (`src/lib/firebase.ts`):** Switched to static top-level named imports from `firebase/app`, `firebase/auth`, and `firebase/firestore/lite` behind `useGuideProgress.tsx`'s single lazy `import('../lib/firebase')` boundary.
3. **[Medium] Unsubsetted `@fontsource` imports (`58` unused non-Latin files / `752 KiB`):** Switched `src/index.css` to explicit `latin-*.css` imports.

## Pass 6 — QA & Accessibility Engineer (`FFXVReviewCodePerfA11y`)
1. **[High] `inert` focus restoration broken on modal/drawer close (`App.tsx`):** Captured `lastOverlayTriggerRef` before `inert` and restored focus after clearing `shellRef.current.inert = false`.
2. **[High] Light-theme `.xv-control` placeholder contrast `1.89:1` (`src/index.css`):** Added `.xv-control::placeholder { color: var(--text-muted); opacity: 1; }` (`5.63:1` Light / `5.74:1` Dark).
3. **[Medium] Mobile 44px inputs, `BackupModal` file-input focus ring, `CommandPalette` WAI-ARIA Combobox + `scrollIntoView`, and `prefers-reduced-motion`:** All resolved across `index.css`, `BackupModal.tsx`, and `CommandPalette.tsx`.
