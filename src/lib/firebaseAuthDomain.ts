const HOSTNAME_PATTERN =
  /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export function firebaseAuthOrigin(rawDomain: string): string | null {
  const trimmed = rawDomain.trim();
  if (!trimmed || trimmed.length > 253) return null;
  if (!HOSTNAME_PATTERN.test(trimmed)) return null;
  return `https://${trimmed.toLowerCase()}`;
}
