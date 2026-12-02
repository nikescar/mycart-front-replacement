"use client";

import { useEffect, useRef, useState } from "react";

import DOMPurify from "dompurify";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { apiGet } from "@/lib/api/mycart-client";
import { useCartStore } from "@/lib/store/cart-store";
import { useSettingsStore } from "@/lib/store/settings-store";
import type { Product, ProductVariant } from "@/lib/types/mycart";
import { toggleCartItem } from "@/lib/utils/cart-mycart";
import { formatCurrency } from "@/lib/utils/currency-mycart";
import { chargesStock } from "@/lib/utils/digital-mycart";

import { CartItemCard } from "../../_components/cart-item-card";
import { NotFoundPage } from "../../_components/not-found-page";
import { ProductCartButton } from "../../_components/product-cart-button";
import { ProductDownloadNotice } from "../../_components/product-download-notice";
import { ProductGallery } from "../../_components/product-gallery";
import { QuantityInput } from "../../_components/quantity-input";
import { VariantSelector } from "../../_components/variant-selector";

export function ProductPageClient({ staticSlug }: { staticSlug: string }) {
  const [slug, setSlug] = useState(staticSlug);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const latestSlug = useRef("");

  const currency = useSettingsStore((s) => s.settings?.main?.currency ?? "USD");
  const accountEnabled = useSettingsStore((s) => s.settings?.account?.enabled === true);
  const cart = useCartStore((s) => s.items);

  useEffect(() => {
    const routeSlug = window.location.pathname.split("/").filter(Boolean).at(1);
    if (routeSlug) setSlug(routeSlug);
  }, []);

  useEffect(() => {
    if (!slug) return;
    setProduct(null);
    setLoading(true);
    setNotFound(false);
    setSelectedVariant(null);
    latestSlug.current = slug;

    void apiGet<Product>(`/api/products/${slug}`).then((res) => {
      if (latestSlug.current !== slug) return;
      setLoading(false);
      if (res.success && res.result) {
        setProduct(res.result);
      } else {
        setNotFound(true);
      }
    });
  }, [slug]);

  const cartItem = product
    ? cart.find((i) =>
        selectedVariant
          ? i.id === product.id && i.variant_id === selectedVariant.id
          : i.id === product.id && !i.variant_id,
      )
    : null;

  const inCart = !!cartItem;

  useEffect(() => {
    if (cartItem) setSelectedQuantity(cartItem.quantity);
    else setSelectedQuantity(1);
  }, [cartItem]);

  const canAddToCart =
    product &&
    (!product.has_variants || (!!selectedVariant && (!chargesStock(product) || selectedVariant.quantity > 0)));

  function handleToggleCart() {
    if (!product) return;
    toggleCartItem(product, cart, selectedVariant, selectedQuantity, useCartStore.getState());
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    );
  }

  if (notFound || !product) return <NotFoundPage />;

  const productCartItems = cart.filter((i) => i.id === product.id);

  return (
    <section className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-screen-xl">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight text-foreground">{product.name}</h1>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <ProductGallery images={product.images} productId={product.id} productName={product.name} />

          <div className="space-y-6">
            <Card>
              <CardContent className="space-y-6 p-6">
                {product.attributes && product.attributes.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {product.attributes.map((attr) => (
                      <Badge key={attr} variant="secondary">
                        {attr}
                      </Badge>
                    ))}
                  </div>
                )}

                {product.brief && <p className="text-muted-foreground leading-relaxed">{product.brief}</p>}

                {!product.has_variants && (
                  <p className="text-3xl font-semibold text-foreground">
                    {product.amount === 0 ? "FREE" : formatCurrency(product.amount, currency)}
                  </p>
                )}

                {product.has_variants && product.options && product.variants && (
                  <VariantSelector
                    options={product.options}
                    variants={product.variants}
                    basePrice={product.amount}
                    onVariantChange={setSelectedVariant}
                  />
                )}

                {chargesStock(product) ? (
                  <div>
                    <p className="mb-2 text-sm font-medium text-foreground">Quantity</p>
                    <QuantityInput
                      quantity={inCart ? (cartItem?.quantity ?? 1) : selectedQuantity}
                      onIncrement={() =>
                        inCart
                          ? useCartStore.getState().incrementQuantity(product.id, selectedVariant?.id)
                          : setSelectedQuantity((q) => q + 1)
                      }
                      onDecrement={() =>
                        inCart
                          ? useCartStore.getState().decrementQuantity(product.id, selectedVariant?.id)
                          : setSelectedQuantity((q) => Math.max(1, q - 1))
                      }
                      onChange={(qty) =>
                        inCart
                          ? useCartStore.getState().updateQuantity(product.id, selectedVariant?.id, qty)
                          : setSelectedQuantity(qty)
                      }
                    />
                  </div>
                ) : (
                  <ProductDownloadNotice accountEnabled={accountEnabled} />
                )}

                <ProductCartButton inCart={inCart} disabled={!canAddToCart} onToggle={handleToggleCart} />
              </CardContent>
            </Card>
          </div>
        </div>

        {productCartItems.length > 0 && (
          <div className="mt-10">
            <h2 className="mb-4 text-xl font-semibold text-foreground">In Your Cart</h2>
            <div className="space-y-3">
              {productCartItems.map((item) => (
                <CartItemCard key={item.variant_id ?? "base"} item={item} />
              ))}
            </div>
          </div>
        )}

        {product.description && (
          <div className="mt-10">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Description</h2>
            <div
              className="prose prose-sm max-w-none text-foreground"
              // biome-ignore lint/security/noDangerouslySetInnerHtml: sanitized with DOMPurify
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(product.description),
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
