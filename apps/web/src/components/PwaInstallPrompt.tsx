"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";

type DeferredInstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "wassago-pwa-prompt-dismissed-at";
const DISMISS_FOR_MS = 14 * 24 * 60 * 60 * 1000;

function canShowAgain() {
  const dismissedAt = Number(window.localStorage.getItem(DISMISS_KEY) ?? 0);
  return !dismissedAt || Date.now() - dismissedAt > DISMISS_FOR_MS;
}

function isIosDevice() {
  return /iPad|iPhone|iPod/.test(window.navigator.userAgent);
}

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches
    || (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
}

export function PwaInstallPrompt() {
  const { user } = useAuth();
  const [deferredPrompt, setDeferredPrompt] = useState<DeferredInstallPrompt | null>(null);
  const [showIosHelp, setShowIosHelp] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Installation remains optional; a registration failure must not affect browsing.
      });
    }

    if (isStandalone()) {
      document.documentElement.classList.add("pwa-standalone");
      return;
    }
    if (!canShowAgain()) return;

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as DeferredInstallPrompt);
      setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);

    // iOS does not expose beforeinstallprompt. Its install action is in the share sheet.
    if (isIosDevice()) setVisible(true);

    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
  }, []);

  function dismiss() {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
    setShowIosHelp(false);
  }

  async function install() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") dismiss();
      else setDeferredPrompt(null);
      return;
    }
    setShowIosHelp(true);
  }

  if (!visible) return null;

  return (
    <aside
      className={`fixed inset-x-4 z-50 mx-auto w-auto max-w-md rounded-2xl border-2 border-ink-900 bg-brand-500 p-4 text-ink-900 shadow-[0_12px_32px_rgba(10,11,15,0.28)] lg:hidden ${user ? "bottom-24" : "bottom-4"}`}
      aria-label="Installer Wassago"
    >
      <button onClick={dismiss} className="absolute right-2 top-2 rounded-full p-1 text-ink-700 hover:bg-brand-300" aria-label="Fermer">✕</button>
      <div className="flex gap-3 pr-5">
        <img src="/brand/wassago-mark.png" alt="" className="h-12 w-12 rounded-xl bg-white object-contain p-1 shadow-sm" />
        <div>
          <p className="font-bold leading-tight">Installe Wassago</p>
          <p className="mt-1 text-sm leading-snug text-ink-800">Accède au catalogue et à tes commandes comme avec une application.</p>
        </div>
      </div>
      {showIosHelp ? (
        <div className="mt-3 rounded-xl bg-white/80 px-3 py-2 text-sm leading-snug">
          Dans le menu <strong>Partager</strong>, choisis <strong>« Sur l’écran d’accueil »</strong>.
        </div>
      ) : (
        <button onClick={install} className="mt-3 w-full rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-bold text-brand-500 transition hover:bg-ink-800">
          Installer l’application
        </button>
      )}
    </aside>
  );
}
