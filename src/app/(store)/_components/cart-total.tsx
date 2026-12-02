"use client";

import { Badge } from "@/components/ui/badge";
import { useSettingsStore } from "@/lib/store/settings-store";
import { formatCurrency } from "@/lib/utils/currency-mycart";

interface CartTotalProps {
  total: number;
}

export function CartTotal({ total }: CartTotalProps) {
  const currency = useSettingsStore((s) => s.settings?.main?.currency ?? "USD");

  return (
    <div
      data-testid="cart-total"
      className="mt-6 flex items-center justify-between rounded-lg border border-border bg-card p-4"
    >
      <span className="font-medium text-foreground">Total</span>
      <span className="text-xl font-semibold text-foreground">
        {total === 0 ? <Badge variant="secondary">FREE</Badge> : formatCurrency(total, currency)}
      </span>
    </div>
  );
}
