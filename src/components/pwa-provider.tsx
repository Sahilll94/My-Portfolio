"use client";

import { useEffect } from "react";

/** Register silently; let the browser own installation UI and app updates. */
export default function PwaRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" ||
        !("serviceWorker" in navigator) || !window.isSecureContext) return;

    void navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .catch(() => undefined);
  }, []);

  return null;
}
