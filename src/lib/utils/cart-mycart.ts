import type { CartItem, Product, ProductVariant } from "@/lib/types/mycart";

export function toggleCartItem(
  product: Product,
  cart: CartItem[],
  selectedVariant: ProductVariant | null,
  selectedQuantity: number,
  actions: {
    add: (item: CartItem) => void;
    remove: (id: string) => void;
    removeVariant: (productId: string, variantId: string) => void;
  },
): void {
  if (product.has_variants && !selectedVariant) return;

  const variantId = selectedVariant?.id;
  const inCart = variantId
    ? cart.some((i) => i.id === product.id && i.variant_id === variantId)
    : cart.some((i) => i.id === product.id && !i.variant_id);

  if (inCart) {
    if (variantId) {
      actions.removeVariant(product.id, variantId);
    } else {
      actions.remove(product.id);
    }
    return;
  }

  const image = product.images?.[0] ? { name: product.images[0].name, ext: product.images[0].ext } : null;

  const surcharge = selectedVariant?.price_surcharge ?? 0;
  const variantName = selectedVariant ? Object.values(selectedVariant.option_values).join(" / ") : undefined;

  actions.add({
    id: product.id,
    name: product.name,
    slug: product.slug,
    amount: product.amount + surcharge,
    quantity: selectedQuantity,
    image,
    variant_id: variantId,
    variant_name: variantName,
    digital: product.digital,
  });
}
