import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function PaymentCancelPage() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center">
        <p className="mb-4 text-6xl">✕</p>
        <h1 className="mb-3 text-2xl font-semibold text-foreground">Payment Cancelled</h1>
        <p className="mb-8 text-muted-foreground">Your payment was cancelled. Your cart is still saved.</p>
        <Button asChild variant="outline">
          <Link href="/cart">Back to Cart</Link>
        </Button>
      </div>
    </section>
  );
}
