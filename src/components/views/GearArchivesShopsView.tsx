import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, Swords, X } from 'lucide-react';
import {
  DATALOG_CATEGORY_TOTALS,
  FFXV_ACCESSORIES,
  FFXV_DATALOG_ARCHIVES,
  FFXV_SHOPS,
  FFXV_WEAPONS,
  TOTOMOSTRO_PRIZES,
} from '../../data/gearArchivesShops';
import { ROYAL_ARMS } from '../../data/royalArmsAndMenace';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollAndFocusElement } from '../../lib/spoiler';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { XvCheckbox } from '../ui/XvCheckbox';
import { handleTabListKeyDown, type CrossViewJump, type GearTabId } from './tabListNav';

interface GearArchivesShopsViewProps {
  onNavigate: (jump: CrossViewJump) => void;
  initialTab?: GearTabId;
  pendingAnchorId: string | null;
  onClearAnchor: () => void;
}

const GEAR_TABS: readonly { id: GearTabId; label: string }[] = [
  { id: 'weapons', label: `Weapons · ${FFXV_WEAPONS.length}` },
  { id: 'royal-arms', label: `Royal Arms · ${ROYAL_ARMS.length}` },
  { id: 'accessories', label: `Accessories · ${FFXV_ACCESSORIES.length}` },
  { id: 'datalog', label: `Datalog & Archives · ${DATALOG_CATEGORY_TOTALS.total}` },
  { id: 'shops', label: `Shops · ${FFXV_SHOPS.length}` },
  { id: 'totomostro', label: `Totomostro · ${TOTOMOSTRO_PRIZES.length}` },
];
const GEAR_TAB_IDS: readonly GearTabId[] = GEAR_TABS.map((t) => t.id);

// Precompute lowercase search haystacks ONCE at module load per tab (spoiler-safe and full)
const WEAPON_ROWS = FFXV_WEAPONS.map((w) => {
  const raw = `${w.name} ${w.category} ${w.weaponClass} ${w.source} ${w.materialOrCost ?? ''} ${w.notes} ${w.droppedBy?.map((d) => d.enemyName).join(' ') ?? ''}`;
  return {
    item: w,
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
    fullHaystack: raw.toLowerCase(),
  };
});

const ARM_ROWS = ROYAL_ARMS.map((a) => {
  const raw = `${a.name} #${a.number} ${a.weaponType} ${a.attack} ${a.statModifiers} ${a.trait} ${a.location} ${a.region} ${a.chapterWindow}`;
  return {
    item: a,
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
    fullHaystack: raw.toLowerCase(),
  };
});

const ACCESSORY_ROWS = FFXV_ACCESSORIES.map((a) => {
  const raw = `${a.name} ${a.effect} ${a.source} ${a.notes ?? ''} ${a.droppedBy?.map((d) => d.enemyName).join(' ') ?? ''}`;
  return {
    item: a,
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
    fullHaystack: raw.toLowerCase(),
  };
});

const DATALOG_ROWS = FFXV_DATALOG_ARCHIVES.map((log) => ({
  item: log,
  safeHaystack: cleanSpoilerText(
    `${log.title} ${log.category} ${log.chapterWindow} ${log.location}`,
    true,
  ).toLowerCase(),
  fullHaystack: `${log.title} ${log.category} ${log.chapterWindow} ${log.location}`.toLowerCase(),
}));

const SHOP_ROWS = FFXV_SHOPS.map((s) => ({
  item: s,
  haystack: `${s.name} ${s.region} ${s.chapterAccess} ${s.notableStock.join(' ')} ${s.tip}`.toLowerCase(),
}));

const TOTO_ROWS = TOTOMOSTRO_PRIZES.map((t) => ({
  item: t,
  haystack: `${t.prize} ${t.medals} ${t.worthIt} ${t.notes}`.toLowerCase(),
}));

function inferTabForAnchor(anchorId: string): GearTabId | null {
  if (anchorId.startsWith('wpn-')) return 'weapons';
  if (anchorId.startsWith('arm-')) return 'royal-arms';
  if (anchorId.startsWith('acc-')) return 'accessories';
  if (anchorId.startsWith('log-')) return 'datalog';
  if (anchorId.startsWith('shop-')) return 'shops';
  if (anchorId.startsWith('toto-')) return 'totomostro';
  return null;
}

export function GearArchivesShopsView({
  onNavigate,
  initialTab,
  pendingAnchorId,
  onClearAnchor,
}: GearArchivesShopsViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [activeTab, setActiveTab] = useState<GearTabId>(initialTab ?? 'weapons');
  const [query, setQuery] = useState('');
  const [datalogFilter, setDatalogFilter] = useState<'all' | 'missable' | 'milestones'>('all');

  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (!pendingAnchorId) return;
    const inferred = inferTabForAnchor(pendingAnchorId);
    if (inferred) {
      setActiveTab(inferred);
    }
    setQuery('');
    setDatalogFilter('all');
    const timer = window.setTimeout(() => {
      scrollAndFocusElement(pendingAnchorId);
      onClearAnchor();
    }, 70);
    return () => window.clearTimeout(timer);
  }, [pendingAnchorId, onClearAnchor]);

  const trimmedQuery = query.trim().toLowerCase();

  // Filter ONLY the activeTab for optimal responsiveness!
  const visibleWeapons = useMemo(() => {
    if (activeTab !== 'weapons') return [];
    if (!trimmedQuery) return FFXV_WEAPONS;
    return WEAPON_ROWS.filter((r) =>
      (spoilerSafe ? r.safeHaystack : r.fullHaystack).includes(trimmedQuery),
    ).map((r) => r.item);
  }, [activeTab, trimmedQuery, spoilerSafe]);

  const visibleArms = useMemo(() => {
    if (activeTab !== 'royal-arms') return [];
    if (!trimmedQuery) return ROYAL_ARMS;
    return ARM_ROWS.filter((r) =>
      (spoilerSafe ? r.safeHaystack : r.fullHaystack).includes(trimmedQuery),
    ).map((r) => r.item);
  }, [activeTab, trimmedQuery, spoilerSafe]);

  const visibleAccessories = useMemo(() => {
    if (activeTab !== 'accessories') return [];
    if (!trimmedQuery) return FFXV_ACCESSORIES;
    return ACCESSORY_ROWS.filter((r) =>
      (spoilerSafe ? r.safeHaystack : r.fullHaystack).includes(trimmedQuery),
    ).map((r) => r.item);
  }, [activeTab, trimmedQuery, spoilerSafe]);

  const visibleDatalogs = useMemo(() => {
    if (activeTab !== 'datalog') return [];
    return DATALOG_ROWS.filter(({ item, safeHaystack, fullHaystack }) => {
      if (datalogFilter === 'missable' && !item.missable) return false;
      if (datalogFilter === 'milestones' && item.missable) return false;
      if (trimmedQuery) {
        const hay = spoilerSafe ? safeHaystack : fullHaystack;
        if (!hay.includes(trimmedQuery)) return false;
      }
      return true;
    }).map((r) => r.item);
  }, [activeTab, datalogFilter, trimmedQuery, spoilerSafe]);

  const visibleShops = useMemo(() => {
    if (activeTab !== 'shops') return [];
    if (!trimmedQuery) return FFXV_SHOPS;
    return SHOP_ROWS.filter((r) => r.haystack.includes(trimmedQuery)).map((r) => r.item);
  }, [activeTab, trimmedQuery]);

  const visibleTotomostro = useMemo(() => {
    if (activeTab !== 'totomostro') return [];
    if (!trimmedQuery) return TOTOMOSTRO_PRIZES;
    return TOTO_ROWS.filter((r) => r.haystack.includes(trimmedQuery)).map((r) => r.item);
  }, [activeTab, trimmedQuery]);

  const missableLogsDone = useMemo(
    () => FFXV_DATALOG_ARCHIVES.filter((l) => l.missable && isChecked(l.id)).length,
    [isChecked],
  );

  return (
    <div className="space-y-5">
      {/* HEADER & 6-TAB WAI-ARIA TABLIST */}
      <section className="xv-folio xv-crest-rule space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-xl">
              Gear, Datalog Archives, Shops &amp; Totomostro Encyclopedia
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              Cid’s upgrades, Randolph &amp; Vortex weapons, top Accessories, all 24 missable
              Datalogs ({DATALOG_CATEGORY_TOTALS.total} total), Outpost Vendors, and Altissia Arena
              medals.
            </p>
          </div>
          <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-2.5 py-1 font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-gold-strong)]">
            Missable Logs {missableLogsDone}/{DATALOG_CATEGORY_TOTALS.missableTotal}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Gear and Archives categories"
          onKeyDown={(e) =>
            handleTabListKeyDown(e, GEAR_TAB_IDS, activeTab, setActiveTab, 'gear')
          }
          className="flex flex-wrap gap-1.5 border-b border-[var(--border-subtle)] pb-3"
        >
          {GEAR_TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`gear-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`gear-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`xv-touch-target rounded-[3px] border px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
                  selected
                    ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                    : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active-tab search bar */}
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
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search within ${GEAR_TABS.find((t) => t.id === activeTab)?.label ?? 'current tab'}…`}
              aria-label="Filter items in active tab"
              className="xv-control w-full py-2 pl-9 pr-3 text-sm"
            />
          </div>
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </section>

      {/* ACTIVE TAB PANEL */}
      <div
        id={`gear-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`gear-tab-${activeTab}`}
        className="space-y-4"
      >
        {/* TAB 1: WEAPONS */}
        {activeTab === 'weapons' && (
          <div className="grid gap-3 md:grid-cols-2">
            {visibleWeapons.length === 0 ? (
              <div className="xv-folio col-span-full p-5 text-center text-sm text-[var(--text-secondary)]">
                No weapons match your search.
              </div>
            ) : (
              visibleWeapons.map((wpn) => (
                <article
                  key={wpn.id}
                  id={wpn.id}
                  className="xv-folio flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
                      <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                        {wpn.category}
                      </span>
                      <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--text-secondary)]">
                        {wpn.weaponClass}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {cleanSpoilerText(wpn.name, spoilerSafe)}
                    </h3>
                    <dl className="mt-2 space-y-1 text-xs text-[var(--text-secondary)]">
                      <div>
                        <dt className="inline font-semibold text-[var(--text-primary)]">
                          Source:{' '}
                        </dt>
                        <dd className="inline">{cleanSpoilerText(wpn.source, spoilerSafe)}</dd>
                      </div>
                      {wpn.materialOrCost && (
                        <div>
                          <dt className="inline font-semibold text-[var(--accent-gold-strong)]">
                            Material / Cost:{' '}
                          </dt>
                          <dd className="inline">{wpn.materialOrCost}</dd>
                        </div>
                      )}
                      <div>
                        <dt className="inline font-semibold text-[var(--text-primary)]">Notes: </dt>
                        <dd className="inline">{cleanSpoilerText(wpn.notes, spoilerSafe)}</dd>
                      </div>
                    </dl>
                  </div>

                  {wpn.droppedBy && wpn.droppedBy.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] pt-2.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Dropped By:
                      </span>
                      {wpn.droppedBy.map((link) => (
                        <button
                          key={link.enemyId}
                          type="button"
                          onClick={() =>
                            onNavigate({ view: 'bestiary', anchorId: link.enemyId })
                          }
                          className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[var(--accent-crimson-strong)]"
                        >
                          <Swords className="h-3 w-3" aria-hidden="true" />
                          <span>{cleanSpoilerText(link.enemyName, spoilerSafe)}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              ))
            )}
          </div>
        )}

        {/* TAB 2: ROYAL ARMS */}
        {activeTab === 'royal-arms' && (
          <div className="grid gap-3 md:grid-cols-2">
            {visibleArms.length === 0 ? (
              <div className="xv-folio col-span-full p-5 text-center text-sm text-[var(--text-secondary)]">
                No Royal Arms match your search.
              </div>
            ) : (
              visibleArms.map((arm) => (
                <article key={arm.id} id={arm.id} className="xv-folio p-4">
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold)] px-1.5 py-0.5 font-hud text-xs font-bold uppercase tabular-nums text-[var(--accent-gold-ink)]">
                      Arm #{arm.number} · {arm.weaponType}
                    </span>
                    <span className="font-hud text-xs font-bold tabular-nums text-[var(--accent-gold-strong)]">
                      {arm.attack} ATK · {arm.crit} Crit
                    </span>
                  </div>
                  <XvCheckbox
                    checked={isChecked(arm.id)}
                    onChange={() => toggleChecked(arm.id)}
                    label={cleanSpoilerText(arm.name, spoilerSafe)}
                    sublabel={cleanSpoilerText(`${arm.location} (${arm.chapterWindow})`, spoilerSafe)}
                  />
                  <p className="mt-2 text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Stats: </strong>
                    {arm.statModifiers}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Trait: </strong>
                    {cleanSpoilerText(arm.trait, spoilerSafe)}
                  </p>
                  {arm.linkedBestiaryId && (
                    <div className="mt-3 border-t border-[var(--border-subtle)] pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ view: 'bestiary', anchorId: arm.linkedBestiaryId })
                        }
                        className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[var(--accent-crimson-strong)]"
                      >
                        <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect Guardian in Bestiary</span>
                      </button>
                    </div>
                  )}
                </article>
              ))
            )}
          </div>
        )}

        {/* TAB 3: ACCESSORIES */}
        {activeTab === 'accessories' && (
          <div className="grid gap-3 md:grid-cols-2">
            {visibleAccessories.length === 0 ? (
              <div className="xv-folio col-span-full p-5 text-center text-sm text-[var(--text-secondary)]">
                No accessories match your search.
              </div>
            ) : (
              visibleAccessories.map((acc) => (
                <article
                  key={acc.id}
                  id={acc.id}
                  className="xv-folio flex flex-col justify-between p-4"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {acc.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[var(--accent-gold-strong)]">
                      {acc.effect}
                    </p>
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">Source: </strong>
                      {cleanSpoilerText(acc.source, spoilerSafe)}
                    </p>
                    {acc.notes && (
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {cleanSpoilerText(acc.notes, spoilerSafe)}
                      </p>
                    )}
                  </div>

                  {acc.droppedBy && acc.droppedBy.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] pt-2.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Dropped By:
                      </span>
                      {acc.droppedBy.map((link) => (
                        <button
                          key={link.enemyId}
                          type="button"
                          onClick={() =>
                            onNavigate({ view: 'bestiary', anchorId: link.enemyId })
                          }
                          className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[var(--accent-crimson-strong)]"
                        >
                          <Swords className="h-3 w-3" aria-hidden="true" />
                          <span>{cleanSpoilerText(link.enemyName, spoilerSafe)}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              ))
            )}
          </div>
        )}

        {/* TAB 4: DATALOG & ARCHIVES (94 TOTAL, 24 MISSABLE CHECKABLE) */}
        {activeTab === 'datalog' && (
          <div className="space-y-4">
            {/* Pursuit of Knowledge + 7 Category Totals */}
            <div className="callout-gold space-y-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-base">
                  <BookOpen
                    className="h-4 w-4 text-[var(--accent-gold-strong)]"
                    aria-hidden="true"
                  />
                  <span>
                    Pursuit of Knowledge Trophy: {DATALOG_CATEGORY_TOTALS.trophyThreshold} /{' '}
                    {DATALOG_CATEGORY_TOTALS.total} Entries (80%)
                  </span>
                </h3>
                <span className="font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-crimson-strong)]">
                  {DATALOG_CATEGORY_TOTALS.missableTotal} Permanently Missable (Ch. 10, 12, 13, 14)
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                {DATALOG_CATEGORY_TOTALS.categories.map((cat) => (
                  <div
                    key={cat.category}
                    className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-center"
                  >
                    <span className="block font-hud text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      {cat.category}
                    </span>
                    <span className="block font-hud text-base font-bold tabular-nums text-[var(--accent-gold-strong)]">
                      {cat.total}
                    </span>
                    <span className="block text-[11px] text-[var(--text-muted)]">
                      {cat.missable > 0 ? `${cat.missable} missable` : '0 missable'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sub-filter */}
            <div role="group" aria-label="Filter Datalog entries" className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: `All Listed · ${FFXV_DATALOG_ARCHIVES.length}` },
                  { id: 'missable', label: 'Missable Checklist · 24' },
                  { id: 'milestones', label: 'Category Overviews · 7' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={datalogFilter === opt.id}
                  onClick={() => setDatalogFilter(opt.id)}
                  className={`xv-touch-target rounded-[3px] border px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider ${
                    datalogFilter === opt.id
                      ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                      : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {visibleDatalogs.length === 0 ? (
                <div className="xv-folio col-span-full p-5 text-center text-sm text-[var(--text-secondary)]">
                  No Datalog entries match your filter.
                </div>
              ) : (
                visibleDatalogs.map((log) => (
                  <article
                    key={log.id}
                    id={log.id}
                    className={`xv-folio p-4 ${
                      log.missable ? 'border-l-4 border-l-[var(--accent-crimson)]' : ''
                    }`}
                  >
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
                      <span className="rounded-[2px] border border-[var(--border-control)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-astral-strong)]">
                        {log.category}
                      </span>
                      <span
                        className={`rounded-[2px] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider ${
                          log.missable
                            ? 'bg-[var(--accent-crimson)] text-[var(--accent-crimson-ink)]'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {log.chapterWindow}
                      </span>
                    </div>

                    {log.missable ? (
                      <XvCheckbox
                        checked={isChecked(log.id)}
                        onChange={() => toggleChecked(log.id)}
                        label={cleanSpoilerText(log.title, spoilerSafe)}
                      />
                    ) : (
                      <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {cleanSpoilerText(log.title, spoilerSafe)}
                      </h3>
                    )}

                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {cleanSpoilerText(log.location, spoilerSafe)}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 5: SHOPS & OUTPOSTS */}
        {activeTab === 'shops' && (
          <div className="grid gap-3 md:grid-cols-2">
            {visibleShops.length === 0 ? (
              <div className="xv-folio col-span-full p-5 text-center text-sm text-[var(--text-secondary)]">
                No shops match your search.
              </div>
            ) : (
              visibleShops.map((shop) => (
                <article key={shop.id} id={shop.id} className="xv-folio space-y-2.5 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="rounded-[2px] border border-[var(--border-control)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--accent-gold-strong)]">
                      {shop.region}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{shop.chapterAccess}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {shop.name}
                  </h3>
                  <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                    {shop.notableStock.map((line, i) => (
                      <li key={i}>• {line}</li>
                    ))}
                  </ul>
                  <div className="callout-astral p-2.5 text-xs text-[var(--text-primary)]">
                    <strong>Tip:</strong> {shop.tip}
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {/* TAB 6: TOTOMOSTRO ARENA */}
        {activeTab === 'totomostro' && (
          <div className="grid gap-3 md:grid-cols-2">
            {visibleTotomostro.length === 0 ? (
              <div className="xv-folio col-span-full p-5 text-center text-sm text-[var(--text-secondary)]">
                No Totomostro prizes match your search.
              </div>
            ) : (
              visibleTotomostro.map((prize) => (
                <article key={prize.id} id={prize.id} className="xv-folio space-y-2 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-[2px] border px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider ${
                        prize.worthIt === 'High Priority'
                          ? 'border-[var(--accent-emerald-strong)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-strong)]'
                          : prize.worthIt === 'Situational'
                            ? 'border-[var(--border-regal)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-strong)]'
                            : 'border-[var(--border-control)] bg-[var(--bg-inset)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {prize.worthIt}
                    </span>
                    <span className="font-hud text-xs font-bold tabular-nums text-[var(--accent-gold-strong)]">
                      {prize.medals}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {prize.prize}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {prize.notes}
                  </p>
                </article>
              ))
            )}
          </div>
        )}
      </div>

      <ScratchpadBox
        noteKey="gear-notes"
        label="Gear, Archives & Totomostro Notes"
        placeholder="Keep track of Cid upgrade items, missing Datalog plaques, Oracle Ascension Coins, or Totomostro medal targets…"
      />
    </div>
  );
}

export default GearArchivesShopsView;
