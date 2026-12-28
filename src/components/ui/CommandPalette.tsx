import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { getSearchIndex, runSearch } from '../../lib/search';
import type { SearchResultItem } from '../../types/guide';
import { ModalShell } from './ModalShell';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelect: (item: SearchResultItem) => void;
}

export function CommandPalette({ open, onClose, onSelect }: CommandPaletteProps) {
  const { state } = useGuideProgress();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listboxId = useId();

  const searchIndex = useMemo(
    () => getSearchIndex(state.preferences.spoilerSafe),
    [state.preferences.spoilerSafe],
  );

  const results = useMemo(() => runSearch(searchIndex, query, 36), [searchIndex, query]);
  const activeItem = results[activeIndex];

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    } else {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const current = results[activeIndex];
    if (!current) return;
    const el = document.getElementById(`cmd-opt-${current.id}`);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [open, activeIndex, results]);

  const handleChoose = (item: SearchResultItem) => {
    onSelect(item);
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Search Road-Trip Journal"
      subtitle="Jump to any Chapter, Boss, Royal Arm, Menace Dungeon, Hunt, Quest, Recipe, Fish, Datalog, Weapon, or Trophy."
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-3">
        <div className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-autocomplete="list"
              aria-controls={results.length > 0 ? listboxId : undefined}
              aria-activedescendant={activeItem ? `cmd-opt-${activeItem.id}` : undefined}
              value={query}
              maxLength={120}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing || results.length === 0) return;
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiveIndex((prev) => (prev + 1) % results.length);
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
                } else if (e.key === 'Enter') {
                  const chosen = results[activeIndex];
                  if (chosen) {
                    e.preventDefault();
                    handleChoose(chosen);
                  }
                }
              }}
              placeholder="Search Ultima Blade, Steyliff, Adamantoise, Chilled Food Tin, Ulric’s Kukris…"
              aria-label="Search the entire Final Fantasy XV guide"
              className="xv-control w-full py-2.5 pl-9 pr-3 text-sm"
            />
          </div>
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1 px-3 py-2 text-xs font-medium"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>
            {query.trim().length === 0
              ? 'Quick chapter jump — type to search all 390+ journal records'
              : `${results.length} matching ${results.length === 1 ? 'record' : 'records'}`}
          </span>
          <span className="hidden sm:inline font-hud uppercase tracking-wider">
            ↑↓ Navigate · Enter Jump · Esc Close
          </span>
        </div>

        {results.length === 0 ? (
          <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-6 text-center text-sm text-[var(--text-secondary)]">
            No matching records found for “{query}”. Try another boss, weapon, chapter, or recipe name.
          </div>
        ) : (
          <div
            id={listboxId}
            role="listbox"
            aria-label="Search results"
            className="max-h-[55vh] space-y-1.5 overflow-y-auto pr-1"
          >
            {results.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  id={`cmd-opt-${item.id}`}
                  role="option"
                  aria-selected={isSelected}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleChoose(item)}
                  className={`xv-touch-target flex w-full items-start justify-between gap-3 rounded-[3px] border px-3 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]'
                      : 'border-[var(--border-control)] bg-[var(--bg-elevated)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                        {item.badge}
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-gold-strong)]"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </ModalShell>
  );
}

export default CommandPalette;
