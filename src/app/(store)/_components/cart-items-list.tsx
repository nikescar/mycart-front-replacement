"use client";

import type { CartItem } from "@/lib/types/mycart";

import { CartItemCard } from "./cart-item-card";

interface CartItemsListProps {
  items: CartItem[];
  highlightedKeys?: Set<string>;
}

function itemKey(item: CartItem): string {
  return item.variant_id ? `${item.id}:${item.variant_id}` : item.id;
}

export function CartItemsList({ items, highlightedKeys }: CartItemsListProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <CartItemCard key={itemKey(item)} item={item} highlighted={highlightedKeys?.has(itemKey(item))} />
      ))}
    </div>
  );
}
