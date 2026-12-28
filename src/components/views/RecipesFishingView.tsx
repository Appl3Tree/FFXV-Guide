import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChefHat,
  Compass,
  EyeOff,
  Fish,
  Search,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import {
  FISHING_GEAR_AND_SKILLS_GUIDE,
  KEY_FISH,
  KEY_RECIPES,
  RECIPE_COMPLETION_SUMMARY,
} from '../../data/recipesAndFishing';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollAndFocusElement } from '../../lib/spoiler';
import type { FishEntry, RecipeEntry } from '../../types/guide';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { XvCheckbox } from '../ui/XvCheckbox';

interface RecipesFishingViewProps {
  pendingAnchorId: string | null;
  onClearAnchor: () => void;
}

type SectionFilter = 'all' | 'recipes' | 'fish' | 'skills';

const RECIPE_CATEGORIES: readonly ('All' | RecipeEntry['category'])[] = [
  'All',
  'Endgame Buff',
  'Missable / Unique',
  'Skill & Story',
  'DLC',
];

const FISH_DIFFICULTIES: readonly ('All' | FishEntry['difficulty'])[] = [
  'All',
  'Boss Fish',
  'Royal Vessel',
  'Hard',
  'Standard',
];

// Precompute lowercase search haystacks once at module load (spoiler-safe and full)
const RECIPE_SEARCH_ROWS = KEY_RECIPES.map((rec) => {
  const raw = `${rec.name} ${rec.category} ${rec.effects} ${rec.ingredients} ${rec.unlockMethod}`;
  return {
    rec,
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
    fullHaystack: raw.toLowerCase(),
  };
});

const FISH_SEARCH_ROWS = KEY_FISH.map((fish) => ({
  fish,
  haystack: `${fish.name} ${fish.region} ${fish.spot} ${fish.timeOrWeather} ${fish.bestLure} ${fish.difficulty} ${fish.notes}`.toLowerCase(),
}));

export function RecipesFishingView({
  pendingAnchorId,
  onClearAnchor,
}: RecipesFishingViewProps) {
  const { state, isChecked, toggleChecked, setHideCompleted } = useGuideProgress();
  const [section, setSection] = useState<SectionFilter>('all');
  const [recipeCategory, setRecipeCategory] = useState<'All' | RecipeEntry['category']>('All');
  const [fishDifficulty, setFishDifficulty] = useState<'All' | FishEntry['difficulty']>('All');
  const [query, setQuery] = useState('');

  const spoilerSafe = state.preferences.spoilerSafe;
  const hideCompleted = state.preferences.hideCompleted;

  useEffect(() => {
    if (!pendingAnchorId) return;
    setSection('all');
    setRecipeCategory('All');
    setFishDifficulty('All');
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

  const filteredRecipes = useMemo(() => {
    if (section === 'fish' || section === 'skills') return [];
    return RECIPE_SEARCH_ROWS.filter(({ rec, safeHaystack, fullHaystack }) => {
      if (recipeCategory !== 'All' && rec.category !== recipeCategory) return false;
      if (hideCompleted && isChecked(rec.id)) return false;
      if (trimmedQuery && !(spoilerSafe ? safeHaystack : fullHaystack).includes(trimmedQuery)) {
        return false;
      }
      return true;
    }).map((r) => r.rec);
  }, [section, recipeCategory, hideCompleted, isChecked, trimmedQuery, spoilerSafe]);

  const filteredFish = useMemo(() => {
    if (section === 'recipes' || section === 'skills') return [];
    return FISH_SEARCH_ROWS.filter(({ fish, haystack }) => {
      if (fishDifficulty !== 'All' && fish.difficulty !== fishDifficulty) return false;
      if (hideCompleted && isChecked(fish.id)) return false;
      if (trimmedQuery && !haystack.includes(trimmedQuery)) return false;
      return true;
    }).map((r) => r.fish);
  }, [section, fishDifficulty, hideCompleted, isChecked, trimmedQuery]);

  const recipesDone = useMemo(
    () => KEY_RECIPES.filter((r) => isChecked(r.id)).length,
    [isChecked],
  );
  const fishDone = useMemo(() => KEY_FISH.filter((f) => isChecked(f.id)).length, [isChecked]);

  return (
    <div className="space-y-6">
      {/* SUMMARY & CALLOUTS */}
      <section className="xv-folio xv-crest-rule space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-xl">
              Ignis’s Recipes, Noctis’s Fishing Log &amp; Level 10 Skill Paths
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              <strong>Recipes:</strong> {RECIPE_COMPLETION_SUMMARY.displayTotal} ·{' '}
              <strong>Fishing:</strong> {FISHING_GEAR_AND_SKILLS_GUIDE.fishTotalSummary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-2.5 py-1 font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-gold-strong)]">
              Key Recipes {recipesDone}/{KEY_RECIPES.length}
            </span>
            <span className="rounded-[2px] border border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] px-2.5 py-1 font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-astral-strong)]">
              Key Fish {fishDone}/{KEY_FISH.length}
            </span>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          <div className="callout-crimson flex items-start gap-2.5 p-3.5 text-xs sm:text-sm">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
              aria-hidden="true"
            />
            <p className="font-medium text-[var(--text-primary)]">
              {RECIPE_COMPLETION_SUMMARY.missableNote}
            </p>
          </div>
          <div className="callout-gold flex items-start gap-2.5 p-3.5 text-xs sm:text-sm">
            <ChefHat
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{RECIPE_COMPLETION_SUMMARY.cupNoodlesNote}</p>
          </div>
        </div>
      </section>

      {/* SEARCH & SECTION FILTER */}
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
              placeholder="Search Golden Tail Soup, Lasagna, Pink Jade Gar, Vesperpool, Typhon…"
              aria-label="Search recipes and fish"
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

        <div role="group" aria-label="Filter recipes, fish, or skills" className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'Show All' },
              { id: 'recipes', label: `Key Recipes · ${KEY_RECIPES.length}` },
              { id: 'fish', label: `Key Fish · ${KEY_FISH.length}` },
              { id: 'skills', label: 'Top Gear & Lv. 10 Skills' },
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

      {/* KEY RECIPES */}
      {(section === 'all' || section === 'recipes') && (
        <section aria-labelledby="recipes-heading" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              id="recipes-heading"
              className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg"
            >
              <Utensils className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
              <span>Ignis’s Key Highlight Recipes ({filteredRecipes.length})</span>
            </h3>
            <div role="group" aria-label="Filter recipes by category" className="flex flex-wrap gap-1.5">
              {RECIPE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={recipeCategory === cat}
                  onClick={() => setRecipeCategory(cat)}
                  className={`xv-touch-target rounded-[3px] border px-2.5 py-1 font-hud text-xs font-bold uppercase tracking-wider ${
                    recipeCategory === cat
                      ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]'
                      : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredRecipes.length === 0 ? (
            <div className="xv-folio p-5 text-center text-sm text-[var(--text-secondary)]">
              No recipes match your active search or category filter.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredRecipes.map((rec) => (
                <article
                  key={rec.id}
                  id={rec.id}
                  className={`xv-folio p-4 ${
                    rec.missable ? 'border-l-4 border-l-[var(--accent-crimson)]' : ''
                  }`}
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
                    <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                      {rec.category}
                    </span>
                    {rec.missable && (
                      <span className="rounded-[2px] bg-[var(--accent-crimson)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crimson-ink)]">
                        Missable!
                      </span>
                    )}
                  </div>

                  <XvCheckbox
                    checked={isChecked(rec.id)}
                    onChange={() => toggleChecked(rec.id)}
                    label={rec.name}
                    sublabel={rec.effects}
                  />

                  <dl className="mt-2 space-y-1 text-xs text-[var(--text-secondary)]">
                    <div>
                      <dt className="inline font-semibold text-[var(--text-primary)]">
                        Ingredients:{' '}
                      </dt>
                      <dd className="inline">{rec.ingredients}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[var(--text-primary)]">Unlock: </dt>
                      <dd className="inline">{cleanSpoilerText(rec.unlockMethod, spoilerSafe)}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* KEY FISH */}
      {(section === 'all' || section === 'fish') && (
        <section aria-labelledby="fish-heading" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              id="fish-heading"
              className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg"
            >
              <Fish className="h-4 w-4 text-[var(--accent-astral-strong)]" aria-hidden="true" />
              <span>Noctis’s Key &amp; Royal Vessel Fish ({filteredFish.length})</span>
            </h3>
            <div role="group" aria-label="Filter fish by difficulty" className="flex flex-wrap gap-1.5">
              {FISH_DIFFICULTIES.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  aria-pressed={fishDifficulty === diff}
                  onClick={() => setFishDifficulty(diff)}
                  className={`xv-touch-target rounded-[3px] border px-2.5 py-1 font-hud text-xs font-bold uppercase tracking-wider ${
                    fishDifficulty === diff
                      ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                      : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {filteredFish.length === 0 ? (
            <div className="xv-folio p-5 text-center text-sm text-[var(--text-secondary)]">
              No fish match your active search or difficulty filter.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredFish.map((fish) => (
                <article key={fish.id} id={fish.id} className="xv-folio p-4">
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
                    <span
                      className={`rounded-[2px] border px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider ${
                        fish.difficulty === 'Boss Fish'
                          ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson-strong)]'
                          : fish.difficulty === 'Royal Vessel'
                            ? 'border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] text-[var(--accent-astral-strong)]'
                            : 'border-[var(--border-control)] bg-[var(--bg-inset)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {fish.difficulty}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {fish.region} · {fish.timeOrWeather}
                    </span>
                  </div>

                  <XvCheckbox
                    checked={isChecked(fish.id)}
                    onChange={() => toggleChecked(fish.id)}
                    label={fish.name}
                    sublabel={fish.spot}
                  />

                  <dl className="mt-2 space-y-1 text-xs text-[var(--text-secondary)]">
                    <div>
                      <dt className="inline font-semibold text-[var(--text-primary)]">
                        Best Lure:{' '}
                      </dt>
                      <dd className="inline font-medium text-[var(--accent-gold-strong)]">
                        {fish.bestLure}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[var(--text-primary)]">Tactic: </dt>
                      <dd className="inline">{fish.notes}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TOP FISHING GEAR & FASTEST LEVEL 10 SKILL PATHS */}
      {(section === 'all' || section === 'skills') && (
        <section aria-labelledby="skills-heading" className="grid gap-4 lg:grid-cols-2">
          <div className="xv-folio space-y-3 p-4 sm:p-5">
            <h3
              id="skills-heading"
              className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)]"
            >
              <Compass className="h-4 w-4 text-[var(--accent-astral-strong)]" aria-hidden="true" />
              <span>Endgame Fishing Loadout</span>
            </h3>
            <div className="space-y-2.5">
              {FISHING_GEAR_AND_SKILLS_GUIDE.topFishingGear.map((item) => (
                <div
                  key={item.slot}
                  className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-hud text-xs font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                      {item.slot}
                    </span>
                    <span className="text-sm font-bold text-[var(--text-primary)]">
                      {item.name}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.source}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="xv-folio space-y-3 p-4 sm:p-5">
            <h3 className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)]">
              <Sparkles className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
              <span>Fastest Level 10 Skill Paths</span>
            </h3>
            <div className="space-y-2.5">
              {FISHING_GEAR_AND_SKILLS_GUIDE.fastestLevel10Paths.map((path) => (
                <div
                  key={path.skill}
                  className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--text-primary)]">
                      {path.skill}
                    </span>
                    <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--accent-gold-strong)]">
                      {path.trophy}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {path.fastPath}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ScratchpadBox
        noteKey="recipes-fishing-notes"
        label="Recipes, Fishing & Skill Notes"
        placeholder="Note missing recipe dishes, remaining Vesperpool/Altissia catches, or Survival step progress…"
      />
    </div>
  );
}

export default RecipesFishingView;
