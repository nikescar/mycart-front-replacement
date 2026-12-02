"use client";

import Link from "next/link";

import { useSettingsStore } from "@/lib/store/settings-store";

export function StoreFooter() {
  const settings = useSettingsStore((s) => s.settings);
  const footerPages = (settings?.pages ?? []).filter((p) => p.position === "footer");
  const siteName = settings?.main?.site_name ?? "myCart";

  return (
    <footer className="border-t border-border bg-muted/40 py-6">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm font-medium text-muted-foreground">{siteName}</span>
          {footerPages.length > 0 && (
            <nav className="flex flex-wrap gap-4">
              {footerPages.map((page) => (
                <Link
                  key={page.id}
                  href={`/${page.slug}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {page.name}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
