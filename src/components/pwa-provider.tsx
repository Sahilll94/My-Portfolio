"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Download, WifiOff, CheckCircle2, RefreshCw } from "lucide-react";

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

type PwaState = {
  supported: boolean;
  installed: boolean;
  offline: boolean;
  ready: boolean;
  installPrompt: InstallEvent | null;
  update: ServiceWorker | null;
  install: () => Promise<void>;
  applyUpdate: () => void;
};

const PwaContext = createContext<PwaState | null>(null);

export function PwaProvider({ children }: { children: ReactNode }) {
  const [supported, setSupported] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [offline, setOffline] = useState(false);
  const [ready, setReady] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<InstallEvent | null>(null);
  const [update, setUpdate] = useState<ServiceWorker | null>(null);
  const reloadOnUpdate = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(display-mode: standalone)");
    const refreshInstalled = () => setInstalled(media.matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    const refreshOnline = () => setOffline(!navigator.onLine);
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallEvent);
    };
    const onInstalled = () => { setInstalled(true); setInstallPrompt(null); };
    media.addEventListener("change", refreshInstalled);
    window.addEventListener("online", refreshOnline);
    window.addEventListener("offline", refreshOnline);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    let active = true;
    const canUseWorker = process.env.NODE_ENV === "production" &&
      "serviceWorker" in navigator && window.isSecureContext;
    queueMicrotask(() => {
      if (!active) return;
      refreshInstalled();
      refreshOnline();
      setSupported(canUseWorker);
    });
    let registration: ServiceWorkerRegistration | undefined;
    let observedWorker: ServiceWorker | null = null;
    let onUpdateFound: (() => void) | undefined;

    const checkCache = () => {
      const worker = navigator.serviceWorker.controller;
      if (!worker) return;
      const channel = new MessageChannel();
      const timer = window.setTimeout(() => channel.port1.close(), 3000);
      channel.port1.onmessage = (event) => {
        window.clearTimeout(timer);
        channel.port1.close();
        if (active) setReady(Boolean(event.data?.ready));
      };
      worker.postMessage({ type: "PWA_STATUS" }, [channel.port2]);
    };

    const onController = () => {
      if (reloadOnUpdate.current) {
        window.location.reload();
      } else {
        setUpdate(null);
        checkCache();
      }
    };

    const checkWaiting = () => {
      if (active && registration?.waiting && navigator.serviceWorker.controller) {
        setUpdate(registration.waiting);
      }
    };
    const onWorkerState = () => checkWaiting();

    if (canUseWorker) {
      navigator.serviceWorker.addEventListener("controllerchange", onController);
      void navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" })
        .then((reg) => {
          if (!active) return;
          registration = reg;
          onUpdateFound = () => {
            observedWorker?.removeEventListener("statechange", onWorkerState);
            observedWorker = reg.installing;
            observedWorker?.addEventListener("statechange", onWorkerState);
            checkWaiting();
          };
          reg.addEventListener("updatefound", onUpdateFound);
          onUpdateFound();
          checkWaiting();
          checkCache();
          return navigator.serviceWorker.ready.then(() => { if (active) checkCache(); });
        })
        .catch(() => { if (active) setSupported(false); });
    }

    return () => {
      active = false;
      media.removeEventListener("change", refreshInstalled);
      window.removeEventListener("online", refreshOnline);
      window.removeEventListener("offline", refreshOnline);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      navigator.serviceWorker?.removeEventListener("controllerchange", onController);
      if (onUpdateFound) registration?.removeEventListener("updatefound", onUpdateFound);
      observedWorker?.removeEventListener("statechange", onWorkerState);
    };
  }, []);

  async function install() {
    if (!installPrompt) return;
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
    } catch {
      // Browsers may invalidate a previously captured one-time prompt.
    } finally {
      setInstallPrompt(null);
    }
  }

  function applyUpdate() {
    if (!update) return;
    reloadOnUpdate.current = true;
    update.postMessage({ type: "SKIP_WAITING" });
  }

  return (
    <PwaContext.Provider value={{ supported, installed, offline, ready, installPrompt, update, install, applyUpdate }}>
      {children}
    </PwaContext.Provider>
  );
}

export function ResumePwaControls() {
  const pwa = useContext(PwaContext);
  const [showHelp, setShowHelp] = useState(false);
  if (!pwa?.supported) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card/80 px-3 py-2.5 text-sm">
      <div className="flex items-center gap-2 text-xs text-muted-foreground" role="status">
        {pwa.offline ? <WifiOff className="size-4 shrink-0" aria-hidden /> :
          pwa.ready ? <CheckCircle2 className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden /> :
            <Download className="size-4 shrink-0" aria-hidden />}
        <span>{pwa.offline ? (pwa.ready ? "Offline · saved resume available" : "Offline") :
          pwa.ready ? "Resume available offline" : "Preparing offline access…"}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {pwa.update && (
          <button type="button" onClick={pwa.applyUpdate} className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">
            <RefreshCw className="size-3.5" aria-hidden /> Update
          </button>
        )}
        {!pwa.installed && (
          <button type="button" onClick={() => pwa.installPrompt ? void pwa.install() : setShowHelp(!showHelp)} aria-expanded={pwa.installPrompt ? undefined : showHelp} className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">
            <Download className="size-3.5" aria-hidden /> Install app
          </button>
        )}
      </div>
      {showHelp && !pwa.installed && !pwa.installPrompt && (
        <p className="w-full text-xs leading-relaxed text-muted-foreground">
          Open your browser menu and choose Install app or Add to Home Screen. On iPhone or iPad, use Safari&apos;s Share menu and select Add to Home Screen.
        </p>
      )}
    </div>
  );
}
