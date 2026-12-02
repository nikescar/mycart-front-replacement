"use client";

import { Button } from "@/components/ui/button";

interface QuantityInputProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onChange: (qty: number) => void;
  min?: number;
}

export function QuantityInput({ quantity, onIncrement, onDecrement, onChange, min = 1 }: QuantityInputProps) {
  return (
    <div className="flex items-center gap-1">
      <Button type="button" variant="outline" size="icon-sm" onClick={onDecrement} disabled={quantity <= min}>
        −
      </Button>
      <input
        type="number"
        value={quantity}
        min={min}
        onChange={(e) => {
          const v = parseInt(e.target.value, 10);
          if (!isNaN(v) && v >= min) onChange(v);
        }}
        className="w-12 rounded-md border border-input bg-background px-2 py-1 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <Button type="button" variant="outline" size="icon-sm" onClick={onIncrement}>
        +
      </Button>
    </div>
  );
}
