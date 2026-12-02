"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CartEmailFieldProps {
  email: string;
  onChange: (email: string) => void;
  isFree: boolean;
}

export function CartEmailField({ email, onChange, isFree }: CartEmailFieldProps) {
  return (
    <div className="mt-6 space-y-2">
      <Label htmlFor="checkout-email">Email{isFree ? "" : " (required for receipt)"}</Label>
      <Input
        id="checkout-email"
        type="email"
        required
        value={email}
        onChange={(e) => onChange(e.target.value)}
        placeholder="your@email.com"
        className="h-10"
      />
    </div>
  );
}
