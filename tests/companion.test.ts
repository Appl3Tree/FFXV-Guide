import { describe, expect, it } from 'vitest';
import { CHAPTERS_WALKTHROUGH } from '../src/data/chaptersWalkthrough';
import {
  COMPANION_STORAGE_KEY,
  createCompanionStore,
  DEFAULT_COMPANION_STATE,
  type CompanionStorageHost,
} from '../src/lib/companionStorage';
import {
  evaluateCutoffGate,
  findNextUpcomingCutoff,
  getPlaystyleProgress,
  isStepRequiredOrGuarded,
} from '../src/lib/playstyle';
import {
  createDefaultState,
  getLocalStorageKey,
  hashPersistedState,
  parsePersistedState,
  toCloudPreferences,
} from '../src/lib/storage';
import {
  GuideSyncEngine,
  type CloudSyncAdapter,
  type ConditionalWriteResult,
} from '../src/lib/syncEngine';
import type { GuidePersistedState } from '../src/types/guide';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    map,
    storage: {
      getItem: (key: string) => map.get(key) ?? null,
      setItem: (key: string, value: string) => {
        map.set(key, value);
      },
      removeItem: (key: string) => {
        map.delete(key);
      },
    },
  };
}

describe('Phase 5 companion storage isolation, cross-tab sync, playstyle & gate release invariants', () => {
  it('never overwrites playstyle, focusMode, or checkedPickups during GuideSyncEngine cloud adoption or conflict resolution', async () => {
    const mem = createMemoryStorage();
    const host: CompanionStorageHost = { storage: mem.storage, events: null };
    const companionStore = createCompanionStore(() => host);

    companionStore.update({
      playstyle: 'story',
      focusMode: true,
      currentLabel: 'Ch. 08 · HARD CUTOFF (Cape Caem Dock)',
      nextCutoff: 'Ch. 08: Before Sailing to Altissia',
    });
    companionStore.setPickup('pickup-ch08-cor-flask', true);

    expect(mem.map.has(COMPANION_STORAGE_KEY)).toBe(true);
    expect(companionStore.getSnapshot()).toMatchObject({
      playstyle: 'story',
      focusMode: true,
      checkedPickups: { 'pickup-ch08-cor-flask': true },
    });

    // Simulate signed-in reload where cloud state adopts over an empty local progress record
    const cloudSave = parsePersistedState({
      checked: { 'ch01-01': true, 'arm-01': true },
      notes: { 'ch-1-notes': 'Cloud note' },
      preferences: {
        spoilerSafe: false,
        theme: 'light',
        platform: 'ps4',
        activeChapter: 8,
        routeBookmark: 'ch-8:ch08-04',
        hideCompleted: true,
        reviewedCutoffs: ['cutoff-ch2-bannerman'],
      },
    });

    let currentState = createDefaultState();
    const cloudStore = new Map<string, GuidePersistedState | null>([['uid-1', cloudSave]]);

    // Share the EXACT same backing storage instance between GuideSyncEngine and CompanionStore!
    const adapter: CloudSyncAdapter = {
      readCloud: async (uid) => {
        const doc = cloudStore.get(uid) ?? null;
        return doc ? parsePersistedState(structuredClone(doc)) : null;
      },
      writeCloudConditional: async (uid, nextState, expectedRemoteHash): Promise<ConditionalWriteResult> => {
        const remote = cloudStore.get(uid) ?? null;
        const remoteHash = remote ? hashPersistedState(remote) : null;
        const nextHash = hashPersistedState(nextState);
        if (remoteHash !== expectedRemoteHash && remoteHash !== nextHash) {
          return {
            status: 'conflict',
            remoteState: remote ? parsePersistedState(structuredClone(remote)) : createDefaultState(),
            remoteHash,
          };
        }
        cloudStore.set(uid, parsePersistedState(structuredClone(nextState)));
        return { status: 'saved', hash: nextHash };
      },
      readLocal: (uid) => {
        const raw = mem.storage.getItem(getLocalStorageKey(uid));
        return raw ? parsePersistedState(JSON.parse(raw)) : createDefaultState();
      },
      hasLocalRecord: (uid) => mem.storage.getItem(getLocalStorageKey(uid)) !== null,
      writeLocal: (uid, state) => {
        mem.storage.setItem(getLocalStorageKey(uid), JSON.stringify(state));
        return true;
      },
      clearLocal: (uid) => {
        mem.storage.removeItem(getLocalStorageKey(uid));
      },
    };

    const engine = new GuideSyncEngine(currentState, adapter, {
      onStateChange: (next) => {
        currentState = next;
      },
      onStatusChange: () => {},
      onErrorChange: () => {},
      onConflictChange: () => {},
    });

    // Cloud adoption on signed-in reload
    await engine.handleAuthChange('uid-1');
    expect(currentState.checked['arm-01']).toBe(true);
    expect(currentState.preferences.activeChapter).toBe(8);

    // Companion key & fields must remain 100% untouched!
    const afterAdopt = createCompanionStore(() => host).getSnapshot();
    expect(afterAdopt.playstyle).toBe('story');
    expect(afterAdopt.focusMode).toBe(true);
    expect(afterAdopt.checkedPickups).toEqual({ 'pickup-ch08-cor-flask': true });

    // A remote edit from a second device should not touch this device’s companion either.
    cloudStore.set('uid-1', parsePersistedState({ checked: { 'log-01': true } }));
    engine.setLocalState(parsePersistedState({ checked: { 'ch02-03': true } }));
    await engine.drainCloudWrites();
    await engine.resolveConflict('cloud');
    expect(currentState.checked).toEqual({ 'log-01': true });
    expect(createCompanionStore(() => host).getSnapshot()).toEqual(afterAdopt);

    const cloudPrefs = toCloudPreferences(currentState.preferences);
    expect(cloudPrefs).not.toHaveProperty('playstyle');
    expect(cloudPrefs).not.toHaveProperty('focusMode');
    expect(cloudPrefs).not.toHaveProperty('checkedPickups');
    const hashBefore = hashPersistedState(currentState);
    companionStore.update({ playstyle: 'platinum', focusMode: false });
    expect(hashPersistedState(currentState)).toBe(hashBefore);
  });

  it('syncs playstyle, focusMode, and checkedPickups across tabs via storage events', () => {
    const mem = createMemoryStorage();
    const bus = new EventTarget();
    const host: CompanionStorageHost = {
      storage: mem.storage,
      events: bus,
    };

    const tabA = createCompanionStore(() => host);
    const tabB = createCompanionStore(() => host);

    expect(tabA.getSnapshot()).toMatchObject(DEFAULT_COMPANION_STATE);
    let tabBNotified = 0;
    const unsub = tabB.subscribe(() => {
      tabBNotified += 1;
    });

    tabA.update({ playstyle: 'platinum', focusMode: true });
    tabA.setPickup('pickup-ch13-old-book-1', true);

    bus.dispatchEvent(Object.assign(new Event('storage'), { key: COMPANION_STORAGE_KEY }));

    expect(tabBNotified).toBeGreaterThan(0);
    expect(tabB.getSnapshot()).toMatchObject({
      playstyle: 'platinum',
      focusMode: true,
      checkedPickups: { 'pickup-ch13-old-book-1': true },
    });
    unsub();
  });

  it('preserves in-memory companion choices when writing local storage is blocked', () => {
    const mem = createMemoryStorage();
    mem.storage.setItem(COMPANION_STORAGE_KEY, '{"playstyle":"platinum"}');
    const store = createCompanionStore(() => ({
      storage: {
        getItem: mem.storage.getItem,
        setItem: () => { throw new Error('Storage full'); },
      },
      events: null,
    }));
    store.update({ playstyle: 'story', focusMode: true });
    store.setPickup('pickup-ch13-old-book-1', true);
    store.update({ currentLabel: 'Chapter 13' });
    expect(store.getSnapshot()).toMatchObject({
      playstyle: 'story',
      focusMode: true,
      currentLabel: 'Chapter 13',
      checkedPickups: { 'pickup-ch13-old-book-1': true },
    });
  });

  it('recalculates completion counts dynamically per Playstyle Mode and NEVER hides permanent missables or PONR cutoffs in Story mode', () => {
    const sampleChecked: Record<string, true> = {
      'ch01-01': true,
      'arm-01': true,
      'log-01': true,
    };

    const story = getPlaystyleProgress(sampleChecked, 'steam', 'story');
    const platinum = getPlaystyleProgress(sampleChecked, 'steam', 'platinum');
    const full = getPlaystyleProgress(sampleChecked, 'steam', '100%');

    expect(story.overallTotal).toBeLessThan(platinum.overallTotal);
    expect(platinum.overallTotal).toBeLessThan(full.overallTotal);
    expect(story.overallPercent).toBeGreaterThan(full.overallPercent);

    // Every permanent missable & hard cutoff step across all 15 chapters MUST stay visible in Story mode
    for (const ch of CHAPTERS_WALKTHROUGH) {
      for (const step of ch.steps) {
        if (step.recoveryStatus === 'permanent' || step.kind === 'cutoff') {
          expect(isStepRequiredOrGuarded(step, 'story')).toBe(true);
        }
      }
    }
  });

  it('enforces the True 100% gate release invariant: distinguishes lockouts vs Umbra cleanup and never claims Safe while route pickups remain unchecked', () => {
    const ch8 = CHAPTERS_WALKTHROUGH.find((c) => c.chapter === 8)!;
    const ch8Departure = ch8.steps.find((s) => s.id === 'ch08-04')!;
    const gate = ch8Departure.afterGate!;

    // 1. Empty state in True 100% mode: NOT safe, has BOTH lockouts (Noodles, Cor's Flask) AND Umbra cleanup (Nadir, Formouth, etc.)
    const empty100 = evaluateCutoffGate(gate, {}, {}, '100%');
    expect(empty100.isSafe).toBe(false);
    expect(empty100.remainingLockouts.length).toBeGreaterThan(0);
    expect(empty100.remainingCleanup.length).toBeGreaterThan(0);

    // 2. Even if every old checkId is checked, unchecked route pickups MUST still block Safe to Advance!
    const oldChecksOnly: Record<string, true> = {
      'sq-15': true,
      'rec-09': true,
      'rec-15': true,
      'ach-xv-24': true,
    };
    const missingRoutePickups = evaluateCutoffGate(gate, oldChecksOnly, {}, '100%');
    expect(missingRoutePickups.isSafe).toBe(false);
    expect(missingRoutePickups.remainingLockouts.some((c) => c.id === 'pickup-ch08-cor-flask')).toBe(
      true,
    );

    // 3. Clearing all hard lockouts leaves ONLY Umbra-recoverable cleanup in 100%, while Story mode is Safe!
    const lockoutsDonePickups: Record<string, true> = {
      'pickup-ch08-noodle-boss': true,
      'pickup-ch08-cor-flask': true,
    };
    const storyAfterLockouts = evaluateCutoffGate(gate, oldChecksOnly, lockoutsDonePickups, 'story');
    expect(storyAfterLockouts.isSafe).toBe(true);

    const fullAfterLockouts = evaluateCutoffGate(gate, oldChecksOnly, lockoutsDonePickups, '100%');
    expect(fullAfterLockouts.isSafe).toBe(false);
    expect(fullAfterLockouts.remainingLockouts.length).toBe(0);
    expect(fullAfterLockouts.remainingCleanup.length).toBeGreaterThan(0);

    // 4. Clearing every remaining Umbra route pickup flips True 100% gate to Safe to Advance!
    const allPickupsDone: Record<string, true> = {
      ...lockoutsDonePickups,
      'pickup-ch08-nadir': true,
      'pickup-ch08-stronghold-sweep': true,
    };
    const fullCleared = evaluateCutoffGate(gate, oldChecksOnly, allPickupsDone, '100%');
    expect(fullCleared.isSafe).toBe(true);
    expect(fullCleared.remaining.length).toBe(0);

    // 5. Chapter 13 One-Way Exit gate includes every granular pickup (Old Book #1/#2, Gralea Coin, Cid parts, Haywire Axeman) + all 17 Datalogs!
    const ch13 = CHAPTERS_WALKTHROUGH.find((c) => c.chapter === 13)!;
    const ch13Exit = ch13.steps.find((s) => s.id === 'ch13-05')!.beforeGate!;
    const all17LogsAndRoute: Record<string, true> = { 'ch13-01': true };
    for (let i = 6; i <= 22; i += 1) {
      all17LogsAndRoute[`log-${String(i).padStart(2, '0')}`] = true;
    }
    const ch13MissingPickups = evaluateCutoffGate(ch13Exit, all17LogsAndRoute, {}, '100%');
    expect(ch13MissingPickups.isSafe).toBe(false);
    expect(ch13MissingPickups.remainingLockouts.some((c) => c.id === 'pickup-ch13-old-book-1')).toBe(true);
    expect(ch13MissingPickups.remainingLockouts.some((c) => c.id === 'pickup-ch13-haywire-axeman')).toBe(true);

    // 6. Both Ch. 13 Level 5 and Crystal gates stay RED when Warehouse Part 2-3 Megalixir / Magitek Booster / Rare Coin are unchecked
    const ch13Level5Gate = ch13.steps.find((s) => s.id === 'ch13-03')!.afterGate!;
    const allOtherCh13Pickups: Record<string, true> = {
      'pickup-ch13-gralea-coin': true,
      'pickup-ch13-gralea-streets': true,
      'pickup-ch13-old-book-1': true,
      'pickup-ch13-early-cid-parts': true,
      'pickup-ch13-early-warehouse-loot': true,
      'pickup-ch13-tempered-shield': true,
      'pickup-ch13-haywire-axeman': true,
      'pickup-ch13-warehouse-accessories': true,
      'pickup-ch13-grid-cylinder': true,
      'pickup-ch13-grid-loot': true,
      'pickup-ch13-old-book-2': true,
      'pickup-ch13-command-center-loot': true,
    };
    const level5Unchecked = evaluateCutoffGate(ch13Level5Gate, all17LogsAndRoute, allOtherCh13Pickups, '100%');
    expect(level5Unchecked.isSafe).toBe(false);
    expect(level5Unchecked.remainingLockouts.map((c) => c.id)).toEqual(['pickup-ch13-warehouse-consumables']);

    const crystalUnchecked = evaluateCutoffGate(ch13Exit, all17LogsAndRoute, allOtherCh13Pickups, '100%');
    expect(crystalUnchecked.isSafe).toBe(false);
    expect(crystalUnchecked.remainingLockouts.map((c) => c.id)).toEqual(['pickup-ch13-warehouse-consumables']);

    const allCh13Pickups: Record<string, true> = {
      ...allOtherCh13Pickups,
      'pickup-ch13-warehouse-consumables': true,
    };
    expect(evaluateCutoffGate(ch13Level5Gate, all17LogsAndRoute, allCh13Pickups, '100%').isSafe).toBe(true);
    expect(evaluateCutoffGate(ch13Exit, all17LogsAndRoute, allCh13Pickups, '100%').isSafe).toBe(true);

    // 7. findNextUpcomingCutoff prioritizes hard lockouts over Umbra cleanup
    const nextFromCh8 = findNextUpcomingCutoff(
      CHAPTERS_WALKTHROUGH,
      oldChecksOnly,
      lockoutsDonePickups,
      8,
      '100%',
    );
    expect(nextFromCh8).not.toBeNull();
    expect(nextFromCh8?.kind).toBe('lockout');
    expect(nextFromCh8?.chapter).toBe(9);
  });
});
