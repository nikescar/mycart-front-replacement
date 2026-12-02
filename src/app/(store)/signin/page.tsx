"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiGet, apiPost } from "@/lib/api/mycart-client";
import { useTranslation } from "@/lib/i18n";
import { useAuthStore } from "@/lib/store/auth-store";
import { customerErrorKey } from "@/lib/utils/customer-errors";

export default function SignInPage() {
  const router = useRouter();
  const [justCreated, setJustCreated] = useState(false);
  const setToken = useAuthStore((s) => s.setToken);
  const t = useTranslation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    setJustCreated(new URLSearchParams(window.location.search).get("created") === "1");
    void apiGet<{ enabled: boolean }>("/api/customer/cabinet").then((res) => {
      setAvailable(res.success ? (res.result?.enabled ?? false) : false);
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await apiPost<{ access_token: string }>("/api/customer/signin", { email, password });
    setBusy(false);
    if (res.success && res.result?.access_token) {
      setToken(res.result.access_token);
      router.push("/account");
      return;
    }
    setError(res.status === 404 ? t("account.unavailable") : t(customerErrorKey(res.message)));
  }

  if (available === false) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <p className="text-muted-foreground">Account feature is not available.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        {available === null ? (
          <p className="text-center text-sm text-muted-foreground">Loading…</p>
        ) : (
          <Card>
            <CardContent className="p-8 space-y-6">
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Sign In</h1>
                <p className="mt-1 text-sm text-muted-foreground">Sign in to view your purchases.</p>
              </div>

              {justCreated && (
                <p className="rounded-md bg-primary/10 p-3 text-sm text-primary">Account created! Please sign in.</p>
              )}

              {error && <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                  />
                </div>
                <Button type="submit" disabled={busy} className="w-full">
                  {busy ? "Signing in…" : "Sign In"}
                </Button>
              </form>

              <p className="text-center text-sm text-muted-foreground">
                No account?{" "}
                <Link href="/signup" className="text-foreground underline underline-offset-4 hover:no-underline">
                  Sign Up
                </Link>
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
