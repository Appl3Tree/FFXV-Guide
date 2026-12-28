import type { KeyboardEvent } from 'react';
import type { ActiveView } from '../../types/guide';

export type GearTabId =
  | 'weapons'
  | 'royal-arms'
  | 'accessories'
  | 'datalog'
  | 'shops'
  | 'totomostro';

export interface CrossViewJump {
  view: ActiveView;
  anchorId?: string;
  chapter?: number;
  fromChapter?: number;
  gearTab?: GearTabId;
}

export function handleTabListKeyDown<T extends string>(
  e: KeyboardEvent<HTMLElement>,
  tabs: readonly T[],
  activeTab: T,
  onSelect: (tab: T) => void,
  idPrefix: string,
): void {
  if (e.nativeEvent.isComposing || tabs.length === 0) return;

  const currentIdx = tabs.indexOf(activeTab);
  if (currentIdx === -1) return;

  let nextIdx: number | null = null;
  if (e.key === 'ArrowRight') {
    nextIdx = (currentIdx + 1) % tabs.length;
  } else if (e.key === 'ArrowLeft') {
    nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
  } else if (e.key === 'Home') {
    nextIdx = 0;
  } else if (e.key === 'End') {
    nextIdx = tabs.length - 1;
  }

  if (nextIdx === null) return;
  const nextTab = tabs[nextIdx];
  if (nextTab === undefined) return;

  e.preventDefault();
  onSelect(nextTab);
  const nextEl = document.getElementById(`${idPrefix}-tab-${nextTab}`);
  if (nextEl instanceof HTMLElement) {
    nextEl.focus();
  }
}
