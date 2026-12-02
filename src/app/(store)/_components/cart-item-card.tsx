"use client";

import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { resolveRuntimeUrl } from "@/config/runtime-config";
import { useCartStore } from "@/lib/store/cart-store";
import { useSettingsStore } from "@/lib/store/settings-store";
import type { CartItem } from "@/lib/types/mycart";
import { formatCurrency } from "@/lib/utils/currency-mycart";
import { chargesStock } from "@/lib/utils/digital-mycart";

import { QuantityInput } from "./quantity-input";

interface CartItemCardProps {
  item: CartItem;
  highlighted?: boolean;
}

export function CartItemCard({ item, highlighted }: CartItemCardProps) {
  const currency = useSettingsStore((s) => s.settings?.main?.currency ?? "USD");
  const { remove, removeVariant, updateQuantity, incrementQuantity, decrementQuantity } = useCartStore();

  const imageUrl = item.image
    ? resolveRuntimeUrl(`/uploads/products/${item.id}/${item.image.name}.${item.image.ext}`)
    : null;
  const physical = chargesStock(item);

  function handleRemove() {
    if (item.variant_id) removeVariant(item.id, item.variant_id);
    else remove(item.id);
  }

  return (
    <div
      data-testid="cart-item"
      className={`flex gap-4 rounded-lg border p-4 transition-colors ${
        highlighted ? "border-destructive bg-destructive/5" : "border-border bg-card"
      }`}
    >
      {imageUrl && (
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
          <img src={imageUrl} alt={item.name} className="h-full w-full object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-medium text-foreground">{item.name}</h4>
            {item.variant_name && <p className="text-sm text-muted-foreground">{item.variant_name}</p>}
          </div>
          <Button type="button" variant="ghost" size="icon-sm" onClick={handleRemove} aria-label="Remove item">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          {physical ? (
            <QuantityInput
              quantity={item.quantity}
              onIncrement={() => incrementQuantity(item.id, item.variant_id)}
              onDecrement={() => decrementQuantity(item.id, item.variant_id)}
              onChange={(qty) => updateQuantity(item.id, item.variant_id, qty)}
            />
          ) : (
            <span className="text-sm text-muted-foreground">Digital × 1</span>
          )}
          <span className="font-semibold text-foreground">{formatCurrency(item.amount * item.quantity, currency)}</span>
        </div>
      </div>
    </div>
  );
}
