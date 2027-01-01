import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Search,
  Shield,
  Swords,
  X,
} from 'lucide-react';
import { FFXV_BESTIARY, formatBestiaryHp } from '../../data/bestiary';
import { ENEMY_ALMANAC_TOTAL } from '../../data/chapterMeta';
import { AstralStarIcon } from '../ui/GameIcons';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollAndFocusElement } from '../../lib/spoiler';
import type { EosRegion, FfxvBestiaryCategory } from '../../types/guide';

interface BestiaryViewProps {
  pendingAnchorId: string | null;
  onClearAnchor: () => void;
}

const PAGE_SIZE = 36;

const CATEGORIES: readonly ('All' | FfxvBestiaryCategory)[] = [
  'All',
  'Story Boss',
  'Superboss',
  'Menace Boss',
  'Randolph Boss',
  'Missable Foe',
  'Beast',
  'Daemon',
  'Imperial',
  'Astral',
  'DLC Boss',
  'Enemy Family',
];

const CATEGORY_COUNTS = new Map<string, number>();
CATEGORY_COUNTS.set('All', FFXV_BESTIARY.length);
for (const enemy of FFXV_BESTIARY) {
  CATEGORY_COUNTS.set(enemy.category, (CATEGORY_COUNTS.get(enemy.category) ?? 0) + 1);
}

const REGIONS: readonly ('All' | EosRegion)[] = [
  'All',
  'Leide',
  'Duscae',
  'Cleigne',
  'Accordo',
  'Niflheim',
  'Insomnia',
  'Global',
];

// Precompute lowercase search haystacks once at module load (both spoiler-safe and full)
const BESTIARY_SEARCH_ROWS = FFXV_BESTIARY.map((enemy) => {
  const safeName = cleanSpoilerText(enemy.spoilerSafeName ?? enemy.name, true);
  const sharedFields = `${enemy.category} ${enemy.region} ${enemy.level ? `lv ${enemy.level}` : ''} ${enemy.hp ?? ''} ${enemy.weaknesses.join(' ')} ${enemy.resistances.join(' ')} ${enemy.drops} ${enemy.breakDrop ?? ''} ${enemy.location} ${enemy.missableCutoff ?? ''}`;
  return {
    enemy,
    safeHaystack: cleanSpoilerText(`${safeName} ${sharedFields} ${enemy.tactics}`, true).toLowerCase(),
    fullHaystack: `${enemy.name} ${safeName} ${sharedFields} ${enemy.tactics}`.toLowerCase(),
  };
});

export function BestiaryView({ pendingAnchorId, onClearAnchor }: BestiaryViewProps) {
  const { state } = useGuideProgress();
  const [category, setCategory] = useState<'All' | FfxvBestiaryCategory>('All');
  const [region, setRegion] = useState<'All' | EosRegion>('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);

  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (!pendingAnchorId) return;
    setCategory('All');
    setRegion('All');
    setQuery('');
    const idx = FFXV_BESTIARY.findIndex((e) => e.id === pendingAnchorId);
    if (idx >= 0) {
      setPage(Math.floor(idx / PAGE_SIZE) + 1);
      setShowAll(false);
    } else {
      setShowAll(true);
    }
    const timer = window.setTimeout(() => {
      scrollAndFocusElement(pendingAnchorId);
      onClearAnchor();
    }, 70);
    return () => window.clearTimeout(timer);
  }, [pendingAnchorId, onClearAnchor]);

  const trimmedQuery = query.trim().toLowerCase();

  const filteredEnemies = useMemo(() => {
    return BESTIARY_SEARCH_ROWS.filter(({ enemy, safeHaystack, fullHaystack }) => {
      if (category !== 'All' && enemy.category !== category) return false;
      if (region !== 'All' && enemy.region !== region) return false;
      if (trimmedQuery) {
        const hay = spoilerSafe ? safeHaystack : fullHaystack;
        if (!hay.includes(trimmedQuery)) return false;
      }
      return true;
    }).map((r) => r.enemy);
  }, [category, region, trimmedQuery, spoilerSafe]);

  const totalPages = Math.max(1, Math.ceil(filteredEnemies.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const visibleEnemies = useMemo(() => {
    if (showAll || filteredEnemies.length <= PAGE_SIZE) return filteredEnemies;
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredEnemies.slice(start, start + PAGE_SIZE);
  }, [filteredEnemies, showAll, safePage]);

  return (
    <div className="space-y-5">
      {/* OVERVIEW BANNER */}
      <section className="xv-folio xv-crest-rule space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-serif text-lg font-normal uppercase tracking-[0.12em] text-[var(--text-primary)] sm:text-xl">
              <AstralStarIcon className="h-5 w-5 shrink-0 text-[var(--accent-astral-strong)]" />
              <span>Eos Bestiary Encyclopedia ({FFXV_BESTIARY.length} Detailed Profiles)</span>
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              Every Story Boss, Superboss (Omega, Adamantoise, Melusine, MA-X Angelus-0, Garuda),
              Menace Boss, Randolph Legendary Mark, Missable Almanac Foe, Astral Almanac entry, and
              Eos enemy family — all open by default with full weapon &amp; elemental affinities.
            </p>
          </div>
          <div className="xv-milepost xv-milepost-gold-soft font-mono">
            <AstralStarIcon className="h-3.5 w-3.5 shrink-0" />
            <span>In-Game Enemy Almanac: {ENEMY_ALMANAC_TOTAL} Slots (209 Base + 10 Royal)</span>
          </div>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="xv-folio flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[210px] flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              maxLength={100}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search boss, weakness (Light, Fire, Daggers), break drop, region…"
              aria-label="Search Bestiary entries"
              className="xv-control w-full py-2 pl-9 pr-3 text-sm"
            />
          </div>
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setPage(1);
              }}
              className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
          <select
            aria-label="Filter Bestiary by region"
            value={region}
            onChange={(e) => {
              setRegion(e.target.value as 'All' | EosRegion);
              setPage(1);
            }}
            className="xv-control xv-touch-target px-3 py-2 text-xs font-semibold sm:text-sm"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r === 'All' ? 'All Regions' : r}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div role="group" aria-label="Filter Bestiary by category" className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`xv-touch-target rounded-[3px] border px-2.5 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors ${
                  category === cat
                    ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                    : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {cat} · {CATEGORY_COUNTS.get(cat) ?? 0}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)]">
              Showing {visibleEnemies.length} of {filteredEnemies.length} matched (
              {FFXV_BESTIARY.length} total)
            </span>
            {filteredEnemies.length > PAGE_SIZE && (
              <button
                type="button"
                aria-pressed={showAll}
                onClick={() => setShowAll((prev) => !prev)}
                className="xv-btn-ghost xv-touch-target px-2.5 py-1 text-xs font-semibold"
              >
                {showAll ? 'Paginate (36/pg)' : `Show All (${filteredEnemies.length})`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* OPEN-BY-DEFAULT BESTIARY CARDS */}
      {filteredEnemies.length === 0 ? (
        <div className="xv-folio p-6 text-center text-sm text-[var(--text-secondary)]">
          No enemies match your current search or filter settings.
        </div>
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            {visibleEnemies.map((enemy) => {
            const displayName = spoilerSafe
              ? cleanSpoilerText(enemy.spoilerSafeName ?? enemy.name, true)
              : enemy.name;

            return (
              <article
                key={enemy.id}
                id={enemy.id}
                className={`xv-folio flex flex-col justify-between gap-3 p-4 sm:p-5 ${
                  enemy.missableCutoff || enemy.category === 'Superboss'
                    ? 'xv-folio-crimson'
                    : enemy.category === 'Story Boss'
                      ? ''
                      : 'xv-folio-astral'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
                    <div>
                      <div className="mb-1 flex flex-wrap items-center gap-1.5">
                        <span
                          className={`xv-milepost ${
                            enemy.category === 'Superboss'
                              ? 'xv-milepost-crimson'
                              : enemy.category === 'Missable Foe'
                                ? 'xv-milepost-crimson-soft'
                                : enemy.category === 'Story Boss'
                                  ? 'xv-milepost-gold-soft'
                                  : 'xv-milepost-astral'
                          }`}
                        >
                          {enemy.category}
                        </span>
                        <span className="xv-milepost xv-milepost-neutral">
                          {enemy.region}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                        {displayName}
                      </h3>
                    </div>

                    {(enemy.level || enemy.hp) && (
                      <div className="text-right font-mono tabular-nums">
                        {enemy.level && (
                          <span className="block text-sm font-semibold text-[var(--accent-gold-strong)]">
                            Lv. {enemy.level}
                          </span>
                        )}
                        {enemy.hp && (
                          <span className="block text-xs font-medium text-[var(--text-secondary)]">
                            {formatBestiaryHp(enemy.hp)}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Missable Cutoff */}
                  {enemy.missableCutoff && (
                    <div className="callout-crimson flex items-start gap-2 p-2.5 text-xs">
                      <AlertTriangle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
                        aria-hidden="true"
                      />
                      <div className="space-y-1.5">
                        <RecoveryBadge status="chapter-select" />
                        <p className="font-semibold text-[var(--text-primary)]">
                          Missable Cutoff: {cleanSpoilerText(enemy.missableCutoff, spoilerSafe)}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Weaknesses & Resistances Chips (Full AA contrast, zero opacity-*) */}
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5">
                      <span className="mb-1.5 flex items-center gap-1 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-emerald-strong)]">
                        <Swords className="h-3 w-3" aria-hidden="true" />
                        <span>Weaknesses</span>
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {enemy.weaknesses.map((w) => (
                          <span
                            key={w}
                            className="rounded-[2px] border border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--accent-emerald-strong)]"
                          >
                            {w}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5">
                      <span className="mb-1.5 flex items-center gap-1 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
                        <Shield className="h-3 w-3" aria-hidden="true" />
                        <span>Resistances / Immunities</span>
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {enemy.resistances.map((r) => (
                          <span
                            key={r}
                            className="rounded-[2px] border border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--accent-crimson-strong)]"
                          >
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Drops, Break Drop & Location */}
                  <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
                    <div>
                      <dt className="inline font-semibold text-[var(--text-primary)]">Location: </dt>
                      <dd className="inline">{cleanSpoilerText(enemy.location, spoilerSafe)}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[var(--text-primary)]">Drops: </dt>
                      <dd className="inline">{cleanSpoilerText(enemy.drops, spoilerSafe)}</dd>
                    </div>
                    {enemy.breakDrop && (
                      <div>
                        <dt className="inline font-semibold text-[var(--accent-gold-strong)]">
                          Appendage Break Drop:{' '}
                        </dt>
                        <dd className="inline font-medium text-[var(--text-primary)]">
                          {cleanSpoilerText(enemy.breakDrop, spoilerSafe)}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* Tactics */}
                  <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    <strong className="text-[var(--text-primary)]">Tactics: </strong>
                    {cleanSpoilerText(enemy.tactics, spoilerSafe)}
                  </div>
                </div>
              </article>
            );
          })}
          </div>

          {!showAll && totalPages > 1 && (
            <nav
              aria-label="Bestiary pagination"
              className="xv-folio flex flex-wrap items-center justify-between gap-2 p-3.5"
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold disabled:opacity-45"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent-gold-strong)]">
                Page {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold disabled:opacity-45"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

export default BestiaryView;
