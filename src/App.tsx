import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react';
import {
  ArrowLeft,
  ArrowUp,
  ChevronDown,
  Cloud,
  Download,
  Eye,
  EyeOff,
  Menu,
  Moon,
  RefreshCw,
  Search,
  ShieldAlert,
  Sun,
  X,
} from 'lucide-react';
import { CHAPTER_META, ENEMY_ALMANAC_TOTAL } from './data/chapterMeta';
import { ALL_ROYAL_ARM_IDS } from './data/progressIds';
import { useCompanionState } from './hooks/useCompanionState';
import { useGuideProgress } from './hooks/useGuideProgress';
import { getPlaystyleProgress, isStepInPlaystyle, PLAYSTYLE_OPTIONS } from './lib/playstyle';
import { lockBodyScroll, prefersReducedMotion } from './lib/spoiler';
import type { ActiveView, SearchResultItem } from './types/guide';
import { GameEmblem } from './components/ui/GameEmblem';
import {
  AstralStarIcon,
  CampfireLadleIcon,
  DlcCrownIcon,
  EngineBladeIcon,
  LucianCursorIcon,
  RegaliaCrestIcon,
  RingOfLuciiIcon,
  RoyalArmIcon,
  TipsterHuntIcon,
  type GameIconProps,
} from './components/ui/GameIcons';
import { ViewBoundary } from './components/ui/ViewBoundary';
import { RoadbookHubView } from './components/views/RoadbookHubView';
import type { CrossViewJump, GearTabId } from './components/views/tabListNav';

// Lazy-loaded secondary views (7)
const ChaptersWalkthroughView = lazy(
  () => import('./components/views/ChaptersWalkthroughView'),
);
const RoyalArmsMenaceView = lazy(() => import('./components/views/RoyalArmsMenaceView'));
const HuntsQuestsView = lazy(() => import('./components/views/HuntsQuestsView'));
const RecipesFishingView = lazy(() => import('./components/views/RecipesFishingView'));
const BestiaryView = lazy(() => import('./components/views/BestiaryView'));
const GearArchivesShopsView = lazy(() => import('./components/views/GearArchivesShopsView'));
const DlcTrophiesView = lazy(() => import('./components/views/DlcTrophiesView'));

// Lazy-loaded modals (4)
const CommandPalette = lazy(() => import('./components/ui/CommandPalette'));
const AuthSyncModal = lazy(() => import('./components/ui/AuthSyncModal'));
const BackupModal = lazy(() => import('./components/ui/BackupModal'));
const SyncConflictModal = lazy(() => import('./components/ui/SyncConflictModal'));

type ActiveModal = 'search' | 'auth' | 'backup' | null;

interface NavSection {
  id: ActiveView;
  label: string;
  shortLabel: string;
  hint: string;
  icon: ComponentType<GameIconProps>;
}

const NAV_SECTIONS: readonly NavSection[] = [
  {
    id: 'hub',
    label: 'Roadbook Hub',
    shortLabel: 'Hub',
    hint: 'Review active chapter, cutoffs, and overall Eos completion.',
    icon: RegaliaCrestIcon,
  },
  {
    id: 'chapters',
    label: 'Chapters 1–15',
    shortLabel: 'Chapters',
    hint: 'Follow the spoiler-safe step-by-step walkthrough across Eos.',
    icon: EngineBladeIcon,
  },
  {
    id: 'arms-menace',
    label: 'Royal Arms & Endgame',
    shortLabel: 'Arms & Endgame',
    hint: 'Track all 13 Royal Tombs, 8 postgame sealed dungeons, and Pitioss Ruins.',
    icon: RoyalArmIcon,
  },
  {
    id: 'hunts-quests',
    label: 'Hunts & Quests',
    shortLabel: 'Hunts',
    hint: 'Browse all 102 Tipster Hunts, Hunter Ranks, and 22 side quests.',
    icon: TipsterHuntIcon,
  },
  {
    id: 'recipes-fishing',
    label: 'Recipes & Fishing',
    shortLabel: 'Meals & Fish',
    hint: 'Complete Ignis’s recipe list, Noctis’s fishing log, and party skills.',
    icon: CampfireLadleIcon,
  },
  {
    id: 'bestiary',
    label: 'Bestiary',
    shortLabel: 'Bestiary',
    hint: 'Inspect enemy weaknesses, break drops, and superboss tactics.',
    icon: AstralStarIcon,
  },
  {
    id: 'gear-archives',
    label: 'Gear & Archives',
    shortLabel: 'Gear & Logs',
    hint: 'Check weapons, accessories, all 94 Datalogs, shops, and Totomostro.',
    icon: RingOfLuciiIcon,
  },
  {
    id: 'dlc-trophies',
    label: 'DLC & Trophies',
    shortLabel: 'DLC & Trophies',
    hint: 'Plan the 4 DLC Episodes and platform achievement/trophy lists.',
    icon: DlcCrownIcon,
  },
];

const DRAWER_FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getVisibleFocusables(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(DRAWER_FOCUSABLE_SELECTOR)).filter(
    (el) =>
      !el.hasAttribute('disabled') &&
      el.getAttribute('aria-hidden') !== 'true' &&
      el.getClientRects().length > 0,
  );
}

function ViewLoadingPlate() {
  return (
    <div className="xv-folio p-8 text-center">
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-astral-strong)]">
        Opening Field Journal Section…
      </p>
    </div>
  );
}

interface ModalErrorBoundaryProps {
  hasConflict: boolean;
  onModalError: () => void;
  children: ReactNode;
}

interface ModalErrorBoundaryState {
  hasError: boolean;
}

class ModalErrorBoundary extends Component<ModalErrorBoundaryProps, ModalErrorBoundaryState> {
  state: ModalErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ModalErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    if (!this.props.hasConflict) {
      this.props.onModalError();
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      if (!this.props.hasConflict) return null;
      return (
        <div className="xv-scrim fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-label="Dialog load error"
            className="xv-folio xv-crest-rule max-w-md space-y-3 p-5 text-center"
          >
            <ShieldAlert
              className="mx-auto h-7 w-7 text-[var(--accent-crimson-strong)]"
              aria-hidden="true"
            />
            <p className="text-sm text-[var(--text-primary)]">
              Could not open that dialog right now. Please check your connection and try again.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="xv-regal-cta xv-touch-target inline-flex items-center gap-1.5 px-4 py-2 text-xs"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 380);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
        const mainEl = document.getElementById('main-content');
        if (mainEl instanceof HTMLElement) {
          mainEl.focus({ preventScroll: true });
        }
      }}
      aria-label="Scroll back to top"
      className="xv-btn-active xv-touch-target fixed bottom-5 right-4 z-30 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg sm:bottom-6 sm:right-6"
    >
      <ArrowUp className="h-3.5 w-3.5 text-[var(--accent-astral-strong)]" aria-hidden="true" />
      <span className="hidden sm:inline">Top</span>
    </button>
  );
}

export default function App() {
  const {
    state,
    user,
    syncStatus,
    syncError,
    conflict,
    setSpoilerSafe,
    setTheme,
    setActiveChapter,
    retrySync,
    clearSyncError,
  } = useGuideProgress();

  const [activeView, setActiveView] = useState<ActiveView>('hub');
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [modalLoadError, setModalLoadError] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [pendingAnchorId, setPendingAnchorId] = useState<string | null>(null);
  const [gearTab, setGearTab] = useState<GearTabId | undefined>(undefined);
  const [returnOrigin, setReturnOrigin] = useState<{ chapter: number } | null>(null);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const lastOverlayTriggerRef = useRef<HTMLElement | null>(null);
  const prevOverlayOpenRef = useRef(false);
  const overlayCloseFocusModeRef = useRef<'restore' | 'main' | 'anchor'>('restore');
  const drawerTitleId = useId();
  const drawerDescId = useId();

  const captureOverlayTrigger = useCallback(() => {
    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      shellRef.current?.contains(active) &&
      active !== document.body
    ) {
      lastOverlayTriggerRef.current = active;
    }
  }, []);

  const openModal = useCallback(
    (modal: Exclude<ActiveModal, null>) => {
      captureOverlayTrigger();
      setMobileDrawerOpen(false);
      setModalLoadError(null);
      setActiveModal(modal);
    },
    [captureOverlayTrigger],
  );

  const openMobileDrawer = useCallback(() => {
    captureOverlayTrigger();
    setMobileDrawerOpen(true);
  }, [captureOverlayTrigger]);

  const handleModalLoadError = useCallback(() => {
    setActiveModal(null);
    setModalLoadError(
      'Could not open that dialog right now. Please check your connection and try again.',
    );
  }, []);

  const { companion } = useCompanionState();
  const spoilerSafe = state.preferences.spoilerSafe;
  const theme = state.preferences.theme;
  const activeChapter = state.preferences.activeChapter;

  const modeProgress = useMemo(
    () => getPlaystyleProgress(state.checked, state.preferences.platform, companion.playstyle),
    [state.checked, state.preferences.platform, companion.playstyle],
  );
  const summary = modeProgress.base;
  const activeModeMeta = PLAYSTYLE_OPTIONS[companion.playstyle];

  const sectionMetrics = useMemo<Record<ActiveView, string>>(
    () => ({
      hub: `${modeProgress.overallPercent}%`,
      chapters: `${modeProgress.stepsDone}/${modeProgress.stepsTotal}`,
      'arms-menace': `${modeProgress.armsDone}/${modeProgress.armsTotal}`,
      'hunts-quests': `${summary.huntsDone + summary.questsDone}/${summary.huntsTotal + summary.questsTotal}`,
      'recipes-fishing': `${summary.recipesFishPercent}%`,
      bestiary: String(ENEMY_ALMANAC_TOTAL),
      'gear-archives': `${summary.missableLogsDone}/${summary.missableLogsTotal}`,
      'dlc-trophies': `${summary.achievementsPercent}%`,
    }),
    [modeProgress, summary],
  );

  // Sync theme to document root
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Auto-close activeModal and mobile drawer whenever a sync conflict appears
  useEffect(() => {
    if (conflict) {
      setActiveModal(null);
      setMobileDrawerOpen(false);
    }
  }, [conflict]);

  // Apply inert to background shell whenever any modal, drawer, or conflict dialog is active,
  // and restore focus cleanly ONLY AFTER inert is cleared.
  const isOverlayOpen = activeModal !== null || mobileDrawerOpen || conflict !== null;
  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;

    const wasOpen = prevOverlayOpenRef.current;
    prevOverlayOpenRef.current = isOverlayOpen;

    if (isOverlayOpen && !wasOpen) {
      if (!lastOverlayTriggerRef.current) {
        const active = document.activeElement;
        if (active instanceof HTMLElement && el.contains(active) && active !== document.body) {
          lastOverlayTriggerRef.current = active;
        }
      }
      el.inert = true;
      return;
    }

    if (!isOverlayOpen && wasOpen) {
      el.inert = false;
      const closeMode = overlayCloseFocusModeRef.current;
      overlayCloseFocusModeRef.current = 'restore';
      const trigger = lastOverlayTriggerRef.current;
      lastOverlayTriggerRef.current = null;

      if (closeMode === 'anchor') {
        return;
      }

      if (closeMode === 'main') {
        const mainEl = document.getElementById('main-content');
        if (mainEl instanceof HTMLElement) {
          mainEl.focus({ preventScroll: true });
        }
        return;
      }

      if (trigger && trigger.isConnected) {
        const active = document.activeElement;
        if (!active || active === document.body || !el.contains(active)) {
          trigger.focus();
        }
      }
      return;
    }

    el.inert = isOverlayOpen;
  }, [isOverlayOpen]);

  // Global Ctrl+K / Cmd+K shortcut for CommandPalette
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.isComposing || conflict) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!prevOverlayOpenRef.current) {
          captureOverlayTrigger();
        }
        setMobileDrawerOpen(false);
        setModalLoadError(null);
        setActiveModal((prev) => (prev === 'search' ? null : 'search'));
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [conflict, captureOverlayTrigger]);

  // Close <lg mobile drawer automatically if viewport widens to >= 1024px so background never stays inert/locked
  useEffect(() => {
    if (!mobileDrawerOpen || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    if (mq.matches) {
      setMobileDrawerOpen(false);
      return;
    }
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileDrawerOpen(false);
      }
    };
    mq.addEventListener('change', handleMediaChange);
    return () => mq.removeEventListener('change', handleMediaChange);
  }, [mobileDrawerOpen]);

  // Hardened focus trap & scroll lock for mobile slide-over Command Menu drawer
  useEffect(() => {
    if (!mobileDrawerOpen) return;

    const unlockScroll = lockBodyScroll();

    const drawerEl = drawerRef.current;
    if (drawerEl) {
      const items = getVisibleFocusables(drawerEl);
      const first = items[0];
      if (first) first.focus();
      else drawerEl.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileDrawerOpen(false);
        return;
      }

      if (e.key !== 'Tab') return;
      const drawer = drawerRef.current;
      if (!drawer) return;

      const items = getVisibleFocusables(drawer);
      if (items.length === 0) {
        e.preventDefault();
        drawer.focus();
        return;
      }

      const first = items[0]!;
      const last = items[items.length - 1]!;
      const active = document.activeElement;

      if (active === drawer || !(active instanceof HTMLElement) || !drawer.contains(active)) {
        e.preventDefault();
        if (e.shiftKey) last.focus();
        else first.focus();
        return;
      }

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
    };
  }, [mobileDrawerOpen]);

  const handleNavigate = useCallback(
    (jump: CrossViewJump) => {
      if (jump.chapter !== undefined) {
        setActiveChapter(jump.chapter);
      }
      if (jump.gearTab !== undefined) {
        setGearTab(jump.gearTab);
      }
      if (jump.fromChapter !== undefined && jump.view !== 'chapters') {
        setReturnOrigin({ chapter: jump.fromChapter });
      } else if (jump.view === 'chapters' || jump.view === 'hub') {
        setReturnOrigin(null);
      }
      if (prevOverlayOpenRef.current) {
        overlayCloseFocusModeRef.current = jump.anchorId ? 'anchor' : 'main';
      }
      setActiveView(jump.view);
      setPendingAnchorId(jump.anchorId ?? null);
      setMobileDrawerOpen(false);

      if (!jump.anchorId) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    },
    [setActiveChapter],
  );

  const handleSearchSelect = useCallback(
    (item: SearchResultItem) => {
      overlayCloseFocusModeRef.current = item.targetAnchorId ? 'anchor' : 'main';
      handleNavigate({
        view: item.targetView,
        chapter: item.targetChapter,
        anchorId: item.targetAnchorId,
      });
    },
    [handleNavigate],
  );

  const clearPendingAnchor = useCallback(() => {
    setPendingAnchorId(null);
  }, []);

  const currentSection =
    NAV_SECTIONS.find((s) => s.id === activeView) ?? NAV_SECTIONS[0]!;

  const syncDotClass =
    syncStatus === 'error'
      ? 'bg-[var(--accent-crimson-strong)]'
      : syncStatus === 'saving' || syncStatus === 'loading-cloud'
        ? 'bg-[var(--accent-gold)]'
        : user
          ? 'bg-[var(--accent-emerald-strong)]'
          : 'bg-[var(--text-muted)]';

  return (
    <div className="min-h-screen bg-[var(--bg-ground)] text-[var(--text-primary)]">
      {/* BACKGROUND SHELL — becomes inert while any dialog/drawer is open */}
      <div ref={shellRef} className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-2 focus:z-50 focus:rounded-[2px] focus:bg-[var(--accent-astral)] focus:px-3 focus:py-2 focus:font-sans focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[var(--accent-astral-ink)]"
        >
          Skip to main content
        </a>

        {/* MINIMALIST 56px NOCTURNAL LUCIAN TOP BAR (1px silver hairline bottom border) */}
        <header className="xv-topbar sticky top-0 z-30 h-[56px]">
          <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-1.5 px-2 sm:gap-2 sm:px-5">
            {/* Hub Back-Link + Brand Crest & Wide-Tracked Serif <h1> */}
            <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:flex-initial sm:gap-3">
              <a
                href="https://appl3tree.github.io/FF-Guides/"
                title="Return to Final Fantasy Guides Hub"
                className="xv-hub-link min-h-11 shrink-0 whitespace-nowrap"
              >
                <span aria-hidden="true">←</span>
                <span>All Guides</span>
              </a>

              <h1 className="m-0 min-w-0 leading-none">
                <button
                  type="button"
                  onClick={() => handleNavigate({ view: 'hub' })}
                  title="Go to Final Fantasy XV Roadbook Hub"
                  className="xv-touch-target flex max-w-full min-w-0 items-center gap-1.5 rounded-[2px] text-left sm:gap-2 sm:pr-1"
                >
                  <GameEmblem variant="compact" className="h-6 w-6 shrink-0 sm:h-8 sm:w-8" />
                  <span className="min-w-0">
                    <span className="block whitespace-nowrap font-serif text-xs font-normal uppercase tracking-[0.1em] text-[var(--text-primary)] sm:hidden">
                      FF XV
                    </span>
                    <span className="hidden truncate font-serif text-sm font-normal uppercase tracking-[0.2em] text-[var(--text-primary)] sm:block">
                      FINAL FANTASY XV
                    </span>
                    <span className="hidden truncate font-sans text-[10px] font-light uppercase tracking-[0.24em] text-[var(--accent-gold-strong)] sm:block">
                      ROYAL EDITION
                    </span>
                  </span>
                </button>
              </h1>
            </div>

            {/* xl+ Quiet Minimalist Chapter 1–15 Hairline Index */}
            <nav
              aria-label="Chapter 1 to 15 Quick Index"
              className="hidden items-center gap-0.5 xl:flex"
            >
              {CHAPTER_META.map((ch) => {
                const isCurrent = ch.chapter === activeChapter;
                const isSelected = isCurrent && activeView === 'chapters';
                const isComplete = ch.stepIds.every((id) =>
                  !isStepInPlaystyle(id, companion.playstyle) || state.checked[id] === true,
                );
                return (
                  <button
                    key={ch.chapter}
                    type="button"
                    aria-label={`Chapter ${ch.chapter}${ch.hasCutoff ? ' (Missable Cutoff)' : ''}`}
                    title={`${ch.chapterCode}${ch.hasCutoff ? ' · Missable Cutoff' : ''}`}
                    onClick={() => handleNavigate({ view: 'chapters', chapter: ch.chapter })}
                    className={`relative inline-flex h-7 min-w-[27px] items-center justify-center rounded-[1px] border px-1 font-mono text-[11px] font-medium tabular-nums transition-colors ${
                      isSelected
                        ? 'xv-btn-active font-semibold'
                        : isCurrent
                          ? 'border-[var(--border-regal)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-strong)]'
                          : isComplete
                            ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                            : 'border-[var(--border-hairline)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--accent-astral)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>C{ch.chapter}</span>
                    {ch.hasCutoff && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-crimson-strong)]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Utility Actions (Theme toggle directly reachable across 1440 / 768 / 390) */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'chapters', chapter: activeChapter })}
                className="xv-milepost xv-milepost-gold-soft xv-touch-target hidden items-center gap-1 font-mono md:inline-flex xl:hidden"
              >
                <span>CH {activeChapter}</span>
              </button>

              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                aria-label={
                  theme === 'dark'
                    ? 'Switch to Dawn of Eos light theme'
                    : 'Switch to Somnus Nocturne dark theme'
                }
                className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center gap-1.5 px-2 py-1.5 text-xs font-medium tracking-wider sm:px-2.5"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-[var(--accent-astral-strong)]" aria-hidden="true" />
                )}
                <span className="hidden md:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>

              <button
                type="button"
                onClick={() => openModal('search')}
                aria-label="Search guide"
                className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center gap-1.5 px-2 py-1.5 text-xs font-medium tracking-wider sm:px-2.5"
              >
                <Search className="h-4 w-4 text-[var(--accent-astral-strong)]" aria-hidden="true" />
                <span className="hidden lg:inline">Search</span>
                <kbd className="hidden rounded-[1px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] px-1 py-0.5 font-mono text-[10px] font-medium text-[var(--text-muted)] lg:inline">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => openModal('auth')}
                aria-label="Save and Cloud Sync"
                className="xv-btn-ghost xv-touch-target relative inline-flex items-center justify-center gap-1.5 px-2 py-1.5 text-xs font-medium tracking-wider sm:px-2.5"
              >
                <span
                  aria-hidden="true"
                  className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full sm:static sm:h-2 sm:w-2 ${syncDotClass}`}
                />
                <Cloud className="h-4 w-4 text-[var(--accent-astral-strong)]" aria-hidden="true" />
                <span className="hidden sm:inline">{user ? 'Synced' : 'Sync'}</span>
              </button>

              <button
                type="button"
                aria-label="Open Lucian Main Menu drawer"
                aria-expanded={mobileDrawerOpen}
                aria-controls="mobile-journal-drawer"
                onClick={openMobileDrawer}
                className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center gap-1.5 px-2 py-1.5 text-xs font-medium uppercase tracking-[0.12em] sm:px-2.5 lg:hidden"
              >
                <Menu className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
                <span className="hidden sm:inline">Menu</span>
              </button>
            </div>
          </div>
        </header>

        {/* STICKY "← RETURN TO CHAPTER X" BAR */}
        {returnOrigin && activeView !== 'chapters' && (
          <div className="sticky top-[56px] z-20 border-b border-[var(--border-regal)] bg-[var(--bg-surface)]">
            <div className="bg-[var(--accent-gold-soft)]">
              <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-1.5 sm:px-5">
                <button
                  type="button"
                  onClick={() => {
                    const ch = returnOrigin.chapter;
                    setReturnOrigin(null);
                    handleNavigate({ view: 'chapters', chapter: ch });
                  }}
                  className="xv-touch-target inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-strong)] hover:underline sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Return to Chapter {returnOrigin.chapter}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReturnOrigin(null)}
                  aria-label="Dismiss return bar"
                  className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-1.5 text-[var(--text-secondary)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GLOBAL SYNC ERROR NOTICE */}
        {syncError && activeModal !== 'auth' && !conflict && (
          <div className="border-b border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]">
            <div
              role="alert"
              className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs sm:px-5 sm:text-sm"
            >
              <div className="flex items-center gap-2 text-[var(--text-primary)]">
                <ShieldAlert
                  className="h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
                  aria-hidden="true"
                />
                <span>{syncError}</span>
              </div>
              <div className="flex items-center gap-2">
                {Boolean(user) && (
                  <button
                    type="button"
                    onClick={() => void retrySync()}
                    className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearSyncError}
                  aria-label="Dismiss sync alert"
                  className="xv-btn-ghost xv-touch-target px-2.5 py-1 text-xs font-semibold"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LAZY MODAL CHUNK LOAD ERROR NOTICE */}
        {modalLoadError && (
          <div className="border-b border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]">
            <div
              role="alert"
              className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs sm:px-5 sm:text-sm"
            >
              <div className="flex items-center gap-2 text-[var(--text-primary)]">
                <ShieldAlert
                  className="h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
                  aria-hidden="true"
                />
                <span>{modalLoadError}</span>
              </div>
              <button
                type="button"
                onClick={() => setModalLoadError(null)}
                aria-label="Dismiss dialog error notice"
                className="xv-btn-ghost xv-touch-target px-2.5 py-1 text-xs font-semibold"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* TWO-COLUMN FFXV SHELL: PERSISTENT LEFT VERTICAL LUCIAN COMMAND MENU (lg+) + MAIN CONTENT */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-3 py-5 sm:px-5 lg:py-6">
          {/* PERSISTENT LEFT-SIDE VERTICAL LUCIAN COMMAND RAIL (DESKTOP lg+) */}
          <aside
            aria-label="Lucian Main Menu"
            className="hidden shrink-0 lg:block lg:w-[254px] xl:w-[266px]"
          >
            <div className="xv-menu-rail sticky top-[74px] flex max-h-[calc(100vh-92px)] flex-col overflow-y-auto">
              {/* Real FFXV Main Menu Champagne Header */}
              <div className="border-b border-[var(--border-hairline)] px-4 py-3 text-center">
                <p className="font-sans text-[11px] font-light uppercase tracking-[0.34em] text-[var(--accent-gold-strong)]">
                  Main Menu
                </p>
              </div>

              {/* 8 Vertical Command Rows with Crisp ▸ Cursor & Pale Ice-Blue Active Wash */}
              <nav aria-label="Guide sections" className="space-y-0.5 py-2.5">
                {NAV_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = activeView === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => handleNavigate({ view: sec.id })}
                      className={`xv-cmd-item group ${isActive ? 'xv-cmd-item-active' : ''}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex w-3.5 shrink-0 items-center justify-center ${
                          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-45'
                        }`}
                      >
                        <LucianCursorIcon className="xv-cmd-cursor h-3 w-3" />
                      </span>
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive
                            ? 'text-[var(--accent-astral-strong)]'
                            : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                        }`}
                      />
                      <span className="min-w-0 flex-1 truncate">{sec.label}</span>
                      <span
                        className={`shrink-0 font-mono text-[10px] tabular-nums ${
                          isActive ? 'text-[var(--accent-astral-strong)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {sectionMetrics[sec.id]}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* ROYAL ARMS 13-SLOT GLYPH STRIP (Shown once Royal Arms unlock in Chapter 2+) */}
              {activeChapter >= 2 && (
                <div className="border-t border-[var(--border-hairline)] px-4 py-3">
                  <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.22em]">
                    <span className="font-sans font-light text-[var(--accent-gold-strong)]">
                      Royal Arms
                    </span>
                    <span className="font-mono font-medium tabular-nums text-[var(--text-secondary)]">
                      {summary.royalArmsDone}/13
                    </span>
                  </div>
                  <div
                    aria-label={`Royal Arms collected: ${summary.royalArmsDone} of 13`}
                    className="grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1"
                  >
                    {ALL_ROYAL_ARM_IDS.map((armId, idx) => {
                      const collected = Object.prototype.hasOwnProperty.call(state.checked, armId);
                      return (
                        <span
                          key={armId}
                          title={`Royal Arm #${idx + 1}${collected ? ' (Collected)' : ''}`}
                          aria-hidden="true"
                          className={`h-3.5 rounded-[1px] border transition-colors ${
                            collected
                              ? 'border-[var(--accent-astral-strong)] bg-[var(--accent-astral)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-inset)]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Collapsible Secondary Progress Summary (Mode / ODO / Menace / Hunts) */}
              <details className="group border-t border-[var(--border-hairline)] px-4 py-2.5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                  <span>Run Summary</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-[var(--accent-gold-strong)]">
                    <span>{modeProgress.overallPercent}%</span>
                    <ChevronDown className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-open:rotate-180" aria-hidden="true" />
                  </span>
                </summary>
                <div className="mt-2.5 space-y-1.5">
                  <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-inset)]">
                    <span className="bg-[var(--bg-elevated)] px-2 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-astral-strong)]">
                      MODE
                    </span>
                    <span className="px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                      {activeModeMeta.shortLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-inset)]">
                    <span className="bg-[var(--bg-elevated)] px-2 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-strong)]">
                      ODO
                    </span>
                    <span className="px-2.5 py-1 font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                      {modeProgress.overallPercent}% ({modeProgress.overallDone}/{modeProgress.overallTotal})
                    </span>
                  </div>
                  {activeChapter >= 15 && (
                    <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-inset)]">
                      <span className="bg-[var(--bg-elevated)] px-2 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        MENACE
                      </span>
                      <span className="px-2.5 py-1 font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                        {summary.menaceDone} / 8
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-inset)]">
                    <span className="bg-[var(--bg-elevated)] px-2 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      HUNTS &amp; QUESTS
                    </span>
                    <span className="px-2.5 py-1 font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                      {summary.huntsDone + summary.questsDone}/
                      {summary.huntsTotal + summary.questsTotal}
                    </span>
                  </div>
                </div>
              </details>

              {/* Minimalist Command Utilities */}
              <div className="space-y-1.5 border-t border-[var(--border-hairline)] px-4 py-3">
                <button
                  type="button"
                  aria-pressed={spoilerSafe}
                  onClick={() => setSpoilerSafe(!spoilerSafe)}
                  className={`flex w-full items-center justify-between rounded-[2px] border px-2.5 py-1.5 text-xs font-medium tracking-wider transition-colors ${
                    spoilerSafe
                      ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                      : 'border-[var(--accent-crimson-strong)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson-strong)]'
                  }`}
                >
                  <span>{spoilerSafe ? 'Spoilers Safe' : 'Spoilers Shown'}</span>
                  {spoilerSafe ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openModal('backup')}
                  className="xv-btn-ghost flex w-full items-center justify-between px-2.5 py-1.5 text-xs font-medium tracking-wider"
                >
                  <span>Backup &amp; Restore</span>
                  <Download className="h-3.5 w-3.5 text-[var(--accent-gold-strong)]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT AREA (min-w-0 prevents any flex child overflow) */}
          <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
            <ViewBoundary key={activeView} sectionName={currentSection.label}>
              {activeView === 'hub' ? (
                <RoadbookHubView onNavigate={handleNavigate} />
              ) : (
                <Suspense fallback={<ViewLoadingPlate />}>
                  {activeView === 'chapters' && (
                    <ChaptersWalkthroughView
                      pendingAnchorId={pendingAnchorId}
                      onClearAnchor={clearPendingAnchor}
                    />
                  )}
                  {activeView === 'arms-menace' && (
                    <RoyalArmsMenaceView
                      onNavigate={handleNavigate}
                      pendingAnchorId={pendingAnchorId}
                      onClearAnchor={clearPendingAnchor}
                    />
                  )}
                  {activeView === 'hunts-quests' && (
                    <HuntsQuestsView
                      onNavigate={handleNavigate}
                      pendingAnchorId={pendingAnchorId}
                      onClearAnchor={clearPendingAnchor}
                    />
                  )}
                  {activeView === 'recipes-fishing' && (
                    <RecipesFishingView
                      pendingAnchorId={pendingAnchorId}
                      onClearAnchor={clearPendingAnchor}
                    />
                  )}
                  {activeView === 'bestiary' && (
                    <BestiaryView
                      pendingAnchorId={pendingAnchorId}
                      onClearAnchor={clearPendingAnchor}
                    />
                  )}
                  {activeView === 'gear-archives' && (
                    <GearArchivesShopsView
                      onNavigate={handleNavigate}
                      initialTab={gearTab}
                      pendingAnchorId={pendingAnchorId}
                      onClearAnchor={clearPendingAnchor}
                    />
                  )}
                  {activeView === 'dlc-trophies' && (
                    <DlcTrophiesView
                      pendingAnchorId={pendingAnchorId}
                      onClearAnchor={clearPendingAnchor}
                    />
                  )}
                </Suspense>
              )}
            </ViewBoundary>
          </main>
        </div>

        {/* MINIMALIST FFXV BOTTOM STATUS BAR (1px silver top hairline) */}
        <footer className="mt-8 border-t border-[var(--border-hairline)] bg-[var(--bg-header)]">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-3 py-3.5 text-xs text-[var(--text-muted)] sm:px-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent-gold-strong)]">
                {activeModeMeta.shortLabel} · ODO {modeProgress.overallPercent}% ({modeProgress.overallDone}/{modeProgress.overallTotal})
              </span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-[var(--border-hairline)] sm:inline-block" />
              <p className="text-[var(--text-secondary)]">{currentSection.hint}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openModal('backup')}
                className="xv-btn-ghost xv-touch-target px-2.5 py-1 text-xs font-medium tracking-wider"
              >
                Backup &amp; Restore
              </button>
              <button
                type="button"
                onClick={() => openModal('auth')}
                className="xv-btn-ghost xv-touch-target px-2.5 py-1 text-xs font-medium tracking-wider"
              >
                Save &amp; Sync
              </button>
            </div>
          </div>
        </footer>

        {!(activeView === 'chapters' && companion.focusMode) && <ScrollToTopButton />}
      </div>

      {/* <lg SLIDE-OVER LUCIAN COMMAND DRAWER */}
      {mobileDrawerOpen && !conflict && (
        <div
          className="xv-scrim fixed inset-0 z-50 flex justify-end lg:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setMobileDrawerOpen(false);
          }}
        >
          <div
            ref={drawerRef}
            id="mobile-journal-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby={drawerTitleId}
            aria-describedby={drawerDescId}
            tabIndex={-1}
            className="flex h-full w-full max-w-xs flex-col border-l border-[var(--border-hairline-strong)] bg-[var(--bg-menu)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
              <div>
                <h2
                  id={drawerTitleId}
                  className="font-sans text-xs font-light uppercase tracking-[0.28em] text-[var(--accent-gold-strong)]"
                >
                  Main Menu
                </h2>
                <p id={drawerDescId} className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                  {activeModeMeta.shortLabel} · ODO {modeProgress.overallPercent}% ({modeProgress.overallDone}/{modeProgress.overallTotal})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close Lucian menu"
                className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-2"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-3.5">
              {/* 8 Vertical Commands with Crisp ▸ Pointer & Pale Ice-Blue Wash */}
              <nav aria-label="Mobile guide sections" className="space-y-0.5">
                {NAV_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = activeView === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => handleNavigate({ view: sec.id })}
                      className={`xv-cmd-item xv-touch-target ${
                        isActive ? 'xv-cmd-item-active' : ''
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex w-3.5 shrink-0 items-center justify-center ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <LucianCursorIcon className="xv-cmd-cursor h-3 w-3" />
                      </span>
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive
                            ? 'text-[var(--accent-astral-strong)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                      />
                      <span className="min-w-0 flex-1 truncate">{sec.label}</span>
                      <span
                        className={`shrink-0 font-mono text-[10px] tabular-nums ${
                          isActive ? 'text-[var(--accent-astral-strong)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {sectionMetrics[sec.id]}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* Compact Progress Summary */}
              <div className="flex items-center justify-around gap-1.5 border-y border-[var(--border-hairline)] py-3 text-center font-mono text-xs font-medium tabular-nums">
                {activeChapter >= 2 && (
                  <div>
                    <span className="block font-sans text-[10px] font-light uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Arms
                    </span>
                    <span className="text-[var(--accent-gold-strong)]">
                      {summary.royalArmsDone}/13
                    </span>
                  </div>
                )}
                {activeChapter >= 15 && (
                  <div>
                    <span className="block font-sans text-[10px] font-light uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Menace
                    </span>
                    <span className="text-[var(--accent-astral-strong)]">
                      {summary.menaceDone}/8
                    </span>
                  </div>
                )}
                <div>
                  <span className="block font-sans text-[10px] font-light uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Hunts &amp; Quests
                  </span>
                  <span className="text-[var(--text-primary)]">
                    {summary.huntsDone + summary.questsDone}/
                    {summary.huntsTotal + summary.questsTotal}
                  </span>
                </div>
              </div>

              {/* Quick Chapter Jump */}
              <div>
                <p className="mb-2 font-sans text-[10px] font-light uppercase tracking-[0.24em] text-[var(--text-muted)]">
                  Quick Chapter Jump
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {CHAPTER_META.map((ch) => {
                    const isSelected = ch.chapter === activeChapter;
                    return (
                      <button
                        key={ch.chapter}
                        type="button"
                        aria-label={`Chapter ${ch.chapter}${ch.hasCutoff ? ' (Missable Cutoff)' : ''}`}
                        onClick={() => handleNavigate({ view: 'chapters', chapter: ch.chapter })}
                        className={`xv-touch-target relative rounded-[2px] border py-1.5 font-mono text-xs font-medium tabular-nums ${
                          isSelected
                            ? 'xv-btn-active font-semibold'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                        }`}
                      >
                        C{ch.chapter}
                        {ch.hasCutoff && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-crimson-strong)]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Controls */}
              <div className="space-y-2 border-t border-[var(--border-hairline)] pt-3">
                <button
                  type="button"
                  aria-pressed={spoilerSafe}
                  onClick={() => setSpoilerSafe(!spoilerSafe)}
                  className={`xv-touch-target flex w-full items-center justify-between rounded-[2px] border px-3 py-2 text-xs font-medium ${
                    spoilerSafe
                      ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                      : 'border-[var(--accent-crimson-strong)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson-strong)]'
                  }`}
                >
                  <span>{spoilerSafe ? 'Spoilers Safe (Active)' : 'Spoilers Shown'}</span>
                  {spoilerSafe ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="xv-btn-ghost xv-touch-target flex w-full items-center justify-between px-3 py-2 text-xs font-medium"
                >
                  <span>
                    Theme: {theme === 'dark' ? 'Somnus Nocturne (Dark)' : 'Dawn of Eos (Light)'}
                  </span>
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4 text-[var(--accent-astral-strong)]" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileDrawerOpen(false);
                    setModalLoadError(null);
                    setActiveModal('backup');
                  }}
                  className="xv-btn-ghost xv-touch-target flex w-full items-center justify-between px-3 py-2 text-xs font-medium"
                >
                  <span>Backup &amp; Restore</span>
                  <Download className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LAZY-MOUNTED MODALS */}
      <ModalErrorBoundary
        key={conflict ? 'conflict' : activeModal ?? 'none'}
        hasConflict={conflict !== null}
        onModalError={handleModalLoadError}
      >
        <Suspense fallback={null}>
          {activeModal === 'search' && (
            <CommandPalette
              open={true}
              onClose={() => setActiveModal(null)}
              onSelect={handleSearchSelect}
            />
          )}

          {activeModal === 'auth' && (
            <AuthSyncModal open={true} onClose={() => setActiveModal(null)} />
          )}

          {activeModal === 'backup' && (
            <BackupModal open={true} onClose={() => setActiveModal(null)} />
          )}

          {conflict && <SyncConflictModal />}
        </Suspense>
      </ModalErrorBoundary>
    </div>
  );
}
