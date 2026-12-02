"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import DOMPurify from "dompurify";

import { apiGet } from "@/lib/api/mycart-client";
import type { Page } from "@/lib/types/mycart";

import { NotFoundPage } from "../_components/not-found-page";

export default function CmsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<Page | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setNotFound(false);
    void apiGet<Page>(`/api/pages/${slug}`).then((res) => {
      setLoading(false);
      if (res.success && res.result) setPage(res.result);
      else setNotFound(true);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    );
  }

  if (notFound || !page) return <NotFoundPage />;

  return (
    <section className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-screen-md">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight text-foreground">{page.name}</h1>
        <div
          className="prose prose-sm max-w-none text-foreground"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: sanitized with DOMPurify
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(page.content) }}
        />
      </div>
    </section>
  );
}
