import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Car,
  ChevronDown,
  ChevronUp,
  Crown,
  EyeOff,
  KeyRound,
  Map,
  Mountain,
  ShieldAlert,
  Swords,
} from 'lucide-react';
import {
  ADAMANTOISE_SUMMARY,
  FOUNDER_KING_SIGIL_GUIDE,
  MENACE_DUNGEONS,
  REGALIA_AND_PITIOSS_SUMMARY,
  ROYAL_ARMS,
} from '../../data/royalArmsAndMenace';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollAndFocusElement } from '../../lib/spoiler';
import { RoyalArmsMenaceMapSvg } from '../svg/RoyalArmsMenaceMapSvg';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { XvCheckbox } from '../ui/XvCheckbox';
import type { CrossViewJump } from './tabListNav';

interface RoyalArmsMenaceViewProps {
  onNavigate: (jump: CrossViewJump) => void;
  pendingAnchorId: string | null;
  onClearAnchor: () => void;
}

type ArmFilter = 'all' | 'mandatory' | 'optional';

export function RoyalArmsMenaceView({
  onNavigate,
  pendingAnchorId,
  onClearAnchor,
}: RoyalArmsMenaceViewProps) {
  const { state, isChecked, toggleChecked, setHideCompleted } = useGuideProgress();
  const [armFilter, setArmFilter] = useState<ArmFilter>('all');
  const [showSchematic, setShowSchematic] = useState(false);

  const spoilerSafe = state.preferences.spoilerSafe;
  const hideCompleted = state.preferences.hideCompleted;

  useEffect(() => {
    if (!pendingAnchorId) return;
    setArmFilter('all');
    if (hideCompleted && isChecked(pendingAnchorId)) {
      setHideCompleted(false);
    }
    const timer = window.setTimeout(() => {
      scrollAndFocusElement(pendingAnchorId);
      onClearAnchor();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pendingAnchorId, hideCompleted, isChecked, setHideCompleted, onClearAnchor]);

  const royalArmsDone = useMemo(
    () => ROYAL_ARMS.filter((a) => isChecked(a.id)).length,
    [isChecked],
  );
  const menaceDone = useMemo(
    () => MENACE_DUNGEONS.filter((m) => isChecked(m.id)).length,
    [isChecked],
  );

  const visibleArms = useMemo(() => {
    return ROYAL_ARMS.filter((arm) => {
      if (armFilter === 'mandatory' && !arm.mandatory) return false;
      if (armFilter === 'optional' && arm.mandatory) return false;
      if (hideCompleted && isChecked(arm.id)) return false;
      return true;
    });
  }, [armFilter, hideCompleted, isChecked]);

  const visibleMenace = useMemo(() => {
    return MENACE_DUNGEONS.filter((m) => !(hideCompleted && isChecked(m.id)));
  }, [hideCompleted, isChecked]);

  return (
    <div className="space-y-6">
      {/* HEADER & SCHEMATIC TOGGLE */}
      <section className="xv-folio xv-crest-rule p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-xl">
              Royal Arms (13), Menace Beneath Lucis (8) &amp; Endgame Milestones
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              Track all 13 Tombs for Armiger Unleashed, conquer Ezma’s 8 sealed depths, unlock
              Regalia Type-D/F, survive Pitioss Ruins, and fell Adamantoise.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold-soft)] px-2.5 py-1 font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-gold-strong)]">
              Arms {royalArmsDone}/13
            </span>
            <span className="rounded-[2px] border border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] px-2.5 py-1 font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-astral-strong)]">
              Menace {menaceDone}/8
            </span>
            <button
              type="button"
              aria-expanded={showSchematic}
              onClick={() => setShowSchematic((prev) => !prev)}
              className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold"
            >
              <Map className="h-3.5 w-3.5 text-[var(--accent-gold-strong)]" aria-hidden="true" />
              <span>Unlock Schematic</span>
              {showSchematic ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {showSchematic && (
          <div className="mt-4">
            <RoyalArmsMenaceMapSvg />
          </div>
        )}
      </section>

      {/* FOUNDER KING'S SIGIL / ARMIGER UNLEASHED */}
      <section className="callout-gold space-y-2 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Crown className="h-5 w-5 text-[var(--accent-gold-strong)]" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
            {FOUNDER_KING_SIGIL_GUIDE.title}
          </h3>
        </div>
        <p className="text-sm text-[var(--text-primary)]">
          <strong>Unlock:</strong> {FOUNDER_KING_SIGIL_GUIDE.unlockCondition}
        </p>
        <p className="text-sm text-[var(--text-secondary)]">
          <strong>Effect:</strong> {FOUNDER_KING_SIGIL_GUIDE.effect}
        </p>
        <p className="text-xs font-medium text-[var(--accent-gold-strong)] sm:text-sm">
          <strong>Build Tip:</strong> {FOUNDER_KING_SIGIL_GUIDE.proTip}
        </p>
      </section>

      {/* ALL 13 ROYAL ARMS */}
      <section aria-labelledby="royal-arms-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3
            id="royal-arms-heading"
            className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg"
          >
            All 13 Royal Arms
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Filter Royal Arms" className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All · 13' },
                  { id: 'mandatory', label: 'Story Mandatory · 7' },
                  { id: 'optional', label: 'Optional Tombs · 6' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={armFilter === opt.id}
                  onClick={() => setArmFilter(opt.id)}
                  className={`xv-touch-target rounded-[3px] border px-2.5 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors ${
                    armFilter === opt.id
                      ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                      : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-pressed={hideCompleted}
              onClick={() => setHideCompleted(!hideCompleted)}
              className={`xv-touch-target inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1.5 text-xs font-semibold ${
                hideCompleted
                  ? 'border-[var(--accent-astral)] bg-[var(--accent-astral)] text-[var(--accent-astral-ink)]'
                  : 'border-[var(--border-control)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
              }`}
            >
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hide Done</span>
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {visibleArms.map((arm) => (
            <article key={arm.id} id={arm.id} className="xv-folio flex flex-col justify-between p-4">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold)] px-1.5 py-0.5 font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-gold-ink)]">
                      Arm #{arm.number}
                    </span>
                    <span
                      className={`rounded-[2px] border px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider ${
                        arm.mandatory
                          ? 'border-[var(--accent-astral)] bg-[var(--accent-astral-soft)] text-[var(--accent-astral-strong)]'
                          : 'border-[var(--border-control)] bg-[var(--bg-inset)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {arm.mandatory ? 'Story Mandatory' : 'Optional Tomb'}
                    </span>
                    <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-hud text-[11px] font-bold uppercase text-[var(--text-secondary)]">
                      {arm.weaponType}
                    </span>
                  </div>
                  <span className="font-hud text-xs font-bold tabular-nums text-[var(--accent-gold-strong)]">
                    {arm.attack} ATK · {arm.crit} Crit
                  </span>
                </div>

                <XvCheckbox
                  checked={isChecked(arm.id)}
                  onChange={() => toggleChecked(arm.id)}
                  label={cleanSpoilerText(arm.name, spoilerSafe)}
                  sublabel={`${arm.region} · ${arm.chapterWindow}`}
                />

                <dl className="mt-2.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
                  <div>
                    <dt className="inline font-semibold text-[var(--text-primary)]">
                      Stat Modifiers:{' '}
                    </dt>
                    <dd className="inline">{arm.statModifiers}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[var(--text-primary)]">
                      HP-Drain &amp; Trait:{' '}
                    </dt>
                    <dd className="inline">{cleanSpoilerText(arm.trait, spoilerSafe)}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[var(--text-primary)]">Location: </dt>
                    <dd className="inline">{cleanSpoilerText(arm.location, spoilerSafe)}</dd>
                  </div>
                </dl>
              </div>

              {arm.linkedBestiaryId && (
                <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ view: 'bestiary', anchorId: arm.linkedBestiaryId })
                    }
                    className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[var(--accent-crimson-strong)]"
                  >
                    <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect Tomb Guardian in Bestiary</span>
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ALL 8 MENACE BENEATH LUCIS DUNGEONS */}
      <section aria-labelledby="menace-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3
            id="menace-heading"
            className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg"
          >
            <KeyRound className="h-4 w-4 text-[var(--accent-astral-strong)]" aria-hidden="true" />
            <span>8 Menace Beneath Lucis Sealed Dungeons (Chapter 15)</span>
          </h3>
        </div>

        <div className="callout-astral p-3.5 text-sm text-[var(--text-primary)]">
          <strong>Unlock Prerequisite (Ezma’s Sealbreaker’s Key):</strong> Clear the story (Chapter
          15 clear save) AND complete the 4 optional base dungeons — <strong>Balouve Mines</strong>,{' '}
          <strong>Crestholm Channels</strong>, <strong>Daurell Caverns</strong>, and{' '}
          <strong>Costlemark Tower</strong> — then speak with Ezma Auburnbrie at Meldacio Hunter HQ.
        </div>

        <div className="space-y-3">
          {visibleMenace.map((menace) => (
            <article
              key={menace.id}
              id={menace.id}
              className={`xv-folio p-4 sm:p-5 ${
                menace.missableWarning || menace.order === 8
                  ? 'border-l-4 border-l-[var(--accent-crimson)]'
                  : ''
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-[2px] border border-[var(--border-regal)] bg-[var(--accent-gold)] px-1.5 py-0.5 font-hud text-xs font-bold uppercase tracking-wider tabular-nums text-[var(--accent-gold-ink)]">
                      Menace #{menace.order}
                    </span>
                    <span className="rounded-[2px] border border-[var(--border-control)] bg-[var(--bg-inset)] px-2 py-0.5 font-hud text-xs font-bold uppercase tabular-nums text-[var(--text-primary)]">
                      Rec. Lv. {menace.recommendedLevel}
                    </span>
                    <span className="rounded-[2px] border border-[var(--border-control)] bg-[var(--bg-inset)] px-2 py-0.5 font-hud text-xs font-bold uppercase tabular-nums text-[var(--accent-astral-strong)]">
                      {menace.floors} Floors · {menace.camps} {menace.camps === 1 ? 'Camp' : 'Camps'}
                    </span>
                    <span className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-hud text-xs font-bold uppercase text-[var(--text-secondary)]">
                      {menace.region}
                    </span>
                  </div>
                  <XvCheckbox
                    checked={isChecked(menace.id)}
                    onChange={() => toggleChecked(menace.id)}
                    label={menace.name}
                    sublabel={`Final Boss: ${menace.finalBoss} (Lv. ${menace.bossLevel} · ${menace.bossHp} HP)`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'bestiary', anchorId: menace.linkedBestiaryId })
                  }
                  className="xv-btn-ghost xv-touch-target inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--accent-crimson-strong)]"
                >
                  <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Boss Profile: {menace.finalBoss}</span>
                </button>
              </div>

              {menace.specialRule && (
                <div className="callout-crimson mt-3 flex items-start gap-2 p-3 text-xs sm:text-sm">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
                    aria-hidden="true"
                  />
                  <p className="font-semibold text-[var(--text-primary)]">{menace.specialRule}</p>
                </div>
              )}

              {menace.missableWarning && (
                <div className="callout-crimson mt-2.5 flex items-start gap-2 p-3 text-xs sm:text-sm">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
                    aria-hidden="true"
                  />
                  <p className="font-semibold text-[var(--text-primary)]">
                    {menace.missableWarning}
                  </p>
                </div>
              )}

              <p className="mt-3 text-xs text-[var(--text-secondary)] sm:text-sm">
                <strong className="text-[var(--text-primary)]">Key Fixed Loot: </strong>
                {menace.keyLoot}
              </p>

              <ul className="mt-2.5 space-y-1.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs text-[var(--text-secondary)] sm:text-sm">
                {menace.tactics.map((tip, i) => (
                  <li key={i}>• {cleanSpoilerText(tip, spoilerSafe)}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* REGALIA TYPE-D/F, PITIOSS RUINS & ADAMANTOISE */}
      <section aria-labelledby="endgame-milestones-heading" className="space-y-3">
        <h3
          id="endgame-milestones-heading"
          className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg"
        >
          Regalia Upgrades, Pitioss Ruins &amp; Adamantoise
        </h3>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Regalia Type-D & Type-F */}
          <article className="xv-folio space-y-3 p-4 sm:p-5">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
              <Car className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
              <span>Regalia Type-D &amp; Type-F</span>
            </h4>
            <div className="space-y-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              <p className="font-semibold text-[var(--text-primary)]">
                {REGALIA_AND_PITIOSS_SUMMARY.typeD.name}
              </p>
              <p>{REGALIA_AND_PITIOSS_SUMMARY.typeD.unlockTiming}</p>
              <p>{REGALIA_AND_PITIOSS_SUMMARY.typeD.highlights}</p>
            </div>
            <div className="space-y-1 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)] sm:text-sm">
              <p className="font-semibold text-[var(--text-primary)]">
                {REGALIA_AND_PITIOSS_SUMMARY.typeF.name}
              </p>
              <p>{REGALIA_AND_PITIOSS_SUMMARY.typeF.unlockTiming}</p>
            </div>
            <div className="callout-crimson p-3 text-xs font-medium text-[var(--text-primary)]">
              {REGALIA_AND_PITIOSS_SUMMARY.typeF.crashWarning}
            </div>
          </article>

          {/* Pitioss Ruins */}
          <article className="xv-folio space-y-3 p-4 sm:p-5">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
              <ShieldAlert
                className="h-4 w-4 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <span>{REGALIA_AND_PITIOSS_SUMMARY.pitioss.name}</span>
            </h4>
            <ol className="list-decimal space-y-1.5 pl-4 text-xs text-[var(--text-secondary)] sm:text-sm">
              {REGALIA_AND_PITIOSS_SUMMARY.pitioss.accessSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
            <p className="text-xs text-[var(--text-secondary)] sm:text-sm">
              <strong className="text-[var(--text-primary)]">Rewards: </strong>
              {REGALIA_AND_PITIOSS_SUMMARY.pitioss.reward}
            </p>
            <div className="callout-crimson p-3 text-xs font-semibold text-[var(--text-primary)]">
              {REGALIA_AND_PITIOSS_SUMMARY.pitioss.exitSaveWarning}
            </div>
          </article>
        </div>

        {/* Adamantoise */}
        <article className="xv-folio space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
              <Mountain className="h-4 w-4 text-[var(--accent-gold-strong)]" aria-hidden="true" />
              <span>Adamantoise — {ADAMANTOISE_SUMMARY.questName}</span>
            </h4>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'bestiary', anchorId: 'enemy-adamantoise' })}
              className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--accent-crimson-strong)]"
            >
              <Swords className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Inspect Adamantoise in Bestiary</span>
            </button>
          </div>
          <p className="text-xs text-[var(--text-secondary)] sm:text-sm">
            <strong className="text-[var(--text-primary)]">Profile:</strong> {ADAMANTOISE_SUMMARY.hp}{' '}
            · <strong className="text-[var(--text-primary)]">Rewards:</strong>{' '}
            {ADAMANTOISE_SUMMARY.reward}
          </p>
          <ul className="space-y-1.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs text-[var(--text-secondary)] sm:text-sm">
            {ADAMANTOISE_SUMMARY.fastStrategies.map((strat, i) => (
              <li key={i}>• {strat}</li>
            ))}
          </ul>
        </article>
      </section>

      <ScratchpadBox
        noteKey="arms-menace-notes"
        label="Royal Arms, Menace & Pitioss Notes"
        placeholder="Track which Menace dungeons you cleared, Healcast stacks for Costlemark, or missing optional Tombs…"
      />
    </div>
  );
}

export default RoyalArmsMenaceView;
