"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CartItem } from "@/lib/types/mycart";

function chargesStock(item: Pick<CartItem, "digital">): boolean {
  return !item.digital;
}

function orderableQty(item: Pick<CartItem, "digital">, qty: number): number {
  return chargesStock(item) ? qty : 1;
}

interface CartState {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (productId: string) => void;
  removeVariant: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string | undefined, qty: number) => void;
  incrementQuantity: (productId: string, variantId: string | undefined) => void;
  decrementQuantity: (productId: string, variantId: string | undefined) => void;
  clear: () => void;
}

function matchItem(item: CartItem, productId: string, variantId: string | undefined): boolean {
  return variantId ? item.id === productId && item.variant_id === variantId : item.id === productId && !item.variant_id;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      add: (item) =>
        set((state) => {
          const existing = state.items.find((i) => matchItem(i, item.id, item.variant_id));
          if (existing) {
            return {
              items: state.items.map((i) =>
                i === existing ? { ...i, quantity: orderableQty(i, i.quantity + (item.quantity || 1)) } : i,
              ),
            };
          }
          return {
            items: [...state.items, { ...item, quantity: orderableQty(item, item.quantity || 1) }],
          };
        }),

      remove: (productId) => set((state) => ({ items: state.items.filter((i) => i.id !== productId) })),

      removeVariant: (productId, variantId) =>
        set((state) => ({
          items: state.items.filter((i) => !(i.id === productId && i.variant_id === variantId)),
        })),

      updateQuantity: (productId, variantId, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            matchItem(i, productId, variantId) ? { ...i, quantity: orderableQty(i, Math.max(1, qty)) } : i,
          ),
        })),

      incrementQuantity: (productId, variantId) =>
        set((state) => ({
          items: state.items.map((i) =>
            matchItem(i, productId, variantId) ? { ...i, quantity: orderableQty(i, i.quantity + 1) } : i,
          ),
        })),

      decrementQuantity: (productId, variantId) =>
        set((state) => ({
          items: state.items.map((i) =>
            matchItem(i, productId, variantId) ? { ...i, quantity: orderableQty(i, Math.max(1, i.quantity - 1)) } : i,
          ),
        })),

      clear: () => set({ items: [] }),
    }),
    {
      name: "mycart-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
