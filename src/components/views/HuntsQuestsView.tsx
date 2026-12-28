import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Award, EyeOff, Search, Swords, X } from 'lucide-react';
import {
  HUNT_MILESTONES,
  HUNT_TOTAL_COUNT,
  HUNT_TOTAL_STARS,
  HUNTER_RANKS,
  SIDE_QUEST_CHAINS,
} from '../../data/huntsAndQuests';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollAndFocusElement } from '../../lib/spoiler';
import type { EosRegion } from '../../types/guide';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { XvCheckbox } from '../ui/XvCheckbox';
import type { CrossViewJump } from './tabListNav';

interface HuntsQuestsViewProps {
  onNavigate: (jump: CrossViewJump) => void;
  pendingAnchorId: string | null;
  onClearAnchor: () => void;
}

type SectionFilter = 'all' | 'hunts' | 'quests';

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

// Precompute lowercase search haystacks once at module load (spoiler-safe and full)
const HUNT_SEARCH_ROWS = HUNT_MILESTONES.map((hunt) => {
  const raw = `${hunt.name} ${hunt.target} ${hunt.outpost} ${hunt.region} rank ${hunt.rankRequired} ${hunt.reward} ${hunt.notes}`;
  return {
    hunt,
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
    fullHaystack: raw.toLowerCase(),
  };
});

const QUEST_SEARCH_ROWS = SIDE_QUEST_CHAINS.map((sq) => {
  const raw = `${sq.chain} ${sq.giver} ${sq.region} ${sq.chapterStart} ${sq.keyRewards} ${sq.cutoffNote ?? ''} ${sq.walkthroughSummary}`;
  return {
    sq,
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
    fullHaystack: raw.toLowerCase(),
  };
});

export function HuntsQuestsView({
  onNavigate,
  pendingAnchorId,
  onClearAnchor,
}: HuntsQuestsViewProps) {
  const { state, isChecked, toggleChecked, setHideCompleted } = useGuideProgress();
  const [section, setSection] = useState<SectionFilter>('all');
  const [regionFilter, setRegionFilter] = useState<'All' | EosRegion>('All');
  const [query, setQuery] = useState('');

  const spoilerSafe = state.preferences.spoilerSafe;
  const hideCompleted = state.preferences.hideCompleted;

  useEffect(() => {
    if (!pendingAnchorId) return;
    setSection('all');
    setRegionFilter('All');
    setQuery('');
    if (hideCompleted && isChecked(pendingAnchorId)) {
      setHideCompleted(false);
    }
    const timer = window.setTimeout(() => {
      scrollAndFocusElement(pendingAnchorId);
      onClearAnchor();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pendingAnchorId, hideCompleted, isChecked, setHideCompleted, onClearAnchor]);

  const trimmedQuery = query.trim().toLowerCase();

  const filteredHunts = useMemo(() => {
    if (section === 'quests') return [];
    return HUNT_SEARCH_ROWS.filter(({ hunt, safeHaystack, fullHaystack }) => {
      if (regionFilter !== 'All' && hunt.region !== regionFilter) return false;
      if (hideCompleted && isChecked(hunt.id)) return false;
      if (trimmedQuery && !(spoilerSafe ? safeHaystack : fullHaystack).includes(trimmedQuery)) {
        return false;
      }
      return true;
    }).map((r) => r.hunt);
  }, [section, regionFilter, hideCompleted, isChecked, trimmedQuery, spoilerSafe]);

  const filteredQuests = useMemo(() => {
    if (section === 'hunts') return [];
    return QUEST_SEARCH_ROWS.filter(({ sq, safeHaystack, fullHaystack }) => {
      if (regionFilter !== 'All' && sq.region !== regionFilter) return false;
      if (hideCompleted && isChecked(sq.id)) return false;
      if (trimmedQuery && !(spoilerSafe ? safeHaystack : fullHaystack).includes(trimmedQuery)) {
        return false;
      }
      return true;
    }).map((r) => r.sq);
  }, [section, regionFilter, hideCompleted, isChecked, trimmedQuery, spoilerSafe]);

  const huntsDone = useMemo(
    () => HUNT_MILESTONES.filter((h) => isChecked(h.id)).length,
    [isChecked],
  );
  const questsDone = useMemo(
    () => SIDE_QUEST_CHAINS.filter((q) => isChecked(q.id)).length,
    [isChecked],
  );

  return (
    <div className="space-y-6">
      {/* HEADER & HUNTER RANK TABLE */}
      <section className="xv-folio xv-crest-rule space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-xl">
              Hunter Rank 1–10 ({HUNT_TOTAL_COUNT} Hunts · {HUNT_TOTAL_STARS} Stars) &amp; Side
              Quest Chains
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              Track all 24 milestone hunts and 22 major side-quest chains including Cid’s upgrades,
              Randolph’s 5 Legendary Weapons, Sania’s Frogs (Ribbon), 14 Scraps of Mystery, and
              crossovers.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-2.5 py-1 font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-gold-strong)]">
              Hunts {huntsDone}/{HUNT_MILESTONES.length}
            </span>
            <span className="rounded-[2px] border border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] px-2.5 py-1 font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-astral-strong)]">
              Quests {questsDone}/{SIDE_QUEST_CHAINS.length}
            </span>
          </div>
        </div>

        {/* Hunter Rank 1-10 Table */}
        <div>
          <h3 className="mb-2 flex items-center gap-2 font-hud text-sm font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>Hunter Rank 1–10 Star Progression (Note: Rank 8 → 9 Requires 30 Stars)</span>
          </h3>
          <div
            tabIndex={0}
            role="region"
            aria-label="Hunter Rank 1 to 10 Progression Table"
            className="overflow-x-auto rounded-[3px] border border-[var(--border-subtle)]"
          >
            <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[var(--bg-elevated)] font-hud uppercase tracking-wider text-[var(--accent-gold-strong)]">
                <tr>
                  <th className="border-b border-[var(--border-subtle)] px-3 py-2">Hunter Rank</th>
                  <th className="border-b border-[var(--border-subtle)] px-3 py-2">Stars Needed</th>
                  <th className="border-b border-[var(--border-subtle)] px-3 py-2">
                    Cumulative Stars
                  </th>
                  <th className="border-b border-[var(--border-subtle)] px-3 py-2">
                    Milestone Reward
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
                {HUNTER_RANKS.map((tier) => (
                  <tr
                    key={tier.rank}
                    className={
                      tier.rank === 9 || tier.rank === 10 ? 'bg-[var(--accent-gold-soft)]' : ''
                    }
                  >
                    <td className="px-3 py-2 font-semibold text-[var(--text-primary)]">
                      {tier.title}
                    </td>
                    <td className="px-3 py-2 font-hud font-bold tabular-nums text-[var(--text-secondary)]">
                      {tier.starsToReach === 0 ? '—' : `+${tier.starsToReach}★`}
                    </td>
                    <td className="px-3 py-2 font-hud font-bold tabular-nums text-[var(--accent-gold-strong)]">
                      {tier.cumulativeStars}★
                    </td>
                    <td className="px-3 py-2 text-[var(--text-secondary)]">{tier.reward}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter hunts, tipsters, Cid, Randolph, Garuda, frogs…"
              aria-label="Search hunts and side quests"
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
          <select
            aria-label="Filter by region"
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value as 'All' | EosRegion)}
            className="xv-control xv-touch-target px-3 py-2 text-xs font-semibold sm:text-sm"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r === 'All' ? 'All Regions' : r}
              </option>
            ))}
          </select>
          <button
            type="button"
            aria-pressed={hideCompleted}
            onClick={() => setHideCompleted(!hideCompleted)}
            className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[3px] border px-3 py-2 text-xs font-semibold ${
              hideCompleted
                ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hide Completed</span>
          </button>
        </div>

        <div role="group" aria-label="Filter hunts or side quests" className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'All (46)' },
              { id: 'hunts', label: `Hunt Milestones · ${HUNT_MILESTONES.length}` },
              { id: 'quests', label: `Side Quest Chains · ${SIDE_QUEST_CHAINS.length}` },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={section === opt.id}
              onClick={() => setSection(opt.id)}
              className={`xv-touch-target rounded-[3px] border px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors ${
                section === opt.id
                  ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                  : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {/* HUNT MILESTONES */}
      {section !== 'quests' && (
        <section aria-labelledby="hunts-list-heading" className="space-y-3">
          <h3
            id="hunts-list-heading"
            className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg"
          >
            Notable Hunt Milestones ({filteredHunts.length})
          </h3>
          {filteredHunts.length === 0 ? (
            <div className="xv-folio p-5 text-center text-sm text-[var(--text-secondary)]">
              No hunt milestones match your active filters.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredHunts.map((hunt) => (
                <article
                  key={hunt.id}
                  id={hunt.id}
                  className="xv-folio flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold)] px-1.5 py-0.5 font-hud text-xs font-bold uppercase tabular-nums text-[var(--accent-gold-ink)]">
                          Rank {hunt.rankRequired}
                        </span>
                        <span className="rounded-[2px] border border-[var(--border-control)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-xs font-bold tabular-nums text-[var(--accent-gold-strong)]">
                          {hunt.stars}★
                        </span>
                        <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-hud text-xs font-bold tabular-nums text-[var(--text-secondary)]">
                          Lv. {hunt.level}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        {hunt.region}
                      </span>
                    </div>

                    <XvCheckbox
                      checked={isChecked(hunt.id)}
                      onChange={() => toggleChecked(hunt.id)}
                      label={hunt.name}
                      sublabel={`${hunt.target} · ${hunt.outpost}`}
                    />

                    <p className="mt-2 text-xs text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">Reward: </strong>
                      {hunt.reward}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {cleanSpoilerText(hunt.notes, spoilerSafe)}
                    </p>
                  </div>

                  {hunt.linkedBestiaryId && (
                    <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ view: 'bestiary', anchorId: hunt.linkedBestiaryId })
                        }
                        className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[var(--accent-crimson-strong)]"
                      >
                        <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect Target in Bestiary</span>
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* SIDE QUEST CHAINS */}
      {section !== 'hunts' && (
        <section aria-labelledby="quests-list-heading" className="space-y-3">
          <h3
            id="quests-list-heading"
            className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg"
          >
            Major Side Quest Chains ({filteredQuests.length})
          </h3>
          {filteredQuests.length === 0 ? (
            <div className="xv-folio p-5 text-center text-sm text-[var(--text-secondary)]">
              No side quest chains match your active filters.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredQuests.map((sq) => (
                <article
                  key={sq.id}
                  id={sq.id}
                  className={`xv-folio flex flex-col justify-between p-4 ${
                    sq.cutoffNote ? 'border-l-4 border-l-[var(--accent-crimson)]' : ''
                  }`}
                >
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-[2px] border border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-astral-strong)]">
                          {sq.chapterStart}
                        </span>
                        <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tabular-nums text-[var(--text-secondary)]">
                          {sq.questCount} {sq.questCount === 1 ? 'Quest' : 'Quests'}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        {sq.region}
                      </span>
                    </div>

                    <XvCheckbox
                      checked={isChecked(sq.id)}
                      onChange={() => toggleChecked(sq.id)}
                      label={cleanSpoilerText(sq.chain, spoilerSafe)}
                      sublabel={`Quest Giver: ${sq.giver}`}
                    />

                    <p className="mt-2 text-xs text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">Key Rewards: </strong>
                      {sq.keyRewards}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {cleanSpoilerText(sq.walkthroughSummary, spoilerSafe)}
                    </p>

                    {sq.cutoffNote && (
                      <div className="callout-crimson mt-2.5 flex items-start gap-2 p-2.5 text-xs">
                        <AlertTriangle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
                          aria-hidden="true"
                        />
                        <span className="font-medium text-[var(--text-primary)]">
                          {cleanSpoilerText(sq.cutoffNote, spoilerSafe)}
                        </span>
                      </div>
                    )}
                  </div>

                  {sq.linkedBestiaryId && (
                    <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ view: 'bestiary', anchorId: sq.linkedBestiaryId })
                        }
                        className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[var(--accent-crimson-strong)]"
                      >
                        <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect Quest Boss in Bestiary</span>
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      <ScratchpadBox
        noteKey="hunts-quests-notes"
        label="Hunts & Side Quest Notes"
        placeholder="Note your current Hunter Rank star total, remaining Scraps of Mystery, or pending Cid upgrades…"
      />
    </div>
  );
}

export default HuntsQuestsView;
