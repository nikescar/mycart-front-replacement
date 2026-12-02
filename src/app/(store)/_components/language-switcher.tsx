"use client";

import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { availableLocales, type Locale, useLocaleStore } from "@/lib/i18n";

export function LanguageSwitcher() {
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);

  return (
    <NativeSelect value={locale} onChange={(e) => setLocale(e.target.value as Locale)} aria-label="Language" size="sm">
      {availableLocales.map((l) => (
        <NativeSelectOption key={l.code} value={l.code}>
          {l.name}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}
