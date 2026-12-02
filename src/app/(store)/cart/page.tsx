"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import { useSettingsStore } from "@/lib/store/settings-store";
import type { PaymentMethods } from "@/lib/types/mycart";
import {
  fetchPaymentMethods,
  handlePortonePayment,
  hasPaymentProviders,
  type PortoneConfig,
  postStandardCheckout,
} from "@/lib/utils/checkout-mycart";

import { CartEmailField } from "../_components/cart-email-field";
import { CartItemsList } from "../_components/cart-items-list";
import { CartTotal } from "../_components/cart-total";
import { CartValidationModal } from "../_components/cart-validation-modal";
import { Overlay } from "../_components/overlay";
import { PaymentProviderOptions } from "../_components/payment-provider-options";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const currency = useSettingsStore((s) => s.settings?.main?.currency ?? "USD");
  const [email, setEmail] = useState("");
  const [provider, setProvider] = useState("");
  const [payments, setPayments] = useState<PaymentMethods>({});
  const [portoneConfig, setPortoneConfig] = useState<PortoneConfig | undefined>();
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayError, setOverlayError] = useState<string | undefined>();
  const [validationErrors, setValidationErrors] = useState<{ name?: string; message?: string }[]>([]);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [highlightedKeys, setHighlightedKeys] = useState<Set<string>>(new Set());
  const [loadedPayments, setLoadedPayments] = useState(false);

  const cartTotal = items.reduce((sum, i) => sum + i.amount * i.quantity, 0);
  const isFree = cartTotal === 0;
  const showPayments = !isFree && hasPaymentProviders(payments);

  useEffect(() => {
    const stored = typeof localStorage !== "undefined" ? localStorage.getItem("mycart-email") : "";
    if (stored) setEmail(stored);
  }, []);

  useEffect(() => {
    if (!isFree && !loadedPayments) {
      setLoadedPayments(true);
      void fetchPaymentMethods().then((res) => {
        setPayments(res.payments);
        if (res.portoneConfig) setPortoneConfig(res.portoneConfig);
      });
    }
    if (isFree) {
      setProvider("");
      setLoadedPayments(false);
    }
  }, [isFree, loadedPayments]);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("mycart-email", email);
    }
    setOverlayError(undefined);

    const finalProvider = isFree ? "dummy" : provider;
    if (!isFree && !finalProvider) {
      setOverlayError("Please select a payment method.");
      setShowOverlay(true);
      return;
    }

    setShowOverlay(true);

    if (finalProvider === "portone" && portoneConfig) {
      try {
        const url = await handlePortonePayment(
          portoneConfig,
          email,
          items,
          cartTotal,
          currency,
          (errors, correctedCart) => {
            setValidationErrors(errors as { name?: string; message?: string }[]);
            setShowValidationModal(true);
            setShowOverlay(false);
            const keys = new Set<string>();
            (correctedCart as { id: string; variant_id?: string }[]).forEach((ci) => {
              keys.add(ci.variant_id ? `${ci.id}:${ci.variant_id}` : ci.id);
            });
            setHighlightedKeys(keys);
          },
          (...args) => console.debug("[portone]", ...args),
        );
        if (url) {
          const parsed = new URL(url);
          window.location.href = parsed.pathname + parsed.search;
        } else {
          window.location.href = "/cart/payment/success";
        }
      } catch (err) {
        if ((err as Error).message !== "Cart validation failed") {
          setOverlayError((err as Error).message ?? "Payment failed. Please try again.");
        }
        setShowOverlay(false);
      }
      return;
    }

    const res = await postStandardCheckout(email, finalProvider, items);

    if (res.status === 409 && res.result?.validation_errors) {
      const errors = res.result.validation_errors as { name?: string; message?: string }[];
      setValidationErrors(errors);
      setShowValidationModal(true);
      setShowOverlay(false);

      const keys = new Set<string>();
      ((res.result.corrected_cart as { id: string; variant_id?: string }[]) ?? []).forEach((ci) => {
        keys.add(ci.variant_id ? `${ci.id}:${ci.variant_id}` : ci.id);
      });
      setHighlightedKeys(keys);
      return;
    }

    if (res.success && res.result?.url) {
      try {
        const parsed = new URL(res.result.url);
        window.location.href = parsed.pathname + parsed.search;
      } catch {
        window.location.href = res.result.url;
      }
    } else if (res.success) {
      window.location.href = "/cart/payment/success";
    } else {
      setOverlayError(res.message ?? "Checkout failed. Please try again.");
    }
  }

  if (items.length === 0) {
    return (
      <section className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-6 text-3xl font-semibold tracking-tight text-foreground">Your Cart</h1>
          <p className="mb-6 text-muted-foreground">Your cart is empty.</p>
          <Button asChild variant="outline">
            <Link href="/">Continue Shopping</Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight text-foreground">Your Cart</h1>

        <form onSubmit={handleCheckout} className="space-y-6">
          <CartItemsList items={items} highlightedKeys={highlightedKeys} />
          <CartTotal total={cartTotal} />

          {(isFree || showPayments) && (
            <>
              <CartEmailField email={email} onChange={setEmail} isFree={isFree} />

              {showPayments && (
                <div>
                  <h2 className="mb-3 text-base font-medium text-foreground">Payment Method</h2>
                  <PaymentProviderOptions payments={payments} provider={provider} onChange={setProvider} />
                </div>
              )}

              <Button type="submit" disabled={!email || (!isFree && !provider)} className="w-full" size="lg">
                {isFree ? "Get for Free" : "Checkout"}
              </Button>
            </>
          )}

          {!isFree && !showPayments && !loadedPayments && (
            <p className="text-sm text-destructive">No payment methods configured.</p>
          )}
        </form>
      </div>

      <Overlay
        show={showOverlay}
        error={overlayError}
        onClose={() => {
          setShowOverlay(false);
          setOverlayError(undefined);
        }}
      />

      {showValidationModal && (
        <CartValidationModal errors={validationErrors} onClose={() => setShowValidationModal(false)} />
      )}
    </section>
  );
}
