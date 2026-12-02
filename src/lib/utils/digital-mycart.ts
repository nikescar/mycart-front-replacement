import type { Digital } from "@/lib/types/mycart";

export function chargesStock(item: { digital?: Digital }): boolean {
  return !item.digital;
}
