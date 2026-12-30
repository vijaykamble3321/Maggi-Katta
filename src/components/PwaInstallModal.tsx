import { useEffect, useState } from 'react';
import { Download, X, Smartphone, Share } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function PwaInstallModal() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    // Already running inside installed PWA
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone) return;

    // Respect user dismissal for this session
    if (sessionStorage.getItem('mk_pwa_dismissed') === '1') return;

    const ua = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(ua);
    setIsIos(iosDevice);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowModal(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // On iOS Safari, beforeinstallprompt doesn't fire; show modal after short delay
    let iosTimer: number | undefined;
    if (iosDevice) {
      iosTimer = window.setTimeout(() => setShowModal(true), 1200);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      if (iosTimer) window.clearTimeout(iosTimer);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowModal(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    sessionStorage.setItem('mk_pwa_dismissed', '1');
    setShowModal(false);
  };

  if (!showModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-3xl bg-neutral-900 border border-white/15 p-5 text-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <img
              src="/app-icon.jpg"
              alt="Maggi Katta"
              className="w-11 h-11 rounded-2xl object-cover shrink-0 shadow-md border border-white/15"
            />
            <div>
              <h2 className="text-base font-extrabold leading-tight">
                Install Maggi Katta App
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                Fast ordering &amp; full-screen experience
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close"
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isIos ? (
          <div className="rounded-2xl bg-white/5 border border-white/10 p-3 text-xs text-neutral-200 leading-relaxed mb-4">
            iPhone par install karne ke liye niche <Share className="inline w-3.5 h-3.5 mx-0.5 text-sky-400" /> <strong>Share</strong> button dabayein aur <strong>&quot;Add to Home Screen&quot;</strong> select karein.
          </div>
        ) : (
          <p className="text-xs text-neutral-300 mb-4 leading-relaxed">
            Apne phone par Maggi Katta app install karein aur 1-tap mein steaming bowls order karein!
          </p>
        )}

        <div className="flex items-center gap-2.5">
          {!isIos && deferredPrompt && (
            <button
              type="button"
              onClick={handleInstall}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-white text-xs font-extrabold uppercase tracking-wider transition-all shadow-lg cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Install App
            </button>
          )}
          <button
            type="button"
            onClick={handleDismiss}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-neutral-200 transition-colors cursor-pointer"
          >
            Not Now
          </button>
        </div>
      </div>
    </div>
  );
}
