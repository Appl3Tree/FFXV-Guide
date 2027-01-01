const SPOILER_REPLACEMENTS: readonly [RegExp, string][] = [
  [/\bArdyn\s+Lucis\s+Caelum['’]s\b/gi, 'True Final Boss’s'],
  [/\bArdyn\s+Lucis\s+Caelum\b/gi, 'True Final Boss'],
  [/\bSomnus\s+Lucis\s+Caelum['’]s\b/gi, 'Founder Ruler of Yore’s'],
  [/\bSomnus\s+Lucis\s+Caelum\b/gi, 'Founder Ruler of Yore'],
  [/\bSomnus['’]s\b/gi, 'Founder Ruler of Yore’s'],
  [/\bSomnus\b/gi, 'Founder Ruler of Yore'],
  [/(?<!Blade of |Tomb of )\bThe\s+Mystic['’]s\b/gi, 'Third Citadel Ruler’s'],
  [/(?<!Blade of |Tomb of )\bThe\s+Mystic\b/gi, 'Third Citadel Ruler'],
  [/(?<!Mace of |Tomb of )\bThe\s+Fierce['’]s\b/gi, 'First Citadel Ruler’s'],
  [/(?<!Mace of |Tomb of )\bThe\s+Fierce\b/gi, 'First Citadel Ruler'],
  [/(?<!Star of |Tomb of )\bThe\s+Rogue['’]s\b/gi, 'Second Citadel Ruler’s'],
  [/(?<!Star of |Tomb of )\bThe\s+Rogue\b/gi, 'Second Citadel Ruler'],
  [/\bIedolas\s+Aldercapt['’]s\b/gi, 'Imperial Sovereign’s'],
  [/\bIedolas\s+Aldercapt\b/gi, 'Imperial Sovereign'],
  [/\bIedolas['’]s\b/gi, 'Imperial Sovereign’s'],
  [/\bIedolas\b/gi, 'Imperial Sovereign'],
  [/\bWorld\s+of\s+Ruin\b/gi, 'Final Chapter Return'],
  [/\b(?:10|ten)-year\s+(?:time\s*skip|reunion)\b/gi, 'late-game return'],
  [/\bLuna(?:freya)?['’]s\s+death\b/gi, 'Altissia climax'],
  [/\bIgnis(?:['’]s|['’])\s+(?:permanent\s+)?blindness\b/gi, 'Altissia aftermath'],
  [/\bRavus\s+Nox\s+Fleuret['’]s\b/gi, 'Imperial High Commander’s'],
  [/\bRavus\s+Nox\s+Fleuret\b/gi, 'Imperial High Commander'],
  [/\bForas['’]s\b/gi, 'Zegnautus Keep Stalker’s'],
  [/\bForas\b/gi, 'Zegnautus Keep Stalker'],
  [/\bRavus['’]s\b/gi, 'Imperial High Commander’s'],
  [/\bRavus\b/gi, 'Imperial High Commander'],
  [/\bIfrit['’]s\b/gi, 'Citadel Courtyard Boss’s'],
  [/\bIfrit\b/gi, 'Citadel Courtyard Boss'],
  [/(?<!Big Blaze )\bBahamut['’]s\b/gi, 'Draconian Astral’s'],
  [/(?<!Big Blaze )\bBahamut\b/gi, 'Draconian Astral'],
  [/(?<!sniper rifle )\bCerberus['’]s\b(?! sniper| scope)/gi, 'Citadel Gate Boss’s'],
  [/(?<!sniper rifle )\bCerberus\b(?!(?:['’]s)?(?: sniper| scope))/gi, 'Citadel Gate Boss'],
  [/\bArdyn\s+Izunia['’]s\b/gi, 'Imperial Chancellor’s'],
  [/\bArdyn\s+Izunia\b/gi, 'Imperial Chancellor'],
  [/(?<!Episode )\bArdyn['’]s\b/gi, 'Imperial Chancellor’s'],
  [/(?<!Episode )\bArdyn\b/gi, 'Imperial Chancellor'],
];

export function redactSpoilers(text: string, spoilerSafe: boolean): string {
  if (!spoilerSafe) return text;
  let out = text;
  for (const [pattern, replacement] of SPOILER_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function cleanSpoilerText(text: string, spoilerSafe: boolean): string {
  return redactSpoilers(text, spoilerSafe);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollElementIntoView(el: HTMLElement | null): void {
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  if (!el.hasAttribute('tabindex')) {
    el.setAttribute('tabindex', '-1');
  }
  el.focus({ preventScroll: true });
}

export function scrollAndFocusElement(id: string): void {
  if (typeof document === 'undefined' || !id) return;
  scrollElementIntoView(document.getElementById(id));
}

let activeBodyScrollLocks = 0;
let hadExternalScrollLock = false;

export function lockBodyScroll(): () => void {
  if (typeof document === 'undefined') return () => {};
  const body = document.body;
  if (activeBodyScrollLocks === 0) {
    hadExternalScrollLock = body.classList.contains('xv-scroll-lock');
  }
  activeBodyScrollLocks += 1;
  body.classList.add('xv-scroll-lock');

  let released = false;
  return () => {
    if (released) return;
    released = true;
    activeBodyScrollLocks = Math.max(0, activeBodyScrollLocks - 1);
    if (activeBodyScrollLocks === 0) {
      if (!hadExternalScrollLock) {
        body.classList.remove('xv-scroll-lock');
      }
      hadExternalScrollLock = false;
    }
  };
}
