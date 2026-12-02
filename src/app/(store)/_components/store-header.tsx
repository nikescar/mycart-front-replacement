"use client";

import Link from "next/link";

import { ShoppingCart, User } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import { useSettingsStore } from "@/lib/store/settings-store";

import { LanguageSwitcher } from "./language-switcher";

export function StoreHeader() {
  const items = useCartStore((s) => s.items);
  const settings = useSettingsStore((s) => s.settings);
  const cartCount = items.length;
  const branding = settings?.branding;
  const siteName = settings?.main?.site_name ?? "myCart";
  const accountEnabled = settings?.account?.enabled === true;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex min-h-16 max-w-screen-xl flex-wrap items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label={siteName}>
          {branding?.logo ? (
            <img src={branding.logo} alt={siteName} className="h-8 w-auto max-w-[10rem] object-contain" />
          ) : (
            <span className="text-lg font-semibold text-foreground">{siteName}</span>
          )}
          {branding?.tagline && (
            <span className="hidden text-sm text-muted-foreground sm:block">{branding.tagline}</span>
          )}
        </Link>

        <div className="flex flex-1 items-center justify-end gap-2">
          <LanguageSwitcher />
          {accountEnabled && (
            <Button asChild variant="ghost" size="sm">
              <Link href="/account">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Account</span>
              </Link>
            </Button>
          )}
          <Button asChild variant="outline" size="sm" className="relative">
            <Link href="/cart">
              <ShoppingCart className="h-4 w-4" />
              <span>Cart</span>
              {cartCount > 0 && <Badge className="ml-1 px-1.5 py-0.5 text-xs">{cartCount}</Badge>}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
