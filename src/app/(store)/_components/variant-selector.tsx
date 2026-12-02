"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useSettingsStore } from "@/lib/store/settings-store";
import type { ProductOption, ProductVariant } from "@/lib/types/mycart";
import { formatCurrency } from "@/lib/utils/currency-mycart";

interface VariantSelectorProps {
  options: ProductOption[];
  variants: ProductVariant[];
  basePrice: number;
  onVariantChange: (variant: ProductVariant | null) => void;
}

export function VariantSelector({ options, variants, basePrice, onVariantChange }: VariantSelectorProps) {
  const currency = useSettingsStore((s) => s.settings?.main?.currency ?? "USD");
  const [selected, setSelected] = useState<Record<string, string>>({});

  useEffect(() => {
    if (Object.keys(selected).length !== options.length) {
      onVariantChange(null);
      return;
    }
    const match = variants.find((v) => options.every((opt) => v.option_values[opt.name] === selected[opt.name]));
    onVariantChange(match ?? null);
  }, [selected, options, variants, onVariantChange]);

  function handleSelect(optName: string, value: string) {
    setSelected((prev) => ({ ...prev, [optName]: value }));
  }

  const activeVariant = variants.find((v) => options.every((opt) => v.option_values[opt.name] === selected[opt.name]));
  const displayPrice = activeVariant ? basePrice + activeVariant.price_surcharge : null;

  return (
    <div className="space-y-4">
      {options.map((opt) => (
        <div key={opt.id ?? opt.name}>
          <p className="mb-2 text-sm font-medium text-foreground">{opt.name}</p>
          <div className="flex flex-wrap gap-2">
            {opt.values.map((val) => {
              const isSelected = selected[opt.name] === val.value;
              return (
                <Button
                  key={val.id ?? val.value}
                  type="button"
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleSelect(opt.name, val.value)}
                >
                  {val.value}
                </Button>
              );
            })}
          </div>
        </div>
      ))}
      {displayPrice !== null && (
        <p className="text-2xl font-semibold text-foreground">
          {displayPrice === 0 ? "FREE" : formatCurrency(displayPrice, currency)}
        </p>
      )}
    </div>
  );
}
