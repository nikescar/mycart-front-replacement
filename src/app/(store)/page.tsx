"use client";

import { useEffect, useRef, useState } from "react";

import { apiGet } from "@/lib/api/mycart-client";
import type { Product } from "@/lib/types/mycart";

import { Pagination } from "./_components/pagination";
import { ProductCard } from "./_components/product-card";

interface ProductsResult {
  products: Product[] | null;
  total: number;
  currency: string;
}

type LoadState = "loading" | "loaded" | "error";

export default function StorePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [state, setState] = useState<LoadState>("loading");
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 20;
  const latestReq = useRef(0);

  async function loadProducts(page: number) {
    const reqId = ++latestReq.current;
    setState("loading");
    const res = await apiGet<ProductsResult>(`/api/products?page=${page}&limit=${limit}`);
    if (reqId !== latestReq.current) return;
    if (res.success && res.result) {
      setProducts(res.result.products ?? []);
      setTotal(res.result.total ?? 0);
      setState("loaded");
    } else {
      setState("error");
    }
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional mount-only fetch
  useEffect(() => {
    void loadProducts(currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handlePageChange(page: number) {
    setCurrentPage(page);
    void loadProducts(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-screen-xl">
        {state === "loaded" && products.length > 0 ? (
          <>
            <div className="mb-8 space-y-1">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">Products</h2>
              <p className="text-sm text-muted-foreground">
                {total} item{total !== 1 ? "s" : ""}
              </p>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ul>
            {total > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={Math.ceil(total / limit)}
                onPageChange={handlePageChange}
              />
            )}
          </>
        ) : state === "loaded" ? (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">No products found.</p>
          </div>
        ) : state === "error" ? (
          <div className="py-20 text-center">
            <p className="text-sm text-destructive">Failed to load products.</p>
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-sm text-muted-foreground">Loading…</p>
          </div>
        )}
      </div>
    </section>
  );
}
