import { CmsPageClient } from "./cms-page-client";

const STATIC_FALLBACK_SLUG = "__page__";

export function generateStaticParams() {
  return [{ slug: STATIC_FALLBACK_SLUG }];
}

export default function CmsPage() {
  return <CmsPageClient staticSlug={STATIC_FALLBACK_SLUG} />;
}
