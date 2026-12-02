"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { resolveRuntimeUrl } from "@/config/runtime-config";
import { useCartStore } from "@/lib/store/cart-store";
import { useSettingsStore } from "@/lib/store/settings-store";
import type { Product } from "@/lib/types/mycart";
import { toggleCartItem } from "@/lib/utils/cart-mycart";
import { formatCurrency } from "@/lib/utils/currency-mycart";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const settings = useSettingsStore((s) => s.settings);
  const currency = settings?.main?.currency ?? "USD";
  const firstImage = product.images?.[0];
  const imageUrl = firstImage
    ? resolveRuntimeUrl(`/uploads/products/${product.id}/${firstImage.name}.${firstImage.ext}`)
    : null;

  const cart = useCartStore((s) => s.items);
  const inCart = cart.some((i) => i.id === product.id && !i.variant_id);

  function handleToggleCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggleCartItem(product, cart, null, 1, useCartStore.getState());
  }

  return (
    <li data-testid="product-card">
      <Card className="overflow-hidden transition-shadow hover:shadow-md">
        <Link href={`/products/${product.slug}`} className="block">
          <div className="aspect-square overflow-hidden bg-muted">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="text-4xl text-muted-foreground">?</span>
              </div>
            )}
          </div>
        </Link>
        <CardContent className="p-4">
          <Link href={`/products/${product.slug}`}>
            <h3 className="mb-1 line-clamp-2 font-medium text-foreground hover:text-primary">{product.name}</h3>
          </Link>
          {product.brief && <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">{product.brief}</p>}
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-foreground">
              {product.amount === 0 ? (
                <Badge variant="secondary">FREE</Badge>
              ) : (
                formatCurrency(product.amount, currency)
              )}
            </span>
            {product.has_variants ? (
              <Button asChild size="sm" variant="outline">
                <Link href={`/products/${product.slug}`}>View</Link>
              </Button>
            ) : (
              <Button size="sm" variant={inCart ? "destructive" : "default"} onClick={handleToggleCart}>
                {inCart ? "REMOVE" : "ADD"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </li>
  );
}
