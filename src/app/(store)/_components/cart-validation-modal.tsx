"use client";

import { Button } from "@/components/ui/button";

interface ValidationError {
  product_id?: string;
  name?: string;
  message?: string;
}

interface CartValidationModalProps {
  errors: ValidationError[];
  onClose: () => void;
}

export function CartValidationModal({ errors, onClose }: CartValidationModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="mx-4 w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-xl">
        <h2 className="mb-2 text-lg font-semibold text-foreground">Cart Updated</h2>
        <p className="mb-4 text-sm text-muted-foreground">Some items in your cart have changed:</p>
        <ul className="mb-6 space-y-2">
          {errors.map((err, i) => (
            <li
              key={err.product_id ?? String(i)}
              className="rounded-md border border-destructive/30 bg-destructive/5 p-3"
            >
              <span className="font-medium text-foreground">{err.name ?? err.product_id}: </span>
              <span className="text-sm text-muted-foreground">{err.message}</span>
            </li>
          ))}
        </ul>
        <Button type="button" onClick={onClose} className="w-full">
          OK
        </Button>
      </div>
    </div>
  );
}
