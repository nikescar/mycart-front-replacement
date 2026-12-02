import { create } from "zustand";
import { persist } from "zustand/middleware";

import be from "./locales/be.json";
import de from "./locales/de.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";
import it from "./locales/it.json";
import ko from "./locales/ko.json";
import zh from "./locales/zh.json";

export type Locale = "en" | "zh" | "ko" | "fr" | "es" | "de" | "it" | "be";

const translations: Record<Locale, Record<string, unknown>> = {
  en,
  zh,
  ko,
  fr,
  es,
  de,
  it,
  be,
};

const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
  ko: "한국어",
  fr: "Français",
  es: "Español",
  de: "Deutsch",
  it: "Italiano",
  be: "Беларуская",
};

export const availableLocales: Array<{ code: Locale; name: string }> = (Object.keys(localeNames) as Locale[]).map(
  (code) => ({ code, name: localeNames[code] }),
);

function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && value in localeNames;
}

function lookup(localeCode: Locale, key: string, params?: Record<string, string | number>): string {
  const keys = key.split(".");
  let value: unknown = translations[localeCode];

  for (const k of keys) {
    if (value && typeof value === "object" && k in (value as Record<string, unknown>)) {
      value = (value as Record<string, unknown>)[k];
    } else {
      // fallback to English
      value = translations.en;
      for (const fk of keys) {
        if (value && typeof value === "object" && fk in (value as Record<string, unknown>)) {
          value = (value as Record<string, unknown>)[fk];
        } else {
          return key;
        }
      }
      break;
    }
  }

  if (typeof value !== "string") return key;
  if (!params) return value;
  return value.replace(/\{\{(\w+)\}\}/g, (_, k) => params[k]?.toString() ?? `{{${k}}}`);
}

interface LocaleState {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      locale: "en" as Locale,
      setLocale: (l) => {
        if (!isLocale(l)) return;
        set({ locale: l });
        if (typeof document !== "undefined") document.documentElement.lang = l;
      },
    }),
    {
      name: "locale",
      onRehydrateStorage: () => (state) => {
        if (state && typeof document !== "undefined") {
          document.documentElement.lang = state.locale;
        }
      },
    },
  ),
);

export function useTranslation() {
  const locale = useLocaleStore((s) => s.locale);
  return (key: string, params?: Record<string, string | number>) => lookup(locale, key, params);
}
