import { useSyncExternalStore } from 'react';
import {
  companionStore,
  DEFAULT_COMPANION_STATE,
  type CompanionState,
} from '../lib/companionStorage';
import type { PlaystyleMode } from '../types/guide';

const getServerSnapshot = () => DEFAULT_COMPANION_STATE;

function setPlaystyle(playstyle: PlaystyleMode) {
  companionStore.update({ playstyle });
}

function toggleFocusMode() {
  companionStore.update((current) => ({ focusMode: !current.focusMode }));
}

function updateCompanionMeta(meta: Pick<CompanionState, 'currentLabel' | 'nextCutoff'>) {
  companionStore.update(meta);
}

export function useCompanionState() {
  const companion = useSyncExternalStore(
    companionStore.subscribe,
    companionStore.getSnapshot,
    getServerSnapshot,
  );
  return {
    companion,
    setPlaystyle,
    toggleFocusMode,
    setPickupChecked: companionStore.setPickup,
    updateCompanionMeta,
  };
}
