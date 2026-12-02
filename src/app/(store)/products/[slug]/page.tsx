import { ProductPageClient } from "./product-page-client";

const STATIC_FALLBACK_SLUG = "__product__";

export function generateStaticParams() {
  return [{ slug: STATIC_FALLBACK_SLUG }];
}

export default function ProductPage() {
  return <ProductPageClient staticSlug={STATIC_FALLBACK_SLUG} />;
}
