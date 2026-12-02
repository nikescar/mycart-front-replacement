"use client";

import type { PaymentMethods } from "@/lib/types/mycart";

const PROVIDER_LABELS: Record<string, string> = {
  stripe: "Stripe",
  paypal: "PayPal",
  spectrocoin: "SpectroCoin",
  coinbase: "Coinbase Commerce",
  portone: "PortOne",
  dummy: "Test Payment",
};

interface PaymentProviderOptionsProps {
  payments: PaymentMethods;
  provider: string;
  onChange: (provider: string) => void;
}

export function PaymentProviderOptions({ payments, provider, onChange }: PaymentProviderOptionsProps) {
  const available = (Object.entries(payments) as [string, boolean | undefined][]).filter(([, enabled]) => enabled);

  return (
    <div className="flex flex-wrap gap-3">
      {available.map(([key]) => (
        <label
          key={key}
          className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
            provider === key
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-background text-foreground hover:bg-muted"
          }`}
        >
          <input
            type="radio"
            name="payment-provider"
            value={key}
            checked={provider === key}
            onChange={() => onChange(key)}
            className="sr-only"
          />
          {PROVIDER_LABELS[key] ?? key}
        </label>
      ))}
    </div>
  );
}
