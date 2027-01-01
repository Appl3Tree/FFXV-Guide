import { describe, expect, it } from 'vitest';
import { getFirebaseServices } from '../src/lib/firebase';
import { firebaseAuthOrigin } from '../src/lib/firebaseAuthDomain';
import {
  firebaseEnabled,
  GUIDE_SLUG as FIREBASE_GUIDE_SLUG,
} from '../src/lib/firebaseConfig';
import { cleanSpoilerText, redactSpoilers } from '../src/lib/spoiler';
import {
  AUTH_HINT_KEY,
  buildSyncConflict,
  createDefaultState,
  EXPORT_FORMAT_ID,
  getLocalStorageKey,
  GUIDE_SLUG,
  hashPersistedState,
  hasMeaningfulProgress,
  isSafeStorageKey,
  isSameProgress,
  isValidNoteKey,
  LOCAL_STORAGE_KEY,
  MAX_CHECKED_KEYS,
  MAX_IMPORT_BYTES,
  MAX_NOTE_KEYS,
  MAX_NOTE_LENGTH,
  MAX_REVIEWED_CUTOFFS,
  mergeStates,
  parseAndValidateBackupJson,
  parsePersistedState,
  parseRouteBookmark,
  sanitizePreferences,
  SCHEMA_VERSION,
  serializeBackupJson,
  THEME_MIRROR_KEY,
  toCloudPreferences,
  VALID_CUTOFF_IDS,
  VALID_NOTE_KEYS,
} from '../src/lib/storage';

const JARGON_PATTERN = /firebase|firestore|localstorage|\bjson\b|\buid\b|verified|vault|local mode/i;

describe('FFXV storage, sync conflict merge, backup validation, and spoiler redaction', () => {
  it('uses ff15 storage keys and defaults to Spoiler-Safe Mode ON, dark theme, Steam, and Chapter 1', () => {
    expect(GUIDE_SLUG).toBe('ff15');
    expect(SCHEMA_VERSION).toBe(2);
    expect(MAX_CHECKED_KEYS).toBe(320);
    expect(VALID_NOTE_KEYS.length).toBe(20);
    expect(MAX_NOTE_KEYS).toBe(20);
    expect(LOCAL_STORAGE_KEY).toBe('ff15Guide.state.v2');
    expect(THEME_MIRROR_KEY).toBe('ff15Guide.theme');
    expect(AUTH_HINT_KEY).toBe('ff15Guide.authHint');
    expect(EXPORT_FORMAT_ID).toBe('ff-perfect-guide-backup-v2');
    expect(getLocalStorageKey(null)).toBe('ff15Guide.state.v2:guest');
    expect(getLocalStorageKey('abc')).toBe('ff15Guide.state.v2:uid:abc');

    const s = createDefaultState();
    expect(s.schemaVersion).toBe(2);
    expect(s.guideSlug).toBe('ff15');
    expect(s.preferences).toEqual({
      spoilerSafe: true,
      theme: 'dark',
      platform: 'steam',
      reviewedCutoffs: [],
      activeChapter: 1,
      routeBookmark: '',
      hideCompleted: false,
      activeScopes: ['base', 'missable', 'postgame', 'dlc', 'ng-plus', 'platform-specific'],
    });
  });

  it('sanitizes activeChapter (1..15, default 1), routeBookmark regex, and cloud preferences round-trip', () => {
    expect(sanitizePreferences({ activeChapter: 1 }).activeChapter).toBe(1);
    expect(sanitizePreferences({ activeChapter: 9 }).activeChapter).toBe(9);
    expect(sanitizePreferences({ activeChapter: 15 }).activeChapter).toBe(15);
    for (const invalidChapter of [0, -1, 16, 1.5, Number.NaN, '3', null]) {
      expect(sanitizePreferences({ activeChapter: invalidChapter }).activeChapter).toBe(1);
    }

    for (const valid of [
      'ch-1:hammerhead-start',
      'ch-9:altissia-summit-cutoff',
      'ch-10:cartanica-corridor',
      'ch-15:menace-costlemark-60f',
      `ch-15:${'a'.repeat(80)}`,
    ]) {
      const parsed = parsePersistedState({ preferences: { routeBookmark: valid } });
      expect(parsed.preferences.routeBookmark).toBe(valid);
      expect(parseRouteBookmark(valid)).not.toBeNull();
    }

    expect(parseRouteBookmark('ch-1:hammerhead-start')).toEqual({
      chapter: 1,
      stepId: 'hammerhead-start',
    });
    expect(parseRouteBookmark('ch-15:menace-steyliff')).toEqual({
      chapter: 15,
      stepId: 'menace-steyliff',
    });

    for (const invalid of [
      '',
      'ch-0:prologue',
      'ch-16:invalid-chapter',
      'ch--1:neg',
      'ch-01:leading-zero',
      'ch-1:../traversal',
      'ch-1:UPPERCASE',
      `ch-1:${'a'.repeat(81)}`,
      'day-1:wrong-prefix',
    ]) {
      expect(parsePersistedState({ preferences: { routeBookmark: invalid } }).preferences.routeBookmark).toBe('');
      expect(parseRouteBookmark(invalid)).toBeNull();
    }

    // Empty routeBookmark is omitted from Firestore payload so rules regex never rejects ''
    const defaultState = createDefaultState();
    const cloudEmpty = toCloudPreferences(defaultState.preferences);
    expect(cloudEmpty).not.toHaveProperty('routeBookmark');
    expect(hashPersistedState(parsePersistedState({ preferences: cloudEmpty }))).toBe(
      hashPersistedState(defaultState),
    );

    const bookmarkedState = parsePersistedState({
      preferences: { routeBookmark: 'ch-9:altissia-summit' },
    });
    const cloudBookmarked = toCloudPreferences(bookmarkedState.preferences);
    expect(cloudBookmarked.routeBookmark).toBe('ch-9:altissia-summit');
    expect(hashPersistedState(parsePersistedState({ preferences: cloudBookmarked }))).toBe(
      hashPersistedState(bookmarkedState),
    );
  });

  it('hashes deterministically and merges sync conflicts without dropping notes or cutoffs', () => {
    const local = parsePersistedState({
      checked: { 'arm-01-wise': true, 'hunt-01-howling': true },
      notes: { 'ch-2-notes': 'Farmed Magitek Bannerman Lv. 6 before blockade' },
      preferences: { reviewedCutoffs: ['cutoff-ch2-bannerman'] },
    });
    const cloud = parsePersistedState({
      checked: { 'arm-01-wise': true, 'menace-07-steyliff': true },
      notes: {
        'ch-2-notes': 'Collected Sword of the Wise',
        'ch-15-notes': 'Bring Healcast for Costlemark 60F',
      },
      preferences: { reviewedCutoffs: ['cutoff-ch9-summit'] },
    });
    expect(isSameProgress(local, cloud)).toBe(false);
    expect(hashPersistedState(local)).not.toBe(hashPersistedState(cloud));

    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.addedLocalIds).toEqual(['hunt-01-howling']);
    expect(conflict.addedCloudIds).toEqual(['menace-07-steyliff']);
    expect(conflict.differingNoteKeys).toEqual(['ch-15-notes', 'ch-2-notes']);
    expect(conflict.differingCutoffIds).toEqual(['cutoff-ch2-bannerman', 'cutoff-ch9-summit']);

    const merged = mergeStates(local, cloud);
    expect(merged.schemaVersion).toBe(2);
    expect(merged.guideSlug).toBe('ff15');
    expect(Object.keys(merged.checked).sort()).toEqual([
      'arm-01-wise',
      'hunt-01-howling',
      'menace-07-steyliff',
    ]);
    expect(merged.notes['ch-2-notes']).toContain('Bannerman');
    expect(merged.notes['ch-2-notes']).toContain('[Cloud]: Collected Sword of the Wise');
    expect(merged.notes['ch-15-notes']).toBe('Bring Healcast for Costlemark 60F');
    expect(merged.preferences.reviewedCutoffs).toEqual([
      'cutoff-ch2-bannerman',
      'cutoff-ch9-summit',
    ]);
  });

  it('drops unknown note keys safely while keeping all 20 allowlisted scratchpad keys', () => {
    expect(isValidNoteKey('ch-1-notes')).toBe(true);
    expect(isValidNoteKey('ch-15-notes')).toBe(true);
    expect(isValidNoteKey('gear-notes')).toBe(true);
    expect(isValidNoteKey('arms-menace-notes')).toBe(true);
    expect(isValidNoteKey('hunts-quests-notes')).toBe(true);
    expect(isValidNoteKey('recipes-fishing-notes')).toBe(true);
    expect(isValidNoteKey('dlc-trophies-notes')).toBe(true);
    for (const invalidKey of ['global', 'ch-0-notes', 'ch-16-notes', 'ch-1', 'unknown-notes']) {
      expect(isValidNoteKey(invalidKey)).toBe(false);
    }

    const parsed = parsePersistedState({
      notes: {
        'ch-1-notes': 'Keep this note',
        'gear-notes': 'Farm Bandersnatch for Monster Claw',
        'unknown-scratchpad': 'Should be dropped',
        'ch-16-notes': 'Out of range chapter note',
        global: 'Legacy key dropped',
      },
    });
    expect(parsed.notes).toEqual({
      'ch-1-notes': 'Keep this note',
      'gear-notes': 'Farm Bandersnatch for Monster Claw',
    });

    const imported = parseAndValidateBackupJson(
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['arm-01'],
        notes: {
          'ch-1-notes': 'Valid note',
          'legacy-unknown-key': 'Dropped safely on import',
        },
      }),
      GUIDE_SLUG,
    );
    expect(imported.notes).toEqual({ 'ch-1-notes': 'Valid note' });
  });

  it('preserves both long conflicting notes proportionally and avoids splitting surrogate pairs', () => {
    const merged = mergeStates(
      parsePersistedState({ notes: { 'ch-1-notes': 'A'.repeat(MAX_NOTE_LENGTH) } }),
      parsePersistedState({ notes: { 'ch-1-notes': 'B'.repeat(MAX_NOTE_LENGTH) } }),
    );
    expect(merged.notes['ch-1-notes']!.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    expect(merged.notes['ch-1-notes']).toContain('AAA');
    expect(merged.notes['ch-1-notes']).toContain('[Cloud]: BBB');

    const emojiMerged = mergeStates(
      parsePersistedState({ notes: { 'ch-3-notes': '⚔️'.repeat(1500) } }),
      parsePersistedState({ notes: { 'ch-3-notes': '🛡️'.repeat(1500) } }),
    );
    const val = emojiMerged.notes['ch-3-notes']!;
    expect(val.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    for (let i = 0; i < val.length; i += 1) {
      const code = val.charCodeAt(i);
      if (code >= 0xd800 && code <= 0xdbff) {
        const next = val.charCodeAt(i + 1);
        expect(next >= 0xdc00 && next <= 0xdfff).toBe(true);
      }
    }
  });

  it('round-trips valid backups and refuses oversize imports, wrong slug, bad counts, and never leaks untrusted keys or jargon', () => {
    const state = parsePersistedState({
      checked: { 'arm-01-wise': true, 'menace-08-costlemark': true },
      notes: { 'gear-notes': 'Do not use Chapter Select until all side quests are done' },
      preferences: {
        spoilerSafe: false,
        theme: 'light',
        platform: 'ps4',
        reviewedCutoffs: ['cutoff-ch2-bannerman', 'cutoff-ch15-chapter-select'],
        activeChapter: 15,
        routeBookmark: 'ch-15:menace-costlemark',
      },
    });
    const payload = serializeBackupJson(state, GUIDE_SLUG);
    expect(parseAndValidateBackupJson(payload, GUIDE_SLUG)).toEqual(state);

    const errorPayloads: readonly [string, string][] = [
      ['', 'empty'],
      ['x'.repeat(MAX_IMPORT_BYTES + 1), 'char fast-path oversize'],
      ['界'.repeat(400_000), 'utf-8 byte oversize'],
      ['{not-valid', 'malformed'],
      ['[]', 'non-object root'],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'secret-other-guide-999',
          schemaVersion: 2,
          checked: [],
        }),
        'wrong slug',
      ],
      [
        JSON.stringify({
          format: 'unknown-format-xyz',
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: [],
        }),
        'wrong format',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 99,
          checked: [],
        }),
        'wrong schema version',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: Array.from({ length: MAX_CHECKED_KEYS + 1 }, (_, i) => `item-${i}`),
        }),
        'too many checked items',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: [],
          notes: Object.fromEntries(
            Array.from({ length: MAX_NOTE_KEYS + 1 }, (_, i) => [`note-${i}`, 'hi']),
          ),
        }),
        'too many notes',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: [],
          notes: { 'secret-note-key-xyz': 'a'.repeat(MAX_NOTE_LENGTH + 1) },
        }),
        'oversize note',
      ],
    ];

    for (const [badInput, label] of errorPayloads) {
      let caught: Error | null = null;
      try {
        parseAndValidateBackupJson(badInput, GUIDE_SLUG);
      } catch (err) {
        caught = err as Error;
      }
      expect(caught, `expected error for ${label}`).toBeInstanceOf(Error);
      expect(caught!.message).not.toMatch(JARGON_PATTERN);
      expect(caught!.message).not.toContain('secret-note-key-xyz');
      expect(caught!.message).not.toContain('secret-other-guide-999');
      expect(caught!.message).not.toContain('unknown-format-xyz');
    }
  });

  it('rejects prototype keys, BiDi/control chars, and polluted objects on backup import without echoing keys', () => {
    expect(isSafeStorageKey('Constructor')).toBe(false);
    expect(isSafeStorageKey('PROTOTYPE')).toBe(false);
    expect(isSafeStorageKey('__PROTO__')).toBe(false);
    expect(isSafeStorageKey('__proto__')).toBe(false);
    expect(isSafeStorageKey('toString')).toBe(false);
    expect(isSafeStorageKey('TOSTRING')).toBe(false);
    expect(isSafeStorageKey('hasOwnProperty')).toBe(false);
    expect(isSafeStorageKey('__custom__')).toBe(false);
    expect(isSafeStorageKey('arm-01-wise')).toBe(true);
    expect(isSafeStorageKey('ch_15_note')).toBe(true);

    for (const unsafeKey of [
      'arm-\u202E01',
      'note\u2066bad',
      'ch-1\u200E',
      'arm-01\x00',
      'arm-01\nline2',
      'arm-01\tbad',
      'arm 01',
      '../traversal',
      'arm.01',
      '-leading-dash',
      '_leading_underscore',
      'a'.repeat(161),
    ]) {
      expect(isSafeStorageKey(unsafeKey)).toBe(false);
    }

    const pollutedPayloads = [
      `{"__proto__":{"polluted":1},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff15","schemaVersion":2,"checked":[]}`,
      `{"Constructor":{},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff15","schemaVersion":2,"checked":[]}`,
      `{"__PROTO__":{},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff15","schemaVersion":2,"checked":[]}`,
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['arm-\u202E01'],
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['Constructor'],
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['toString'],
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [],
        notes: { PROTOTYPE: 'bad' },
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [],
        notes: { 'ch-1\x07': 'control-char key' },
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [],
        preferences: ['not', 'a', 'record'],
      }),
      `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff15","schemaVersion":2,"checked":[],"preferences":{"__proto__":{"polluted":true}}}`,
      `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff15","schemaVersion":2,"checked":[],"preferences":{"Constructor":{}}}`,
      `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff15","schemaVersion":2,"checked":[],"preferences":{"__PROTO__":{}}}`,
    ];

    for (const raw of pollutedPayloads) {
      let caught: Error | null = null;
      try {
        parseAndValidateBackupJson(raw, GUIDE_SLUG);
      } catch (err) {
        caught = err as Error;
      }
      expect(caught).toBeInstanceOf(Error);
      expect(caught!.message).not.toMatch(/__proto__|constructor|prototype/i);
      expect(caught!.message).not.toMatch(JARGON_PATTERN);
    }
  });

  it('enforces the 8 allowed reviewedCutoffs, platform allowlist, and 3-way merge of checked, notes, cutoffs, platform, and bookmark', () => {
    expect(VALID_CUTOFF_IDS.length).toBe(MAX_REVIEWED_CUTOFFS);
    const allCutoffs = sanitizePreferences({
      reviewedCutoffs: [...VALID_CUTOFF_IDS, 'cutoff-ch2-bannerman', 'unknown-cutoff'],
    });
    expect(allCutoffs.reviewedCutoffs).toEqual([...VALID_CUTOFF_IDS]);

    const reviewedOnly = parsePersistedState({
      preferences: {
        platform: 'win-store',
        reviewedCutoffs: [
          'cutoff-ch9-summit',
          'cutoff-ch2-bannerman',
          'cutoff-ch2-bannerman',
        ],
      },
    });
    expect(reviewedOnly.preferences.platform).toBe('win-store');
    expect(reviewedOnly.preferences.reviewedCutoffs).toEqual([
      'cutoff-ch9-summit',
      'cutoff-ch2-bannerman',
    ]);
    expect(hasMeaningfulProgress(reviewedOnly)).toBe(true);
    expect(hasMeaningfulProgress(createDefaultState())).toBe(false);

    const sanitized = parsePersistedState({
      preferences: {
        platform: 'switch',
        reviewedCutoffs: ['__proto__', 'Constructor', 'toString', 'not-a-real-cutoff'],
      },
    });
    expect(sanitized.preferences.platform).toBe('steam');
    expect(sanitized.preferences.reviewedCutoffs).toEqual([]);

    const base = parsePersistedState({
      checked: { 'arm-01-wise': true, 'arm-02-conqueror': true },
      notes: { 'ch-1-notes': 'Base note', 'ch-2-notes': 'Keep or delete' },
      preferences: {
        platform: 'steam',
        routeBookmark: 'ch-2:bannerman-check',
        reviewedCutoffs: [
          'cutoff-ch2-bannerman',
          'cutoff-ch3-pilgrimage',
          'cutoff-ch8-cor-noodles',
        ],
      },
    });
    const deviceA = parsePersistedState({
      checked: { 'arm-01-wise': true, 'arm-03-swords': true },
      notes: { 'ch-1-notes': 'Base note' },
      preferences: {
        platform: 'steam',
        routeBookmark: 'ch-2:bannerman-check',
        reviewedCutoffs: [
          'cutoff-ch2-bannerman',
          'cutoff-ch8-cor-noodles',
          'cutoff-ch9-summit',
        ],
      },
    });
    const deviceB = parsePersistedState({
      checked: { 'arm-01-wise': true, 'arm-02-conqueror': true, 'arm-04-wanderer': true },
      notes: { 'ch-1-notes': 'Updated on B', 'ch-2-notes': 'Keep or delete' },
      preferences: {
        platform: 'ps4',
        routeBookmark: 'ch-9:summit-negotiation',
        reviewedCutoffs: [
          'cutoff-ch2-bannerman',
          'cutoff-ch3-pilgrimage',
          'cutoff-ch14-insomnia',
        ],
      },
    });

    const merged3Way = mergeStates(deviceA, deviceB, base);
    expect(Object.keys(merged3Way.checked).sort()).toEqual([
      'arm-01-wise',
      'arm-03-swords',
      'arm-04-wanderer',
    ]);
    expect(merged3Way.notes).toEqual({ 'ch-1-notes': 'Updated on B' });
    expect(merged3Way.preferences.platform).toBe('ps4');
    expect(merged3Way.preferences.routeBookmark).toBe('ch-9:summit-negotiation');
    expect(merged3Way.preferences.reviewedCutoffs).toEqual([
      'cutoff-ch14-insomnia',
      'cutoff-ch2-bannerman',
      'cutoff-ch9-summit',
    ]);
  });

  it('validates Firebase auth hostnames in firebaseAuthOrigin', () => {
    expect(firebaseAuthOrigin('ff-guides.firebaseapp.com')).toBe(
      'https://ff-guides.firebaseapp.com',
    );
    expect(firebaseAuthOrigin('  Auth.Example.XN--P1AI  ')).toBe(
      'https://auth.example.xn--p1ai',
    );
    for (const bad of [
      '',
      'localhost',
      'https://ff-guides.firebaseapp.com',
      'ff-guides.firebaseapp.com/path',
      'ff-guides.firebaseapp.com:443',
      '-bad.firebaseapp.com',
      `${'a'.repeat(250)}.com`,
    ]) {
      expect(firebaseAuthOrigin(bad)).toBeNull();
    }
  });

  it('redacts FFXV late-game spoilers accurately while preserving weapon, tomb, lure, and DLC names', () => {
    const sample =
      "Ardyn Lucis Caelum, Ardyn Izunia, Ardyn's scheme, and Ardyn wait after the 10-year time skip and 10-year reunion in the World of Ruin. Somnus Lucis Caelum (Somnus) fights as The Mystic alongside The Fierce and The Rogue while Iedolas Aldercapt (Iedolas), Foras, Foras's ambush, Ravus Nox Fleuret, Ravus's sword, Letter from Ravus, Cerberus, Ifrit, and Bahamut guard the endgame. Altissia features Lunafreya's death, Luna's death, Ignis's permanent blindness, and Ignis's blindness. Safe names: Blade of the Mystic, Tomb of the Mystic, Mace of the Fierce, Tomb of the Fierce, Star of the Rogue, Tomb of the Rogue, Big Blaze Bahamut, Episode Ardyn, Episode Ardyn's hats, sniper rifle Cerberus, Cerberus scope, Cerberus's scope.";

    const redacted = redactSpoilers(sample, true);
    expect(cleanSpoilerText(sample, true)).toBe(redacted);

    // Spoilers cleanly redacted
    expect(redacted).toContain('True Final Boss');
    expect(redacted).toContain('Imperial Chancellor’s scheme');
    expect(redacted).toContain('Imperial Chancellor wait');
    expect(redacted).toContain('late-game return and late-game return');
    expect(redacted).toContain('Final Chapter Return');
    expect(redacted).toContain('Founder Ruler of Yore (Founder Ruler of Yore)');
    expect(redacted).toContain('Third Citadel Ruler');
    expect(redacted).toContain('First Citadel Ruler');
    expect(redacted).toContain('Second Citadel Ruler');
    expect(redacted).toContain('Imperial Sovereign (Imperial Sovereign)');
    expect(redacted).toContain('Zegnautus Keep Stalker, Zegnautus Keep Stalker’s ambush');
    expect(redacted).toContain('Imperial High Commander, Imperial High Commander’s sword, Letter from Imperial High Commander');
    expect(redacted).toContain('Citadel Gate Boss');
    expect(redacted).toContain('Citadel Courtyard Boss');
    expect(redacted).toContain('Draconian Astral');
    expect(redacted).toContain('Altissia climax, Altissia climax');
    expect(redacted).toContain('Altissia aftermath, and Altissia aftermath');

    // Gameplay / DLC / weapon / tomb / lure names preserved intact
    expect(redacted).toContain('Blade of the Mystic');
    expect(redacted).toContain('Tomb of the Mystic');
    expect(redacted).toContain('Mace of the Fierce');
    expect(redacted).toContain('Tomb of the Fierce');
    expect(redacted).toContain('Star of the Rogue');
    expect(redacted).toContain('Tomb of the Rogue');
    expect(redacted).toContain('Big Blaze Bahamut');
    expect(redacted).toContain('Episode Ardyn');
    expect(redacted).toContain("Episode Ardyn's hats");
    expect(redacted).toContain('sniper rifle Cerberus');
    expect(redacted).toContain('Cerberus scope');
    expect(redacted).toContain("Cerberus's scope");

    // No leaked unguarded spoiler terms remain
    expect(redacted).not.toMatch(
      /\b(?:Ardyn\s+Lucis\s+Caelum|Ardyn\s+Izunia|Somnus|Iedolas|Foras|World\s+of\s+Ruin|10-year\s+time\s+skip|10-year\s+reunion|Ravus|Ifrit|Luna(?:freya)?'s\s+death|Ignis's\s+(?:permanent\s+)?blindness)\b/i,
    );
    expect(redacted).not.toMatch(/(?<!sniper rifle )\bCerberus\b(?!(?:['’]s)?(?: sniper| scope))/i);
    expect(redacted).not.toMatch(/(?<!Blade of |Tomb of )\bThe\s+Mystic\b/i);
    expect(redacted).not.toMatch(/(?<!Mace of |Tomb of )\bThe\s+Fierce\b/i);
    expect(redacted).not.toMatch(/(?<!Star of |Tomb of )\bThe\s+Rogue\b/i);
    expect(redacted).not.toMatch(/(?<!Big Blaze )\bBahamut\b/i);
    expect(redacted).not.toMatch(/(?<!Episode )\bArdyn\b/i);

    // Spoiler-safe OFF returns verbatim text
    expect(redactSpoilers(sample, false)).toBe(sample);
    expect(cleanSpoilerText(sample, false)).toBe(sample);
  });

  it('defaults Firebase cloud sync to disabled without env config and locks slug to ff15', async () => {
    expect(FIREBASE_GUIDE_SLUG).toBe('ff15');
    expect(firebaseEnabled).toBe(false);
    await expect(getFirebaseServices()).resolves.toBeNull();
  });
});
