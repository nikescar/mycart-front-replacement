"use client";

import { Button } from "@/components/ui/button";

interface ProductCartButtonProps {
  inCart: boolean;
  disabled?: boolean;
  onToggle: () => void;
}

export function ProductCartButton({ inCart, disabled, onToggle }: ProductCartButtonProps) {
  return (
    <Button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      variant={inCart ? "destructive" : "default"}
      size="lg"
      className="w-full"
    >
      {inCart ? "REMOVE" : "ADD"}
    </Button>
  );
}
