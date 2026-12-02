"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center">
        <p className="mb-2 text-6xl font-bold text-muted-foreground">404</p>
        <h1 className="mb-4 text-2xl font-semibold text-foreground">Page Not Found</h1>
        <Button asChild variant="outline">
          <Link href="/">Back to Store</Link>
        </Button>
      </div>
    </div>
  );
}
