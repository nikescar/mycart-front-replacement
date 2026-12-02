"use client";

import { create } from "zustand";

import type { Settings } from "@/lib/types/mycart";

const CACHE_KEY = "mycart-settings";
const TS_KEY = "mycart-settings-ts";
const VER_KEY = "mycart-settings-ver";
const CACHE_TTL = 5 * 60 * 1000;

function withoutCabinet(s: Settings): Settings {
  const { account: _a, ...rest } = s;
  return rest as Settings;
}

function loadCached(): Settings | null {
  if (typeof window === "undefined") return null;
  try {
    const ver = localStorage.getItem(VER_KEY);
    const cachedVer = sessionStorage.getItem(`${CACHE_KEY}-ver`);
    if (ver && cachedVer && ver !== cachedVer) return null;

    const raw = sessionStorage.getItem(CACHE_KEY);
    const ts = sessionStorage.getItem(TS_KEY);
    if (!raw || !ts) return null;
    if (Date.now() > parseInt(ts, 10)) return null;
    return withoutCabinet(JSON.parse(raw) as Settings);
  } catch {
    return null;
  }
}

function saveCache(s: Settings) {
  if (typeof window === "undefined") return;
  try {
    const ver = localStorage.getItem(VER_KEY) ?? "1";
    if (!localStorage.getItem(VER_KEY)) localStorage.setItem(VER_KEY, ver);
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(withoutCabinet(s)));
    sessionStorage.setItem(TS_KEY, String(Date.now() + CACHE_TTL));
    sessionStorage.setItem(`${CACHE_KEY}-ver`, ver);
  } catch {
    // ignore
  }
}

interface SettingsState {
  settings: Settings | null;
  setSettings: (s: Settings) => void;
  loadCached: () => Settings | null;
}

export const useSettingsStore = create<SettingsState>()((set) => ({
  settings: null,
  setSettings: (s) => {
    saveCache(s);
    set({ settings: s });
  },
  loadCached: () => loadCached(),
}));
