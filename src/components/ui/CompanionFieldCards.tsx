import { useRef } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  ShieldAlert,
  ShoppingBag,
  Swords,
} from 'lucide-react';
import { getProgressLabel } from '../../data/progressLabels';
import { useCompanionState } from '../../hooks/useCompanionState';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { isPickupId } from '../../lib/companionStorage';
import {
  evaluateCutoffGate,
  isTierIncludedInPlaystyle,
} from '../../lib/playstyle';
import { cleanSpoilerText } from '../../lib/spoiler';
import type {
  BossQuickCard as BossBriefing,
  CutoffCheck,
  CutoffGate,
  ShopEntry,
  StepPickupCheck,
} from '../../types/guide';
import { RecoveryBadge } from './RecoveryBadge';
import { SpoilerText } from './SpoilerText';
import { XvCheckbox } from './XvCheckbox';

export function BossQuickCard({
  card,
  name,
  safeName,
}: {
  card: BossBriefing;
  name: string;
  safeName: string;
}) {
  return (
    <section className="xv-folio-elevated xv-folio-crimson space-y-2 p-3">
      <h4 className="flex flex-wrap items-center gap-1.5 font-hud text-xs font-semibold text-[var(--text-primary)]">
        <Swords className="h-4 w-4 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
        <span className="font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
          Boss Quick-Card
        </span>
        <span aria-hidden="true">·</span>
        <SpoilerText safeText={safeName} realText={name} />
      </h4>
      <dl className="grid gap-x-4 gap-y-1.5 text-xs leading-snug text-[var(--text-primary)] sm:grid-cols-2">
        <div>
          <dt className="inline font-bold text-[var(--accent-emerald-strong)]">Weakness: </dt>
          <dd className="inline">
            <SpoilerText text={card.weakness} />
          </dd>
        </div>
        <div>
          <dt className="inline font-bold text-[var(--accent-crimson-strong)]">
            Immune / Resist:{' '}
          </dt>
          <dd className="inline">
            <SpoilerText text={card.resist} />
          </dd>
        </div>
        <div>
          <dt className="inline font-bold text-[var(--accent-gold-strong)]">Key Drop: </dt>
          <dd className="inline">
            <SpoilerText text={card.keyDrop} />
          </dd>
        </div>
        <div>
          <dt className="inline font-bold text-[var(--accent-astral-strong)]">
            Break / Vulnerable:{' '}
          </dt>
          <dd className="inline">
            <SpoilerText text={card.breakTrigger} />
          </dd>
        </div>
        <div className="callout-crimson px-2.5 py-1.5 sm:col-span-2">
          <dt className="inline font-bold text-[var(--accent-crimson-strong)]">
            Kill-Move Warning:{' '}
          </dt>
          <dd className="inline">
            <SpoilerText text={card.danger} />
          </dd>
        </div>
      </dl>
    </section>
  );
}

export function StepPickupChecklist({
  pickups,
  chapter,
}: {
  pickups: readonly StepPickupCheck[];
  chapter?: number;
}) {
  const { state } = useGuideProgress();
  const { companion, setPickupChecked } = useCompanionState();
  const spoilerSafe = state.preferences.spoilerSafe;

  const visiblePickups = pickups.filter((p) =>
    isTierIncludedInPlaystyle(p.minPlaystyle, p.recoveryStatus, companion.playstyle),
  );
  if (visiblePickups.length === 0) return null;

  const doneCount = visiblePickups.filter((p) => companion.checkedPickups[p.id]).length;

  return (
    <div className="mt-3 space-y-2 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
          <ClipboardCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Route Pickups &amp; Missable Checks</span>
        </span>
        <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--text-muted)]">
          {doneCount}/{visiblePickups.length} Collected
        </span>
      </div>
      <ul className="divide-y divide-[var(--border-subtle)] rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5">
        {visiblePickups.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-2 py-1"
          >
            <div className="min-w-0 flex-1">
              <XvCheckbox
                checked={companion.checkedPickups[item.id] === true}
                onChange={() => setPickupChecked(item.id)}
                label={cleanSpoilerText(item.label, spoilerSafe)}
                compact
              />
            </div>
            <RecoveryBadge status={item.recoveryStatus} chapter={chapter} compact />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BeforeYouLeave({
  id,
  gate,
  chapter,
}: {
  id: string;
  gate: CutoffGate;
  chapter?: number;
}) {
  const { state, setCheckedMany } = useGuideProgress();
  const { companion, setPickupChecked } = useCompanionState();
  const statusRef = useRef<HTMLSpanElement>(null);
  const spoilerSafe = state.preferences.spoilerSafe;

  const evaluated = evaluateCutoffGate(
    gate,
    state.checked,
    companion.checkedPickups,
    companion.playstyle,
  );
  const { remainingLockouts, remainingCleanup, totalCount, isSafe } = evaluated;

  if (gate.checks.length > 0 && totalCount === 0) return null;

  const hasLockouts = remainingLockouts.length > 0;
  const hasCleanupOnly = !hasLockouts && remainingCleanup.length > 0;

  const markCheckDone = (id: string) => {
    // The checked row disappears; leave keyboard focus at the live gate status.
    statusRef.current?.focus({ preventScroll: true });
    if (isPickupId(id)) setPickupChecked(id, true);
    else setCheckedMany([id], true);
  };

  const resolveCheckLabel = (item: CutoffCheck): string =>
    item.label
      ? cleanSpoilerText(item.label, spoilerSafe)
      : getProgressLabel(item.id, spoilerSafe);

  const containerTone = isSafe
    ? 'callout-emerald'
    : hasLockouts
      ? 'callout-crimson'
      : 'callout-astral';

  const statusBadgeTone = isSafe
    ? 'xv-milepost-emerald'
    : hasLockouts
      ? 'xv-milepost-crimson'
      : 'xv-milepost-astral';

  const umbraUnlocked = chapter === undefined || chapter >= 9;
  const cleanupWord = umbraUnlocked ? 'Umbra Cleanup' : 'Optional Cleanup';

  const statusText = isSafe
    ? 'Safe to Advance · 0 Remaining'
    : hasLockouts && remainingCleanup.length > 0
      ? `${remainingLockouts.length} Cutoff · ${remainingCleanup.length} ${cleanupWord}`
      : hasLockouts
        ? `${remainingLockouts.length} Cutoff ${remainingLockouts.length === 1 ? 'Item' : 'Items'} Left`
        : `${remainingCleanup.length} ${cleanupWord} Left`;

  return (
    <section id={id} className={`${containerTone} space-y-2.5 p-3 sm:p-4`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-1.5 font-hud text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
          {isSafe ? (
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[var(--accent-emerald-strong)]"
              aria-hidden="true"
            />
          ) : (
            <ShieldAlert
              className={`h-4 w-4 shrink-0 ${
                hasLockouts
                  ? 'text-[var(--accent-crimson-strong)]'
                  : 'text-[var(--accent-astral-strong)]'
              }`}
              aria-hidden="true"
            />
          )}
          <span>
            {isSafe
              ? 'Safe to Advance'
              : hasCleanupOnly
                ? 'Before You Leave — Optional Route Cleanup (No Cutoffs Left)'
                : 'Before You Leave — Cutoff Checklist'}
          </span>
        </h4>
        <span ref={statusRef} tabIndex={-1} role="status" className={`xv-milepost ${statusBadgeTone}`}>
          {statusText}
        </span>
      </div>

      <p className="text-sm font-semibold text-[var(--text-primary)]">
        <SpoilerText text={gate.title} />
      </p>

      {gate.note && (
        <p className="text-xs text-[var(--text-secondary)]">
          <SpoilerText text={gate.note} />
        </p>
      )}

      {remainingLockouts.length > 0 && (
        <div className="space-y-1.5">
          <p className="font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
            {chapter !== undefined && chapter < 15
              ? 'Must Grab Before Moving On (Permanent or Chapter Cutoff)'
              : 'Must Grab Before Cutoff (Permanent / Chapter Select Reset Risk)'}
          </p>
          <ul className="divide-y divide-[var(--border-subtle)] rounded-[2px] border border-[var(--accent-crimson)] bg-[var(--bg-surface)] px-2.5">
            {remainingLockouts.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 py-1"
              >
                <div className="min-w-0 flex-1">
                  <XvCheckbox
                    checked={false}
                    onChange={() => markCheckDone(item.id)}
                    label={resolveCheckLabel(item)}
                    compact
                  />
                </div>
                <RecoveryBadge status={item.recoveryStatus} chapter={chapter} compact />
              </li>
            ))}
          </ul>
        </div>
      )}

      {remainingCleanup.length > 0 && (
        <div className="space-y-1.5">
          <p className="font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-astral-strong)]">
            {umbraUnlocked
              ? 'Remaining Optional Pickups & Milestones (Recoverable Later via Umbra — Zero Reset)'
              : 'Remaining Optional Pickups & Milestones (You Can Return for These Later)'}
          </p>
          <ul className="divide-y divide-[var(--border-subtle)] rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5">
            {remainingCleanup.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 py-1"
              >
                <div className="min-w-0 flex-1">
                  <XvCheckbox
                    checked={false}
                    onChange={() => markCheckDone(item.id)}
                    label={resolveCheckLabel(item)}
                    compact
                  />
                </div>
                <RecoveryBadge status={item.recoveryStatus} chapter={chapter} compact />
              </li>
            ))}
          </ul>
        </div>
      )}

      {isSafe && (
        <p className="text-xs font-medium text-[var(--accent-emerald-strong)]">
          {totalCount > 0
            ? `All ${totalCount}/${totalCount} checklist items cleared — Safe to Advance!`
            : 'No missables at this point — Safe to Advance!'}
        </p>
      )}
    </section>
  );
}

export function InlineShopStock({ shops, stepId }: { shops: readonly ShopEntry[]; stepId: string }) {
  return (
    <details className="xv-shop-disclosure mt-3">
      <summary className="xv-touch-target flex items-center justify-between gap-2 px-3 py-2 text-sm font-semibold text-[var(--accent-gold-strong)]">
        <span className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>New Shop Stock &amp; Recommended Buys</span>
        </span>
        <ChevronDown className="xv-shop-chevron h-4 w-4 shrink-0" aria-hidden="true" />
      </summary>
      <div className="space-y-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs sm:text-sm">
        {shops.map((shop) => (
          <div key={shop.id}>
            <h4 className="font-bold text-[var(--text-primary)]">
              <SpoilerText text={shop.name} />
            </h4>
            <ul className="my-1 list-disc space-y-1 pl-5 text-[var(--text-secondary)]">
              {shop.notableStock.map((note) => {
                if (typeof note !== 'string' && !note.stepIds.includes(stepId)) return null;
                const text = typeof note === 'string' ? note : note.text;
                return <li key={text}><SpoilerText text={text} /></li>;
              })}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}
