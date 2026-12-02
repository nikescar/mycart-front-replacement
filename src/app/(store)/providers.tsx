"use client";

import { useEffect } from "react";

import { apiGet } from "@/lib/api/mycart-client";
import { useSettingsStore } from "@/lib/store/settings-store";
import type { Settings } from "@/lib/types/mycart";

export function StoreProviders({ children }: { children: React.ReactNode }) {
  const { setSettings, loadCached } = useSettingsStore();

  useEffect(() => {
    const cached = loadCached();
    if (cached) {
      setSettings(cached);
      return;
    }
    void apiGet<Settings>("/api/settings").then((res) => {
      if (res.success && res.result) setSettings(res.result);
    });
  }, [setSettings, loadCached]);

  return <>{children}</>;
}
