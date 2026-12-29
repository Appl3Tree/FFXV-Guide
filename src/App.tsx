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
  type ReactNode,
} from 'react';
import {
  Archive,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Cloud,
  Compass,
  Crown,
  Download,
  Eye,
  EyeOff,
  Menu,
  Moon,
  RefreshCw,
  ScrollText,
  Search,
  ShieldAlert,
  Sun,
  Swords,
  Trophy,
  Utensils,
  X,
} from 'lucide-react';
import { CHAPTER_META } from './data/chapterMeta';
import { getProgressSummary } from './data/progressIds';
import { useGuideProgress } from './hooks/useGuideProgress';
import { lockBodyScroll, prefersReducedMotion } from './lib/spoiler';
import type { ActiveView, SearchResultItem } from './types/guide';
import { LucianCrownCrest } from './components/svg/LucianCrownCrest';
import { RegaliaOdometerGauge } from './components/svg/RegaliaOdometerGauge';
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
  icon: typeof Compass;
}

const NAV_SECTIONS: readonly NavSection[] = [
  { id: 'hub', label: 'Roadbook Hub', shortLabel: 'Hub', icon: Compass },
  { id: 'chapters', label: 'Chapters 1–15', shortLabel: 'Chapters', icon: BookOpen },
  { id: 'arms-menace', label: 'Royal Arms & Menace', shortLabel: 'Arms & Menace', icon: Crown },
  { id: 'hunts-quests', label: 'Hunts & Quests', shortLabel: 'Hunts', icon: ScrollText },
  { id: 'recipes-fishing', label: 'Recipes & Fishing', shortLabel: 'Meals & Fish', icon: Utensils },
  { id: 'bestiary', label: 'Bestiary', shortLabel: 'Bestiary', icon: Swords },
  { id: 'gear-archives', label: 'Gear & Archives', shortLabel: 'Gear & Logs', icon: Archive },
  { id: 'dlc-trophies', label: 'DLC & Trophies', shortLabel: 'DLC & Trophies', icon: Trophy },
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
      <p className="font-hud text-sm font-bold uppercase tracking-widest text-[var(--accent-gold-strong)]">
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
      className="xv-regal-cta xv-touch-target fixed bottom-5 right-4 z-30 inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs shadow-lg sm:bottom-6 sm:right-6"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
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

  const spoilerSafe = state.preferences.spoilerSafe;
  const theme = state.preferences.theme;
  const activeChapter = state.preferences.activeChapter;

  const summary = useMemo(
    () => getProgressSummary(state.checked, state.preferences.platform),
    [state.checked, state.preferences.platform],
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

  // Hardened focus trap & scroll lock for mobile slide-over Journal drawer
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

  const currentSectionLabel =
    NAV_SECTIONS.find((s) => s.id === activeView)?.label ?? 'Roadbook Hub';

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
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-2 focus:z-50 focus:rounded-[3px] focus:bg-[var(--accent-gold)] focus:px-3 focus:py-2 focus:font-hud focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:text-[var(--accent-gold-ink)]"
        >
          Skip to main content
        </a>

        {/* STICKY 60px REGALIA DASHBOARD HEADER */}
        <header className="xv-crest-rule sticky top-0 z-30 h-[60px] border-b-2 border-[var(--border-subtle)] bg-[var(--bg-header)]">
          <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-5">
            {/* Hub Back-Link Highway Shield + Brand <h1> (min-w-0 truncate so 390px NEVER overflows) */}
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-initial sm:gap-2.5">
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
                  className="xv-touch-target flex max-w-full min-w-0 items-center gap-2 rounded-[3px] pr-1 text-left"
                >
                  <LucianCrownCrest className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
                  <span className="min-w-0">
                    <span className="block truncate font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)] sm:text-base">
                      FINAL FANTASY XV
                    </span>
                    <span className="hidden truncate font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-strong)] sm:block">
                      Regalia Road-Trip Journal
                    </span>
                  </span>
                </button>
              </h1>
            </div>

            {/* xl+ Eos Highway Chapter Milepost Strip (C1-C15) */}
            <nav
              aria-label="Chapter 1 to 15 Milepost Strip"
              className="hidden items-center gap-0.5 xl:flex"
            >
              {CHAPTER_META.map((ch) => {
                const isCurrent = ch.chapter === activeChapter;
                const isSelected = isCurrent && activeView === 'chapters';
                const isComplete = ch.stepIds.every((id) =>
                  Object.prototype.hasOwnProperty.call(state.checked, id),
                );
                return (
                  <button
                    key={ch.chapter}
                    type="button"
                    aria-label={`Chapter ${ch.chapter}${ch.hasCutoff ? ' (Missable Cutoff)' : ''}`}
                    title={`${ch.chapterCode}${ch.hasCutoff ? ' · Missable Cutoff' : ''}`}
                    onClick={() => handleNavigate({ view: 'chapters', chapter: ch.chapter })}
                    className={`relative inline-flex h-8 min-w-[28px] items-center justify-center rounded-[2px] border px-1 font-mono text-[11px] font-semibold tabular-nums transition-colors ${
                      isSelected
                        ? 'border-2 border-[var(--border-regal)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]'
                        : isCurrent
                          ? 'border-2 border-[var(--trim-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-strong)]'
                          : isComplete
                            ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                            : 'border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--trim-gold)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>C{ch.chapter}</span>
                    {ch.hasCutoff && (
                      <span
                        aria-hidden="true"
                        className={`absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full ${
                          isSelected
                            ? 'bg-[var(--accent-gold-ink)]'
                            : 'bg-[var(--accent-crimson-strong)] ring-1 ring-[var(--bg-surface)]'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls + sm-to-lg Compact Milepost Pill */}
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'chapters', chapter: activeChapter })}
                className="xv-milepost xv-milepost-gold-soft xv-touch-target hidden items-center gap-1 font-mono sm:inline-flex xl:hidden"
              >
                <span>CH {activeChapter}</span>
              </button>

              <button
                type="button"
                onClick={() => openModal('search')}
                aria-label="Search guide"
                className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold"
              >
                <Search className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
                <span className="hidden md:inline">Search</span>
                <kbd className="hidden rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1 py-0.5 font-mono text-[10px] font-medium text-[var(--text-muted)] md:inline">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => openModal('auth')}
                aria-label="Save and Cloud Sync"
                className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${syncDotClass}`}
                />
                <Cloud className="h-4 w-4 text-[var(--accent-astral-strong)]" aria-hidden="true" />
                <span className="hidden sm:inline">{user ? 'Synced' : 'Save & Sync'}</span>
              </button>

              <button
                type="button"
                aria-label="Open Journal navigation drawer"
                aria-expanded={mobileDrawerOpen}
                aria-controls="mobile-journal-drawer"
                onClick={openMobileDrawer}
                className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold lg:hidden"
              >
                <Menu className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
                <span className="hidden sm:inline">Journal</span>
              </button>
            </div>
          </div>
        </header>

        {/* DESKTOP HORIZONTAL STAMPED JOURNAL SECTION RAIL (lg+) — NO SIDEBAR */}
        <div className="hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:block">
          <div className="mx-auto max-w-[1440px] space-y-2.5 px-5 py-2.5">
            {/* 8 Field-Journal Section Tabs */}
            <nav aria-label="Guide sections" className="flex flex-wrap items-center gap-1.5">
              {NAV_SECTIONS.map((sec) => {
                const Icon = sec.icon;
                const isActive = activeView === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavigate({ view: sec.id })}
                    className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[3px] border px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors xl:text-[13px] ${
                      isActive
                        ? 'xv-btn-active'
                        : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{sec.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Compact Regalia Odometer Telemetry Strip & Global Controls */}
            <div className="xv-stitch-divider flex flex-wrap items-center justify-between gap-3 pt-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-display font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                    ODO
                  </span>
                  <RegaliaOdometerGauge
                    variant="compact"
                    percent={summary.overallPercent}
                    label={`Overall journal completion ${summary.overallPercent}%`}
                    className="h-4 w-36 shrink-0"
                  />
                  <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent-gold-strong)]">
                    {summary.overallPercent}%
                  </span>
                </div>
                <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                  <span className="font-display font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Arms{' '}
                  </span>
                  {summary.royalArmsDone}/13
                </span>
                <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                  <span className="font-display font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Menace{' '}
                  </span>
                  {summary.menaceDone}/8
                </span>
                <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                  <span className="font-display font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Hunts/SQ{' '}
                  </span>
                  {summary.huntsDone + summary.questsDone}/
                  {summary.huntsTotal + summary.questsTotal}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-pressed={spoilerSafe}
                  onClick={() => setSpoilerSafe(!spoilerSafe)}
                  className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    spoilerSafe
                      ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                      : 'border-[var(--accent-crimson-strong)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson-strong)]'
                  }`}
                >
                  {spoilerSafe ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{spoilerSafe ? 'Spoilers Safe' : 'Spoilers Shown'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  aria-label={
                    theme === 'dark'
                      ? 'Switch to Hammerhead Road Atlas light theme'
                      : 'Switch to Astral Nocturne dark theme'
                  }
                  className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-3.5 w-3.5 text-[var(--accent-gold-strong)]" aria-hidden="true" />
                  ) : (
                    <Moon className="h-3.5 w-3.5 text-[var(--accent-astral-strong)]" aria-hidden="true" />
                  )}
                  <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openModal('backup')}
                  className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold"
                >
                  <Download className="h-3.5 w-3.5 text-[var(--accent-gold-strong)]" aria-hidden="true" />
                  <span>Backup</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* STICKY "← RETURN TO CHAPTER X" BAR */}
        {returnOrigin && activeView !== 'chapters' && (
          <div className="sticky top-[60px] z-20 border-b border-[var(--border-regal)] bg-[var(--bg-surface)]">
            <div className="bg-[var(--accent-gold-soft)]">
              <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-1.5 sm:px-5">
                <button
                  type="button"
                  onClick={() => {
                    const ch = returnOrigin.chapter;
                    setReturnOrigin(null);
                    handleNavigate({ view: 'chapters', chapter: ch });
                  }}
                  className="xv-touch-target inline-flex items-center gap-1.5 font-hud text-xs font-bold uppercase tracking-wider text-[var(--accent-gold-strong)] hover:underline sm:text-sm"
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

        {/* MAIN CONTENT AREA */}
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1440px] flex-1 px-3 py-5 sm:px-5 sm:py-6"
        >
          <ViewBoundary key={activeView} sectionName={currentSectionLabel}>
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

        {/* FOOTER */}
        <footer className="mt-8 border-t border-[var(--border-subtle)] bg-[var(--bg-header)]">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-3 py-4 text-xs text-[var(--text-muted)] sm:px-5">
            <p>
              Final Fantasy XV Royal / Windows Edition 100% Road-Trip Journal · Progress saves
              automatically on this device.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openModal('backup')}
                className="xv-btn-ghost xv-touch-target px-2.5 py-1 text-xs font-semibold"
              >
                Backup &amp; Restore
              </button>
              <button
                type="button"
                onClick={() => openModal('auth')}
                className="xv-btn-ghost xv-touch-target px-2.5 py-1 text-xs font-semibold"
              >
                Save &amp; Sync
              </button>
            </div>
          </div>
        </footer>

        <ScrollToTopButton />
      </div>

      {/* <lg SLIDE-OVER JOURNAL DRAWER */}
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
            className="flex h-full w-full max-w-xs flex-col border-l border-[var(--border-regal)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
              <div>
                <h2
                  id={drawerTitleId}
                  className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  Lucian Road-Trip Journal
                </h2>
                <p id={drawerDescId} className="font-mono text-xs text-[var(--text-muted)]">
                  ODO {summary.overallPercent}% ({summary.overallDone}/{summary.overallTotal})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close journal menu"
                className="xv-btn-ghost xv-touch-target inline-flex items-center justify-center p-2"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {/* Regalia Odometer Telemetry Strip */}
              <div className="xv-folio-elevated p-3">
                <RegaliaOdometerGauge
                  variant="compact"
                  percent={summary.overallPercent}
                  label={`Overall journal completion ${summary.overallPercent}%`}
                  className="h-4 w-full"
                />
                <div className="mt-2.5 grid grid-cols-3 gap-2 text-center font-mono text-xs font-semibold tabular-nums">
                  <div>
                    <span className="block font-display text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Arms
                    </span>
                    <span className="text-[var(--accent-gold-strong)]">
                      {summary.royalArmsDone}/13
                    </span>
                  </div>
                  <div>
                    <span className="block font-display text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Menace
                    </span>
                    <span className="text-[var(--accent-astral-strong)]">
                      {summary.menaceDone}/8
                    </span>
                  </div>
                  <div>
                    <span className="block font-display text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Hunts/SQ
                    </span>
                    <span className="text-[var(--text-primary)]">
                      {summary.huntsDone + summary.questsDone}/
                      {summary.huntsTotal + summary.questsTotal}
                    </span>
                  </div>
                </div>
              </div>

              {/* 8 Sections */}
              <nav aria-label="Mobile guide sections" className="space-y-1.5">
                {NAV_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = activeView === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => handleNavigate({ view: sec.id })}
                      className={`xv-touch-target flex w-full items-center gap-2.5 rounded-[3px] border px-3 py-2 text-left font-hud text-sm font-bold uppercase tracking-wider ${
                        isActive
                          ? 'xv-btn-active'
                          : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Quick Chapter Jump */}
              <div>
                <p className="mb-1.5 font-hud text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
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
                        className={`xv-touch-target relative rounded-[2px] border py-1.5 font-mono text-xs font-semibold tabular-nums ${
                          isSelected
                            ? 'border-2 border-[var(--border-regal)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]'
                            : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                        }`}
                      >
                        C{ch.chapter}
                        {ch.hasCutoff && (
                          <span
                            aria-hidden="true"
                            className={`absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full ${
                              isSelected
                                ? 'bg-[var(--accent-gold-ink)]'
                                : 'bg-[var(--accent-crimson-strong)] ring-1 ring-[var(--bg-surface)]'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Controls */}
              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  aria-pressed={spoilerSafe}
                  onClick={() => setSpoilerSafe(!spoilerSafe)}
                  className={`xv-touch-target flex w-full items-center justify-between rounded-[3px] border px-3 py-2 text-xs font-semibold ${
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
                  className="xv-btn-ghost xv-touch-target flex w-full items-center justify-between px-3 py-2 text-xs font-semibold"
                >
                  <span>
                    Theme: {theme === 'dark' ? 'Astral Nocturne (Dark)' : 'Hammerhead Atlas (Light)'}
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
                  className="xv-btn-ghost xv-touch-target flex w-full items-center justify-between px-3 py-2 text-xs font-semibold"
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
