// Automatic PWA Update Manager (foreground checks, online recovery, safe reload banner)

export const APP_VERSION = '1.3.0';

export function setupPwaUpdates({ bannerEl, applyBtn, dismissBtn, checkBtn, versionEl, onToast }) {
  if (versionEl) versionEl.textContent = `v${APP_VERSION}`;

  const supported =
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    /^https?:$/.test(location.protocol);

  if (!supported) {
    if (checkBtn) checkBtn.style.display = 'none';
    return { checkNow: async () => false };
  }

  let registration = null;
  let waitingWorker = null;
  let reloading = false;

  function showUpdateBanner(worker) {
    waitingWorker = worker;
    if (bannerEl) bannerEl.classList.remove('hidden');
  }

  function applyUpdate() {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      // Fallback reload if controllerchange takes too long
      setTimeout(() => {
        if (!reloading) {
          reloading = true;
          location.reload();
        }
      }, 1500);
    } else {
      location.reload();
    }
  }

  if (applyBtn) applyBtn.addEventListener('click', applyUpdate);
  if (dismissBtn && bannerEl) {
    dismissBtn.addEventListener('click', () => bannerEl.classList.add('hidden'));
  }

  // Reload cleanly ONCE when the newly activated Service Worker takes control
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) return;
    reloading = true;
    location.reload();
  });

  function watchInstalling(worker) {
    if (!worker) return;
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) {
        showUpdateBanner(worker);
      }
    });
  }

  async function register() {
    try {
      registration = await navigator.serviceWorker.register('./sw.js', {
        updateViaCache: 'none'
      });

      if (registration.waiting && navigator.serviceWorker.controller) {
        showUpdateBanner(registration.waiting);
      }

      registration.addEventListener('updatefound', () => {
        watchInstalling(registration.installing);
      });

      // Check for updates whenever the installed PWA returns to foreground or regains internet
      const silentCheck = () => {
        if (registration) registration.update().catch(() => {});
      };
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') silentCheck();
      });
      window.addEventListener('online', silentCheck);
      setInterval(silentCheck, 30 * 60 * 1000);
    } catch {
      // ignore SW registration failure in unsupported/private contexts
    }
  }

  async function checkNow() {
    if (!registration) {
      if (onToast) onToast('Sprawdzanie działa w zainstalowanym PWA');
      return false;
    }
    if (onToast) onToast('Sprawdzam aktualizacje...');
    try {
      await registration.update();
      if (registration.waiting) {
        showUpdateBanner(registration.waiting);
        if (onToast) onToast('Znaleziono nową wersję!');
        return true;
      }
      if (registration.installing) {
        watchInstalling(registration.installing);
        if (onToast) onToast('Pobieram nową wersję w tle...');
        return true;
      }
      if (onToast) onToast(`Masz najnowszą wersję (v${APP_VERSION})!`);
      return false;
    } catch {
      if (onToast) onToast('Tryb offline — brak połączenia');
      return false;
    }
  }

  if (checkBtn) {
    checkBtn.addEventListener('click', () => {
      checkNow();
    });
  }

  register();
  return { checkNow };
}
