import type { PlaystyleMode } from '../types/guide';

type CheckedPickups = Readonly<Record<string, true>>;

export interface CompanionState {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string;
  nextCutoff: string;
  checkedPickups: CheckedPickups;
  updatedAt: number;
}

type CompanionPatch = Partial<Omit<CompanionState, 'updatedAt' | 'checkedPickups'>>;

export interface CompanionStorageHost {
  storage: Pick<Storage, 'getItem' | 'setItem'> | null;
  events: Pick<EventTarget, 'addEventListener' | 'removeEventListener'> | null;
}

export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff15';
const PICKUP_KEY_PATTERN = /^pickup-[a-z0-9-]{1,80}$/;
const MAX_COMPANION_TEXT = 240;

export const DEFAULT_COMPANION_STATE: CompanionState = Object.freeze({
  playstyle: '100%',
  focusMode: false,
  currentLabel: '',
  nextCutoff: '',
  checkedPickups: Object.freeze({}),
  updatedAt: 0,
});

// The prefix reserves these IDs for local route checks; none use the cloud check map.
export function isPickupId(id: string): boolean {
  return PICKUP_KEY_PATTERN.test(id);
}

function getBrowserHost(): CompanionStorageHost {
  if (typeof window === 'undefined') return { storage: null, events: null };
  try {
    return { storage: window.localStorage, events: window };
  } catch {
    return { storage: null, events: window };
  }
}

function parseCompanionState(raw: string | null): CompanionState {
  if (!raw) return DEFAULT_COMPANION_STATE;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return DEFAULT_COMPANION_STATE;
    const { playstyle, focusMode, currentLabel, nextCutoff, checkedPickups, updatedAt } = value as Record<string, unknown>;
    const pickups: Record<string, true> = {};
    if (checkedPickups && typeof checkedPickups === 'object' && !Array.isArray(checkedPickups)) {
      for (const [key, checked] of Object.entries(checkedPickups)) {
        if (checked === true && isPickupId(key)) pickups[key] = true;
      }
    }
    return {
      playstyle: playstyle === 'story' || playstyle === 'platinum' ? playstyle : '100%',
      focusMode: focusMode === true,
      currentLabel: typeof currentLabel === 'string' ? currentLabel.slice(0, MAX_COMPANION_TEXT) : '',
      nextCutoff: typeof nextCutoff === 'string' ? nextCutoff.slice(0, MAX_COMPANION_TEXT) : '',
      checkedPickups: pickups,
      updatedAt: typeof updatedAt === 'number' && Number.isFinite(updatedAt) && updatedAt >= 0 ? updatedAt : 0,
    };
  } catch {
    return DEFAULT_COMPANION_STATE;
  }
}

function samePickups(a: CheckedPickups, b: CheckedPickups): boolean {
  if (a === b) return true;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => b[key] === true);
}

export function createCompanionStore(getHost: () => CompanionStorageHost = getBrowserHost) {
  const listeners = new Set<() => void>();
  let snapshot = DEFAULT_COMPANION_STATE;
  let persistedRaw: string | null | undefined;
  let initialized = false;

  function adopt(next: CompanionState) {
    if (snapshot.checkedPickups !== next.checkedPickups && samePickups(snapshot.checkedPickups, next.checkedPickups)) {
      next = { ...next, checkedPickups: snapshot.checkedPickups };
    }
    if (snapshot.playstyle === next.playstyle && snapshot.focusMode === next.focusMode &&
        snapshot.currentLabel === next.currentLabel && snapshot.nextCutoff === next.nextCutoff &&
        snapshot.checkedPickups === next.checkedPickups && snapshot.updatedAt === next.updatedAt) return;
    snapshot = next;
    for (const listener of listeners) listener();
  }

  function refresh(storage: CompanionStorageHost['storage']) {
    if (!storage) return;
    try {
      const raw = storage.getItem(COMPANION_STORAGE_KEY);
      if (raw === persistedRaw) return;
      persistedRaw = raw;
      adopt(parseCompanionState(raw));
    } catch {
      // Use the in-memory state when storage is disabled.
    }
  }

  function onStorage(event: Event) {
    const { key, storageArea } = event as StorageEvent;
    if (key !== COMPANION_STORAGE_KEY && key !== null) return;
    const { storage } = getHost();
    if (storageArea && storageArea !== storage) return;
    // Read the current value rather than adopting an event queued before a newer write.
    refresh(storage);
  }

  function persist(next: CompanionState, storage: CompanionStorageHost['storage']) {
    const raw = JSON.stringify(next);
    try {
      if (storage) {
        storage.setItem(COMPANION_STORAGE_KEY, raw);
        persistedRaw = raw;
      }
    } catch {
      // Keep the current choice for this tab, even if it cannot be saved to disk.
    }
    adopt(next);
  }

  return {
    getSnapshot(): CompanionState {
      if (!initialized) {
        initialized = true;
        refresh(getHost().storage);
      }
      return snapshot;
    },
    subscribe(listener: () => void) {
      const { storage, events } = getHost();
      listeners.add(listener);
      if (listeners.size === 1) {
        events?.addEventListener('storage', onStorage);
        refresh(storage);
      }
      return () => {
        listeners.delete(listener);
        if (!listeners.size) events?.removeEventListener('storage', onStorage);
      };
    },
    update(update: CompanionPatch | ((current: CompanionState) => CompanionPatch)) {
      const { storage } = getHost();
      refresh(storage);
      const patch = typeof update === 'function' ? update(snapshot) : update;
      const next = { ...snapshot, ...patch };
      next.currentLabel = next.currentLabel.slice(0, MAX_COMPANION_TEXT);
      next.nextCutoff = next.nextCutoff.slice(0, MAX_COMPANION_TEXT);
      if (next.playstyle === snapshot.playstyle && next.focusMode === snapshot.focusMode &&
          next.currentLabel === snapshot.currentLabel && next.nextCutoff === snapshot.nextCutoff) return;
      next.updatedAt = Date.now();
      persist(next, storage);
    },
    resetRouteChecks() {
      const { storage } = getHost();
      refresh(storage);
      persist({
        ...snapshot,
        currentLabel: '',
        nextCutoff: '',
        checkedPickups: DEFAULT_COMPANION_STATE.checkedPickups,
        updatedAt: Date.now(),
      }, storage);
    },
    setPickup(id: string, checked?: boolean) {
      if (!isPickupId(id)) return;
      const { storage } = getHost();
      refresh(storage);
      const wasChecked = snapshot.checkedPickups[id] === true;
      const nextChecked = checked ?? !wasChecked;
      if (wasChecked === nextChecked) return;
      const checkedPickups = { ...snapshot.checkedPickups };
      if (nextChecked) checkedPickups[id] = true;
      else delete checkedPickups[id];
      persist({ ...snapshot, checkedPickups, updatedAt: Date.now() }, storage);
    },
  };
}

export const companionStore = createCompanionStore();
