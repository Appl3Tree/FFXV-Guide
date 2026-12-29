import { useEffect, useState } from 'react';

type LockStatus = 'requesting' | 'active' | 'unavailable';

export function useWakeLock() {
  const supported = typeof navigator !== 'undefined' && Boolean(navigator.wakeLock);
  const [enabled, setEnabled] = useState(false);
  const [status, setStatus] = useState<LockStatus>('requesting');

  useEffect(() => {
    if (!enabled || !supported) return;

    let sentinel: WakeLockSentinel | undefined;
    let pending = false;
    let cancelled = false;

    function onRelease() {
      sentinel = undefined;
      if (!cancelled) setStatus('unavailable');
    }

    async function acquire() {
      if (cancelled || pending || sentinel || document.visibilityState !== 'visible') return;
      pending = true;
      setStatus('requesting');
      try {
        const lock = await navigator.wakeLock.request('screen');
        if (cancelled || document.visibilityState !== 'visible') {
          if (!lock.released) await lock.release();
          return;
        }
        if (lock.released) {
          setStatus('unavailable');
          return;
        }
        sentinel = lock;
        lock.addEventListener('release', onRelease, { once: true });
        setStatus('active');
      } catch {
        if (!cancelled) setStatus('unavailable');
      } finally {
        pending = false;
      }
    }

    function onVisibilityChange() {
      if (document.visibilityState === 'visible') void acquire();
    }

    void acquire();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (sentinel) {
        sentinel.removeEventListener('release', onRelease);
        if (!sentinel.released) void sentinel.release().catch(() => {});
      }
    };
  }, [enabled, supported]);

  return {
    supported,
    enabled,
    status: !supported ? 'unsupported' : enabled ? status : 'off',
    toggle: () => setEnabled((current) => !current),
  };
}
