"use client";

import { useEffect } from "react";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";

export default function PaymentSuccessPage() {
  const clear = useCartStore((s) => s.clear);

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <section className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center">
        <p className="mb-4 text-6xl">✓</p>
        <h1 className="mb-3 text-2xl font-semibold text-foreground">Payment Successful</h1>
        <p className="mb-8 text-muted-foreground">
          Thank you for your order. You will receive a confirmation email shortly.
        </p>
        <Button asChild variant="outline">
          <Link href="/">Continue Shopping</Link>
        </Button>
      </div>
    </section>
  );
}
