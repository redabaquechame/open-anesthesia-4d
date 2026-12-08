import { useEffect, useRef, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { RefreshCw, X } from 'lucide-react';

/**
 * « Nouvelle version prête » toast (Sprint 1b).
 *
 * The offline copy (service worker) can keep serving an older build after a deploy. For a teaching
 * tool whose content gets clinical corrections, the user is told as soon as a newer version is
 * downloaded, and one tap installs it and reloads. The app checks every hour, and immediately on
 * network reconnect or tab visibility (throttled), so a ward device does not stay stale.
 */
const CHECK_EVERY_MS = 60 * 60 * 1000;
const MIN_RESUME_GAP_MS = 60 * 1000;
/** « Plus tard » only snoozes: a correction may fix a dose, so the toast comes back until it is installed. */
const SNOOZE_MS = 30 * 60 * 1000;
/**
 * A version found within this window after opening the app is installed at once: nothing has been
 * typed or simulated yet, so nobody keeps reading an old copy just because they did not tap the toast.
 */
const AUTO_APPLY_WINDOW_MS = 15 * 1000;
/** If the page has not reloaded this long after « Actualiser », reload it ourselves. */
const RELOAD_FALLBACK_MS = 4 * 1000;

/**
 * workbox-window reloads only on a `controlling` event flagged `isUpdate`; a version that was already
 * waiting from an earlier visit takes control without that flag, and the old screen stayed. Reload on
 * any controller change once an update was asked for, and as a last resort after a short delay.
 */
let reloading = false;
function reloadOnce() {
  if (reloading) return;
  reloading = true;
  window.location.reload();
}
function applyUpdate(update: (reload?: boolean) => Promise<void>) {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', reloadOnce, { once: true });
  }
  void update(true);
  window.setTimeout(reloadOnce, RELOAD_FALLBACK_MS);
}

export function UpdateToast({ fr }: { fr: boolean }) {
  const [snoozed, setSnoozed] = useState(false);
  const [mountedAt] = useState(() => Date.now());
  const regRef = useRef<ServiceWorkerRegistration | null>(null);
  const lastCheckRef = useRef(0);

  useEffect(() => {
    if (!snoozed) return;
    const t = window.setTimeout(() => setSnoozed(false), SNOOZE_MS);
    return () => window.clearTimeout(t);
  }, [snoozed]);

  useEffect(() => {
    const check = () => {
      const reg = regRef.current;
      if (!reg || !navigator.onLine) return;
      const now = Date.now();
      if (now - lastCheckRef.current < MIN_RESUME_GAP_MS) return;
      lastCheckRef.current = now;
      void reg.update();
    };
    const onVis = () => {
      if (document.visibilityState === 'visible') check();
    };
    const timer = window.setInterval(check, CHECK_EVERY_MS);
    window.addEventListener('online', check);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('online', check);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, reg) {
      if (reg) regRef.current = reg;
    },
  });

  useEffect(() => {
    if (needRefresh && Date.now() - mountedAt < AUTO_APPLY_WINDOW_MS) applyUpdate(updateServiceWorker);
  }, [needRefresh, mountedAt, updateServiceWorker]);

  if (!needRefresh || snoozed) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed z-[100] bottom-[76px] md:bottom-4 inset-x-3 sm:inset-x-auto sm:end-4 flex items-center gap-3 rounded border border-oa-border-strong bg-oa-raised px-3 py-2 shadow-lg text-sm text-slate-100"
    >
      <RefreshCw className="w-4 h-4 shrink-0 text-slate-300" aria-hidden />
      <span className="flex-1">{fr ? 'Nouvelle version prête : elle peut corriger une dose ou un texte' : 'New version ready: it may correct a dose or a text'}</span>
      <button
        type="button"
        onClick={() => applyUpdate(updateServiceWorker)}
        className="h-8 px-3 rounded bg-slate-100 text-oa-canvas font-semibold hover:bg-white cursor-pointer"
      >
        {fr ? 'Actualiser' : 'Reload'}
      </button>
      <button
        type="button"
        onClick={() => setSnoozed(true)}
        aria-label={fr ? 'Plus tard (rappel dans 30 min)' : 'Later (reminder in 30 min)'}
        title={fr ? 'Plus tard (rappel dans 30 min)' : 'Later (reminder in 30 min)'}
        className="h-8 w-8 flex items-center justify-center rounded text-slate-400 hover:text-white cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
