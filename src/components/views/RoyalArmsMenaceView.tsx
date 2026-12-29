import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  EyeOff,
  KeyRound,
  Map,
  Mountain,
  ShieldAlert,
  Swords,
} from 'lucide-react';
import { RegaliaCrestIcon, RoyalArmIcon } from '../ui/GameIcons';
import {
  ADAMANTOISE_SUMMARY,
  FOUNDER_KING_SIGIL_GUIDE,
  MENACE_DUNGEONS,
  PITIOSS_CHAMBERS,
  PITIOSS_PREP_NOTES,
  REGALIA_AND_PITIOSS_SUMMARY,
  ROYAL_ARMS,
} from '../../data/royalArmsAndMenace';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollAndFocusElement } from '../../lib/spoiler';
import { RegaliaOdometerGauge } from '../svg/RegaliaOdometerGauge';
import { RoyalArmsMenaceMapSvg } from '../svg/RoyalArmsMenaceMapSvg';
import { RecoveryBadge } from '../ui/RecoveryBadge';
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
  const [openMenaceLoot, setOpenMenaceLoot] = useState<Record<string, boolean>>({});
  const [openChambers, setOpenChambers] = useState<Record<string, boolean>>({
    'pitioss-01': true,
  });

  const spoilerSafe = state.preferences.spoilerSafe;
  const hideCompleted = state.preferences.hideCompleted;

  useEffect(() => {
    if (!pendingAnchorId) return;
    setArmFilter('all');
    if (pendingAnchorId.startsWith('pitioss-')) {
      setOpenChambers((prev) => ({ ...prev, [pendingAnchorId]: true }));
    }
    if (hideCompleted && isChecked(pendingAnchorId)) {
      setHideCompleted(false);
    }
    const timer = window.setTimeout(() => {
      scrollAndFocusElement(pendingAnchorId);
      onClearAnchor();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pendingAnchorId, hideCompleted, isChecked, setHideCompleted, onClearAnchor]);

  const toggleAllChambers = (open: boolean) => {
    const next: Record<string, boolean> = {};
    for (const ch of PITIOSS_CHAMBERS) {
      next[ch.id] = open;
    }
    setOpenChambers(next);
  };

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
            <h2 className="flex items-center gap-2 font-serif text-lg font-normal uppercase tracking-[0.12em] text-[var(--text-primary)] sm:text-xl">
              <RoyalArmIcon className="h-5 w-5 shrink-0 text-[var(--accent-gold-strong)]" />
              <span>Royal Arms (13), Menace Beneath Lucis (8) &amp; Endgame Milestones</span>
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              Track all 13 Tombs for Armiger Unleashed, conquer Ezma’s 8 sealed depths, unlock
              Regalia Type-D/F, survive Pitioss Ruins, and fell Adamantoise.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="xv-milepost xv-milepost-gold-soft font-mono">
              Arms {royalArmsDone}/13
            </span>
            <span className="xv-milepost xv-milepost-astral font-mono">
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

        <div className="mt-3">
          <RegaliaOdometerGauge
            variant="tachometer"
            percent={Math.round(((royalArmsDone + menaceDone) / (ROYAL_ARMS.length + MENACE_DUNGEONS.length)) * 100)}
            label={`Royal Arms and Menace completion ${royalArmsDone + menaceDone} of ${ROYAL_ARMS.length + MENACE_DUNGEONS.length}`}
            readout={`${royalArmsDone + menaceDone}/${ROYAL_ARMS.length + MENACE_DUNGEONS.length}`}
          />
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
          <RoyalArmIcon className="h-5 w-5 text-[var(--accent-gold-strong)]" />
          <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] sm:text-base">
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
                    <span className="xv-milepost xv-milepost-gold font-mono">
                      Arm #{arm.number}
                    </span>
                    <span
                      className={`xv-milepost ${
                        arm.mandatory ? 'xv-milepost-astral' : 'xv-milepost-neutral'
                      }`}
                    >
                      {arm.mandatory ? 'Story Mandatory' : 'Optional Tomb'}
                    </span>
                    <span className="xv-milepost xv-milepost-neutral">
                      {arm.weaponType}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent-gold-strong)]">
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
                  ? 'xv-folio-crimson'
                  : 'xv-folio-astral'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="xv-milepost xv-milepost-gold font-mono">
                      Menace #{menace.order}
                    </span>
                    <span className="xv-milepost xv-milepost-neutral font-mono">
                      Lv. {menace.recommendedLevel}
                    </span>
                    <span className="xv-milepost xv-milepost-astral font-mono">
                      {menace.floors}F · {menace.camps} {menace.camps === 1 ? 'Camp' : 'Camps'}
                    </span>
                    <span className="xv-milepost xv-milepost-neutral">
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
                  <div className="space-y-1.5">
                    <RecoveryBadge status="chapter-select" />
                    <p className="font-semibold text-[var(--text-primary)]">{menace.missableWarning}</p>
                  </div>
                </div>
              )}

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5 text-xs">
                  <p className="mb-1 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-astral-strong)]">
                    Haven Camp Floors (Monoliths)
                  </p>
                  <p className="leading-relaxed text-[var(--text-secondary)]">
                    {menace.havenFloors.join(' · ')}
                  </p>
                </div>
                <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5 text-xs">
                  <p className="mb-1 font-hud text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
                    Key Branch Directions
                  </p>
                  <p className="leading-relaxed text-[var(--text-secondary)]">
                    {cleanSpoilerText(menace.branchDirections, spoilerSafe)}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs text-[var(--text-secondary)] sm:text-sm">
                <strong className="text-[var(--text-primary)]">Key Fixed Loot: </strong>
                {menace.keyLoot}
              </p>

              <div className="mt-2.5 rounded-[3px] border border-[var(--border-control)] bg-[var(--bg-elevated)]">
                <button
                  type="button"
                  aria-expanded={Boolean(openMenaceLoot[menace.id])}
                  onClick={() =>
                    setOpenMenaceLoot((prev) => ({ ...prev, [menace.id]: !prev[menace.id] }))
                  }
                  className="xv-touch-target flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-[var(--accent-gold-strong)] hover:bg-[var(--bg-inset)]"
                >
                  <span>
                    Notable Floor-by-Floor &amp; Branch-Off Loot ({menace.floorLoot.length} Pickups)
                  </span>
                  {openMenaceLoot[menace.id] ? (
                    <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {openMenaceLoot[menace.id] && (
                  <ul className="space-y-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-secondary)]">
                    {menace.floorLoot.map((loot, idx) => (
                      <li key={idx}>
                        <span className="font-mono font-semibold text-[var(--text-primary)]">
                          {loot.floor}:
                        </span>{' '}
                        <strong className="text-[var(--accent-gold-strong)]">{loot.item}</strong>
                        {loot.note ? ` — ${cleanSpoilerText(loot.note, spoilerSafe)}` : ''}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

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
            <h4 className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]">
              <RegaliaCrestIcon className="h-4 w-4 text-[var(--accent-gold-strong)]" />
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

          {/* Pitioss Ruins Overview */}
          <article className="xv-folio xv-folio-crimson space-y-3 p-4 sm:p-5">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
              <ShieldAlert
                className="h-4 w-4 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <span>{REGALIA_AND_PITIOSS_SUMMARY.pitioss.name} — Access &amp; Prep</span>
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
            <p className="text-xs text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">Pre-Entry Inventory Caps: </strong>
              {PITIOSS_PREP_NOTES.inventoryCaps}
            </p>
            <div className="callout-crimson p-3 text-xs font-semibold text-[var(--text-primary)]">
              {REGALIA_AND_PITIOSS_SUMMARY.pitioss.exitSaveWarning}
            </div>
          </article>
        </div>

        {/* FULL 9-CHAMBER PITIOSS RUINS WALKTHROUGH */}
        <article
          aria-labelledby="pitioss-chambers-heading"
          className="xv-folio xv-folio-crimson space-y-3.5 p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h4
                id="pitioss-chambers-heading"
                className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg"
              >
                <ShieldAlert
                  className="h-4 w-4 text-[var(--accent-crimson-strong)]"
                  aria-hidden="true"
                />
                <span>Pitioss Ruins — Complete 9-Chamber Step-by-Step Walkthrough</span>
              </h4>
              <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
                Sequential room guide covering every checkpoint, shortcut statue, Genji Gloves, and
                the Black Hood finale.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => toggleAllChambers(true)}
                className="xv-btn-ghost xv-touch-target px-2.5 py-1.5 text-xs font-semibold"
              >
                Expand All 9
              </button>
              <button
                type="button"
                onClick={() => toggleAllChambers(false)}
                className="xv-btn-ghost xv-touch-target px-2.5 py-1.5 text-xs font-semibold"
              >
                Collapse All
              </button>
            </div>
          </div>

          <ul className="space-y-1 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs text-[var(--text-secondary)]">
            {PITIOSS_PREP_NOTES.movementTips.map((tip, idx) => (
              <li key={idx}>• {tip}</li>
            ))}
          </ul>

          <div className="space-y-2.5">
            {PITIOSS_CHAMBERS.map((chamber) => {
              const isOpen = Boolean(openChambers[chamber.id]);
              return (
                <section
                  key={chamber.id}
                  id={chamber.id}
                  className="rounded-[3px] border border-[var(--border-control)] bg-[var(--bg-elevated)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenChambers((prev) => ({ ...prev, [chamber.id]: !prev[chamber.id] }))
                    }
                    className="xv-touch-target flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--bg-inset)]"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="xv-milepost xv-milepost-gold font-mono">
                        Chamber {chamber.number}/9
                      </span>
                      <span className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {chamber.name}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="space-y-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs sm:text-sm">
                      <p className="font-medium text-[var(--text-primary)]">{chamber.summary}</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        <strong className="text-[var(--accent-gold-strong)]">
                          Key Pickups:{' '}
                        </strong>
                        {chamber.keyPickups}
                      </p>
                      <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                        {chamber.steps.map((stepText, sIdx) => (
                          <li key={sIdx}>{stepText}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </article>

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
