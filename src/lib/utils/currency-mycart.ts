import type { NumberFormatSettings, TruncationSettings } from "@/lib/types/mycart";

export function formatCurrency(amount: number, currency: string, locale = "en-US"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency || "USD",
  }).format(amount / 100);
}

export function formatCurrencyWithTruncation(
  amount: number,
  currency: string,
  context: "storefront" | "admin" = "storefront",
  truncation?: TruncationSettings,
  locale = "en-US",
  numberFormat?: NumberFormatSettings,
  _symbolMode?: string,
): string {
  const rule = truncation?.[context]?.[currency];

  const decimals = numberFormat?.decimal_precision ?? 2;
  const trailingZeros = numberFormat?.show_trailing_zeros ?? true;

  const value = amount / 100;

  if (rule?.mode === "fixed" && rule.fixed_unit) {
    const units: Record<string, number> = {
      K: 1_000,
      M: 1_000_000,
      만: 10_000,
      천: 1_000,
    };
    const divisor = units[rule.fixed_unit] ?? 1;
    const truncated = value / divisor;
    const formatted = trailingZeros ? truncated.toFixed(decimals) : parseFloat(truncated.toFixed(decimals)).toString();
    return `${formatted}${rule.fixed_unit} ${currency}`;
  }

  const formatted = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency || "USD",
    minimumFractionDigits: trailingZeros ? decimals : 0,
    maximumFractionDigits: decimals,
  }).format(value);

  return formatted;
}
