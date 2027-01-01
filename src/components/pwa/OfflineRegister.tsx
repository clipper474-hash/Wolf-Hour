"use client";

import { useEffect } from "react";

export function OfflineRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Ignore registration errors in restricted environments.
    });
  }, []);

  return null;
}
