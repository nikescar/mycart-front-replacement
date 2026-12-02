"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { resolveRuntimeUrl } from "@/config/runtime-config";
import { apiGet, apiPost } from "@/lib/api/mycart-client";
import { useAuthStore } from "@/lib/store/auth-store";
import type { Customer, CustomerPurchase } from "@/lib/types/mycart";
import { formatCurrency } from "@/lib/utils/currency-mycart";

export default function AccountPage() {
  const router = useRouter();
  const setToken = useAuthStore((s) => s.setToken);

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [purchases, setPurchases] = useState<CustomerPurchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [unavailable, setUnavailable] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const [copiedCode, setCopiedCode] = useState("");

  useEffect(() => {
    void apiGet<Customer>("/api/customer/me").then(async (me) => {
      if (me.status === 401) {
        router.push("/signin");
        return;
      }
      if (!me.success || !me.result) {
        setLoading(false);
        setUnavailable(me.status === 404);
        setError(me.status === 404 ? "" : (me.message ?? "Failed to load account."));
        return;
      }
      setCustomer(me.result);
      const res = await apiGet<{ purchases: CustomerPurchase[] }>("/api/customer/purchases");
      setLoading(false);
      if (res.success) setPurchases(res.result?.purchases ?? []);
      else setError(res.message ?? "Failed to load purchases.");
    });
  }, [router]);

  async function signOut() {
    setSigningOut(true);
    setSignOutError("");
    const res = await apiPost("/api/customer/signout");
    if (!res.success) {
      setSigningOut(false);
      setSignOutError(res.message ?? "Sign out failed. Please try again.");
      return;
    }
    setToken(null);
    router.push("/");
  }

  async function copyCode(code: string) {
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  }

  if (unavailable) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <p className="text-muted-foreground">Account feature is not available.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-screen-xl">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">My Account</h1>
            {customer && <p className="mt-1 text-sm text-muted-foreground">{customer.email}</p>}
          </div>
          <div className="flex flex-col items-end gap-2">
            <Button type="button" variant="outline" disabled={signingOut} onClick={signOut}>
              {signingOut ? "Signing out…" : "Sign Out"}
            </Button>
            {signOutError && <p className="text-sm text-destructive">{signOutError}</p>}
          </div>
        </div>

        {error && <p className="mb-6 rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

        <h2 className="mb-4 text-xl font-semibold text-foreground">Purchases</h2>

        {purchases.length === 0 ? (
          <p className="text-muted-foreground">No purchases yet.</p>
        ) : (
          <div className="space-y-4">
            {purchases.map((purchase) => (
              <Card key={purchase.id}>
                <CardContent className="p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">
                        Order #{purchase.id.slice(-8).toUpperCase()}
                      </span>
                      <p className="text-xs text-muted-foreground">
                        {new Date(purchase.created * 1000).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <span className="font-semibold text-foreground">
                      {formatCurrency(purchase.amount_total, purchase.currency)}
                    </span>
                  </div>
                  {purchase.items?.map((item, i) => (
                    <div key={i} className="border-t border-border pt-3 mt-3">
                      <p className="font-medium text-foreground">
                        {item.name} ×{item.quantity}
                      </p>
                      {item.files?.map((file) => (
                        <a
                          key={file.id}
                          href={resolveRuntimeUrl(`/api/customer/purchases/${file.id}/download`)}
                          className="mt-1 inline-flex items-center gap-1 text-sm text-primary underline underline-offset-4 hover:no-underline"
                        >
                          ↓ {file.orig_name}
                        </a>
                      ))}
                      {item.codes?.map((code) => (
                        <Button
                          key={code}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => void copyCode(code)}
                          className="mt-1 mr-2"
                        >
                          {copiedCode === code ? "Copied!" : code}
                        </Button>
                      ))}
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
