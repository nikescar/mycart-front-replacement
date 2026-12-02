import type { PaymentCurrency, PaymentPayMethod, PaymentRequest } from "@portone/browser-sdk/v2";
import * as PortOne from "@portone/browser-sdk/v2";

import { apiGet, apiPost } from "@/lib/api/mycart-client";
import type { ApiResponse, CartItem, PaymentMethods } from "@/lib/types/mycart";

type ValidationHandler = (errors: unknown[], correctedCart: unknown[]) => void;
type DebugLog = (...args: unknown[]) => void;

export interface PortoneConfig {
  storeId: string;
  channelKey: string;
  debugEnabled: boolean;
}

export interface PaymentMethodsResult {
  payments: PaymentMethods;
  portoneConfig?: PortoneConfig;
}

export async function fetchPaymentMethods(): Promise<PaymentMethodsResult> {
  const res = await apiGet<PaymentMethods>("/api/cart/payment");
  if (!res.success || !res.result) return { payments: {} };
  const payments = res.result;
  if (payments.portone) {
    const cfg = await apiGet<{ store_id: string; channel_key: string; debug_enabled: boolean }>(
      "/api/cart/portone-config",
    );
    if (cfg.success && cfg.result) {
      return {
        payments,
        portoneConfig: {
          storeId: cfg.result.store_id,
          channelKey: cfg.result.channel_key,
          debugEnabled: cfg.result.debug_enabled,
        },
      };
    }
  }
  return { payments };
}

export async function postStandardCheckout(
  email: string,
  provider: string,
  cart: CartItem[],
): Promise<ApiResponse<{ url?: string; validation_errors?: unknown[]; corrected_cart?: unknown[] }>> {
  return apiPost("/cart/payment", {
    email,
    provider,
    products: cart.map((i) => ({
      id: i.id,
      variant_id: i.variant_id ?? undefined,
      quantity: i.quantity,
    })),
  });
}

export function hasPaymentProviders(payments: PaymentMethods): boolean {
  return Object.values(payments).some(Boolean);
}

function generateUUID(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

async function createCartRecord(
  email: string,
  cart: CartItem[],
  onValidationErrors: ValidationHandler,
  debugLog: DebugLog,
): Promise<string> {
  debugLog("Creating cart record...");
  const res = await apiPost<{
    cart_id: string;
    amount_total: number;
    currency: string;
    validation_errors?: unknown[];
    corrected_cart?: unknown[];
  }>("/api/cart/create", {
    email,
    provider: "portone",
    products: cart.map((i) => ({
      id: i.id,
      variant_id: i.variant_id ?? undefined,
      quantity: i.quantity,
      unit_price: i.amount,
    })),
  });
  debugLog("Cart create response:", res);
  if (res.status === 409) {
    if (!res.result?.validation_errors || !res.result?.corrected_cart) {
      throw new Error("Validation error occurred. Please refresh and try again.");
    }
    onValidationErrors(res.result.validation_errors, res.result.corrected_cart);
    throw new Error("Cart validation failed");
  }
  if (!res.success || !res.result?.cart_id) {
    throw new Error("Failed to create cart: " + (res.message ?? "Unknown error"));
  }
  return res.result.cart_id;
}

export async function handlePortonePayment(
  config: PortoneConfig,
  email: string,
  cart: CartItem[],
  cartTotal: number,
  currency: string,
  onValidationErrors: ValidationHandler,
  debugLog: DebugLog,
): Promise<string | undefined> {
  debugLog("PortOne SDK available?", typeof PortOne !== "undefined");
  if (!config.storeId || !config.channelKey) {
    throw new Error("PortOne configuration not loaded. Please refresh the page.");
  }
  const paymentId = "payment-" + generateUUID();
  const cartId = await createCartRecord(email, cart, onValidationErrors, debugLog);
  // payMethod must match the configured channel; EASY_PAY works for most PG providers
  const payMethod: PaymentPayMethod = currency.toUpperCase() === "KRW" ? "EASY_PAY" : "CARD";
  const paymentRequest: PaymentRequest = {
    storeId: config.storeId,
    channelKey: config.channelKey,
    paymentId,
    orderName: "myCart Purchase",
    totalAmount: cartTotal,
    currency: currency.toUpperCase() as PaymentCurrency,
    payMethod,
    customData: { cart_id: cartId },
  };
  const response = await PortOne.requestPayment(paymentRequest);
  if (response?.code) {
    throw new Error(response.message ?? "Payment failed");
  }
  const verifyRes = await apiPost<{ url?: string }>("/api/payment/portone/complete", {
    payment_id: paymentId,
    cart_id: cartId,
  });
  if (!verifyRes.success) {
    throw new Error("Payment verification failed: " + (verifyRes.message ?? "Unknown error"));
  }
  return verifyRes.result?.url;
}
